# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

## Primary platform: iPhone

- Vala is an iPhone-first mobile application. Every screen and interaction must look and work correctly on iPhone.
- Follow Apple Human Interface Guidelines and prefer native iOS navigation, controls, gestures, typography, spacing, and interaction patterns.
- Always account for iPhone safe areas, the Dynamic Island/notch, the home indicator, the software keyboard, and different iPhone screen sizes.
- Support Dynamic Type, dark mode, and iOS accessibility features unless a task explicitly requires otherwise.
- Verify UI changes on an iPhone-sized target. Android and web support are secondary and must not weaken the iPhone experience.

## Vala visual style

- Use the shared tokens from `src/theme/`; do not duplicate brand colors or font-family strings inside components.
- Primary/brand color: `#DB630A`.
- Text color: `#171411`.
- Main background: `#F4F0E8`.
- Surface/card/modal background: `#FFFFFF`.
- Use DM Serif Display for headings, at its regular weight.
- Use Inter for body copy, controls, buttons, links, and other UI text.
- Keep the app's visual language warm, restrained, and native to iPhone. Do not introduce additional brand colors without an explicit design requirement.
