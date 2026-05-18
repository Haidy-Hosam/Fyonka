// AUTO-GENERATED — do not edit manually.
// Re-run the design system builder to regenerate.

import type { ComponentPreviewModule } from './previewTypes';
import __AboutSectionPreviews from './AboutSection/AboutSection.previews';
import __AvatarPreviews from './Avatar/Avatar.previews';
import __BadgePreviews from './Badge/Badge.previews';
import __ButtonPreviews from './Button/Button.previews';
import __CardPreviews from './Card/Card.previews';
import __ContactSectionPreviews from './ContactSection/ContactSection.previews';
import __FooterPreviews from './Footer/Footer.previews';
import __FyonkaLandingPreviews from './FyonkaLanding/FyonkaLanding.previews';
import __HeroPreviews from './Hero/Hero.previews';
import __InputPreviews from './Input/Input.previews';
import __InstagramSectionPreviews from './InstagramSection/InstagramSection.previews';
import __LinkPreviews from './Link/Link.previews';
import __ModalPreviews from './Modal/Modal.previews';
import __NavbarPreviews from './Navbar/Navbar.previews';
import __ProductsSectionPreviews from './ProductsSection/ProductsSection.previews';
import __SelectPreviews from './Select/Select.previews';
import __TestimonialsPreviews from './Testimonials/Testimonials.previews';
import __TextPreviews from './Text/Text.previews';
import __TooltipPreviews from './Tooltip/Tooltip.previews';
import __WhyChooseUsPreviews from './WhyChooseUs/WhyChooseUs.previews';
const __contextMd: Record<string, string> = {
  "AboutSection": `

# AboutSection

Brand story block for Fyonka Store. Pairs an editorial product photograph with three brand pillars (botanical care, daily ritual, salon-grade) and an "Est. 2024" rosette badge.

## Usage
\`\`\`tsx
<AboutSection />
\`\`\`

`,
  "Avatar": `
# Avatar

User profile image with graceful fallback to initials. Supports an optional status indicator.

## Props
- \`src\`: string — image URL
- \`name\`: string — used to derive initials and as accessible label
- \`alt\`: string — overrides accessible label
- \`size\`: \`'xs' | 'sm' | 'md' | 'lg' | 'xl'\` — defaults to \`'md'\`
- \`shape\`: \`'circle' | 'rounded'\` — defaults to \`'circle'\`
- \`status\`: \`'online' | 'offline' | 'busy' | 'away'\` — optional status dot

## Usage
\`\`\`tsx
<Avatar src="/me.jpg" name="Haidy Larsson" status="online" />
<Avatar name="Mira Okafor" /> // initials only
\`\`\`
`,
  "Badge": `
# Badge

Compact label for statuses, counts, or categories. Designed to sit beside titles, in list rows, or on avatars.

## Props
- \`variant\`: \`'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'\` — defaults to \`'neutral'\`
- \`size\`: \`'sm' | 'md'\` — defaults to \`'md'\`
- \`dot\`: boolean — show a leading status dot

## Usage
\`\`\`tsx
<Badge variant="success" dot>Live</Badge>
<Badge variant="primary">12</Badge>
\`\`\`
`,
  "Button": `
# Button

A refined call-to-action element used throughout Haidy's Workspace. Rounded-full silhouette with soft rose primary and warm cream secondary tones.

## Props
- \`variant\`: \`'primary' | 'secondary' | 'tertiary' | 'ghost'\` — defaults to \`'primary'\`
- \`size\`: \`'sm' | 'md' | 'lg'\` — defaults to \`'md'\`
- \`isLoading\`: boolean — shows a spinner and disables the button
- \`leftIcon\` / \`rightIcon\`: ReactNode — optional icons
- All standard \`<button>\` props are supported

## Usage
\`\`\`tsx
<Button variant="primary" onClick={handleSave}>Save changes</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="tertiary" leftIcon={<PlusIcon className="w-4 h-4" />}>New item</Button>
\`\`\`

## Guidance
- Use \`primary\` once per view for the main action.
- Pair \`primary\` + \`secondary\` in confirmation flows.
- Use \`ghost\` for low-emphasis actions inside menus or cards.
`,
  "Card": `
# Card

Container for grouped content. Supports composable \`CardHeader\`, \`CardBody\`, and \`CardFooter\` sections.

## Props
- \`variant\`: \`'elevated' | 'outlined' | 'soft'\` — defaults to \`'elevated'\`
- \`interactive\`: boolean — adds hover lift treatment for clickable cards
- \`padding\`: \`'none' | 'sm' | 'md' | 'lg'\` — defaults to \`'md'\`

## Sub-components
- \`CardHeader\` — optional top section with bottom divider
- \`CardBody\` — main content area
- \`CardFooter\` — bottom section with top divider, lays out children in a row

## Usage
\`\`\`tsx
<Card>
  <CardHeader><h3>Title</h3></CardHeader>
  <CardBody>Content here</CardBody>
  <CardFooter><Button>Action</Button></CardFooter>
</Card>
\`\`\`
`,
  "ContactSection": `

# ContactSection

Contact block with 4 channel cards (Instagram DM, WhatsApp, Delivery, Location) and a soft pink contact form.

## Usage
\`\`\`tsx
<ContactSection />
\`\`\`

`,
  "Footer": `

# Footer

Dark luxury footer for Fyonka Store. Newsletter signup, brand columns (Shop / About / Care), social icons, and legal row.

## Usage
\`\`\`tsx
<Footer />
\`\`\`

`,
  "FyonkaLanding": `

# FyonkaLanding

Full landing page composition for Fyonka Store. Stitches together the navbar, hero, about, products, why-choose-us, testimonials, Instagram grid, contact, and footer in the recommended reading order.

## Usage
\`\`\`tsx
<FyonkaLanding />
\`\`\`

`,
  "Hero": `

# Hero

Luxury hero section for Fyonka Store. Features the headline "Your Hair Deserves Luxury", supporting subtitle, dual CTAs (Shop Now / Explore Collection), brand stats, and the hero product photograph framed by soft floating accents.

## Usage
\`\`\`tsx
<Hero />
\`\`\`

`,
  "Input": `
# Input

Text input with label, helper text, and validation states. Pairs with \`Button\` and \`Select\` to build forms.

## Props
- \`label\`: string — optional field label
- \`helperText\`: string — neutral description shown beneath the field
- \`errorText\`: string — when present, switches to error styling
- \`successText\`: string — when present (and no error), switches to success styling
- \`leftIcon\` / \`rightIcon\`: ReactNode — adornments inside the field
- \`fullWidth\`: boolean — defaults to \`true\`
- All standard \`<input>\` props are supported

## Usage
\`\`\`tsx
<Input label="Email" placeholder="you@haidy.studio" />
<Input label="Password" type="password" errorText="Required" />
\`\`\`
`,
  "InstagramSection": `

# InstagramSection

Social proof grid styled like a luxury Instagram feed. 6 post tiles with hover overlay linking to @fyonkastore.

## Usage
\`\`\`tsx
<InstagramSection />
\`\`\`

`,
  "Link": `
# Link

Styled anchor for navigation and inline references. Includes hover and visited treatments aligned with the rose palette.

## Props
- \`variant\`: \`'default' | 'subtle' | 'inline' | 'standalone'\` — defaults to \`'default'\`
- \`underline\`: \`'always' | 'hover' | 'none'\` — overrides the variant's default underline behavior
- \`external\`: boolean — adds \`target="_blank"\`, secure rel, and a trailing indicator
- All standard \`<a>\` props are supported

## Usage
\`\`\`tsx
<Link href="/settings">Account settings</Link>
<Link href="https://example.com" external>Press page</Link>

<p>
  Update your <Link href="/profile" variant="inline">profile</Link> anytime.
</p>
\`\`\`
`,
  "Modal": `
# Modal

Centered dialog overlay for confirmations, forms, and detail views. Locks page scroll, traps focus on the backdrop, and closes on \`Esc\`.

## Props
- \`open\`: boolean — required, controls visibility
- \`onClose\`: () => void — required, called from backdrop click, close button, and \`Esc\`
- \`title\`: string — heading at the top of the dialog
- \`description\`: string — supportive text below the title
- \`size\`: \`'sm' | 'md' | 'lg'\` — defaults to \`'md'\`
- \`showClose\`: boolean — defaults to \`true\`
- \`footer\`: ReactNode — action row pinned to the bottom
- \`closeOnBackdrop\`: boolean — defaults to \`true\`
- \`children\`: ReactNode — body content

## Usage
\`\`\`tsx
<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Delete project?"
  footer={<><Button variant="ghost">Cancel</Button><Button>Delete</Button></>}
>
  This cannot be undone.
</Modal>
\`\`\`
`,
  "Navbar": `

# Navbar

Fixed luxury navigation bar for Fyonka Store. Becomes opaque with a soft blur on scroll. Includes wordmark, primary nav links, cart icon with badge, and a Shop Now CTA. Mobile view collapses into a hamburger menu.

## Usage
\`\`\`tsx
<Navbar />
\`\`\`

`,
  "ProductsSection": `

# ProductsSection

Product showcase for the four Fyonka essentials — Shampoo, Conditioner, Hair Serum, and Cream Bath (Hair Mask). Each card has a 300ml / 500ml / 1L size selector that updates the displayed price, plus benefit bullets, hover wishlist, and Add-to-bag CTA.

## Usage
\`\`\`tsx
<ProductsSection />
\`\`\`

`,
  "Select": `
# Select

Dropdown picker built from scratch (not a native \`<select>\`) so it can match the design system. Supports keyboard navigation, controlled and uncontrolled use, and disabled options.

## Props
- \`options\`: \`{ label: string; value: string; disabled?: boolean }[]\` — required
- \`value\` / \`onChange\`: controlled value pair
- \`defaultValue\`: uncontrolled initial value
- \`placeholder\`: shown when nothing is selected
- \`label\`: optional field label
- \`helperText\`: neutral description shown beneath the field
- \`errorText\`: switches to error styling when present
- \`disabled\`: disables the entire control
- \`fullWidth\`: defaults to \`true\`

## Keyboard
- \`Enter\` / \`Space\` / \`ArrowDown\` open the menu
- \`ArrowUp\` / \`ArrowDown\` move the highlight
- \`Enter\` selects, \`Esc\` closes

## Usage
\`\`\`tsx
const [fabric, setFabric] = useState('linen')

<Select
  label="Fabric"
  options={[{ label: 'Linen', value: 'linen' }, { label: 'Silk', value: 'silk' }]}
  value={fabric}
  onChange={setFabric}
/>
\`\`\`
`,
  "Testimonials": `

# Testimonials

Editorial testimonial carousel for Fyonka with quote, star rating, avatar, and animated transitions between slides.

## Usage
\`\`\`tsx
<Testimonials />
\`\`\`

`,
  "Text": `
# Text

Typography primitive for Haidy's Workspace. Uses Playfair Display for headings, Poppins for body, and Lora italic for editorial subtitles.

## Props
- \`variant\`: \`'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'subtitle' | 'body' | 'body-lg' | 'caption' | 'overline'\`
- \`tone\`: \`'default' | 'muted' | 'subtle' | 'primary' | 'inverse'\`
- \`as\`: override the rendered HTML tag
- \`italic\`: force italic
- All standard HTML attributes are supported

## Usage
\`\`\`tsx
<Text variant="h1">Welcome back, Haidy</Text>
<Text variant="subtitle" tone="muted">A new chapter for your studio</Text>
<Text>Standard body paragraph.</Text>
\`\`\`
`,
  "Tooltip": `
# Tooltip

Small popover that reveals supportive hints on hover or focus. Wraps a single React element trigger.

## Props
- \`content\`: ReactNode — required, the tooltip body
- \`placement\`: \`'top' | 'bottom' | 'left' | 'right'\` — defaults to \`'top'\`
- \`delay\`: number (ms) — defaults to \`150\`
- \`disabled\`: boolean — turns the tooltip off without removing the wrapper
- \`children\`: a single React element (the trigger)

## Usage
\`\`\`tsx
<Tooltip content="Save to your collection">
  <Button>Save</Button>
</Tooltip>

<Tooltip content="Includes shipping" placement="right">
  <InfoIcon className="w-4 h-4" />
</Tooltip>
\`\`\`

## Notes
- The trigger should remain keyboard-focusable to support \`:focus\` activation.
- Use for concise hints (under ~80 characters); for richer content prefer \`Modal\`.
`,
  "WhyChooseUs": `

# WhyChooseUs

Six-card grid highlighting Fyonka's brand pillars: premium ingredients, salon results, elegant packaging, fast delivery, trusted quality, and the feminine experience.

## Usage
\`\`\`tsx
<WhyChooseUs />
\`\`\`

`
};

export const componentRegistry: ComponentPreviewModule[] = [
__AboutSectionPreviews,
__AvatarPreviews,
__BadgePreviews,
__ButtonPreviews,
__CardPreviews,
__ContactSectionPreviews,
__FooterPreviews,
__FyonkaLandingPreviews,
__HeroPreviews,
__InputPreviews,
__InstagramSectionPreviews,
__LinkPreviews,
__ModalPreviews,
__NavbarPreviews,
__ProductsSectionPreviews,
__SelectPreviews,
__TestimonialsPreviews,
__TextPreviews,
__TooltipPreviews,
__WhyChooseUsPreviews].

filter((m) => m && m.componentName).
map((m) => ({ ...m, contextMd: __contextMd[m.componentName] ?? m.contextMd })).
sort((a, b) => a.componentName.localeCompare(b.componentName));