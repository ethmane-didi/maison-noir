# MAISON NOIR — Complete Design-to-Development Implementation

Act as a senior creative front-end developer, luxury e-commerce designer, digital art director and motion design specialist.

You are working on **MAISON NOIR**, a fictional independent luxury fragrance house.

The Figma design has already been completed. Your responsibility is to translate the design into a sophisticated, fully responsive, functional e-commerce experience with production-quality code.

Work directly inside the existing repository. Inspect the project structure, installed dependencies, Figma references and available assets before implementing anything.

Do not reinitialize the project.

## 1. Technology stack

Use the existing technology stack:

- Next.js with App Router
- TypeScript in strict mode
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- @gsap/react
- Lenis smooth scrolling
- Zustand for persistent shopping state
- Lucide React where necessary
- Next.js Image and Font optimization
- Vercel-ready deployment

Avoid introducing unnecessary dependencies.

Prefer server components by default and use client components where animations, state or interactivity require them.

## 2. Creative direction

MAISON NOIR is an independent fragrance house creating sophisticated, gender-neutral fragrances inspired by memories, emotions and places.

The experience should communicate mystery, intimacy, artistic expression, exclusivity and contemporary luxury.

The website should feel like a combination of a luxury fashion campaign, an editorial magazine and a premium online boutique.

Aim for the quality of an experienced European creative agency.

Prioritize:

- Exceptional art direction
- Sophisticated typography
- Cinematic product photography
- Intentional whitespace
- Balanced editorial compositions
- Distinctive brand personality
- Refined micro-interactions
- Meaningful motion
- Excellent commercial usability

Avoid generic Shopify templates, conventional SaaS layouts, excessive rounded corners, unnecessary shadows, decorative gradients, oversized sections and obvious AI-generated design patterns.

Use the Figma design as the primary visual reference, but exercise independent creative judgment when refinements improve the overall experience.

## 3. Design system

Establish a consistent, reusable design system before building the individual sections.

### Colors

- Deep noir: #141412
- Warm ivory: #F4F0E8
- Muted taupe: #B3A28C
- Amber brown: #806047
- Soft stone: #D5D0C6

Adjust these values if necessary to match the completed Figma design and achieve accessible contrast.

### Typography

- Display typography: Bodoni Moda
- Body typography: Geist
- Fluid typography using clamp()
- Refined letter spacing and line heights
- Intentional variation in headline compositions
- Readable body text, approximately 16–18px on desktop
- Navigation and interactive controls approximately 14px

Do not make every headline use the same regular-and-italic composition.

### Layout and proportions

- Desktop reference: 1440px
- Laptop: 1280px
- Tablet: 768px
- Mobile: 390px
- Responsive editorial grid
- Fluid horizontal margins
- Shared spacing and typography tokens
- Consistent section transitions

The homepage hero should occupy approximately 75–80% of the desktop viewport, rather than automatically taking up the entire screen.

Avoid excessive vertical padding, unnecessarily large typography and photographs that dominate the entire viewport without purpose.

The website should feel spacious without wasting space, immersive without being overwhelming, and luxurious without relying on oversized elements.

## 4. Homepage

Use the completed Figma design as the source of truth for the homepage structure and composition.

The following sections represent the intended brand experience. Adapt their arrangement when necessary to preserve design cohesion.

### Navigation

Create a refined luxury navigation with:

- MAISON NOIR wordmark
- Collection
- Our Maison
- Journal
- Search
- Wishlist
- Shopping bag with dynamic item count
- Responsive mobile navigation

Ensure navigation remains legible over photography and transitions naturally between transparent and solid backgrounds where appropriate.

### Campaign hero

Create an immersive fragrance campaign with dramatic product photography.

Headline:

"The invisible signature."

Supporting copy:

"Fragrances for the things words cannot express."

Primary CTA:

"Discover the collection."

Use cinematic but restrained entrance animations.

Compose the headline, product photography, supporting copy and navigation as one coherent visual composition.

### Signature collection

Headline:

"Find what moves you."

Introduce four signature fragrances:

**NOIR ABSOLU — €145**

Oud, black amber and leather.

**AMBRE SACRÉ — €135**

Amber, vanilla and sandalwood.

**BLANC SILENCE — €125**

Iris, white musk and cedar.

**FORÊT MYSTIQUE — €140**

Vetiver, moss and bergamot.

Use sophisticated product photography, consistent bottle presentation, refined typography, elegant hover interactions and clear shopping actions.

Avoid generic boxed product cards.

### Featured fragrance

Create an immersive editorial composition featuring NOIR ABSOLU.

Headline:

"Depth without limits."

Introduce its fragrance story, scent profile, ingredients and purchase CTA.

Use sophisticated visual storytelling to communicate the character of the fragrance.

### The art of fragrance

Introduce the philosophy and craftsmanship behind MAISON NOIR.

Headline:

"Composed to be remembered."

Combine artistic ingredient photography, raw materials, architectural textures and editorial typography.

Make this section feel like a luxury magazine feature rather than a generic company introduction.

### Discovery set

Introduce a fragrance discovery set containing four miniature fragrance samples.

Headline:

"Begin with curiosity."

Price: €35.

Create a refined product presentation with a functional purchase CTA.

### Journal

Present editorial stories exploring fragrance, memory, craftsmanship and scent culture.

Create a magazine-inspired layout with meaningful article navigation.

### Newsletter and footer

Create an understated newsletter subscription experience and a sophisticated footer.

Include useful navigation, customer information, delivery information and relevant brand details.

An oversized MAISON NOIR wordmark may be used as a closing statement if it suits the Figma design.

Avoid fake social media profiles or misleading links.

## 5. E-commerce functionality

The website must be a genuinely interactive e-commerce demonstration, not simply a static landing page.

All products, pricing, inventory, orders and customer interactions are fictional demonstration data.

Do not integrate real payments or unnecessary backend infrastructure.

### Product catalogue

Create centralized, strongly typed product data.

Each product should include:

- Unique ID and slug
- Fragrance name
- Short description
- Full fragrance story
- Scent family
- Top, heart and base notes
- Available bottle sizes
- Size-specific prices
- Product photography
- Gallery images
- Ingredients
- Illustrative availability
- Related products

Use the same product data consistently throughout the entire application.

### Collection page

Create a dedicated `/collection` route.

Include:

- Responsive product grid
- Filtering by scent family
- Price filtering
- Sorting by price and name
- Product count
- Clear filters
- Meaningful empty states
- Mobile-friendly filter interface

Keep the interface visually sophisticated and consistent with the luxury brand.

Use URL search parameters for filters where practical so the collection state can be shared and restored.

### Product detail pages

Create dynamic product routes:

- `/products/noir-absolu`
- `/products/ambre-sacre`
- `/products/blanc-silence`
- `/products/foret-mystique`
- `/products/discovery-set`

Each product page should include:

- Immersive product photography
- Interactive image gallery
- Fragrance name and description
- Dynamic pricing
- Bottle size selection where applicable
- Quantity selection
- Add to bag
- Add to wishlist
- Fragrance notes
- Ingredients
- Delivery and returns information
- Related fragrances

The purchase area should be intuitive and easy to use without compromising the editorial design.

Ensure unknown product slugs return an appropriate not-found experience.

### Shopping bag

Create an accessible shopping bag drawer and, if appropriate, a dedicated bag page.

Use Zustand with persistence for shopping state.

Include:

- Product thumbnails
- Fragrance names
- Selected bottle sizes
- Quantity controls
- Remove item functionality
- Dynamic line-item totals
- Subtotal
- Illustrative shipping calculation
- Checkout CTA
- Empty bag state
- Continue shopping

Different sizes of the same fragrance must be treated as distinct product variants.

Adding the same variant should update its quantity rather than creating unnecessary duplicate entries.

Ensure the shopping bag survives page navigation and browser refresh.

Avoid hydration mismatches when restoring persisted state.

### Wishlist

Implement a functional wishlist.

Allow visitors to:

- Save fragrances
- Remove saved fragrances
- View their saved collection
- Navigate to product pages
- Move available products into the shopping bag

Persist wishlist state using Zustand.

Use clear visual feedback when products are saved or removed.

### Search

Create an elegant search overlay or dedicated search experience.

Support searching by:

- Fragrance name
- Scent family
- Ingredients
- Fragrance notes

Display relevant results with product images, names and prices.

Include keyboard navigation, clear search, meaningful empty states and accessible focus management.

### Checkout

Create a complete demonstration checkout experience.

Include:

- Order summary
- Contact details
- Shipping address
- Delivery option
- Dynamic order totals
- Form validation
- Review order
- Demonstration order confirmation
- Generated order reference

Do not collect real payment card information.

Clearly communicate that no real payment, purchase, shipment or order placement occurs.

Do not transmit or persist personal checkout information unnecessarily.

Revalidate the shopping bag and order totals before completing the demonstration.

### Fragrance finder

Create an elegant interactive fragrance discovery experience.

Ask a small number of thoughtful questions about scent preferences, atmosphere, ingredients and desired character.

Use deterministic recommendation logic based on the product catalogue.

Present a relevant fragrance recommendation with an explanation, product photography and a link to its product page.

The experience should feel like a personal fragrance consultation rather than a generic online quiz.

### Supporting pages

Where appropriate, implement meaningful destinations for:

- Our Maison
- Journal
- Individual journal articles
- Wishlist
- Shopping bag
- Checkout
- Fragrance finder

Do not add pages merely to increase the size of the website.

Every page should contribute to the brand experience or customer journey.

## 6. Photography and asset management

Inspect the existing Figma exports, local images and available assets.

Photography is central to this project.

Maintain a consistent visual identity across all fragrances:

- Consistent bottle geometry
- Consistent typography and logo placement
- Consistent packaging design
- Consistent photographic treatment
- Dramatic directional lighting
- Refined shadows
- Natural stone and architectural textures
- Dark, amber and ivory environments

Product images should look like they belong to the same fragrance collection.

Avoid using visibly different bottle designs for the same fragrance.

Use Next.js Image with appropriate dimensions, responsive sizes, loading behavior and image optimization.

Do not invent unavailable local file paths.

If required photography is missing, use tasteful temporary placeholders and create a precise photography checklist at `design/PHOTOGRAPHY.md`.

For every required image, specify:

- Exact filename and location
- Intended page and section
- Subject and composition
- Recommended dimensions
- Aspect ratio
- Lighting and atmosphere
- Priority

Keep Figma reference screenshots in `design/figma/` rather than serving them publicly.

I will personally supply or create missing photography.

## 7. Motion and interaction direction

Use GSAP as the primary animation engine and Lenis for smooth scrolling.

Create a consistent motion language throughout the website.

Consider:

- Cinematic campaign reveals
- Staggered typography entrances
- Product image-mask transitions
- Subtle parallax
- Product image hover transitions
- Shared product-image transitions between routes
- Shopping bag drawer animations
- Search overlay transitions
- Fragrance note reveals
- Smooth category filtering
- Refined button interactions
- Elegant page transitions
- Editorial scroll-triggered storytelling

Do not animate everything.

Motion must support the brand atmosphere and customer journey rather than delaying shopping or navigation.

### Technical requirements

- Integrate Lenis correctly with GSAP ScrollTrigger.
- Use useGSAP for animation lifecycle management.
- Scope animations to their respective components.
- Clean up timelines, triggers and event listeners.
- Avoid unnecessary layout recalculations.
- Respect prefers-reduced-motion.
- Preserve native scrolling where appropriate on touch devices.
- Ensure modals and drawers correctly manage scrolling.
- Prevent animations from leaving content permanently hidden.
- Provide graceful fallbacks for unsupported browser features.

Prioritize transforms and opacity where appropriate for performance.

## 8. Component architecture

Create a clean and maintainable project structure.

Suggested organization:

- `src/app/`
- `src/components/layout/`
- `src/components/sections/`
- `src/components/commerce/`
- `src/components/product/`
- `src/components/animations/`
- `src/components/ui/`
- `src/hooks/`
- `src/stores/`
- `src/lib/`
- `public/images/`
- `design/`

Use reusable components for navigation, buttons, product cards, galleries, dialogs, shopping bag, search, forms and animation primitives.

Centralize product data, pricing calculations, formatting utilities and shared design tokens.

Avoid duplicated business logic.

Do not create unnecessary abstractions for components that are only used once.

## 9. Design cohesion and creative review

This is an essential part of the implementation, not an optional final task.

Evaluate the entire website as one complete brand experience.

Ensure that the homepage, collection, product pages, shopping bag, checkout, fragrance finder, search and supporting pages all share the same visual language.

Review:

- Typography and hierarchy
- Composition and alignment
- Image proportions and cropping
- Color consistency
- Whitespace and vertical rhythm
- Product presentation
- Interaction feedback
- Navigation consistency
- Button and link styling
- Animation timing and easing
- Responsive behavior

Identify and refine anything that feels generic, repetitive, disconnected, oversized or unnecessarily decorative.

Use independent creative judgment rather than following this brief mechanically.

Do not apply uniform design adjustments everywhere. Each section should have proportions appropriate to its purpose.

The website should look intentionally art-directed rather than assembled from independently generated components.

## 10. Accessibility and quality

Ensure:

- Semantic HTML
- Accessible color contrast
- Keyboard navigation
- Visible focus states
- Appropriate accessible names
- Dialog focus containment and restoration
- Accessible form validation
- Meaningful error and empty states
- Accessible shopping bag updates
- Reduced-motion support
- No horizontal overflow
- No broken links
- No broken images
- No hydration errors
- No console errors
- No TypeScript errors
- Responsive layouts
- Efficient loading performance

Do not sacrifice readability for the luxury aesthetic.

## 11. SEO and production readiness

Configure:

- Page-specific metadata
- Product-specific metadata
- Open Graph images
- Canonical URLs
- Sitemap
- Robots configuration
- Custom favicon and app icons
- Appropriate structured data
- Custom not-found page
- Production security headers where appropriate

Clearly identify MAISON NOIR as a fictional portfolio concept.

Do not imply that fictional products are available for genuine commercial purchase.

Use `NEXT_PUBLIC_SITE_URL` for production URL configuration.

Ensure the application can be deployed successfully to Vercel.

## 12. Browser testing and visual validation

Do not rely solely on reading the source code.

Inspect the actual rendered website using available browser tools.

Test at:

- 1440px desktop
- 1280px laptop
- 768px tablet
- 390px mobile
- Smaller mobile widths where necessary

Capture screenshots and critically evaluate the visual results.

Test complete user journeys, including:

- Browsing and filtering the collection
- Searching for fragrances
- Navigating to product pages
- Selecting product variants
- Adding products to the shopping bag
- Updating quantities
- Removing products
- Saving and removing wishlist items
- Restoring shopping state after refresh
- Completing the fragrance finder
- Completing demonstration checkout
- Using mobile navigation
- Keyboard navigation
- Reduced-motion behavior

Verify that prices and quantities remain correct throughout the shopping experience.

Identify visual and functional weaknesses, fix them, and repeat testing where necessary.

Run ESLint, TypeScript checks and a production build. Fix errors discovered during validation.

Do not claim that a test has passed unless you actually performed it.

## 13. Documentation

Update README.md with:

- Project overview
- Technology stack
- Installation instructions
- Available routes
- Component architecture
- Design system
- Animation architecture
- E-commerce functionality
- State management
- Accessibility considerations
- Demonstration data limitations
- Deployment configuration
- Remaining asset requirements

Keep the documentation professional and suitable for a public portfolio repository.

## 14. Git and repository restrictions

I will manage Git, GitHub and deployment personally.

Strictly follow these rules throughout the implementation:

- Do not run git add.
- Do not create Git commits.
- Do not push anything to GitHub.
- Do not create or switch branches.
- Do not create pull requests.
- Do not modify Git configuration or remote URLs.
- Do not add Claude or Anthropic as a contributor or co-author.
- Do not add automated AI attribution to the README, source files or project metadata.
- Do not publish or deploy the project.

You may use read-only Git commands such as git status, git diff and git log.

Do not delete my original design references or photography without a clear implementation reason. Preserve original assets when creating optimized replacements.

Complete all implementation and validation locally.

## 15. Execution strategy

Work through the implementation in logical phases:

1. Inspect the repository, Figma design and available assets.
2. Establish the design system and project architecture.
3. Implement the homepage and shared navigation.
4. Implement the collection and product detail pages.
5. Implement shopping bag, wishlist and search.
6. Implement checkout and fragrance discovery.
7. Integrate GSAP and Lenis animations.
8. Refine responsive layouts and accessibility.
9. Conduct a holistic creative review.
10. Test all important user journeys.
11. Resolve discovered issues.
12. Complete documentation and production validation.

Do not stop after creating a plan or basic visual scaffold.

Implement the website directly inside the existing repository.

Make sensible creative and technical decisions independently.

If an asset is missing, continue with a clearly documented temporary solution rather than blocking the entire implementation.

## Final objective

MAISON NOIR should feel like a real independent luxury fragrance house with a distinctive brand identity and a sophisticated commercial experience.

Prioritize quality over quantity, cohesion over decoration, art direction over generic layouts, and meaningful functionality over unnecessary complexity.

The result must demonstrate that a creative front-end developer can take a high-end Figma design and transform it into a polished, responsive, interactive and production-ready website.

When finished, provide a clear summary of:

- Completed implementation
- Creative and design decisions
- Functional features
- Technical architecture
- Browser testing results
- Production validation results
- Missing or low-resolution photography
- Remaining limitations
- Files created, modified or deleted

Do not stage, commit, push or deploy anything.

I will personally review the implementation, refine the creative details, manage version control and handle deployment.
