"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Understated newsletter sign-up. Demonstration only: the address is
 * validated in the browser and then discarded, never sent or stored.
 */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [done, setDone] = useState(false);
  const thanks = useRef<HTMLDivElement>(null);

  // The focused Subscribe button is replaced by the confirmation; keep focus in place.
  useEffect(() => {
    if (done) thanks.current?.focus();
  }, [done]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setError(undefined);
    setEmail("");
    setDone(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-5">
        <p className="eyebrow text-taupe">Letters from the atelier</p>
        <h2 className="font-display mt-4 text-title">
          Four letters a year. <span className="text-taupe">Nothing more.</span>
        </h2>
      </div>
      <div className="lg:col-span-6 lg:col-start-7" aria-live="polite">
        {done ? (
          <div ref={thanks} tabIndex={-1} className="border-l border-taupe pl-5 outline-none">
            <p className="font-display text-[1.5rem] leading-tight">Thank you. Your first letter is on its way.</p>
            <p className="mt-2 text-ui text-ivory/65">
              A demonstration: your address was not sent or stored anywhere.
            </p>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <Field
              tone="dark"
              className="flex-1"
              label="Email address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error}
              hint="New compositions, journal stories and atelier events."
            />
            <Button type="submit" variant="ivory" size="md" className="sm:mt-[1.625rem]">
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
