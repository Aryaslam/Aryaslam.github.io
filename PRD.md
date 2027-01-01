# Personal Portfolio Website
## Product Requirements Document — v0.5

**Status:** Planning  
**Version:** 0.5  
**Project type:** Personal portfolio website with a private CMS  
**Primary user:** Website owner (single administrator)  
**Public users:** Visitors, recruiters, developers, and readers

# TODO (yg blm ditentuin)
- Package markdown editor
- Implementation session appwrite di next js

---

# 1. Product Overview

## 1.1 Vision

Build a personal portfolio website that represents the developer's identity, showcases projects, presents technical skills, and provides a platform for publishing articles.

The website should not feel like a generic developer portfolio template. It should have a distinctive visual identity, expressive typography, and interactive elements while remaining usable, responsive, and performant.

The website will also include a private authentication system and a custom CMS, allowing the owner to manage website content without manually editing source code.

## 1.2 Core Objectives

1. Build a fully functional public homepage.
2. Provide a private login and authentication system for the owner.
3. Build a CMS for managing website content.
4. Build a dedicated homepage CMS for managing homepage-specific content and visual arrangements.

## 1.3 Development Structure

The project is divided into four development sections:

| Section | Scope |
|---|---|
| 1 | Fully Working Homepage |
| 2 | Authentication System & Login |
| 3 | CMS System |
| 4 | Homepage CMS System |

Each section should be independently testable before moving to the next one.

---

# 2. Section 1 — Fully Working Homepage

## 2.1 Objective

Build a complete, responsive, and functional public homepage.

The homepage should be visually polished and usable before the authentication system and CMS are implemented.

Initially, content may use local or static data. Later sections will connect the homepage to the database and CMS.

## 2.2 Homepage Structure

The required section order is:

1. Hero
2. About Me
3. Projects
4. Tech Stack
5. Latest from Blog
6. Contact Me
7. Footer

This order is mandatory.

## 2.3 Navbar

Navigation items:
- Home
- Blogs
- Contact

Requirements:
- Visible and accessible navigation.
- Consistent styling with the website's visual identity.
- Responsive navigation for mobile.
- Contact navigation should lead to the Contact Me section.
- Blog navigation should lead to `/blogs`.

## 2.4 Hero

Main heading:

**Hi, I'm Arya**

Secondary text:

**Get to know me**

Requirements:
- Main heading must not be enclosed in a visible card or box.
- Typography itself must be the primary visual focus.
- The word "Arya" periodically changes its typeface.
- Possible typefaces include sans-serif, serif, monospace, and expressive display fonts.
- The text must remain unchanged while its typeface changes.
- Transitions should be smooth and must not cause layout shifts.
- The secondary text should be underlined and link to the About Me section.

### Floating Project Background

Project previews appear as floating objects around the hero.

Requirements:
- Projects move independently.
- Movement should be slow, subtle, and organic.
- Each project should have slightly different movement.
- Project previews have a subtle blur while idle.
- Hovering over a project removes its blur.
- Users can drag project previews.
- Users can release or throw objects, allowing them to continue moving with momentum.
- Movement should gradually slow down through damping.
- Objects should not permanently disappear outside the visible area.
- Project objects must not obstruct the hero heading or navigation.
- Support mouse and touch interactions where practical.
- Respect reduced-motion preferences.

Implementation should remain lightweight. A full physics engine is not required.

## 2.5 About Me

Present a personal introduction.

Content:
- Profile photo.
- Personal introduction.
- Background and interests.
- Relevant experience or activities.

Requirements:
- Editorial-style layout.
- Clear typography hierarchy.
- No unnecessary nested containers.
- Responsive layout.
- Content should eventually be editable through the CMS.

## 2.6 Projects

Initial projects:
1. Animesearch
2. re-type
3. MyQuran
4. SessionSpot

Each project should support:
- Project title.
- Screenshot or preview image.
- Optional short description.
- GitHub URL.
- Live demo URL.

Requirements:
- Projects should be visually distinguishable.
- Use the existing website visual identity.
- Avoid unnecessary decorative elements.
- Responsive layout.
- Project content should eventually come from the CMS.

The scattered project background in the Hero and the main Projects section are separate presentations of the same project data.

## 2.7 Tech Stack

Display technologies in three categories:
- Programming Languages
- Frameworks
- Tools

Requirements:
- Category heading followed by a vertical unordered list.
- Use classic bullet points.
- No individual technology cards or boxed tags.
- No category icons.
- No unnecessary divider lines or nested containers.
- No decorative icons.
- Content should eventually be manageable through the CMS.

## 2.8 Latest from Blog

Display the latest published articles.

Each article preview contains:
- Thumbnail.
- Article title.
- Short excerpt.
- Publication date.
- Link to the full article.

Requirements:
- Only published articles should appear.
- Display a limited number of recent articles.
- Include a link to `/blogs`.
- Use the same content source as the blog listing page.
- Empty state should be handled gracefully if no articles have been published.

## 2.9 Contact Me

Contact links:
- Email
- GitHub
- Instagram
- LinkedIn

Requirements:
- Clear and accessible text links.
- No social media icons.
- Responsive layout.
- Contact information should eventually be manageable through the CMS.

## 2.10 Footer

Include:
- Copyright information.
- Developer identity.
- Optional navigation links.

Keep the footer simple.

## 2.11 Global Visual Requirements

The visual identity is:

**Retro Tactile UI with subtle Neo-Brutalist influence.**

Color palette:

| Color | Hex |
|---|---|
| Deep Teal | #174F4B |
| Muted Aqua | #65AFA5 |
| Signal Red | #D94B45 |
| White | #FFFFFF |
| Near Black | #171717 |
| Cool Off-white | #E9F0ED |

Design principles:
- Expressive editorial typography.
- Defined borders and outlines.
- Hard offset shadows with little or no blur.
- Moderate corner radii.
- Tactile interaction states.
- Controlled layering and composition.
- Avoid excessive gradients and glassmorphism.
- Avoid excessive nested containers.
- Avoid unnecessary decorative elements.

**Icon policy:** No icons anywhere on the public website. Do not introduce decorative icons, social icons, section icons, or arrow icons. Use text and typography instead.

## 2.12 Public Routes

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/blogs` | Blog listing |
| `/blogs/[slug]` | Individual blog article |

## 2.13 Section 1 Acceptance Criteria

- Homepage contains all required sections in the specified order.
- All navigation links work.
- Hero typography animation works without layout shifts.
- Floating project previews support the intended interactions.
- Hover blur behavior works.
- About, Projects, Tech Stack, Latest from Blog, and Contact sections render correctly.
- Blog listing and article pages are functional.
- Website is responsive on desktop, tablet, and mobile.
- No unnecessary icons or nested containers are introduced.
- No horizontal overflow or major layout issues exist.

---

# 3. Section 2 — Authentication System & Login Page

## 3.1 Objective

Build a private authentication system for the website owner.

The website has only one administrator.

Public visitors must be able to browse the portfolio and read published articles without logging in.

## 3.2 Routes

| Route | Access |
|---|---|
| `/login` | Public login page |
| `/admin` | Authenticated administrator only |

Additional admin routes will be introduced in Section 3.

## 3.3 Login Page

The login page should contain:
- Website identity.
- Email or username field.
- Password field.
- Login button.
- Appropriate validation and error messages.

Requirements:
- No public registration.
- No user sign-up page.
- No multi-user role management.
- No unnecessary authentication options.

## 3.4 Authentication Requirements

- Use Appwrite Auth.
- Single administrator account.
- Persistent authenticated sessions.
- Secure logout.
- Session expiration handling.
- Protected admin routes.
- Server-side authorization checks.
- Login errors must not expose sensitive account information.
- Basic protection against brute-force attempts.
- HTTPS in production.

Authentication must not rely solely on client-side route protection.

Use a secure server-managed session approach compatible with Next.js and Appwrite. Validate session handling before implementation.

## 3.5 Account Model

Single administrator account.

The administrator account should be created through a controlled setup process, not public registration.

## 3.6 Section 2 Acceptance Criteria

- Administrator can log in.
- Administrator can log out.
- Session persists appropriately.
- Unauthenticated users cannot access protected admin routes.
- Unauthorized API requests are rejected.
- Public pages remain accessible without authentication.
- No public registration functionality exists.

---

# 4. Section 3 — CMS System

## 4.1 Objective

Build a custom CMS that allows the administrator to manage website content without manually editing source code.

The CMS should be lightweight and designed for a single administrator.

It is not intended to be a full page builder.

## 4.2 Admin Navigation

Required routes:
- `/admin`
- `/admin/blogs`
- `/admin/projects`
- `/admin/skills`
- `/admin/about`
- `/admin/settings`

## 4.3 Dashboard Overview

Display:
- Welcome message.
- Number of published blog articles.
- Number of draft articles.
- Number of projects.
- Quick links to management sections.
- Recent content activity.

Keep the dashboard simple and functional.

## 4.4 Blog Management

The administrator must be able to:
- Create articles.
- Edit articles.
- Delete articles.
- Save drafts.
- Publish articles.
- Unpublish articles.
- Manage article thumbnails.
- Manage article metadata.
- Preview articles before publishing.

Article fields:
- Title.
- Slug.
- Excerpt.
- Thumbnail.
- Publication date.
- Content.
- Publication status.

### Markdown Editor

Use a Markdown-based editor.

Requirements:
- Markdown editing.
- Preview rendered content before publishing.
- Support headings, paragraphs, lists, blockquotes, code blocks, links, and images.
- Support GitHub Flavored Markdown where practical.
- Sanitize rendered content.
- Validate uploaded images and content.

**Recommended implementation:** Markdown editor component with preview mode, using a compatible React editor library. The exact library can be selected during implementation.

Only published articles are publicly accessible. Draft and unpublished content must never leak through public API responses.

## 4.5 Project Management

The administrator must be able to:
- Add projects.
- Edit projects.
- Delete projects.
- Change project visibility.
- Update project screenshots.

Project fields:
- Title.
- Description.
- Screenshot or preview image.
- GitHub URL.
- Live demo URL.
- Destination URL.
- Visibility status.
- Display order.

Initial projects:
- Animesearch.
- re-type.
- MyQuran.
- SessionSpot.

Project data will later be shared with the homepage and Homepage CMS.

## 4.6 Skills Management

The administrator must be able to:
- Add skills.
- Edit skills.
- Delete skills.
- Assign categories.
- Change display order.

Categories:
- Programming Languages.
- Frameworks.
- Tools.

Skill fields:
- Name.
- Category.
- Display order.
- Optional text description.

Do not require icons.

## 4.7 About Management

Manage:
- About description.
- Profile photo.
- Experience entries.
- Experience descriptions.
- Relevant personal information.

The administrator must be able to create, edit, and remove experience entries.

## 4.8 Settings

Include:
- Account information.
- Password update.
- Logout.

## 4.9 Shared Content Requirements

The public website and CMS must use a shared source of content.

When the administrator updates published content, the public website should reflect the changes without requiring manual source-code edits.

The system must distinguish between public-readable data and private administrative operations.

## 4.10 Section 3 Acceptance Criteria

- All required CMS sections are functional.
- CRUD operations work for blogs, projects, skills, and About content.
- Blog publishing and draft states work correctly.
- Public pages receive the correct published content.
- Admin operations require authentication and authorization.
- Uploaded images are stored and served correctly.
- Changes persist after refresh and across sessions.

---

# 5. Section 4 — Homepage CMS System

## 5.1 Objective

Build a dedicated CMS interface for managing homepage content and homepage-specific visual configuration.

This section extends the general CMS. It should not duplicate existing project, skills, blog, or About management systems.

The Homepage CMS controls how shared content is selected, arranged, and presented on the homepage.

## 5.2 Homepage Content Management

Allow the administrator to manage or select the content displayed in:
- Hero.
- About Me.
- Projects.
- Tech Stack.
- Latest from Blog.
- Contact Me.

Requirements:
- Edit homepage-specific text.
- Select which projects appear in homepage presentations.
- Select which content is displayed.
- Configure the number of latest blog articles shown.
- Manage contact information.
- Control section visibility where appropriate.

Content that already has its own management page should reuse that data rather than create duplicate records.

## 5.3 Hero Management

Allow the administrator to manage:
- Main heading text.
- Secondary heading or link text.
- Hero display settings.
- Which projects appear as floating background objects.

The typeface animation should remain part of the frontend design rather than requiring manual configuration for every font transition.

## 5.4 Floating Project Background Editor

Create a visual editor for configuring the floating project objects in the Hero.

### Visual Canvas
- Display a representation of the hero area.
- Display selected project previews.
- Allow project objects to be repositioned visually.
- Show their approximate size, rotation, and layering.

### Project Properties

For each selected project, allow configuration of:
- Horizontal position.
- Vertical position.
- Width or size.
- Rotation.
- Layering / stacking order.
- Visibility.

### Project Selection
- Add projects to the floating composition.
- Remove projects from the composition.
- Select which projects are displayed.
- Reuse project data from Project Management.

### Preview
- Desktop preview.
- Mobile preview.
- Preview changes before saving.
- Save configuration.

Requirements:
- No manual CSS editing.
- Use intuitive visual controls.
- Keep the editor lightweight.
- Prevent important hero text from being obstructed.
- Store configuration as structured data rather than hardcoded CSS.

## 5.5 Responsive Layout Configuration

The homepage background should support responsive arrangements.

At minimum:
- Desktop configuration.
- Mobile configuration.

Tablet may use an adaptive layout or a separate configuration depending on implementation complexity.

The system should provide a sensible fallback if a configuration is missing or invalid.

## 5.6 Section 4 Acceptance Criteria

- Administrator can manage homepage-specific content.
- Homepage content can be selected and configured without editing source code.
- Floating project composition can be edited visually.
- Desktop and mobile layouts can be previewed.
- Configuration persists after saving.
- Public homepage reflects saved changes.
- Existing project, blog, skills, and About data are reused.
- Invalid or missing configuration does not break the homepage.

---

# 6. Confirmed Technology Stack

The following technology choices have been confirmed for this project.

## 6.1 Frontend Framework

**Next.js — Confirmed**

Use Next.js with the App Router.

Responsibilities:
- Public website routing.
- Blog listing and article routes.
- Admin interface.
- Server-side rendering where appropriate.
- Server-side data access and protected operations.
- API endpoints or server-side actions where appropriate.

Use React as the UI library.

## 6.2 Programming Language

**TypeScript — Recommended**

Use TypeScript throughout the application.

Responsibilities:
- Typed content models.
- Typed CMS data.
- Component props.
- API responses.
- Validation schemas.
- Homepage layout configuration.

Prefer strict TypeScript settings.

## 6.3 Styling

**CSS Modules — Confirmed**

Use CSS Modules for component-level styling.

Requirements:
- Keep styles scoped to their components.
- Use shared global CSS for resets, typography, and design tokens.
- Use CSS custom properties for shared colors, spacing, and design values.
- Preserve the existing visual direction from the CodePen prototype.
- Avoid introducing unnecessary styling frameworks.

Tailwind CSS is not part of the confirmed stack.

## 6.4 Backend Platform

**Appwrite Cloud — Confirmed**

Use Appwrite for:

- Authentication.
- Database.
- File storage.

### Appwrite Auth
- Single administrator.
- No public registration.
- Session management.
- Protected administrative operations.

### Appwrite Databases
Store:
- Blog articles.
- Projects.
- Skills.
- About content.
- Experience entries.
- Site settings.
- Homepage layout configuration.

### Appwrite Storage
Store:
- Blog thumbnails.
- Project screenshots.
- Profile images.
- Other approved website media.

Use appropriate access permissions for public and private content.

## 6.5 Hosting and Deployment

**Vercel — Confirmed**

Use Vercel to host the Next.js application.

Deployment workflow:
- GitHub repository connected to Vercel.
- Production deployment from the designated production branch.
- Preview deployments for development branches.
- Environment variables configured through Vercel project settings.
- No credentials or secrets committed to GitHub.

Before deployment, validate compatibility between the selected Next.js version, Appwrite integration, and Vercel runtime.

## 6.6 Blog Editor

**Markdown — Confirmed**

Use Markdown as the primary blog content format.

Requirements:
- Markdown editing.
- Live or on-demand preview.
- GitHub Flavored Markdown support.
- Syntax-highlighted code blocks.
- Safe rendering.
- Image support.

Recommended implementation candidates:
- `@uiw/react-md-editor` for the editing interface.
- `remark` and `remark-gfm` for Markdown processing.
- `rehype-sanitize` for sanitization.

The exact editor package and rendering pipeline can be finalized during Section 3.

## 6.7 Interaction and Animation

Use lightweight native browser capabilities.

Recommended:
- CSS transitions and keyframes.
- Pointer Events for drag interaction.
- `requestAnimationFrame` for momentum and damping.
- `prefers-reduced-motion` for accessibility.

Do not add a heavy physics engine by default.

## 6.8 Validation and Forms

**Zod — Recommended**

Use Zod for validation of:
- Login input.
- Blog metadata.
- Project data.
- Skills.
- About content.
- Homepage configuration.

React Hook Form is optional for more complex CMS forms.

## 6.9 Version Control

**Git + GitHub**

Requirements:
- Keep the source code in GitHub.
- Use feature branches for development.
- Protect production credentials.
- Keep `.env` files out of version control.
- Include an `.env.example` with variable names but no real secret values.

## 6.10 Technology Stack Summary

| Area | Technology | Decision |
|---|---|---|
| Frontend framework | Next.js | Confirmed |
| UI library | React | Included with Next.js |
| Programming language | TypeScript | Recommended |
| Routing | Next.js App Router | Recommended |
| Styling | CSS Modules | Confirmed |
| Global styling | Global CSS + CSS variables | Recommended |
| Backend | Appwrite Cloud | Confirmed |
| Database | Appwrite Databases | Confirmed |
| Authentication | Appwrite Auth | Confirmed |
| File storage | Appwrite Storage | Confirmed |
| Blog content | Markdown | Confirmed |
| Markdown editor | React Markdown editor | Package TBD |
| Markdown processing | remark / rehype | Recommended |
| Validation | Zod | Recommended |
| Form handling | React Hook Form | Optional |
| Hosting | Vercel | Confirmed |
| Version control | GitHub | Existing setup |

---

# 7. Proposed Data Structure

The following is an initial logical data model. Exact database collections and fields should be finalized during implementation.

## 7.1 Blog
- id
- title
- slug
- excerpt
- thumbnail
- content
- status
- publishedAt
- createdAt
- updatedAt

## 7.2 Projects
- id
- title
- description
- image
- githubUrl
- liveDemoUrl
- destinationUrl
- isVisible
- displayOrder
- createdAt
- updatedAt

## 7.3 Skills
- id
- name
- category
- displayOrder

## 7.4 About
- id
- description
- profileImage
- updatedAt

## 7.5 Experience
- id
- title
- organization
- description
- startDate
- endDate
- displayOrder

## 7.6 Site Settings
- id
- heroTitle
- heroSubtitle
- contactEmail
- githubUrl
- instagramUrl
- linkedinUrl
- latestBlogLimit
- updatedAt

## 7.7 Homepage Layout
- id
- desktopLayout
- mobileLayout
- updatedAt

The homepage layout should contain structured project positioning data:
- Project reference.
- X position.
- Y position.
- Width.
- Rotation.
- Layer order.
- Visibility.

Do not store arbitrary executable code or raw CSS as homepage configuration.

---

# 8. Security Requirements

- One administrator account.
- No public registration.
- Server-side authorization for all private operations.
- Public API responses must expose only published/public content.
- Appwrite permissions must be configured appropriately.
- Private API keys must never be included in frontend bundles.
- Public project identifiers and endpoint configuration must be distinguished from private secrets.
- Secrets must be stored in environment variables.
- Uploaded files must be validated.
- HTTPS in production.
- Secure session handling.
- Protect against unauthorized data modification.
- Do not expose draft articles or private CMS data.

---

# 9. Non-Functional Requirements

## Performance
- Optimize images.
- Avoid unnecessary client-side JavaScript.
- Keep animations lightweight.
- Avoid layout shifts.
- Use caching appropriately.
- Keep public pages fast.

## Accessibility
- Semantic HTML.
- Keyboard-accessible navigation.
- Sufficient contrast.
- Visible focus states.
- Reduced-motion support.
- Proper labels for form fields.

## Responsiveness
- Desktop.
- Tablet.
- Mobile.

## Maintainability
- Reusable components.
- Clear separation between public and admin interfaces.
- Typed data models.
- Centralized validation.
- No unnecessary dependencies.

## Cost
Target infrastructure cost: **$0/month**, using available free tiers where practical.

Actual costs and service limits must be checked before deployment. Avoid architectural decisions that require a paid service unnecessarily.

---

# 10. Development Roadmap

## Section 1 — Fully Working Homepage
Deliver:
- Public homepage.
- Blog listing.
- Blog article page.
- Responsive layout.
- Floating project interaction.
- Initial content using static/local data.

## Section 2 — Authentication
Deliver:
- Login page.
- Appwrite authentication integration.
- Session handling.
- Protected admin route.
- Logout.

## Section 3 — General CMS
Deliver:
- Dashboard.
- Blog management.
- Project management.
- Skills management.
- About management.
- Settings.
- Database and storage integration.

## Section 4 — Homepage CMS
Deliver:
- Homepage content management.
- Hero management.
- Project selection.
- Floating project visual editor.
- Desktop/mobile layout configuration.
- Homepage preview and publishing.

---

# 11. Remaining Technical Decisions

The primary technology stack is now confirmed.

The following implementation details remain open:

| Decision | Recommendation | Status |
|---|---|---|
| TypeScript strict configuration | Enable strict mode | To configure |
| Markdown editor package | `@uiw/react-md-editor` | Package selection pending |
| Markdown rendering pipeline | remark + rehype | Recommended |
| Code syntax highlighting | Compatible rehype plugin | To select |
| Form handling | React Hook Form where needed | Optional |
| Homepage editor implementation | Custom lightweight visual editor | Recommended |
| Tablet layout configuration | Adaptive layout initially | Pending |
| Appwrite collection permissions | Least-privilege access | To configure |
| Appwrite session integration | Server-managed session | To validate |
| Domain | Custom domain or hosting subdomain | Undecided |

These decisions do not change the confirmed primary stack.

---

# 12. Definition of Project Completion

The project is considered complete when:

1. The public homepage is fully functional and responsive.
2. The owner can securely log in.
3. The owner can manage blogs, projects, skills, and About content.
4. The owner can manage homepage-specific content and layout.
5. Changes made through the CMS are reflected on the public website.
6. Public visitors can browse the website without authentication.
7. Private content and admin operations are protected.
8. The application can be deployed and maintained through GitHub and Vercel.
9. The application operates within the intended free-tier infrastructure budget where possible.
