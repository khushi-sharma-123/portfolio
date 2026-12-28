# Phase 1 — Software Requirements Specification

**Project:** Khushi Sharma — Cosmic Developer Portfolio  
**Version:** 1.0 (Draft for review)  
**Status:** Phase 1 specification

## 1. Purpose

Create a professional personal developer portfolio that communicates Khushi Sharma's full-stack development capabilities, project work, internship experience, education, and achievements. The portfolio should demonstrate creativity through a polished 3D experience without compromising readability, performance, accessibility, or recruiter usability.

## 2. Goals

1. Establish a clear professional identity as a Computer Science undergraduate and full-stack web developer.
2. Help recruiters quickly understand skills, experience, and project contributions.
3. Showcase technical creativity through a 3D cosmic environment.
4. Provide direct access to the resume, GitHub, LinkedIn, and contact channel.
5. Work reliably across desktop, tablet, and mobile devices.

## 3. Target users

- Recruiters and hiring managers reviewing internship candidates.
- Developers evaluating technical projects and implementation choices.
- General visitors interested in Khushi's work.

## 4. Scope

### 4.1 In scope

- Dark cosmic visual identity and 3D astronaut hero.
- Responsive single-page portfolio with eight main sections.
- About, skills, projects, experience, achievements, education, and contact content.
- Project details and verified external links.
- Resume download.
- Contact form with validation and delivery feedback.
- SEO metadata, accessibility, performance optimization, and deployment readiness.
- Graceful fallbacks for unavailable WebGL or 3D assets.

### 4.2 Out of scope for initial release

- Recruiter accounts or authentication.
- Admin dashboard or CMS.
- Database-backed visitor analytics.
- AI chatbot.
- Social or multiplayer functionality.
- Unverified project metrics, testimonials, or claims.

## 5. Information architecture

1. **Hero:** name, role, short introduction, astronaut, Explore Projects, Download Resume.
2. **About:** professional summary, interests, strengths, and current development focus.
3. **Skills:** categorized technologies with descriptions; no invented proficiency percentages.
4. **Projects:** project cards and detailed case studies.
5. **Experience:** internships and responsibilities.
6. **Achievements:** hackathon placement, training, and certifications.
7. **Education:** degree, institution, and expected graduation.
8. **Contact:** verified contact methods and validated contact form.

Persistent navigation should provide clear section anchors and quick access to resume/contact actions.

## 6. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | Display the owner's name, role, introduction, and primary calls to action. |
| FR-02 | Render an interactive 3D astronaut hero scene. |
| FR-03 | Provide navigation to all primary sections and indicate the active section. |
| FR-04 | Group skills by category and provide readable descriptions. |
| FR-05 | Display projects with details and verified repository/demo links. |
| FR-06 | Clearly distinguish completed, in-progress, and validation-required projects. |
| FR-07 | Present experience, education, and achievements accurately. |
| FR-08 | Provide a downloadable, approved resume file. |
| FR-09 | Provide verified GitHub, LinkedIn, and email links. |
| FR-10 | Validate contact-form fields before submission. |
| FR-11 | Show contact-form loading, success, and failure states. |
| FR-12 | Support keyboard navigation and accessible controls. |
| FR-13 | Keep portfolio content usable when WebGL is unavailable. |
| FR-14 | Respect the user's reduced-motion preference. |

## 7. Non-functional requirements

- **Performance:** prioritize content and lightweight assets; lazy-load nonessential 3D and media.
- **Responsive design:** support mobile, tablet, laptop, and desktop.
- **Accessibility:** semantic HTML, keyboard access, visible focus, contrast, meaningful labels, and reduced motion.
- **Reliability:** 3D or contact failures must not break the rest of the site.
- **Security:** protect service credentials, validate input server-side, and rate-limit contact submissions.
- **SEO:** meaningful title, description, social preview metadata, and semantic content.
- **Maintainability:** reusable components, structured content data, and documented setup.
- **Compatibility:** test current Chrome, Edge, Firefox, and Safari where available.

## 8. Content inventory

### Profile

- Name: Khushi Sharma
- Role: Computer Science Undergraduate | Full-Stack Web Developer
- Location: Jaipur, Rajasthan, India
- Education: B.Tech Computer Science and Engineering, JECRC; expected 2028.
- Resume email as printed: `khushisharna.1705@gmail.com` — verify before publication.
- Phone as printed: `+91 63673 01077` — confirm whether to publish publicly.

### Skills

- Languages: HTML5, CSS3, JavaScript, Python.
- Frontend: React.js, Tailwind CSS, responsive design.
- Backend: Node.js, Express.js, REST APIs.
- Database: MongoDB, Mongoose.
- Authentication/security: JWT, cookies, RBAC.
- Tools: Git, GitHub, Postman, VS Code, ImageKit.
- Additional: RAG, vector databases, LLM APIs, LangGraph, CrewAI, Google Cloud Platform.

### Projects

1. **Music Streaming Platform** — React, Node.js, Express, MongoDB, JWT, ImageKit. Authentication, RBAC, REST APIs, album creation, song upload/playback, cloud media storage, responsive UI.
2. **Job Track Management System** — tracks company, role, application source, and status; developed during Helpful Insight internship.
3. **AI Agent Deployment Hub** — in progress; guided AI-agent deployment workflow and troubleshooting support.
4. **Krikbuzz Live** — include with a transparent status. Verify repository, current deployment, screenshots, and feature behaviour. The live broadcast scoring flow has a known admin-login dependency and must not be represented as fully working until verified.

### Experience

- Full Stack Developer Intern, Helpful Insight, Jaipur — two months; worked on frontend and backend of Job Track Management System.
- Frontend Developer Intern, CodeSoft, remote, 2025 — one month; responsive HTML/CSS/JavaScript interfaces.

### Achievements and activities

- Top 3, JTechatrix Hackathon.
- DSA learning/certificate through Simplilearn SkillUp.
- Microsoft Training Program — in progress.
- ACM-W Student Chapter member.
- Head of Graphic Team, Social Club.

## 9. Key user journeys

### Recruiter

Open site → understand profile → explore projects → inspect experience → download resume → contact.

### Technical visitor

Open site → explore visual scene → inspect skills → review project technologies and features → open GitHub/demo.

### Contact

Open contact section → enter details → client and server validation → submit → success confirmation or actionable error with retry.

## 10. Error and recovery behaviour

- Astronaut model load failure: render static visual fallback.
- WebGL unavailable: show the non-3D hero and retain all content.
- Slow network: render text and navigation first; defer large assets.
- Low-powered mobile device: reduce scene complexity and animation.
- Contact failure: preserve entered message and allow safe retry.
- Invalid form input: show field-level explanations.
- Missing resume: avoid a broken link and show a clear fallback.
- Unavailable project link: hide it or mark it unavailable until repaired.

## 11. Acceptance criteria

- All eight sections render and are navigable.
- Every project description and status is factually verified.
- Resume and external links work.
- Contact validation and success/failure states are tested.
- The site remains usable without WebGL.
- Keyboard navigation and reduced-motion behaviour are tested.
- Responsive layouts are checked on representative screen sizes.
- No secrets or private credentials are present in client-side code.
- Performance and accessibility targets are measured before release.

## 12. Open decisions

- Confirm resume email spelling and whether phone number should be public.
- Provide the correct LinkedIn profile URL.
- Confirm project repository/demo URLs and media.
- Verify Krikbuzz Live's public feature status.
- Approve final astronaut model and asset licensing during Phase 2.

