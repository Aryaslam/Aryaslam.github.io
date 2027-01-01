# AGENTS.md

## 1. Project Overview

This repository contains the source code for a personal developer portfolio website.

The website consists of:
- A public-facing portfolio website.
- A blog system.
- An admin authentication system.
- A CMS for managing website content.
- A homepage CMS for managing homepage sections and content.

The goal is to build a functional, maintainable, and visually consistent website without unnecessary complexity.

All coding agents must follow the rules and instructions defined in this document.

---

## 2. Documentation Hierarchy

Before performing any implementation, read the relevant project documentation.

The documentation has the following responsibilities:

| Document | Responsibility |
|---|---|
| `PRD.md` | Defines what the product should do. |
| `Architecture.md` | Defines the technical architecture and implementation approach. |
| `Plan.md` | Defines the development sequence, current phase, and progress. |
| `DESIGN_SYSTEM.md` | Defines the visual identity and styling rules. |
| `AGENTS.md` | Defines coding agent behavior, restrictions, and workflow. |

### Documentation Rules

- Do not ignore or contradict project documentation.
- Always check `Plan.md` before starting a new implementation task.
- Follow the current active phase.
- Do not implement features belonging to future phases unless explicitly instructed.
- If documentation contains conflicting instructions, prioritize the latest explicit instruction from the project owner.
- If an implementation requires changing an architectural or product decision, explain the reason and request approval first.
- Update relevant documentation when an approved decision changes the existing specification.

---

## 3. Technology Stack

The project uses the following technology stack:

| Category | Technology |
|---|---|
| Framework | Next.js |
| UI Library | React |
| Language | TypeScript |
| Routing | Next.js App Router |
| Styling | CSS Modules |
| Backend | Appwrite Cloud |
| Authentication | Appwrite Auth |
| Database | Appwrite Databases |
| File Storage | Appwrite Storage |
| Deployment | Vercel |
| Version Control | Git / GitHub |
| Blog Content | Markdown |

### Technology Restrictions

- Do not introduce another frontend framework.
- Do not introduce Tailwind CSS.
- Do not use Bootstrap.
- Do not introduce another backend service without approval.
- Do not replace Appwrite with another backend provider.
- Do not add unnecessary dependencies.
- Prefer native browser and framework capabilities when they are sufficient.
- Use TypeScript consistently throughout the application.

If a new dependency is genuinely necessary, explain why it is needed before introducing it.

---

## 4. Design and Visual Identity

`DESIGN_SYSTEM.md` is the primary reference for the website's visual identity.

The homepage reference file is located at:

`references/homepage-reference.html`

Both files must be read before implementing or modifying the website's UI.

### Design Reference Priority

1. Latest explicit instruction from the project owner.
2. `DESIGN_SYSTEM.md`.
3. `references/homepage-reference.html`.
4. Relevant UI requirements in `PRD.md`.

### General Design Rules

- Preserve the Retro Tactile UI direction with subtle Neo-Brutalist influence.
- Maintain a consistent visual language across all pages.
- Do not independently invent a different visual style for individual pages.
- Different pages may have different layouts, but must retain the same visual identity.
- Follow the defined color palette, typography, spacing, borders, radii, shadows, and interaction patterns.
- Avoid generic SaaS dashboard aesthetics.
- Avoid excessive gradients.
- Avoid glassmorphism.
- Avoid large blurred shadows.
- Avoid excessive rounded corners.
- Avoid unnecessary nested containers.
- Do not introduce decorative icons.
- Do not add icons anywhere on public-facing pages.
- Do not introduce a carousel unless explicitly requested.

### Homepage Reference Rules

The HTML reference is the primary visual and behavioral reference for the homepage.

The agent must:

- Inspect the entire HTML file before implementing the homepage.
- Understand its layout, component hierarchy, styling, and interactions.
- Preserve its recognizable visual identity.
- Recreate the design using the project's actual technology stack.
- Extract reusable design patterns where appropriate.
- Avoid blindly copying implementation details that conflict with the project architecture.
- Avoid copying unnecessary dependencies or external CDN requirements.
- Avoid introducing Tailwind just because the reference uses Tailwind classes.
- Use CSS Modules and shared design tokens for the actual application.

The reference file is not a separate production page and must not be exposed as a public route.

### Public Website Restrictions

- No decorative icons.
- No unrequested visual redesign.
- No unrequested carousel.
- No unnecessary animations.
- No excessive visual effects.
- Do not sacrifice readability or accessibility for visual similarity.

---

## 5. Code Quality

### General Rules

- Write clean, readable, maintainable code.
- Use meaningful variable, function, component, and file names.
- Avoid unnecessarily complicated abstractions.
- Avoid duplicated logic when a reusable solution is appropriate.
- Keep components focused on their responsibilities.
- Separate UI, business logic, and data access where appropriate.
- Do not create abstractions prematurely.
- Do not overengineer simple features.

### TypeScript

- Prefer explicit and accurate types.
- Avoid `any` unless there is a justified reason.
- Do not suppress TypeScript errors simply to make the build pass.
- Reuse shared types where appropriate.
- Validate external data instead of assuming its structure.

### React and Next.js

- Use App Router conventions.
- Prefer Server Components by default.
- Use Client Components only when browser-side interaction or client-side state is required.
- Do not add `"use client"` unnecessarily.
- Follow Next.js conventions for layouts, loading states, error handling, and route organization.
- Avoid unnecessary client-side data fetching when server-side fetching is more appropriate.

### CSS

- Use CSS Modules for component-level styling.
- Use global CSS only for genuinely global concerns.
- Reuse design tokens from the design system.
- Avoid inline styles unless dynamically necessary.
- Do not create multiple competing styling systems.
- Avoid excessive CSS overrides and specificity conflicts.
- Ensure responsive behavior across desktop, tablet, and mobile.

---

## 6. Architecture and Project Structure

Follow `Architecture.md` when creating or modifying the project structure.

### Architecture Rules

- Keep the architecture consistent with the documented structure.
- Keep Appwrite integration centralized.
- Separate data access from presentation components.
- Avoid placing business logic directly inside large UI components.
- Reuse existing utilities and services before creating new ones.
- Do not move or rename major directories without a clear reason and approval.

### Component Organization

- Shared components should live in the shared component directory.
- Feature-specific components should remain within their respective feature directories when appropriate.
- Do not create a shared component for something that is only used once unless there is a clear architectural benefit.

### Backend Integration

- Appwrite operations must follow the documented architecture.
- Sensitive operations must be performed server-side.
- Never expose Appwrite secrets or privileged credentials to the browser.
- Validate data before writing it to the database.
- Follow the documented access-control strategy.

---

## 7. Security Rules

Security must not be treated as optional.

### Authentication

- The website has one owner/admin.
- Do not implement public registration.
- Admin access must be protected.
- Do not rely only on frontend route protection.
- Verify authorization on the server for protected operations.
- Follow the approved Appwrite authentication and session architecture.

### Data Validation

- Validate all user-submitted data.
- Do not trust client-side validation alone.
- Sanitize Markdown content before rendering.
- Prevent unsafe HTML execution.
- Do not allow arbitrary executable code or raw CSS through CMS configuration.
- Handle errors without exposing sensitive internal information.

### Environment Variables

- Never hardcode secrets.
- Never commit `.env` files containing real credentials.
- Use environment variables for configuration.
- Keep `.env.example` updated with the required variable names and descriptions.
- Only expose variables to the browser when they are explicitly designed to be public.

---

## 8. Database and CMS Rules

Follow the data model described in `Architecture.md`.

- Reuse existing database records and collections where appropriate.
- Do not create duplicate collections without justification.
- Keep public and private data access separate.
- Validate data before database operations.
- Handle missing, invalid, and deleted records gracefully.
- Do not assume that frontend visibility provides authorization.

### CMS Scope

- The CMS should remain simple and focused on this website.
- Do not build a generic multi-user CMS.
- Do not introduce unnecessary roles or permissions.
- Homepage CMS is an extension of the existing CMS, not a separate CMS product.
- Keep the content model aligned with the requirements in `PRD.md`.

---

## 9. Homepage-Specific Requirements

The homepage must follow the section order defined in `PRD.md`:

1. Hero
2. About Me
3. Projects
4. Tech Stack
5. Latest from Blog
6. Contact Me
7. Footer

### Important Homepage Rules

- Preserve the intended homepage structure.
- Do not rearrange sections without approval.
- Do not add unrequested sections.
- Do not remove required sections.
- Keep the homepage responsive.
- Use the homepage HTML reference as the primary visual reference.
- Follow all additional homepage-specific details defined in `PRD.md` and `DESIGN_SYSTEM.md`.

---

## 10. Blog System Rules

- Blog content must use Markdown.
- Only published articles should appear on public pages.
- Blog listing and homepage blog previews must use the same source of truth.
- Each article should have a stable slug.
- Markdown rendering must be safe.
- Preserve readability and typography.
- Do not introduce a rich-text content format that conflicts with the Markdown requirement.

---

## 11. Performance and Accessibility

### Performance

- Avoid unnecessary dependencies.
- Avoid unnecessary client-side JavaScript.
- Optimize images appropriately.
- Avoid unnecessary API requests.
- Use caching and revalidation according to the documented architecture.
- Avoid expensive rendering operations when simpler alternatives exist.

### Accessibility

- Use semantic HTML.
- Use appropriate heading hierarchy.
- Ensure interactive elements are keyboard accessible.
- Provide visible focus states.
- Use appropriate labels for form controls.
- Respect `prefers-reduced-motion`.
- Maintain sufficient color contrast.
- Do not rely on color alone to communicate important information.

---

## 12. Coding Agent Workflow

Every implementation task must follow this workflow:

### Step 1 — Read

- Read this document.
- Read the relevant sections of `PRD.md`.
- Read the relevant sections of `Architecture.md`.
- Read `DESIGN_SYSTEM.md` when the task involves UI.
- Inspect `references/homepage-reference.html` when the task involves homepage UI.
- Read `Plan.md` to identify the current development phase.

### Step 2 — Analyze

- Inspect the existing repository.
- Understand the current implementation.
- Identify affected files and dependencies.
- Check whether the requested functionality already exists.
- Identify potential risks or conflicts.

### Step 3 — Plan

- Determine the smallest reasonable implementation.
- Identify files that need to be created or modified.
- Explain important implementation decisions.
- Do not begin unrelated work.

### Step 4 — Implement

- Follow the documented architecture.
- Keep changes within the requested scope.
- Preserve existing functionality.
- Reuse existing components and utilities when appropriate.
- Do not modify unrelated files.

### Step 5 — Verify

Run the relevant checks whenever possible:

- TypeScript checks.
- ESLint.
- Production build.
- Relevant tests.
- Manual verification of affected functionality.

Do not claim that something works if it has not been verified.

If a check cannot be performed, explain why.

### Step 6 — Report

At the end of each task, report:

1. What was implemented.
2. Which files were created or modified.
3. What verification was performed.
4. Any remaining issues.
5. Whether `Plan.md` was updated.
6. The recommended next step according to the current plan.

---

## 13. Git and Repository Safety

- Do not commit changes unless explicitly instructed.
- Do not push changes unless explicitly instructed.
- Do not force-push.
- Do not delete branches.
- Do not discard uncommitted user changes.
- Do not reset the repository to an earlier state without approval.
- Do not overwrite existing files without inspecting their contents first.
- Do not perform destructive database operations without explicit approval.
- Preserve the user's existing work.

When working with Git branches, follow the branch strategy documented in `Architecture.md` or the latest explicit project-owner instruction.

---

## 14. Agent Autonomy Boundaries

The agent may independently:

- Inspect files.
- Analyze the codebase.
- Fix small implementation mistakes within the requested scope.
- Refactor a small amount of code when necessary for the task.
- Add reasonable internal utilities.
- Run non-destructive checks.
- Update progress in `Plan.md` when work has actually been completed.

The agent must ask for approval before:

- Changing the technology stack.
- Introducing major dependencies.
- Changing the database architecture.
- Changing authentication architecture.
- Performing destructive operations.
- Removing existing functionality.
- Making major visual redesigns.
- Expanding the project scope.
- Making decisions that significantly affect future architecture.

Do not ask for approval for every small implementation detail. Use reasonable engineering judgment within the established boundaries.

---

## 15. Scope Control

- Implement only what is required by the current task and active phase.
- Do not prematurely implement future phases.
- Do not add features merely because they seem useful.
- Do not introduce unnecessary abstractions.
- Do not turn a simple portfolio website into an unnecessarily complex platform.
- Prefer a working, maintainable implementation over speculative architecture.

If a requirement is ambiguous and materially affects implementation, ask the project owner before proceeding.

---

## 16. Plan Maintenance

`Plan.md` is the source of truth for implementation progress.

After completing meaningful work:

- Update completed tasks to `[x]`.
- Mark ongoing tasks as `[~]`.
- Mark blocked tasks as `[!]`.
- Keep unfinished tasks as `[ ]`.
- Add newly discovered tasks only when they are genuinely required.
- Do not mark tasks complete without verification.
- Do not skip ahead to future phases without approval.

Keep the plan accurate and concise.

---

## 17. Final Principle

Build the website according to the established product requirements, architecture, and design identity.

Prioritize:

1. Correct functionality.
2. Consistent design.
3. Maintainable code.
4. Security.
5. Performance.
6. Simplicity.


## Git Branch Strategy

Every major development phase or independently defined development section must use its own feature branch.

### Branch Naming

Use the following conventions:

- `feat/project-foundation`
- `feat/homepage`
- `feat/auth-system`
- `feat/cms`
- `feat/homepage-cms`
- `chore/final-qa`

### Workflow

1. Start each major scope from the latest `main` branch.
2. Create a dedicated branch for that scope.
3. Implement only the tasks belonging to that scope.
4. Verify the implementation before considering it complete.
5. Report the changes and wait for project-owner review.
6. Merge into `main` only after explicit approval.
7. Start the next scope from the updated `main` branch.

### Restrictions

- Do not combine unrelated major scopes into one branch.
- Do not create a new branch for every minor task.
- Do not merge branches without explicit approval.
- Do not commit or push without explicit approval.
- Never overwrite or discard uncommitted user changes.
- If the working tree contains uncommitted changes, inspect them before switching branches.
- Do not assume that a branch is safe to delete after merging.

## Approval-Based Development Workflow

Development must follow an incremental, approval-based workflow.

### Task-Level Checkpoints

- Break every major section into smaller, independently reviewable tasks.
- Implement only one task at a time.
- After completing a task, stop and wait for explicit project-owner approval.
- Never automatically proceed to the next task.
- Do not interpret silence or lack of response as approval.

### Required Checkpoint Report

After each task, report:

1. Task completed.
2. Files created, modified, or deleted.
3. Implementation details.
4. Verification results.
5. Known issues or remaining work.
6. Proposed next task.

### Approval Rules

- Wait for explicit approval before starting the next task.
- If changes are requested, revise the current task and present it for review again.
- Do not merge or push branches without explicit approval.
- Do not perform destructive operations without explicit approval.

### Important

Completing a task does not authorize starting another task.

The project owner controls progression between tasks and development phases.


## Approval-Based Development Workflow

Development must follow an incremental, approval-based workflow.

### Task-Level Checkpoints

- Break every major section into smaller, independently reviewable tasks.
- Implement only one task at a time.
- After completing a task, stop and wait for explicit project-owner approval.
- Never automatically proceed to the next task.
- Do not interpret silence or lack of response as approval.

### Required Checkpoint Report

After each task, report:

1. Task completed.
2. Files created, modified, or deleted.
3. Implementation details.
4. Verification results.
5. Known issues or remaining work.
6. Proposed next task.

### Approval Rules

- Wait for explicit approval before starting the next task.
- If changes are requested, revise the current task and present it for review again.
- Do not merge or push branches without explicit approval.
- Do not perform destructive operations without explicit approval.

### Important

Completing a task does not authorize starting another task.

The project owner controls progression between tasks and development phases.


Do not overengineer.

Do not redesign without permission.

Do not implement outside the requested scope.

When in doubt, inspect the existing project and documentation before making assumptions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
