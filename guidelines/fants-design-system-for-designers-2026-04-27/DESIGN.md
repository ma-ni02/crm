---
name: Fants Design System
description: AI-readable design system guidance for product UI generation.
tokens:
  - tokens/color.json
  - tokens/spacing.json
  - tokens/radius.json
  - tokens/shadow.json
  - tokens/typography.json
  - tokens/iconography.json
  - tokens/illustration.json
components:
  - components/button.json
  - components/card.json
  - components/empty-state.json
  - components/icon.json
  - components/input.json
  - components/modal.json
  - components/page-header.json
  - components/table.json
sources:
  - sources/figma-files.json
  - sources/source-coverage.json
  - sources/figma-mcp-capture-2026-04-25.json
---

# Fants Design System

## Design Intent

Fants UI should feel editorially clean, calm under repeated use, and unmistakably branded without becoming loud. Interfaces should support daily work with obvious hierarchy, while customer-facing moments can use brighter color only where action or emotion truly matters.

This local package is a codified baseline derived from the registered Figma sources. On April 25, 2026, the local package was corrected to match the FANTS brand values used in the Fanthly production implementation: white surfaces, deep navy text, FANTS green as the normal primary color, and the warm coral gradient only for CTA moments. When generic foundation guidance conflicts with the brand asset, the brand asset wins. When a component-specific source already defines a more specific assignment, the component-specific rule wins.

## Source Map

- `README` is the source of truth for principles, vocabulary, and overall behavior.
- `brand-asset` node `163:3320` is the latest source of truth for brand color, CTA, typography, spacing, radius, and shadow foundations.
- `common-design-system` defines shared spacing, color references, and radius primitives.
- `common-design-system-detail` node `3493:278` is captured through Figma MCP as a supporting guideline source for writing, device coverage, UI component behavior, information architecture, and design system operation.
- `app-component` defines in-product interaction patterns and dense operational UI.
- `web-component` defines outward-facing web surfaces and broader brand expression.
- `illustration-guide` constrains when and how illustrations appear.
- `font-awesome-7` is the approved icon source for utility and status icons.
- `sources/source-coverage.json` records which Figma sources are foundation authorities versus supporting guideline sources.
- `sources/figma-mcp-capture-2026-04-25.json` records the latest exact Figma MCP extraction used by this package.

## Source Coverage Rules

- Captured sources may be used as implementation rules.
- Partially captured sources may be used only for the exact variables, notes, and component observations present in the local snapshot.
- `brand-asset` node `163:3320` wins for current color and foundation tokens.
- `common-design-system-detail` node `3493:278` is useful for behavior and wording rules, but its older blue or black primary button values must not override the Brand Asset green primary.
- The current `common-design-system-detail` capture covers the full metadata subtree of the linked page/canvas node `3493:278`, including 1,459 metadata nodes and the top-level frames/sections for writing, data, devices, UI guidelines, information architecture, design system, and guideline components.
- Do not claim the entire Figma file is covered until every page or file page ID has been captured.
- If a supporting guideline source conflicts with the Brand Asset color tokens, keep the Brand Asset values and preserve the guideline only as behavioral guidance.

## Visual Principles

1. Favor clean structure over decoration.
2. Use one dominant action per section.
3. Let spacing, typography, and contrast carry hierarchy before adding extra chrome.
4. Keep neutral surfaces quiet and let brand color show up with intent.
5. Reserve the CTA gradient for the moments that truly need emotional or commercial emphasis.
6. Preserve consistency across app and web, but allow denser operational layouts to stay calmer than promotional surfaces.

## Color Behavior

- `color.primary` is the Fants brand green and should be treated as the default branded accent.
- `color.primaryStrong` is for links, stronger green emphasis, and active states that need more contrast than the base mint.
- `color.primarySoft` is the green-tinted surface for badges, positive highlights, and supportive empty-state areas.
- `color.primary` is also the default primary button fill. Do not use blue primary buttons.
- `color.ctaFrom` and `color.ctaTo` are reserved for the dedicated CTA gradient, not for general-purpose fills or standard primary buttons.
- `color.surface`, `color.surfaceSubtle`, and `color.surfaceMuted` are the default backgrounds for cards, tables, and surrounding layout shells.
- `color.text` is the main reading color, `color.textMuted` is secondary copy, and `color.textTertiary` is low-emphasis metadata or helper text.
- `color.border` is the default divider, `color.borderStrong` is for stronger card or panel separation, and `color.borderActive` is the focus or active border.
- `color.stateHover`, `color.stateHoverBrand`, and `color.stateActiveBrand` define neutral and green hover/active fills and should be used instead of improvising new state colors.
- `color.overlayDark` remains the modal overlay tone unless a component-specific source defines another overlay.

## Typography Rules

- `typography.pc.*` is the desktop foundation and `typography.sp.*` is the mobile foundation.
- Use `typography.pc.title.h3` for modal titles, page headers, standard web section titles, and empty-state headings.
- Use `typography.pc.body.base` for body copy in forms, tables, cards, and dialog descriptions.
- Use `typography.pc.body.medium` when a tighter desktop support style is needed without dropping into caption size.
- Use `typography.pc.ui.ctaSmall` or `typography.pc.ui.ctaLarge` for buttons and prominent UI labels.
- Use `typography.pc.ui.caption` and `typography.sp.ui.caption` only for helper text, chips, and low-emphasis annotations.
- On mobile, prefer `typography.sp.title.h3` and `typography.sp.body.base` as the default pair before introducing larger scales.
- Avoid using more than three text sizes in the same surface.

## Layout Rules

- `spacing.4` is the standard and most frequently used padding or gap token.
- `spacing.2` is for tight badge padding and closely related inline elements.
- `spacing.3` is for label-value pairs inside cards and compact control groups.
- `spacing.6` is the recommended internal card padding, while `spacing.8` is the roomy card variant.
- `spacing.16` is the default desktop section vertical padding and `spacing.20` is the default desktop horizontal padding.
- Use `spacing.16` and `spacing.20` for large desktop sections before inventing larger spacing.
- `radius.sm` is for buttons and inputs, `radius.lg` is for standard cards, `radius.xl` is for oversized mocks or hero surfaces, and `radius.full` is for badges and avatars.
- `shadow.sm` is for cards and tables, `shadow.md` is for modals and form cards, `shadow.lg` is for large mockups only, and `shadow.cta` is reserved for CTA buttons.

## Component Rules

### Buttons

- Primary buttons represent the single most important action in a local region.
- Primary buttons use `color.primary` with `color.text`; hover or active emphasis may use `color.primaryStrong`.
- Secondary buttons support adjacent actions without competing with the primary path.
- Tertiary or ghost buttons are appropriate for dismissive or less frequent actions.
- Use the CTA gradient and `shadow.cta` only for the most important conversion or progression action in that region.
- Use neutral fills and borders for secondary buttons before reaching for more color.
- When two buttons are placed horizontally, place Secondary on the left and Primary on the right.
- Use noun or nominal action labels for object-specific actions such as `保存`, `削除`, and `送信`; use verb labels such as `投票する` or `購入する` when the task begins before an object is selected.
- S size buttons have no minimum width. M size buttons use a 106px minimum width.
- Destructive actions should be visually distinct and should generally use confirmation flows.

### Cards

- Cards group related information and actions.
- Cards should have a clear title, optional supporting text, and enough spacing for scanability.
- Standard cards should prefer `radius.lg`, `shadow.sm`, `spacing.6` padding, and `spacing.3` internal gaps.
- Do not stack too many competing actions inside a single card.

### Page Headers

- Web page headers may appear with or without breadcrumbs depending on hierarchy depth.
- Titles should stay on the 24px heading scale and not borrow dense utility typography.
- Keep the header visually open so it sets the rhythm for the content below.

### Icons

- Use Font Awesome 7 as the default icon source unless a branded custom icon already exists in Figma.
- Prefer the documented packs: `brands`, `7 free`, and `7 pro`.
- In operational views, icons should clarify state or action, not add decoration.
- Standalone icon buttons must preserve accessible names and touch targets.
- For duotone icons, follow the `#` and `##` icon-name suffix convention captured from the source file.
- Use icon-only buttons only when the action is instantly recognizable. If the action is ambiguous, pair the icon with text.

### Inputs

- Inputs should always have an external label.
- Helper text should appear only when it meaningfully reduces user error.
- Validation feedback should be specific and placed close to the field.
- Inputs should use `radius.sm`, neutral borders, and `color.borderActive` on focus.
- Use Input for short single-line text and TextArea for multiline text.
- Validate required fields on save or submit in most cases, and place the error directly below the field.
- Form help text uses no final Japanese period when it is one sentence; two or more sentences use normal punctuation.
- Select menus scroll when there are five or more options. Multi-select menus stay open after each selection.
- Use `該当する候補がありません` for empty Select results and `再度お試しください` for network retry prompts.

### Tables

- Tables are for dense comparison and repeated scanning.
- Use muted headers and strong row alignment before adding heavy visual chrome.
- Keep row actions predictable and grouped to the right when possible.
- When a table is elevated as a surface, prefer `shadow.sm` over thicker borders.
- Use tables for column comparison. If the user primarily reads row-by-row, use a list instead.
- Default dense tables show 20 rows with pagination centered below the table.
- Show pagination only when two or more pages exist, and always expose first and last page access.
- Use horizontal scroll when columns exceed the viewport. Avoid vertical table scroll unless necessary.

### Modals

- Modals are for disruptive or confirmation-heavy flows only.
- Keep the main action and dismissal action visually distinct.
- If the task can be completed inline, prefer an embedded surface over a modal.
- Use `shadow.md` for true modal or form-card elevation.
- Modal titles and body text are left-aligned on PC and mobile, except announcement-like medium modals where centered text is intentional.
- Do not rely on an X icon as the primary close path. Prefer explicit `閉じる` or `キャンセル` buttons.
- Background click may close only when there are no edits, mandatory choices, or decisions. It must not close delete, warning, required-choice, or unsaved-edit flows.
- If modal content scrolls, keep the button area fixed and scroll only the content area.

### Empty States

- Empty states should explain what is missing, why it matters, and what to do next.
- Illustrations belong here more often than in data-dense operational screens.
- Keep empty states warm and supportive, but never playful enough to undermine trust.

### Common UI Behavior

- Chips are for selection, toggle, and filter state changes. If an element only displays information, use Label instead.
- Switch is for immediate ON/OFF setting changes.
- Breadcrumbs appear only for hierarchy level two or deeper, or when parent navigation is useful. Hide them on top-level pages.
- Links are for navigation or information reference. Do not use links for main actions such as save or delete.
- External links use a trailing top-right arrow icon.
- Spinner is for waiting on data or process completion. Skeleton is for content loading. ProgressBar is for explicit process progress.
- Alerts communicate page-specific element or state information. Toasts are temporary feedback. Dialogs are for user decisions.
- Toast duration should be about 4 seconds for one line, 6-7 seconds for two lines, and 8 seconds for longer messages. Avoid covering the main action area.
- Overlays focus attention and block background interaction. Standard modal overlay is `#000000` at 40%; stacked overlay is `#000000` at 20%.
- Banners communicate important screen-wide information and need explicit close controls. If multiple banners compete, use only the highest priority in this order: Error, Warning, Info, Success, Neutral.
- Labels display status, attributes, information, or segments. They do not hover or click; use Chips for clickable alternatives.
- ToggleButton is for related same-screen filtering choices, always keeps one option selected, and works best with 2-5 short noun labels. Use Tabs for page or major section switching.
- Radius follows scale by role: small UI uses small radii, medium containers use medium radii, modals and sheets use larger radii, and circular UI uses full radius.

### Writing And Feedback

- Success messages state what happened, briefly. Next actions are optional.
- Error messages state cause and recovery hint without blaming the user.
- Caution messages state the result first, and clearly call out irreversible consequences.
- Unsaved-leave, delete confirmation, permission restriction, and completion guidance should use the documented Dialog patterns.

### Information Architecture

- Define operational states such as unsent/sent, unread/read, public/private, manual/automatic, and ON/OFF with a state table before implementing UI.
- For each state, document display text, available actions, color role, and wording.
- When adding a new common component, first clarify the use case, agree on the common need, create the component, review it, and only then publish it as shared design-system behavior.

## Illustration Rules

- Use illustrations for onboarding, empty states, and cover-like editorial moments.
- Do not place illustrations inside tables, compact forms, or alert dialogs.
- Illustration colors should harmonize with `color.primarySoft`, `color.primary`, and `color.ctaTo` before introducing new hues.
- Prefer bold geometric silhouettes, layered circles, and simplified grouped vectors over highly detailed scenes.

## App And Web Relationship

- `brand-asset` defines the shared foundation layer across app and web.
- `app-component` patterns take priority for dashboards, settings, tables, CRUD flows, and operator tooling.
- `web-component` patterns take priority for marketing, landing pages, recruitment pages, and external informational content.
- When an AI must choose between them, it should borrow structure from the relevant source and keep shared colors, typography, spacing, radius, and shadows aligned with the brand asset.

## AI Generation Rules

- Always start by reading the token files before producing UI code.
- Read `get_design_sources` early when the task asks whether a surface is app-like, web-like, or illustration-led.
- Read `get_source_coverage` before citing Figma provenance, resolving source conflicts, or claiming a rule came from a specific Figma node.
- Read the brand tokens before inventing any new color, gradient, radius, or shadow treatment.
- Prefer existing component patterns over inventing new primitives.
- Use token names in comments or mapping code when transforming tokens to CSS variables.
- If a requested UI conflicts with these rules, keep the structure but restyle it to match this design system.
- Never fill a missing design-system value from memory, screenshots, or visual similarity when the relevant Figma source has not been captured by Figma MCP.
