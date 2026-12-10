"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { useBag } from "@/stores/bag";
import { useResolvedBag } from "@/hooks/use-resolved-bag";
import {
  DELIVERY_OPTIONS,
  formatPrice,
  resolveBag,
  totalsFor,
  type DeliveryOptionId,
  type BagEntry,
  type ResolvedLine,
  type Totals,
} from "@/lib/pricing";
import { Field } from "@/components/ui/field";
import { Button, ButtonLink } from "@/components/ui/button";
import { TotalsTable } from "./bag-summary";
import { EmptyState } from "./empty-state";
import { cn } from "@/lib/cn";

type Step = "contact" | "delivery" | "review";
const STEPS: { id: Step; label: string }[] = [
  { id: "contact", label: "Contact" },
  { id: "delivery", label: "Delivery" },
  { id: "review", label: "Review" },
];

const COUNTRIES = [
  "France",
  "Austria",
  "Belgium",
  "Germany",
  "Ireland",
  "Italy",
  "Luxembourg",
  "Netherlands",
  "Portugal",
  "Spain",
];

type Details = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  postcode: string;
  country: string;
};

type Errors = Partial<Record<keyof Details | "consent", string>>;

const EMPTY: Details = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  postcode: "",
  country: "France",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateContact(d: Details): Errors {
  const e: Errors = {};
  if (!EMAIL.test(d.email.trim())) e.email = "Enter a valid email address.";
  if (!d.firstName.trim()) e.firstName = "Enter your first name.";
  if (!d.lastName.trim()) e.lastName = "Enter your last name.";
  if (d.phone.trim() && !/^[+\d][\d\s().-]{5,}$/.test(d.phone.trim())) e.phone = "Enter a valid phone number, or leave it blank.";
  return e;
}

function validateDelivery(d: Details): Errors {
  const e: Errors = {};
  if (d.address1.trim().length < 4) e.address1 = "Enter the street address.";
  if (!d.city.trim()) e.city = "Enter a town or city.";
  if (!/^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(d.postcode.trim())) e.postcode = "Enter a valid postcode.";
  if (!COUNTRIES.includes(d.country)) e.country = "Choose a delivery country.";
  return e;
}

function generateReference(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const code = Array.from(bytes, (b) => b.toString(36).padStart(2, "0"))
    .join("")
    .slice(0, 6)
    .toUpperCase();
  const d = new Date();
  const date = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `MN-${date}-${code}`;
}

type Confirmation = {
  reference: string;
  firstName: string;
  lines: ResolvedLine[];
  totals: Totals;
  delivery: DeliveryOptionId;
};

/**
 * Demonstration checkout. Personal details live only in component state:
 * nothing is persisted, transmitted or logged, and everything is discarded
 * once the confirmation is shown.
 */
function payableSignature(lines: ResolvedLine[]): string {
  return lines.map((l) => `${l.key}×${l.quantity}@${l.unitPrice}`).join("|");
}

function toEntries(lines: { product: { id: string }; size: { id: string }; quantity: number }[]): BagEntry[] {
  return lines.map((l) => ({ productId: l.product.id, sizeId: l.size.id, quantity: l.quantity }));
}

export function CheckoutFlow() {
  const { hydrated, lines, issues } = useResolvedBag();
  const replace = useBag((s) => s.replace);
  const [step, setStep] = useState<Step>("contact");
  const [details, setDetails] = useState<Details>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [delivery, setDelivery] = useState<DeliveryOptionId>("standard");
  const [consent, setConsent] = useState(false);
  const [revalidation, setRevalidation] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const totals = totalsFor(lines, delivery);
  const option = DELIVERY_OPTIONS.find((o) => o.id === delivery) ?? DELIVERY_OPTIONS[0];

  const set = (key: keyof Details) => (value: string) => {
    setDetails((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const focusFirstError = (errs: Errors) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    window.requestAnimationFrame(() => {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    });
  };

  const goTo = (next: Step) => {
    setStep(next);
    setErrors({});
    window.requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === "contact") {
      const errs = validateContact(details);
      setErrors(errs);
      if (Object.keys(errs).length) return focusFirstError(errs);
      goTo("delivery");
      return;
    }
    if (step === "delivery") {
      const errs = validateDelivery(details);
      setErrors(errs);
      if (Object.keys(errs).length) return focusFirstError(errs);
      goTo("review");
      return;
    }
    // Review: revalidate everything against the live catalogue before "placing" the order.
    const allErrors = { ...validateContact(details), ...validateDelivery(details) };
    if (Object.keys(allErrors).length) {
      setErrors(allErrors);
      goTo(Object.keys(validateContact(details)).length ? "contact" : "delivery");
      return;
    }
    if (!consent) {
      setErrors({ consent: "Please confirm that you understand this is a demonstration." });
      focusFirstError({ consent: "x" });
      return;
    }
    const stored = useBag.getState().entries;
    const fresh = resolveBag(stored);
    const freshTotals = totalsFor(fresh.lines, delivery);
    if (fresh.lines.length === 0) {
      setRevalidation("Your bag is now empty, so there is nothing to confirm.");
      return;
    }
    // Sold-out items are never submitted, so they are only a change if the payable lines differ
    // from what the customer reviewed (a variant sold out, a quantity or price changed).
    const changed = payableSignature(fresh.lines) !== payableSignature(lines) || freshTotals.total !== totals.total;
    if (changed) {
      // Keep the current payable lines, plus sold-out ones so they stay visible in the bag.
      replace(toEntries([...fresh.lines, ...fresh.unavailable]));
      // Mention only a problem that arose since the review, not a sold-out item already shown.
      const newIssue = fresh.issues.find((i) => !issues.some((seen) => seen.key === i.key));
      setRevalidation(
        `Your bag changed while you were checking out${newIssue ? `: ${newIssue.message}` : "."} Please review the updated total of ${formatPrice(freshTotals.total)}.`,
      );
      return;
    }
    setConfirmation({
      reference: generateReference(),
      firstName: details.firstName.trim(),
      lines: fresh.lines,
      totals: freshTotals,
      delivery,
    });
    // Only payable lines were ordered; sold-out items stay in the bag for later.
    replace(toEntries(fresh.unavailable));
    // Discard personal details immediately.
    setDetails(EMPTY);
    setConsent(false);
    window.scrollTo({ top: 0 });
  };

  if (confirmation) return <OrderConfirmation confirmation={confirmation} />;

  if (!hydrated) return <div aria-hidden="true" className="mt-10 h-96 bg-stone/40" />;

  if (lines.length === 0) {
    return (
      <EmptyState
        className="mt-10 max-w-xl"
        title="Nothing to check out, yet."
        action={
          <ButtonLink href="/collection" size="lg">
            Explore the collection
          </ButtonLink>
        }
      >
        Your bag is empty. Choose a fragrance, or begin with the discovery set, and return here when you are ready.
      </EmptyState>
    );
  }

  const stepIndex = STEPS.findIndex((s) => s.id === step);
  const errorList = Object.entries(errors).filter(([, v]) => v) as [string, string][];

  return (
    <div className="grid-editorial mt-8 gap-y-12 lg:mt-12">
      <div className="col-span-4 md:col-span-8 lg:col-span-7">
        <div className="border-l-2 border-amber bg-ivory-deep px-5 py-4 text-ui" role="note">
          <strong className="font-medium">Demonstration checkout.</strong> No payment is requested, no order is placed
          and nothing will be shipped. Details you enter stay in this browser tab and are discarded on confirmation.
        </div>

        <ol className="mt-10 flex gap-6 border-b border-line pb-4 text-ui" aria-label="Checkout progress">
          {STEPS.map((s, i) => (
            <li
              key={s.id}
              aria-current={s.id === step ? "step" : undefined}
              className={cn("flex items-center gap-2", i > stepIndex ? "text-noir/65" : "text-noir")}
            >
              <span className={cn("font-display italic", s.id === step && "text-amber")}>0{i + 1}</span>
              {i < stepIndex ? (
                <button type="button" className="link-underline" onClick={() => goTo(s.id)}>
                  {s.label}
                </button>
              ) : (
                <span className={s.id === step ? "link-underline" : undefined}>{s.label}</span>
              )}
            </li>
          ))}
        </ol>

        <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-10" aria-labelledby="checkout-step-title">
          <h2 id="checkout-step-title" ref={headingRef} tabIndex={-1} className="font-display scroll-mt-32 text-title outline-none">
            {step === "contact" && "Contact details"}
            {step === "delivery" && "Delivery"}
            {step === "review" && "Review your order"}
          </h2>

          {errorList.length > 1 ? (
            <div role="alert" className="mt-6 border border-amber px-5 py-4 text-ui">
              <p>Please correct {errorList.length} fields:</p>
              <ul className="mt-2 list-inside list-disc text-amber-deep">
                {errorList.map(([k, v]) => (
                  <li key={k}>{v}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {step === "contact" ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Field className="sm:col-span-2" label="Email address" name="email" type="email" autoComplete="email" required placeholder="you@example.com" value={details.email} onChange={(e) => set("email")(e.target.value)} error={errors.email} hint="For your demonstration confirmation only. Nothing is sent." />
              <Field label="First name" name="firstName" autoComplete="given-name" required value={details.firstName} onChange={(e) => set("firstName")(e.target.value)} error={errors.firstName} />
              <Field label="Last name" name="lastName" autoComplete="family-name" required value={details.lastName} onChange={(e) => set("lastName")(e.target.value)} error={errors.lastName} />
              <Field className="sm:col-span-2" label="Phone (optional)" name="phone" type="tel" autoComplete="tel" value={details.phone} onChange={(e) => set("phone")(e.target.value)} error={errors.phone} />
            </div>
          ) : null}

          {step === "delivery" ? (
            <>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field className="sm:col-span-2" label="Street address" name="address1" autoComplete="address-line1" required value={details.address1} onChange={(e) => set("address1")(e.target.value)} error={errors.address1} />
                <Field className="sm:col-span-2" label="Apartment, suite (optional)" name="address2" autoComplete="address-line2" value={details.address2} onChange={(e) => set("address2")(e.target.value)} />
                <Field label="Town or city" name="city" autoComplete="address-level2" required value={details.city} onChange={(e) => set("city")(e.target.value)} error={errors.city} />
                <Field label="Postcode" name="postcode" autoComplete="postal-code" required value={details.postcode} onChange={(e) => set("postcode")(e.target.value)} error={errors.postcode} />
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label htmlFor="country" className="text-fine">
                    Country <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="country"
                    name="country"
                    autoComplete="country-name"
                    value={details.country}
                    onChange={(e) => set("country")(e.target.value)}
                    className="h-12 border border-noir/50 bg-transparent px-4 text-ui focus:border-amber"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset className="mt-10">
                <legend className="text-fine">Delivery option</legend>
                <div className="mt-3 flex flex-col gap-2">
                  {DELIVERY_OPTIONS.map((o) => {
                    const price = totalsFor(lines, o.id).shipping;
                    return (
                      <label
                        key={o.id}
                        className={cn(
                          "flex cursor-pointer items-center gap-4 border px-5 py-4 transition-colors",
                          "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-amber",
                          delivery === o.id ? "border-noir" : "border-noir/20 hover:border-noir/50",
                        )}
                      >
                        <input
                          type="radio"
                          name="delivery"
                          value={o.id}
                          checked={delivery === o.id}
                          onChange={() => setDelivery(o.id)}
                          className="size-4 accent-noir"
                        />
                        <span className="flex flex-1 flex-col">
                          <span className="text-ui">{o.label}</span>
                          <span className="text-fine text-noir/65">{o.timing}</span>
                        </span>
                        <span className="text-ui tabular-nums">{price === 0 ? "Complimentary" : formatPrice(price)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </>
          ) : null}

          {step === "review" ? (
            <div className="mt-8 flex flex-col gap-8">
              <dl className="grid gap-6 border-y border-line py-6 text-ui sm:grid-cols-2">
                <div>
                  <dt className="eyebrow text-noir/60">Contact</dt>
                  <dd className="mt-2">
                    {details.firstName} {details.lastName}
                    <br />
                    {details.email}
                    {details.phone ? (
                      <>
                        <br />
                        {details.phone}
                      </>
                    ) : null}
                  </dd>
                  <button type="button" className="link-underline mt-3 text-fine" onClick={() => goTo("contact")}>
                    Edit contact
                  </button>
                </div>
                <div>
                  <dt className="eyebrow text-noir/60">Delivery</dt>
                  <dd className="mt-2">
                    {details.address1}
                    {details.address2 ? `, ${details.address2}` : ""}
                    <br />
                    {details.postcode} {details.city}, {details.country}
                    <br />
                    <span className="text-noir/70">{option.label}</span>
                  </dd>
                  <button type="button" className="link-underline mt-3 text-fine" onClick={() => goTo("delivery")}>
                    Edit delivery
                  </button>
                </div>
              </dl>
              <div className="flex flex-col gap-2">
                <label className="flex cursor-pointer items-start gap-3 text-ui">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      setErrors((er) => ({ ...er, consent: undefined }));
                    }}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={errors.consent ? "consent-error" : undefined}
                    className="mt-1 size-4 accent-noir"
                  />
                  <span>I understand that MAISON NOIR is a fictional portfolio concept: no payment is taken, no order is placed and nothing will be shipped.</span>
                </label>
                {errors.consent ? (
                  <p id="consent-error" className="text-fine text-amber-deep">
                    {errors.consent}
                  </p>
                ) : null}
              </div>
              {revalidation ? (
                <p role="alert" className="border-l-2 border-amber bg-ivory-deep px-5 py-4 text-ui">
                  {revalidation}
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="mt-10 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
            {step === "contact" ? (
              <Link href="/bag" className="link-underline self-start text-ui">
                Return to bag
              </Link>
            ) : (
              <button
                type="button"
                className="link-underline self-start text-ui"
                onClick={() => goTo(step === "review" ? "delivery" : "contact")}
              >
                Back
              </button>
            )}
            <Button type="submit" size="lg" className="sm:min-w-64">
              {step === "contact" && "Continue to delivery"}
              {step === "delivery" && "Review order"}
              {step === "review" && `Confirm demonstration order · ${formatPrice(totals.total)}`}
            </Button>
          </div>
          {issues.length ? (
            <p className="mt-6 text-fine text-amber-deep">{issues[0].message}</p>
          ) : null}
        </form>
      </div>

      <aside aria-labelledby="order-summary-title" className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
        <div className="bg-ivory-deep p-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:p-8">
          <h2 id="order-summary-title" className="font-display text-[1.75rem]">
            Order summary
          </h2>
          <ul className="mt-6 flex flex-col gap-4 border-b border-line pb-6">
            {lines.map((line) => (
              <li key={line.key} className="flex items-center gap-4">
                <span className="relative h-16 w-14 shrink-0 overflow-hidden bg-stone">
                  <Image src={line.product.image.src} alt="" fill sizes="56px" className="object-cover" />
                  <span className="absolute right-0 top-0 bg-noir px-1.5 text-fine text-ivory">{line.quantity}</span>
                </span>
                <span className="flex flex-1 flex-col text-ui">
                  <span className="uppercase tracking-[0.04em]">{line.product.name}</span>
                  <span className="text-fine text-noir/65">
                    {line.size.label} · {line.quantity} × {formatPrice(line.unitPrice)}
                  </span>
                </span>
                <span className="text-ui tabular-nums">{formatPrice(line.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <TotalsTable totals={totals} shippingLabel={option.label} />
          </div>
        </div>
      </aside>
    </div>
  );
}

function OrderConfirmation({ confirmation }: { confirmation: Confirmation }) {
  const option = DELIVERY_OPTIONS.find((o) => o.id === confirmation.delivery) ?? DELIVERY_OPTIONS[0];
  return (
    <section aria-labelledby="confirmation-title" className="grid-editorial mt-10 gap-y-10">
      <div className="col-span-4 md:col-span-8 lg:col-span-6">
        <p className="eyebrow text-amber">Demonstration order confirmed</p>
        <h2 id="confirmation-title" className="font-display mt-5 text-headline" tabIndex={-1} ref={(el) => el?.focus()}>
          Thank you, {confirmation.firstName}.
        </h2>
        <p className="mt-6 text-lede text-noir/80">
          Your demonstration order reference is{" "}
          <strong className="font-medium tabular-nums tracking-[0.04em] text-noir">{confirmation.reference}</strong>.
        </p>
        <p className="mt-4 max-w-lg text-body text-noir/75">
          This is the end of the journey: MAISON NOIR is a fictional portfolio concept, so no payment was taken, no order
          was placed and nothing will be shipped. Your details have already been discarded and your bag has been
          cleared.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/collection" size="lg">
            Return to the collection
          </ButtonLink>
          <ButtonLink href="/journal" variant="outline" size="lg">
            Read the journal
          </ButtonLink>
        </div>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
        <div className="bg-stone p-6 lg:p-8">
          <h3 className="eyebrow">Summary</h3>
          <ul className="mt-4 flex flex-col gap-2 border-b border-noir/15 pb-4 text-ui">
            {confirmation.lines.map((l) => (
              <li key={l.key} className="flex justify-between gap-4">
                <span>
                  {l.product.name} · {l.size.label} × {l.quantity}
                </span>
                <span className="tabular-nums">{formatPrice(l.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <TotalsTable totals={confirmation.totals} shippingLabel={option.label} />
          </div>
        </div>
      </div>
    </section>
  );
}
