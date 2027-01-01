# System Architecture
## Personal Portfolio Website

**Version:** 1.0  
**Based on:** PRD v0.5  
**Status:** Proposed Architecture

---

# 1. Overview

## 1.1 Purpose

This document defines the technical architecture of the Personal Portfolio Website.

It describes:
- Application structure.
- Frontend architecture.
- Backend architecture.
- Database design.
- Authentication and authorization.
- Content management architecture.
- Data flow.
- File storage.
- Deployment architecture.
- Security boundaries.

This document serves as the technical reference for development and AI coding agents.

## 1.2 Technology Stack

The following technologies are confirmed.

| Layer | Technology |
|---|---|
| Frontend Framework | Next.js |
| UI Library | React |
| Programming Language | TypeScript |
| Routing | Next.js App Router |
| Styling | CSS Modules |
| Backend Platform | Appwrite Cloud |
| Authentication | Appwrite Auth |
| Database | Appwrite Databases |
| File Storage | Appwrite Storage |
| Hosting | Vercel |
| Version Control | GitHub |
| Blog Content Format | Markdown |

Additional recommended libraries:

| Purpose | Technology |
|---|---|
| Schema Validation | Zod |
| Markdown Processing | remark / rehype |
| Markdown Editor | To be selected |
| Form Management | React Hook Form (optional) |

Do not introduce additional frameworks or major dependencies without a clear technical reason.

---

# 2. High-Level Architecture

The application consists of three primary layers:

1. Presentation Layer
2. Application Layer
3. Backend and Data Layer

## 2.1 Architecture Diagram

```mermaid
flowchart TD
    V[Website Visitor]
    A[Administrator]

    subgraph Frontend["Next.js Application - Vercel"]
        P[Public Pages]
        ADM[Admin Pages]
        API[Server-side Application Layer]
    end

    subgraph Backend["Appwrite Cloud"]
        AUTH[Appwrite Auth]
        DB[Appwrite Databases]
        STORAGE[Appwrite Storage]
    end

    V --> P
    A --> ADM

    P --> API
    ADM --> API

    API --> AUTH
    API --> DB
    API --> STORAGE
```

## 2.2 General Principles

- Next.js handles routing, rendering, and application logic.
- Appwrite provides authentication, database, and file storage.
- Vercel hosts the Next.js application.
- Public visitors only receive public website content.
- Administrative operations require an authenticated administrator.
- Business logic and authorization must not depend exclusively on client-side code.
- Public and administrative data access must be separated.

---

# 3. Application Architecture

## 3.1 Next.js App Router

Use the Next.js App Router.

The application should use:
- Server Components by default.
- Client Components only when browser interaction or client-side state is required.
- Server-side data fetching for public content where appropriate.
- Server-side operations for protected CMS functionality.

Avoid turning entire pages into Client Components unnecessarily.

## 3.2 Route Structure

```text
src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── blogs/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx
│   │
│   ├── admin/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── blogs/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   └── page.tsx
│   │   ├── skills/
│   │   │   └── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   └── homepage/
│   │       └── page.tsx
│   │
│   ├── api/
│   │   └── ...
│   │
│   ├── layout.tsx
│   └── globals.css
│
├── components/
├── features/
├── lib/
├── types/
└── styles/
```

This is the proposed structure. It may be adjusted when implementation details become clearer, but the separation of responsibilities should remain.

### Route Groups

`(public)` and `(auth)` are organizational route groups. They do not appear in the URL.

Public routes:
- `/`
- `/blogs`
- `/blogs/[slug]`

Authentication route:
- `/login`

Administrative routes:
- `/admin`
- `/admin/blogs`
- `/admin/projects`
- `/admin/skills`
- `/admin/about`
- `/admin/settings`
- `/admin/homepage`

The `/admin/homepage` route is reserved for Section 4.

---

# 4. Frontend Architecture

## 4.1 Component Organization

Components should be divided according to their responsibility.

### Shared Components

Reusable components used in multiple parts of the application.

Examples:
- Navbar.
- Footer.
- Form fields.
- Buttons.
- Loading states.
- Error states.

### Public Components

Components specifically used by the public website.

Examples:
- Hero.
- Floating project previews.
- About section.
- Projects section.
- Tech Stack section.
- Latest Blog section.
- Contact section.
- Blog cards.
- Article content renderer.

### Admin Components

Components specifically used by the CMS.

Examples:
- Admin navigation.
- Dashboard overview.
- Blog editor.
- Project form.
- Skills manager.
- About editor.
- Image uploader.
- Homepage layout editor.

Avoid mixing public presentation components with administrative components unless there is a genuine reason to reuse them.

## 4.2 Feature-Based Organization

The `features/` directory should contain functionality grouped by domain.

Proposed structure:

```text
features/
├── blogs/
│   ├── components/
│   ├── schemas/
│   ├── actions/
│   └── types.ts
│
├── projects/
│   ├── components/
│   ├── schemas/
│   ├── actions/
│   └── types.ts
│
├── skills/
│   ├── components/
│   ├── schemas/
│   ├── actions/
│   └── types.ts
│
├── about/
│   ├── components/
│   ├── schemas/
│   ├── actions/
│   └── types.ts
│
└── homepage/
    ├── components/
    ├── schemas/
    ├── actions/
    └── types.ts
```

Each feature owns its relevant UI, validation, and operations.

## 4.3 Styling Architecture

Use CSS Modules.

Responsibilities:
- Component-specific styles belong in `.module.css` files.
- Global styles belong in `globals.css`.
- Shared design tokens should use CSS custom properties.
- Avoid duplicated style definitions.
- Keep responsive styles close to their components where practical.

Proposed styling structure:

```text
styles/
├── tokens.css
├── reset.css
└── typography.css
```

The existing visual design from the CodePen prototype is the primary reference for the homepage.

Do not redesign the visual identity during technical implementation without explicit approval.

---

# 5. Backend Architecture

## 5.1 Appwrite

Appwrite is the backend platform.

It provides:
- Authentication.
- Database operations.
- File storage.

The Next.js application communicates with Appwrite through a controlled application layer.

## 5.2 Application Layer

The `lib/` directory contains shared infrastructure and integrations.

Proposed structure:

```text
lib/
├── appwrite/
│   ├── client.ts
│   ├── server.ts
│   ├── auth.ts
│   ├── databases.ts
│   └── storage.ts
│
├── utils/
└── validations/
```

Responsibilities:

- `client.ts`: Browser-safe Appwrite client configuration, only when required.
- `server.ts`: Server-side Appwrite configuration.
- `auth.ts`: Session and administrator authentication helpers.
- `databases.ts`: Database access utilities.
- `storage.ts`: File storage utilities.
- `validations/`: Shared validation schemas where appropriate.

Do not initialize privileged server credentials in browser code.

## 5.3 Server-side Operations

All privileged CMS operations must execute through the server-side application layer.

Examples:
- Creating blog articles.
- Updating projects.
- Deleting skills.
- Uploading administrative media.
- Updating homepage configuration.

Each operation must:
1. Verify the administrator session.
2. Validate the input.
3. Perform the requested operation.
4. Return a safe and predictable response.

Never trust client-provided authorization information.

---

# 6. Authentication Architecture

## 6.1 Authentication Provider

Use Appwrite Auth.

The application has one administrator account.

Public registration is disabled.

## 6.2 Authentication Flow

```mermaid
flowchart TD
    U[User visits /admin]
    C{Valid session?}
    L[Redirect to /login]
    D[Load Admin Page]
    S[User submits credentials]
    A[Appwrite Auth]
    V{Authentication successful?}
    E[Display error]
    T[Establish secure session]

    U --> C
    C -->|No| L
    C -->|Yes| D
    L --> S
    S --> A
    A --> V
    V -->|No| E
    V -->|Yes| T
    T --> D
```

## 6.3 Session Management

The implementation must use a secure server-compatible session strategy.

Requirements:
- Secure cookie handling.
- HTTP-only cookies where applicable.
- Appropriate SameSite configuration.
- Session expiration handling.
- Secure logout.
- Session validation on protected operations.

The exact Appwrite session integration must be verified against the official Appwrite SDK and Next.js integration capabilities during Section 2.

## 6.4 Authorization

The application only supports one administrator.

Authorization must be enforced on the server for every protected operation.

Client-side redirects are only a user experience mechanism, not a security boundary.

---

# 7. Database Architecture

## 7.1 General Structure

Use Appwrite Databases to store application content.

The database should be organized by content domain.

Proposed collections:

```text
portfolio_database/
├── blogs
├── projects
├── skills
├── about
├── experiences
├── site_settings
└── homepage_layout
```

The exact Appwrite collection and attribute configuration will be established during implementation.

## 7.2 Blogs

Collection: `blogs`

Fields:

| Field | Type | Description |
|---|---|---|
| title | String | Article title |
| slug | String | Unique article URL |
| excerpt | String | Article summary |
| thumbnail | String | Storage file reference |
| content | String | Markdown source |
| status | String | draft / published |
| publishedAt | DateTime | Publication date |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Update timestamp |

Requirements:
- Slugs must be unique.
- Only published articles are publicly accessible.
- Markdown source is stored as text.
- Draft content must remain private.

## 7.3 Projects

Collection: `projects`

Fields:

| Field | Type | Description |
|---|---|---|
| title | String | Project name |
| description | String | Project description |
| image | String | Storage file reference |
| githubUrl | String | GitHub URL |
| liveDemoUrl | String | Demo URL |
| destinationUrl | String | Optional destination |
| isVisible | Boolean | Public visibility |
| displayOrder | Integer | Display ordering |

## 7.4 Skills

Collection: `skills`

Fields:
- name
- category
- displayOrder

Allowed categories:
- Programming Languages.
- Frameworks.
- Tools.

## 7.5 About

Collection: `about`

Fields:
- description
- profileImage
- updatedAt

## 7.6 Experiences

Collection: `experiences`

Fields:
- title
- organization
- description
- startDate
- endDate
- displayOrder

## 7.7 Site Settings

Collection: `site_settings`

Fields:
- heroTitle
- heroSubtitle
- contactEmail
- githubUrl
- instagramUrl
- linkedinUrl
- latestBlogLimit
- updatedAt

## 7.8 Homepage Layout

Collection: `homepage_layout`

Fields:
- desktopLayout
- mobileLayout
- updatedAt

Layout configuration must be stored as structured JSON-compatible data.

Example:

```json
{
  "desktopLayout": [
    {
      "projectId": "project_id",
      "x": 12,
      "y": 20,
      "width": 320,
      "rotation": -4,
      "zIndex": 2,
      "visible": true
    }
  ],
  "mobileLayout": []
}
```

This is an example of the logical data structure, not a fixed database schema.

Do not store arbitrary CSS or executable JavaScript in the layout configuration.

---

# 8. Data Access Architecture

## 8.1 Public Data

Public pages may retrieve:
- Published blogs.
- Visible projects.
- Public skills.
- About information.
- Public experience information.
- Public site settings.
- Public homepage layout.

Only data intended for public display may be exposed.

## 8.2 Private Data

Administrative operations include:
- Reading drafts.
- Creating content.
- Editing content.
- Deleting content.
- Uploading media.
- Updating settings.
- Updating homepage configuration.

These operations require administrator authentication.

## 8.3 Data Access Rules

| Operation | Public | Administrator |
|---|---|---|
| Read published blogs | Yes | Yes |
| Read drafts | No | Yes |
| Create blogs | No | Yes |
| Update blogs | No | Yes |
| Delete blogs | No | Yes |
| Read visible projects | Yes | Yes |
| Manage projects | No | Yes |
| Read public skills | Yes | Yes |
| Manage skills | No | Yes |
| Read public About | Yes | Yes |
| Manage About | No | Yes |
| Read homepage configuration | Yes | Yes |
| Update homepage configuration | No | Yes |

The exact enforcement mechanism must use appropriate Appwrite permissions and server-side authorization.

---

# 9. File Storage Architecture

Use Appwrite Storage.

## 9.1 File Categories

| Category | Usage |
|---|---|
| Blog Images | Article thumbnails and content images |
| Project Images | Project screenshots |
| Profile Images | Profile and About section |
| Homepage Media | Additional homepage assets if required |

## 9.2 Storage Requirements

- Validate uploaded file types.
- Limit file sizes.
- Use safe file names or generated identifiers.
- Avoid exposing private files.
- Store file references in database documents.
- Avoid storing image binaries directly in database documents.

The application should use consistent image handling and cleanup when associated content is deleted.

---

# 10. Blog Rendering Architecture

## 10.1 Content Pipeline

Blog content is written and stored as Markdown.

Rendering pipeline:

```mermaid
flowchart TD
    E[Markdown Editor]
    DB[Appwrite Database]
    F[Fetch Published Article]
    P[Markdown Processing]
    S[Sanitization]
    R[Rendered Article]

    E --> DB
    DB --> F
    F --> P
    P --> S
    S --> R
```

## 10.2 Requirements

- Support standard Markdown.
- Support GitHub Flavored Markdown.
- Support code blocks.
- Support headings and lists.
- Support links and images.
- Sanitize rendered HTML.
- Do not execute arbitrary embedded scripts.

---

# 11. Homepage Interaction Architecture

## 11.1 Floating Project Objects

The floating project background is a frontend interaction.

It should not require continuous backend communication.

Responsibilities:
- Independent movement.
- Blur and hover behavior.
- Dragging.
- Release momentum.
- Boundary handling.
- Responsive positioning.

Recommended implementation:
- CSS for visual presentation.
- Pointer Events for dragging.
- `requestAnimationFrame` for movement calculations.
- Local component state or refs for interaction state.

## 11.2 Homepage Configuration

The initial homepage may use static configuration.

After Section 4, the frontend should read its configuration from Appwrite.

The frontend must provide sensible defaults if configuration cannot be loaded.

---

# 12. Caching and Data Synchronization

## 12.1 Public Pages

Public content may use Next.js caching and revalidation.

Requirements:
- Newly published articles should appear on the blog listing and homepage.
- Updated projects should reflect on the homepage.
- Updated skills and About content should be reflected publicly.
- Deleted or unpublished content must no longer appear publicly.

## 12.2 CMS Updates

After a successful content mutation:
- Revalidate affected public pages.
- Ensure the public website reflects the latest published content.
- Avoid unnecessary full-site cache invalidation.

Potential Next.js mechanisms:
- `revalidatePath`
- `revalidateTag`

Use the appropriate mechanism according to the data-fetching architecture.

---

# 13. Error Handling

The application should provide predictable error handling.

Categories:
- Authentication errors.
- Authorization errors.
- Validation errors.
- Database errors.
- Storage errors.
- Missing content.
- Network errors.

Requirements:
- Do not expose private server error details to visitors.
- Display clear user-facing messages.
- Log useful technical information server-side.
- Provide loading, success, empty, and failure states where appropriate.

---

# 14. Environment Configuration

Sensitive configuration must be stored in environment variables.

Example `.env.example`:

```env
NEXT_PUBLIC_APPWRITE_ENDPOINT=
NEXT_PUBLIC_APPWRITE_PROJECT_ID=
APPWRITE_DATABASE_ID=

APPWRITE_API_KEY=
APPWRITE_SESSION_SECRET=
```

The exact variables depend on the selected Appwrite authentication and server integration strategy.

Rules:
- `NEXT_PUBLIC_` variables must never contain secrets.
- Private API keys must only be accessed server-side.
- `.env.local` must not be committed.
- Vercel environment variables must be configured separately.
- Never hardcode credentials.

---

# 15. Deployment Architecture

## 15.1 Hosting

The Next.js application is deployed on Vercel.

## 15.2 Source Control

GitHub is the source repository.

Suggested branch strategy:

```text
main
├── f/homepage
├── f/auth
├── f/cms
└── f/homepage-cms
```

Feature branches should be merged after review and testing.

## 15.3 Deployment Flow

```mermaid
flowchart TD
    DEV[Local Development]
    GIT[GitHub Feature Branch]
    PR[Pull Request / Review]
    MAIN[Main Branch]
    V[ Vercel Production Deployment ]

    DEV --> GIT
    GIT --> PR
    PR --> MAIN
    MAIN --> V
```

Preview deployments should be used to test feature branches before merging into production.

---

# 16. Development Architecture Rules

These rules apply throughout implementation:

1. Use TypeScript.
2. Use Next.js App Router.
3. Use CSS Modules for component styling.
4. Keep server-side and client-side responsibilities separate.
5. Prefer Server Components by default.
6. Do not expose private credentials in client-side code.
7. Validate all administrative inputs.
8. Enforce authorization on the server.
9. Keep public and private data access separate.
10. Reuse shared data models.
11. Avoid duplicate content records.
12. Do not introduce unnecessary dependencies.
13. Do not store arbitrary executable code in database configuration.
14. Preserve the approved visual design.
15. Do not introduce icons into the public website.
16. Do not make unrelated changes outside the current development scope.

---

# 17. Architecture Decisions Pending Validation

The following implementation details are intentionally not finalized:

| Area | Pending Decision |
|---|---|
| Appwrite SDK strategy | Exact server/client SDK setup |
| Authentication | Secure session integration with Next.js |
| Database permissions | Exact collection and document permission configuration |
| Markdown editor | Specific editor package |
| Syntax highlighting | Specific rendering plugin |
| Image optimization | Appwrite Storage and Next.js image configuration |
| Caching | Exact revalidation strategy |
| Homepage editor | Exact interaction implementation |
| Error monitoring | Whether an external monitoring service is necessary |

These details should be validated during the relevant development section.

Do not invent unsupported API behavior or assume a particular SDK method exists. Consult the installed package types and official documentation during implementation.

---

# 18. Architecture Completion Criteria

The architecture is considered implemented when:

- The Next.js application follows the defined structural separation.
- Appwrite integration is centralized.
- Authentication and authorization work server-side.
- Database collections match the approved data model.
- Public data is separated from private administrative data.
- File storage works correctly.
- Markdown content renders safely.
- Homepage configuration can be loaded and validated.
- Vercel deployment works.
- Secrets are managed securely.
- The application follows the development architecture rules.
