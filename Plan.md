# Development Plan

## 1. Purpose

This document defines the implementation roadmap for the portfolio website.

It serves two purposes:

1. **Development guide for coding agents:** Defines what to implement, in what order, and how to verify each stage.
2. **Progress tracker for the project owner:** Provides a clear overview of completed tasks, current progress, and upcoming work.

All implementation must follow this plan unless the project owner explicitly changes the scope or priorities.

---

## 2. How to Use This Plan

### Task Status

Use the following status indicators:

- `[ ]` Not started
- `[~]` In progress
- `[x]` Completed
- `[!]` Blocked or requires a decision

### Rules for Coding Agents

1. Work sequentially. Do not skip phases.
2. Only work on the current active phase unless explicitly instructed otherwise.
3. Complete dependencies before starting tasks that rely on them.
4. Update this document whenever a task or phase changes status.
5. Never mark a task as completed without verifying its functionality.
6. If a task cannot be completed, explain why and mark it as blocked.
7. Do not silently change project scope or introduce additional features.
8. Report completed work, verification results, and remaining issues after each implementation session.

### Required Workflow

For every task:

1. **Inspect** — Examine the existing code and relevant documentation.
2. **Analyze** — Identify dependencies, potential issues, and implementation requirements.
3. **Plan** — Determine the smallest reasonable implementation approach.
4. **Implement** — Make the required changes.
5. **Verify** — Test the implementation and check for regressions.
6. **Update** — Update this plan and report the results.

---

## 3. Development Overview

The project is divided into four main development sections.

| Section | Objective | Priority |
|---|---|---|
| 1. Fully Working Homepage | Build the complete public-facing website | First |
| 2. Auth System and Login Page | Implement secure administrator authentication | Second |
| 3. CMS System | Build content management functionality | Third |
| 4. CMS for Homepage System | Build homepage content and layout management | Fourth |

### Current Project Status

- **Active section:** Section 1 — Fully Working Homepage [~]
- **Completed sections:** Section 0: Project Foundation [x]
- **Overall status:** In progress ([~])
- **Current task:** Tech Stack restyle on `feat/homepage-redesign`; remaining Section 1 tasks: 1.5, 1.7, 1.8, 1.12, 1.13

---

# 0. Project Foundation

Prepare the development environment and project structure before implementing the actual website.

### 0.1 Documentation Review

- [x] Read `PRD.md` and understand all confirmed requirements.
- [x] Read `Architecture.md` and understand the proposed architecture.
- [x] Read `AGENTS.md` and follow all coding and design restrictions.
- [x] Read this `Plan.md` and identify the active phase.
- [x] Identify any conflicts or unresolved decisions between the documents.
- [x] Ask for clarification when a decision materially affects implementation.

### 0.2 Reference and Existing Code Inspection

- [ ] Inspect all existing project files and assets.
- [ ] Inspect any existing CodePen implementation, if provided.
- [ ] Identify reusable HTML, CSS, JavaScript, images, and design references.
- [ ] Identify which parts need to be adapted to Next.js.
- [ ] Preserve existing design decisions where possible instead of recreating them unnecessarily.

**Important:** If an existing CodePen implementation is provided, treat it as a design and interaction reference. Do not rebuild the design from scratch without first understanding the original implementation.

### 0.3 Development Environment

- [ ] Initialize the Next.js project if it does not already exist.
- [ ] Configure TypeScript.
- [ ] Configure Next.js App Router.
- [ ] Configure CSS Modules.
- [ ] Establish the global CSS and design token structure.
- [ ] Configure ESLint and basic code quality checks.
- [ ] Configure Git and the repository structure.
- [ ] Create and configure `.env.example`.
- [ ] Verify that the project runs locally.

### Completion Criteria

- The project runs successfully.
- The required development tools are configured.
- The project structure follows `Architecture.md`.
- Existing assets and code have been inspected.
- No unnecessary dependencies have been introduced.

---

# 1. Fully Working Homepage

**Objective:** Build the complete public-facing website before implementing authentication or CMS functionality.

The website should be functional and visually consistent with the approved design.

During this section, content may use static data or local mock data. Do not introduce unnecessary Appwrite dependencies just to display content.

## 1.1 Application Foundation

- [x] Establish the root layout.
- [x] Configure global styles and CSS variables.
- [x] Implement the shared typography system.
- [x] Implement the approved color palette.
- [x] Establish responsive breakpoints.
- [x] Implement shared public layout components.
- [x] Establish consistent page metadata and document titles.

## 1.2 Public Navigation

- [x] Implement the public navbar.
- [x] Add navigation links: Home, Blogs, and Contact.
- [x] Implement responsive navigation behavior.
- [x] Implement active navigation states where appropriate.
- [x] Verify navigation between public pages.

## 1.3 Homepage — Hero

- [x] Implement the hero section.
- [x] Implement the primary introduction typography.
- [x] Ensure the main "Arya" text has no surrounding container.
- [x] Implement the periodic typeface transition for "Arya".
- [x] Support smooth transitions without layout shifts.
- [x] Respect `prefers-reduced-motion`.
- [x] Implement the secondary "Get to know me" link.
- [x] Link the secondary text to the About section.

### Floating Project Objects

- [x] Implement floating project preview objects.
- [x] Use actual project data where available.
- [x] Implement independent, slow movement for each object.
- [x] Apply subtle blur to background objects.
- [x] Remove blur when an object is hovered or actively interacted with.
- [x] Implement pointer-based dragging.
- [x] Implement release momentum when dragging ends.
- [x] Apply damping so objects gradually slow down.
- [x] Prevent objects from permanently disappearing outside the viewport.
- [x] Prevent objects from obstructing the navbar and important hero content.
- [x] Ensure the interaction works on supported touch devices.
- [x] Implement responsive behavior for smaller screens.
- [x] Verify performance and avoid unnecessary animation calculations.

**Design restrictions:**

- Do not turn the main hero text into a card.
- Do not introduce an unrelated visual style.
- Do not make the floating objects behave like a carousel.
- Do not use icons.

## 1.4 Homepage — About Me

- [x] Implement the About Me section.
- [x] Add the introduction and personal description.
- [x] Add relevant background or experience information where available.
- [x] Maintain the established visual identity.
- [x] Verify the section's responsive layout.
- [x] Ensure the navbar's About-related navigation works if applicable.

Do not invent personal information. Use placeholders or request content when necessary.

## 1.5 Homepage — Projects

- [ ] Implement the Projects section.
- [ ] Display the initial project collection.
- [ ] Add Animesearch.
- [ ] Add re-type.
- [ ] Add MyQuran.
- [ ] Add SessionSpot.
- [ ] Display relevant project information.
- [ ] Add project links where available.
- [ ] Ensure project presentation is responsive.
- [ ] Reuse project data instead of duplicating it across components.

Do not add a carousel. Follow the approved project presentation design.

## 1.6 Homepage — Tech Stack

- [x] Implement the Tech Stack section.
- [x] Add the Programming Languages category.
- [x] Add the Frameworks category.
- [x] Add the Tools category.
- [x] Display items using straightforward vertical lists.
- [x] Keep the section visually simple and readable.

**Design restrictions:**

- Do not create unnecessary nested containers.
- Do not insert unnecessary line breaks between titles and list content.
- Do not introduce icons.
- Do not turn the section into an elaborate dashboard.

## 1.7 Homepage — Latest from Blog

- [ ] Implement the Latest from Blog section.
- [ ] Display blog preview items using local mock data initially.
- [ ] Define the preview information displayed for each article.
- [ ] Add links to individual blog articles.
- [ ] Add a link to the complete blog listing.
- [ ] Ensure the layout is responsive.

The homepage preview and `/blogs` must eventually use the same content source.

## 1.8 Homepage — Contact Me

- [ ] Implement the Contact Me section.
- [ ] Add the email contact link.
- [ ] Add the GitHub link.
- [ ] Add the Instagram link.
- [ ] Add the LinkedIn link.
- [ ] Verify that all links work.
- [ ] Ensure the section is responsive.

Do not introduce social media icons.

## 1.9 Homepage — Footer

- [ ] Implement the footer.
- [ ] Add the required copyright or ownership information.
- [ ] Add relevant navigation links if necessary.
- [ ] Ensure visual consistency with the rest of the website.

## 1.10 Blog Listing Page

Route: `/blogs`

- [ ] Implement the blog listing page.
- [ ] Display blog entries using local mock data.
- [ ] Implement article thumbnails where available.
- [ ] Display article titles and relevant metadata.
- [ ] Implement links to individual articles.
- [ ] Implement an appropriate empty state.
- [ ] Ensure the page is responsive.

## 1.11 Blog Article Page

Route: `/blogs/[slug]`

- [ ] Implement the dynamic article route.
- [ ] Retrieve the correct article using its slug.
- [ ] Display the article title.
- [ ] Display publication metadata.
- [ ] Display the article thumbnail if available.
- [ ] Implement Markdown rendering.
- [ ] Support headings, paragraphs, lists, links, blockquotes, and code blocks.
- [ ] Implement appropriate typography for long-form content.
- [ ] Handle invalid or nonexistent slugs.
- [ ] Ensure the article page is responsive.

Initially, articles may come from local mock data. The data source will be replaced or connected to Appwrite during Section 3.

## 1.12 Responsive Design and Accessibility

- [ ] Verify desktop layouts.
- [ ] Verify tablet layouts.
- [ ] Verify mobile layouts.
- [ ] Check horizontal overflow.
- [ ] Check typography and spacing at different viewport sizes.
- [ ] Verify keyboard navigation.
- [ ] Verify focus visibility.
- [ ] Add appropriate semantic HTML.
- [ ] Verify accessible labels and interactive controls.
- [ ] Verify reduced-motion behavior.

## 1.13 Section 1 Verification

- [ ] Verify every public route.
- [ ] Verify all navigation links.
- [ ] Verify all project links.
- [ ] Verify all contact links.
- [ ] Verify blog listing and article navigation.
- [ ] Verify floating object interactions.
- [ ] Verify responsive behavior.
- [ ] Run linting and TypeScript checks.
- [ ] Resolve all critical console errors.
- [ ] Check for regressions after the final changes.

### Section 1 Completion Criteria

Section 1 is complete when:

1. The homepage contains all seven required sections in the correct order.
2. The public navbar and footer work correctly.
3. The blog listing and article pages are functional.
4. Floating project objects work as intended.
5. The website is responsive.
6. The approved visual identity is consistently applied.
7. No prohibited design elements, such as icons or an unrequested carousel, have been introduced.
8. All critical errors have been resolved.

**Do not start Section 2 until these criteria are satisfied.**

---

# 2. Auth System and Login Page

**Objective:** Implement secure administrator authentication using Appwrite.

This project has a single administrator. There is no public registration system and no need for multi-user role management.

## 2.1 Appwrite Preparation

- [ ] Create or configure the Appwrite project.
- [ ] Configure the required platform settings.
- [ ] Configure environment variables.
- [ ] Identify the required Appwrite SDKs.
- [ ] Review current official Appwrite authentication documentation.
- [ ] Validate the proposed server-side session integration against the current SDK and API.
- [ ] Document the selected authentication strategy before implementation.

Do not assume an authentication API or session implementation without verifying the current Appwrite documentation.

## 2.2 Authentication Integration

- [ ] Implement centralized Appwrite authentication utilities.
- [ ] Implement the login operation.
- [ ] Implement session handling.
- [ ] Implement secure cookie management where required.
- [ ] Implement logout.
- [ ] Implement server-side authentication verification.
- [ ] Handle expired and invalid sessions.
- [ ] Handle authentication errors.

## 2.3 Login Page

Route: `/login`

- [ ] Implement the login page.
- [ ] Add email input.
- [ ] Add password input.
- [ ] Add form validation.
- [ ] Add loading states.
- [ ] Add authentication error messages.
- [ ] Implement successful login behavior.
- [ ] Redirect authenticated administrators appropriately.
- [ ] Ensure the page is responsive.

No public registration or sign-up page should be implemented.

## 2.4 Admin Route Protection

- [ ] Establish the protected admin layout.
- [ ] Protect `/admin` and all nested admin routes.
- [ ] Verify authentication on the server.
- [ ] Redirect unauthenticated users to `/login`.
- [ ] Prevent authenticated users from accessing login unnecessarily.
- [ ] Implement logout access in the admin interface.
- [ ] Verify direct URL access to protected routes.
- [ ] Ensure authorization does not rely exclusively on client-side checks.

## 2.5 Security Verification

- [ ] Verify that privileged Appwrite credentials never reach the browser.
- [ ] Verify that session cookies use appropriate security settings.
- [ ] Verify unauthorized requests are rejected server-side.
- [ ] Verify logout invalidates the session correctly.
- [ ] Verify expired sessions are handled correctly.
- [ ] Verify that no public registration route exists.
- [ ] Verify that only the intended administrator can access the CMS.

### Section 2 Completion Criteria

- The administrator can log in and log out.
- Protected routes cannot be accessed without authentication.
- Authentication is verified server-side.
- Session handling works correctly.
- No privileged credentials are exposed to the client.
- Authentication errors are handled appropriately.

**Do not start Section 3 until these criteria are satisfied.**

---

# 3. CMS System

**Objective:** Build the general content management system used to manage the website's content.

The CMS should manage content that is displayed on the public website. It should not independently duplicate data already managed elsewhere.

## 3.1 Appwrite Database and Storage

- [ ] Define the required Appwrite database structure.
- [ ] Define the blog collection.
- [ ] Define the projects collection.
- [ ] Define the skills collection.
- [ ] Define the About and experience data structure.
- [ ] Define site settings where necessary.
- [ ] Define collection attributes and indexes.
- [ ] Define document permissions.
- [ ] Configure Appwrite Storage.
- [ ] Define media upload constraints.
- [ ] Verify database and storage permissions.

Before creating collections, review the architecture and avoid unnecessary duplication.

## 3.2 Data Access Layer

- [ ] Implement centralized database utilities.
- [ ] Separate public data retrieval from private admin operations.
- [ ] Implement server-side data access for protected operations.
- [ ] Implement input validation.
- [ ] Implement consistent error handling.
- [ ] Implement appropriate data types.
- [ ] Implement public data retrieval for the homepage and blog pages.

Public pages should only receive content that is intended to be publicly visible.

## 3.3 Admin Dashboard

Route: `/admin`

- [ ] Implement the admin dashboard.
- [ ] Display relevant content statistics where appropriate.
- [ ] Add navigation to the CMS sections.
- [ ] Add clear loading and error states.
- [ ] Add logout functionality.
- [ ] Ensure the dashboard is responsive.

Avoid unnecessary analytics or dashboard features outside the PRD.

## 3.4 Blog Management

Route: `/admin/blogs`

- [ ] Implement the blog management listing.
- [ ] Implement blog creation.
- [ ] Implement blog editing.
- [ ] Implement blog deletion with appropriate confirmation.
- [ ] Implement draft status.
- [ ] Implement publishing.
- [ ] Implement unpublishing.
- [ ] Implement article slug management.
- [ ] Implement thumbnail upload.
- [ ] Implement article metadata management.
- [ ] Implement Markdown editing.
- [ ] Implement Markdown preview.
- [ ] Implement input validation.
- [ ] Implement appropriate empty, loading, and error states.

### Markdown Requirements

- [ ] Support common Markdown syntax.
- [ ] Support code blocks.
- [ ] Support links and images.
- [ ] Sanitize rendered content.
- [ ] Prevent unsafe HTML or script execution.
- [ ] Verify that preview and published rendering are consistent.

## 3.5 Project Management

Route: `/admin/projects`

- [ ] Implement the project listing.
- [ ] Implement project creation.
- [ ] Implement project editing.
- [ ] Implement project deletion.
- [ ] Implement project descriptions.
- [ ] Implement project thumbnail or image management.
- [ ] Implement project links.
- [ ] Implement project visibility or publication status.
- [ ] Ensure existing project records can be reused by the homepage.

## 3.6 Skills Management

Route: `/admin/skills`

- [ ] Implement the skills listing.
- [ ] Implement skill creation.
- [ ] Implement skill editing.
- [ ] Implement skill deletion.
- [ ] Implement skill categorization.
- [ ] Implement display ordering.
- [ ] Ensure categories match the public Tech Stack section.

## 3.7 About and Experience Management

Route: `/admin/about`

- [ ] Implement About content editing.
- [ ] Implement experience management if required by the PRD.
- [ ] Implement relevant content fields.
- [ ] Implement validation.
- [ ] Ensure the public About section uses the managed data.

## 3.8 Site Settings

Route: `/admin/settings`

- [ ] Implement basic site settings management.
- [ ] Manage relevant contact information.
- [ ] Manage public profile links.
- [ ] Manage other explicitly required global settings.
- [ ] Validate settings before saving.
- [ ] Ensure sensitive configuration is not exposed through public settings.

## 3.9 Media Management

- [ ] Implement image upload functionality.
- [ ] Validate file type.
- [ ] Validate file size.
- [ ] Store uploaded files in Appwrite Storage.
- [ ] Implement image preview where appropriate.
- [ ] Handle upload failures.
- [ ] Handle unused media where appropriate.
- [ ] Ensure stored media URLs are handled safely.

## 3.10 Connect CMS to Public Pages

- [ ] Replace local mock blog data with Appwrite data.
- [ ] Replace local mock project data with Appwrite data.
- [ ] Connect the Tech Stack section to managed skills.
- [ ] Connect the About section to managed About content.
- [ ] Connect the Contact section to managed settings where appropriate.
- [ ] Ensure the homepage blog preview uses the same published article source as `/blogs`.
- [ ] Ensure draft or unpublished content is not publicly accessible.
- [ ] Implement appropriate cache invalidation or revalidation after content changes.
- [ ] Verify that CMS updates appear on public pages.

## 3.11 CMS Verification

- [ ] Verify all CRUD operations.
- [ ] Verify publishing and unpublishing.
- [ ] Verify server-side authorization for all mutations.
- [ ] Verify validation and error handling.
- [ ] Verify media uploads.
- [ ] Verify Markdown rendering and sanitization.
- [ ] Verify public/private data separation.
- [ ] Verify cache revalidation.
- [ ] Run linting and TypeScript checks.
- [ ] Test the complete content management workflow.

### Section 3 Completion Criteria

- The administrator can manage all required content.
- Data is stored and retrieved through Appwrite.
- Public pages display the correct managed content.
- Draft content remains private.
- Markdown is rendered safely.
- Media uploads work correctly.
- All CMS mutations are protected server-side.

**Do not start Section 4 until these criteria are satisfied.**

---

# 4. CMS for Homepage System

**Objective:** Build a dedicated system for managing the homepage's configurable content and visual layout.

This is an extension of the existing CMS, not a separate content management system.

## 4.1 Homepage Configuration Structure

- [ ] Define the homepage configuration data structure.
- [ ] Define which homepage elements can be configured.
- [ ] Define the floating project layout configuration.
- [ ] Define desktop layout values.
- [ ] Define mobile layout values where necessary.
- [ ] Define visibility settings.
- [ ] Define sensible default values.
- [ ] Ensure configuration uses structured data rather than arbitrary executable code or raw CSS.

## 4.2 Homepage CMS Interface

Route: `/admin/homepage` or an equivalent route.

- [ ] Implement the homepage management page.
- [ ] Display available homepage configuration options.
- [ ] Implement configuration loading.
- [ ] Implement configuration saving.
- [ ] Implement validation before saving.
- [ ] Implement loading and error states.
- [ ] Ensure the interface is accessible only to the administrator.

## 4.3 Floating Project Layout Editor

- [ ] Display available project records.
- [ ] Allow the administrator to select which projects appear in the hero background.
- [ ] Allow project objects to be positioned visually.
- [ ] Allow horizontal positioning.
- [ ] Allow vertical positioning.
- [ ] Allow size adjustment.
- [ ] Allow rotation adjustment.
- [ ] Allow layer ordering.
- [ ] Allow visibility toggling.
- [ ] Ensure existing project data is reused.
- [ ] Prevent invalid or out-of-range configuration values.

The editor should provide visual controls instead of requiring the administrator to write CSS manually.

## 4.4 Preview System

- [ ] Implement desktop preview.
- [ ] Implement mobile preview.
- [ ] Reflect unsaved changes in the preview.
- [ ] Ensure preview behavior resembles the public homepage.
- [ ] Distinguish preview changes from published configuration.
- [ ] Implement save and cancellation behavior where appropriate.

## 4.5 Public Homepage Integration

- [ ] Load the saved homepage configuration.
- [ ] Apply the selected projects to the hero background.
- [ ] Apply configured positions.
- [ ] Apply configured sizes.
- [ ] Apply configured rotations.
- [ ] Apply configured layer order.
- [ ] Apply visibility settings.
- [ ] Ensure the homepage remains functional if configuration is missing or invalid.
- [ ] Implement sensible fallback configuration.
- [ ] Verify responsive behavior.

## 4.6 Final Homepage CMS Verification

- [ ] Verify project selection.
- [ ] Verify visual positioning.
- [ ] Verify size and rotation controls.
- [ ] Verify layer ordering.
- [ ] Verify visibility settings.
- [ ] Verify desktop and mobile previews.
- [ ] Verify saving and reloading configuration.
- [ ] Verify public homepage updates.
- [ ] Verify fallback behavior.
- [ ] Verify that existing project content is not duplicated.

### Section 4 Completion Criteria

- The administrator can manage the homepage's configurable layout.
- Floating project objects can be managed visually.
- Desktop and mobile previews work.
- Saved configuration is reflected on the public homepage.
- Invalid or missing configuration does not break the website.
- The implementation reuses existing CMS data.

---

# 5. Final Quality Assurance and Deployment

This phase begins after all four main sections have been completed.

## 5.1 Full Application Testing

- [ ] Test all public routes.
- [ ] Test all admin routes.
- [ ] Test authentication and authorization.
- [ ] Test all CMS CRUD operations.
- [ ] Test publishing and unpublishing.
- [ ] Test media upload and rendering.
- [ ] Test Markdown rendering.
- [ ] Test homepage configuration.
- [ ] Test desktop, tablet, and mobile layouts.
- [ ] Test accessibility and keyboard interactions.
- [ ] Test loading, empty, error, and fallback states.
- [ ] Check for broken links.
- [ ] Check for console errors.
- [ ] Check for TypeScript and linting errors.

## 5.2 Performance and Security Review

- [ ] Review unnecessary client-side JavaScript.
- [ ] Review image loading and optimization.
- [ ] Review animations and interaction performance.
- [ ] Review caching and revalidation.
- [ ] Review Appwrite permissions.
- [ ] Review server-side authorization.
- [ ] Review environment variable exposure.
- [ ] Review Markdown sanitization.
- [ ] Review input validation.
- [ ] Review error handling.

## 5.3 Production Deployment

- [ ] Prepare the production environment.
- [ ] Configure Vercel project settings.
- [ ] Configure production environment variables.
- [ ] Configure Appwrite production platform settings.
- [ ] Verify production authentication.
- [ ] Verify production database access.
- [ ] Deploy to Vercel.
- [ ] Test the deployed website.
- [ ] Verify all public routes.
- [ ] Verify protected admin routes.
- [ ] Verify CMS operations in production.
- [ ] Verify homepage configuration in production.

## 5.4 Final Documentation

- [ ] Update `Architecture.md` to reflect the actual implementation.
- [ ] Update `PRD.md` if requirements changed with approval.
- [ ] Ensure `AGENTS.md` reflects the final project conventions.
- [ ] Update this `Plan.md` with the final status.
- [ ] Document environment setup.
- [ ] Document deployment steps.
- [ ] Document relevant Appwrite configuration.
- [ ] Document known limitations and future improvements.

### Final Completion Criteria

The project is considered complete when:

- All four development sections are implemented.
- All required public functionality works.
- Administrator authentication is secure.
- The CMS manages the required content.
- The homepage CMS works correctly.
- Production deployment is functional.
- Documentation reflects the actual implementation.

---

# 6. Dependencies and Implementation Boundaries

The following dependencies must be respected:

| Feature | Depends on |
|---|---|
| Public homepage | Project foundation |
| Blog listing and article pages | Public homepage foundation |
| Login page | Project foundation + Appwrite setup |
| Protected admin routes | Authentication |
| CMS CRUD | Authentication + Database |
| Media management | Authentication + Appwrite Storage |
| Public dynamic content | CMS data access |
| Homepage CMS | General CMS + Homepage configuration |
| Production deployment | All required sections |

### Scope Boundaries

The following are not part of the initial implementation unless explicitly requested:

- Public user registration.
- Multi-user roles and permissions.
- Complex analytics dashboards.
- Unrequested third-party integrations.
- Unnecessary animation or physics libraries.
- A separate backend framework.
- Raw CSS editing inside the homepage CMS.
- Features not specified in the PRD.

If an additional feature appears useful, propose it first instead of implementing it automatically.

---

# 7. Progress Tracking

Coding agents must maintain this section as development progresses.

## Current Active Phase

**Section 1 — Fully Working Homepage**

## Section Status

| Section | Status |
|---|---|
| 0. Project Foundation | [x] Completed |
| 1. Fully Working Homepage | [~] In progress |
| 2. Auth System and Login Page | [ ] Not started |
| 3. CMS System | [ ] Not started |
| 4. CMS for Homepage System | [ ] Not started |
| 5. Final QA and Deployment | [ ] Not started |

## Development Log

Record significant development sessions here.

| Date | Phase | Work Completed | Notes |
|---|---|---|---|
| — | — | — | Development not started |

### Update Rules

After every meaningful development session:

1. Update individual task statuses.
2. Update the relevant section status.
3. Update the current active phase.
4. Add a development log entry.
5. Record blockers and unresolved decisions.
6. Identify the next task that should be implemented.

Do not mark an entire section as complete while its completion criteria remain unsatisfied.

---

# 8. Instructions for the Next Development Session

At the beginning of every new coding session, the coding agent must:

1. Read `PRD.md`.
2. Read `Architecture.md`.
3. Read `AGENTS.md`.
4. Read this `Plan.md`.
5. Check the current active phase and progress statuses.
6. Inspect the existing code before making changes.
7. Identify the next incomplete task.
8. Implement only the task or explicitly requested group of tasks.
9. Verify the changes.
10. Update this document and report the next recommended task.

**The next task is always determined by the earliest incomplete task in the current active phase, unless the project owner explicitly instructs otherwise.**

---

# Core Principle

Build the project incrementally.

Prioritize correctness, maintainability, and consistency with the approved design over implementation speed or unnecessary complexity.

Do not build future features prematurely. Do not overengineer simple requirements. Do not sacrifice the approved design for convenience.

**One completed and verified phase is more valuable than several partially implemented phases.**
