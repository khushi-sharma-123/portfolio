# Phase 1 — Design and Technical Specification

**Project:** Khushi Sharma — Cosmic Developer Portfolio  
**Version:** 1.0 (Draft for review)

## 1. Creative direction

- **Concept:** Cosmic Developer Universe.
- **Hero object:** 3D astronaut.
- **Theme:** dark only for the initial release.
- **Experience:** hybrid — immersive visuals supported by conventional, recruiter-friendly navigation.
- **Implementation:** custom build from scratch; reference repositories are inspiration only.

## 2. Visual language

### Palette

| Role | Direction |
|---|---|
| Main background | Deep navy / near-black, suggested #070B18 |
| Secondary surface | Dark blue, suggested #10172A |
| Primary accent | Electric purple |
| Secondary accent | Cyan blue |
| Main text | Soft white |
| Secondary text | Muted blue-grey |
| Borders | Subtle blue-purple |
| Cards | Restrained translucent dark surfaces |

### Typography and composition

Use a modern geometric sans-serif with strong heading hierarchy and readable body text. Keep layouts spacious. Use subtle glow and glass effects selectively. Avoid excessive particle density, visual noise, and long animations that delay access to content.

## 3. Hero specification

### Desktop

- Left column: Khushi Sharma, role, concise introduction, Explore My Work, Download Resume.
- Right column: astronaut in a controlled cosmic scene.
- Background: deep space, subtle nebula, restrained stars.
- Motion: gentle floating and subtle pointer-responsive camera movement.
- Navigation: persistent top navigation with section anchors.

### Mobile

- Stack text and visual vertically.
- Reduce or disable expensive effects based on device capability.
- Keep primary actions visible without requiring 3D interaction.
- Ensure text contrast and tap targets remain comfortable.

## 4. Section design

1. **Hero:** clear professional identity and primary actions.
2. **About:** concise summary and development interests.
3. **Skills:** grouped skill cards; descriptions rather than fabricated percentages.
4. **Projects:** visual cards with project title, summary, status, stack, contribution, and links.
5. **Experience:** readable timeline with role, organization, duration, and responsibilities.
6. **Achievements:** hackathon result, training, certification, and leadership.
7. **Education:** degree, college, and expected completion.
8. **Contact:** direct email/social links and validated form.

## 5. Project card and detail template

Each project should support:
- Title and accurate status.
- Problem/context and purpose.
- Features actually implemented.
- Technology stack.
- Khushi's individual contribution.
- Screenshots or demo video.
- Verified GitHub and live-demo links.
- Known limitations where relevant.

Initial project list:
- Music Streaming Platform.
- Job Track Management System.
- AI Agent Deployment Hub (in progress).
- Krikbuzz Live (status and public functionality to be verified; disclose known admin-login dependency for live broadcast scoring until resolved).

## 6. Interaction design

- Navigation scrolls to semantic section anchors and communicates active section.
- Project cards open a detail panel or dedicated detail view.
- Skills can reveal short descriptions and related technologies.
- Astronaut motion is decorative and never required to access information.
- Buttons have visible hover, focus, active, loading, disabled, success, and error states where applicable.
- Contact submission must not silently fail.
- Honour `prefers-reduced-motion`.

## 7. Technical architecture

### Selected stack

- React + TypeScript + Vite.
- Tailwind CSS.
- Three.js + React Three Fiber + Drei.
- GSAP and Framer Motion, used selectively with clear ownership of animation responsibilities.
- Lucide React icons.
- React Helmet Async for metadata if required by the final routing/SEO approach.
- Secure email delivery service/API for the contact form.

Do not add a database for static portfolio content. Store portfolio content in typed data modules initially. Introduce a backend only if required by the selected contact delivery provider or future functionality.

### Proposed folder structure

```text
portfolio/
├── public/
│   ├── models/
│   ├── textures/
│   ├── images/
│   └── resume/
├── src/
│   ├── components/
│   │   ├── navigation/
│   │   ├── layout/
│   │   └── ui/
│   ├── sections/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Skills/
│   │   ├── Projects/
│   │   ├── Experience/
│   │   ├── Achievements/
│   │   ├── Education/
│   │   └── Contact/
│   ├── three/
│   │   ├── scenes/
│   │   ├── models/
│   │   ├── materials/
│   │   └── animations/
│   ├── data/
│   ├── hooks/
│   ├── assets/
│   ├── styles/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── docs/
├── package.json
└── vite.config.ts
```

## 8. Performance and accessibility strategy

- Prioritize first contentful rendering; lazy-load the 3D scene and noncritical media.
- Compress astronaut GLB/GLTF and textures.
- Limit lights, shadows, draw calls, and particle count.
- Provide a static fallback if WebGL or asset loading fails.
- Reduce scene complexity on mobile and low-powered devices.
- Respect reduced-motion preferences.
- Use semantic HTML, keyboard support, focus indicators, descriptive labels, and sufficient contrast.
- Measure performance with Lighthouse and real-device checks; do not claim a score until measured.

## 9. Contact and security design

- Keep provider credentials out of client-side source.
- Validate all fields on client and server.
- Add rate limiting and spam protection appropriate to the chosen service.
- Show sending, success, and failure states.
- Preserve the message on failure and allow a safe retry.
- Do not expose private contact details unless the owner approves publication.

## 10. Testing plan

- Unit/component tests for critical UI and validation.
- Integration test for contact delivery.
- Manual browser testing on Chrome, Edge, Firefox, and Safari where available.
- Responsive checks for mobile, tablet, and desktop.
- Keyboard-only and reduced-motion checks.
- WebGL-disabled and 3D-asset-failure checks.
- Lighthouse performance/accessibility/SEO checks.
- Verify every external project, resume, and social link before deployment.

## 11. Delivery phases

1. Phase 1: requirements and design specification.
2. Phase 2: detailed UI/UX and 3D astronaut asset preparation.
3. Phase 3: frontend foundation and responsive layout.
4. Phase 4: 3D scene and animation.
5. Phase 5: content, projects, resume, and contact functionality.
6. Phase 6: testing, optimization, and deployment.

## 12. Phase 1 sign-off checklist

- [ ] Requirements and scope approved.
- [ ] All eight sections approved.
- [ ] Project content and statuses verified.
- [ ] Contact details and resume confirmed.
- [ ] Visual direction and hero layout approved.
- [ ] Technical stack approved.
- [ ] Error/fallback behaviour approved.
- [ ] Phase 2 tasks agreed.
