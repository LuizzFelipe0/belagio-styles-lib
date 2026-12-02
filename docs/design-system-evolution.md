# Design system evolution

## Baseline and consumer audit

The local working tree began clean at `5a76d3a` on `feature/react-native-mobile`. Its source tree matches the current remote `development` tree; the remote adds one merge commit. The local `main` and `development` refs are older (`0484b7a`). Before changes, 58 Web tests, 15 React Native tests, typecheck and build passed.

The library separates shared tokens/types, Web components and React Native components. Root exports resolve to Web; `/mobile` is independent. Web styling is mostly inline CSS with semantic color variables; native components use `MobileThemeProvider`. Disk-Ressurect was inspected read-only. Its global style file overrides library buttons, cards and controls with `!important`. `ActionButton` duplicates native button forwarding; `DiskAuditOverlay` owns backdrop interaction and selects the library's internal dialog DOM. `WorkflowSteps` owns routing and availability; only the step presentation is potentially reusable. `CheckboxMultiSelect` owns select-all interaction and per-option callbacks. `RecoveryStatusPanel` uses Card and Progress but retains domain progress rules. Its recovery tree, IPC, routing, disk selection and status interpretation remain application responsibilities.

The implementation sequence is theme/contracts, forms/feedback, navigation/overlays, generic compositions, and consumer validation. Tree virtualization remains an assessment rather than an extraction.

## Theme and component contracts review

**Intent.** Allow consumer branding and accessible composition through public contracts while keeping existing defaults and platform entry points.

**Before.** Button discarded most native attributes and handlers; Dialog backdrop behavior required an external shell; Card handled Enter but not Space; action foreground and control focus colors were fixed. The default success button used white text on green, yielding roughly 2.06:1 contrast.

**After.** Semantic CSS variables and native theme colors cover action foregrounds, controls, focus, surfaces and overlays. Button forwards native props and refs and exposes secondary/loading/icon/width capabilities. Dialog exposes typed region styles and controlled dismissal, focus and sizing; native Dialog has corresponding semantic options. Card has action slots outside its clickable region, native/ARIA attributes and Space activation. The preview includes a scoped custom theme.

**Alternatives.** A mandatory theme provider would duplicate CSS variable behavior on Web. A generic overlay framework would add unnecessary lifecycle complexity for the current Dialog alone. A native `<button>` around arbitrary Card content would make nested interactive descendants invalid. The chosen Card structure keeps action slots as siblings of its clickable region; consumers must keep any other interactive children out of that region.

**Independent review.** The initial review requested changes for inline-region overrides, nested Card controls, modal focus restoration, success contrast and fixed Input/Select states. A second pass found an effect dependency that could reorder nested dialogs when Escape policy changed. These findings were corrected before approval. Region customization is now a typed `styles` map, action controls are siblings, and topmost-only cleanup guards focus restoration. Stack registration depends on `open`; current dismissal policy is read through a ref. Input/Select focus and disabled colors use semantic tokens.

**Validation.** Focus, backdrop, nested action, native prop forwarding and contrast cases have regression tests. The final Phase 1 run passed 67 Web and 16 React Native tests, typecheck and build. Automated tests and build do not establish full WCAG compliance, visual quality in a real browser or native runtime behavior. A visual and device smoke test is required before publication.

**Decision.** Approve with follow-up for browser and device validation. No new production dependency or breaking prop rename was introduced. Existing consumers can adopt the additions incrementally.

## Forms and feedback review

**Intent.** Replace duplicated checkbox and bulk-selection presentation, represent uncertain progress honestly, and preserve native form/accessibility behavior.

**Implementation.** The independent Checkbox uses native input/Pressable primitives. DropdownCheckbox reuses it and operates in one update over enabled options; it preserves selected values that are disabled or absent from the current option list. Progress removes the misleading minimum fill, adds compact/unknown states and keeps its existing determinate default size. EmptyState accepts consumer ARIA attributes, FormField preserves child IDs and localizes required text, and Input/Select generate IDs for internal labels.

**Review findings and corrections.** Review requested changes for unnamed native custom labels, unassociated descriptions, loss of Web indeterminate DOM state after a click, fabricated values for invalid totals, and clearing off-page selected values. The native Checkbox type now requires an accessible label for custom content and composes a textual hint; Web Checkbox reasserts indeterminate state after change. Invalid/nonfinite progress is indeterminate, and bulk clear preserves off-page selections. This changes the old invalid-progress fallback from a reported 0% to an unknown state intentionally.

**Validation and decision.** The corrected suite passed 74 Web and 19 native component tests plus typecheck. Build and visual/device checks remain to be repeated at final validation. Approve with follow-up for browser/device interaction and color review. No new production dependency was added.

## Navigation and overlays review

**Intent.** Allow controlled step navigation while leaving routing and eligibility rules in the application; provide a transient lateral filter overlay without conflating it with persistent Sidebar navigation.

**Implementation.** Stepper keeps its informational output when `onStepChange` is absent. Optional interactive buttons/Pressables use per-step disabled state and native keyboard/touch activation. Drawer composes Dialog's focus trap, Escape handling and backdrop dismissal; its Web and native adapters only change placement and sizing. No routing, gesture or animation dependency was added.

**Alternatives.** A second overlay implementation would duplicate focus and cleanup logic. A general overlay framework is unnecessary with two use cases. The `step.disabled` model lets the consumer map its own highest-available-step rule without storing business progression in Belagio.

**Review findings and corrections.** The independent review caught a completed-step marker regression (`✓` changed to `V`) and a Web Drawer `maxHeight` prop that was accepted but ignored. The marker is restored with a default-mode regression test; Drawer omits the incompatible height prop because the panel intentionally spans the viewport.

**Validation and decision.** Interaction and disabled-step tests cover the controlled contract; Drawer tests cover placement and backdrop/content distinction. Approve with follow-up for visual/browser and native device checks.
