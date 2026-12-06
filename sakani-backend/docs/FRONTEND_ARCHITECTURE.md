# Sakani Frontend Architectural Blueprint

> **Status:** Approved Architectural Specification (Pre-Implementation)  
> **Target Stack:** Next.js (App Router), TypeScript (`strict: true`), Tailwind CSS, Lucide React  
> **Backend API:** Spring Boot 4 / Java 21 (`http://localhost:8080`, Hexagonal Architecture)  
> **Visual Baseline:** Google Stitch — *Sakani Editorial Light* Design System  

---

## Architecture Overview

Sakani’s frontend uses a **Feature-Based Modular Architecture** aligned 1:1 with the Spring Boot backend’s bounded contexts (`identity` and `property-management`), connected through a Next.js rewrite proxy (`/api/v1/:path*`) and a single normalized HTTP client.

```mermaid
flowchart LR
    subgraph Browser["Browser (Client Boundary)"]
        Pages["Next.js App Router Pages<br/>(/, /login, /register, /dashboard/properties)"]
        Identity["features/identity<br/>(AuthProvider, Forms, AuthGuard)"]
        PropMgmt["features/property-management<br/>(Catalog, Portfolio, Drawer, KPIs)"]
        Shared["shared/<br/>(apiClient, UI Primitives, Image Resolver)"]
    end

    subgraph NextBFF["Next.js Server / Proxy"]
        Rewrites["next.config rewrites<br/>/api/v1/:path* -> localhost:8080/api/v1/:path*"]
    end

    subgraph SpringBoot["Spring Boot Backend (:8080)"]
        AuthCtrl["AuthController<br/>/api/v1/auth/**"]
        PropCtrl["PropertyController<br/>/api/v1/properties/**"]
        ErrAdvice["GlobalExceptionHandler<br/>(@RestControllerAdvice)"]
    end

    Pages --> Identity
    Pages --> PropMgmt
    Identity --> Shared
    PropMgmt --> Shared
    Shared -->|Same-Origin JSON + Bearer JWT| Rewrites
    Rewrites --> AuthCtrl
    Rewrites --> PropCtrl
    AuthCtrl -.-> ErrAdvice
    PropCtrl -.-> ErrAdvice
```

---

## 1. Design System Tokens (*Sakani Editorial Light*)

All tokens below are extracted directly from the Google Stitch `editorial-light` Tailwind configuration and HTML specifications. Both the public Homepage, Auth views (`/login`, `/register`), Owner Dashboard (`/dashboard/properties`), and the Add/Edit Property Drawer must consume these exact tokens.

### 1.1 Color Palette

| Token Name | Hex Value | Tailwind Utility Example | Usage in Stitch UI |
|---|---|---|---|
| `primary` | `#047857` | `bg-primary`, `text-primary` | Primary CTA buttons, search button, active dot, brand accent |
| `on-primary` | `#FFFFFF` | `text-on-primary` | Text/icons inside `primary` buttons |
| `primary-container` | `#ECFDF5` | `bg-primary-container` | Active sidebar nav pill, `AVAILABLE` badge, icon badges |
| `on-primary-container` | `#065F46` | `text-on-primary-container` | Text inside `primary-container` badges & active sidebar link |
| `secondary` | `#0F172A` | `bg-secondary` | Dark secondary CTA (*"List Your Property"*) |
| `on-secondary` | `#FFFFFF` | `text-on-secondary` | Text inside `secondary` buttons |
| `surface` | `#F8F9FA` | `bg-surface` | Global page background canvas |
| `on-surface` | `#0F172A` | `text-on-surface` | Headings, body emphasis, prices, primary nav links |
| `on-surface-variant` | `#64748B` | `text-on-surface-variant` | Subtitles, addresses, `m²` area, muted labels, inactive nav |
| `surface-container-low` | `#F1F5F9` | `bg-surface-container-low` | Filter pill tracks, image placeholder bg, secondary icon buttons |
| `surface-container` | `#FFFFFF` | `bg-surface-container` | Cards, sticky header, sidebar, inputs, drawers |
| `surface-container-high` | `#F8FAFC` | `bg-surface-container-high` | Search bar input fill, card footer strips, sidebar profile card |
| `outline` | `#E5E7EB` | `border-outline` | `1px` borders on cards, dividers, sticky header, sidebar |
| `outline-variant` | `#CBD5E1` | `hover:border-outline-variant` | Card & control hover border states |
| `warning` | `#D97706` | `bg-warning` | Status indicator dot for `RENTED` |
| `on-warning` | `#2A2A2A` | `text-on-warning` | High-contrast warning text on bright warning surface |
| `warning-container` | `#FFFBEB` | `bg-warning-container` | `RENTED` status pill background, Rented KPI icon container |
| `on-warning-container` | `#92400E` | `text-on-warning-container` | `RENTED` pill text, Rented KPI sub-label (`% occupied`) |
| `error` | `#DC2626` | `text-error`, `border-error` | Delete icon hover state, form validation messages, error banners |
| `on-error` | `#FFFFFF` | `text-on-error` | Text inside solid error elements |

### 1.2 Typography (`next/font/google`)

| Role | Google Font Family | Weights | Tailwind Family Token |
|---|---|---|---|
| Display / Headings / Card Titles | `Plus Jakarta Sans` | `600`, `700`, `800` | `font-display`, `font-headline`, `font-title` |
| Body Copy / UI Labels | `Inter` | `400`, `500`, `600`, `700` | `font-body`, `font-label` |

| Type Token | Font Size | Line Height | Letter Spacing | Weight | Usage |
|---|---|---|---|---|---|
| `display-lg` | `48px` | `56px` | `-1.2px` | `700` | Desktop hero H1 |
| `display-lg-mobile` | `32px` | `40px` | `-0.6px` | `700` | Mobile hero H1 |
| `headline-lg` | `32px` | `40px` | `-0.6px` | `700` | Section titles (*Latest Available Listings*), Dashboard H1 |
| `headline-md` | `22px` | `30px` | `-0.3px` | `600` | Brand wordmark, Bento card headings, KPI numeric values |
| `title-md` | `17px` | `24px` | `-0.2px` | `600` | Property card titles (Homepage), MAD prices, Drawer title |
| `body-md` | `15px` | `24px` | `0px` | `400` | Hero/bento subtitles, dashboard property card titles (`font-semibold`) |
| `body-sm` | `14px` | `20px` | `0px` | `400` | Addresses, `m²` surface labels, footer links, `"Showing X units"` |
| `label-lg` | `14px` | `20px` | `0px` | `500` | Nav links, CTA buttons, filter pills, KPI labels, sidebar links |
| `label-sm` | `12px` | `16px` | `0.3px` | `600` | Uppercase type/status badges, search pill micro-labels, `"SOON"` tags |

> **Numeric Rule:** Apply Tailwind `tabular-nums` on all prices (`MAD`), surface areas (`m²`), KPI counters, and unit counters to prevent layout jitter during live filtering or status toggles.

### 1.3 Radii, Spacing, Shadows & Motion

| Category | Token | Exact Value | Applied To |
|---|---|---|---|
| **Border Radius** | `sm` | `8px` | Logo mark container, KPI icon badges, inactive sidebar nav items |
| | `DEFAULT` | `12px` | Sidebar user profile card, standard form inputs |
| | `md` | `14px` | Intermediate containers |
| | `lg` | `16px` | Property cards, KPI cards, bento cards, filter bar, floating glass pill |
| | `xl` | `24px` | Hero photo collage frames, mobile search bar container |
| | `full` | `9999px` | Primary/secondary buttons, status/type badges, search inputs, active sidebar pill |
| **Spacing** | `gutter-xs` | `4px` | Micro gaps (badge dot to text, label stack) |
| | `gutter-sm` | `8px` | Icon-to-label gaps, action button groups |
| | `gutter-md` | `12px` | Filter bar items, nav item padding, card inner gaps |
| | `gutter-lg` | `16px` | KPI grid gap, header padding, KPI card padding |
| | `gutter-xl` | `24px` | Property card grid gap, card body padding, section gaps |
| | `section` | `64px` | Vertical rhythm between landing sections |
| | `page-margin` | `32px` | Horizontal page padding (`px-page-margin`) |
| **Shadows** | `.editorial-shadow` | `0 8px 30px rgba(15, 23, 42, 0.04)` | Cards, KPI cards, bento panels, filter bar, hero images |
| | `.editorial-shadow-lg` | `0 20px 50px rgba(15, 23, 42, 0.08)` | Floating hero search pill, glass stats badge, Slide-Over Drawer |
| **Transitions** | `state-change` | `120ms ease-out` | Button hover, border highlights, filter pills, status toggles |
| | `surface-enter` | `220ms cubic-bezier(0.2, 0, 0, 1)` | Slide-over Add/Edit Property Drawer & confirmation modal entrance |

### 1.4 Icon Mapping (Stitch `Material Symbols Outlined` → `lucide-react`)

Because the Next.js codebase uses `lucide-react` rather than Google’s Material Symbols font, map every Stitch icon consistently:

| Stitch Icon | `lucide-react` Component | Size | Context |
|---|---|---|---|
| Custom SVG House | `<SakaniLogo />` (inline SVG) | `19–20px` | Header, sidebar, footer, auth card brand mark |
| `location_on` | `MapPin` | `15–18px` | Hero city field, card addresses |
| `home_work` | `Building2` | `18px` | Hero property type selector |
| `payments` | `Banknote` | `18px` | Hero max budget, Revenue KPI card |
| `search` | `Search` | `18px` | Hero search CTA, Dashboard search input |
| `real_estate_agent` | `Home` | `22px` | *For Property Owners* bento icon |
| `verified_user` | `ShieldCheck` | `22px` | *For Tenants* bento icon |
| `check_circle` | `CheckCircle2` | `18px` | Bento checklist, Available Units KPI icon |
| `dashboard` | `LayoutDashboard` | `18px` | Sidebar *Overview* |
| `apartment` | `Building2` | `18px` | Sidebar *Properties* |
| `group` | `Users` | `18px` | Sidebar *Tenants* (`SOON`) |
| `description` | `FileText` | `18px` | Sidebar *Contracts* (`SOON`) |
| `settings` | `Settings` | `18px` | Sidebar *Settings* |
| `logout` | `LogOut` | `17px` | Sidebar profile card logout button |
| `add` | `Plus` | `18px` | `+ Add Property` CTA |
| `domain` | `Building` | `18px` | *Total Properties* KPI icon |
| `key` | `KeyRound` | `18px` | *Rented Units* KPI icon |
| `grid_view` | `LayoutGrid` | `18px` | Grid view toggle |
| `view_list` | `List` | `18px` | List view toggle |
| `straighten` | `Ruler` | `16px` | Card surface area (`m²`) |
| `edit` | `Pencil` | `16px` | Property card edit button |
| `delete` | `Trash2` | `16px` | Property card delete button |

---

## 2. Feature-Based Folder Structure

Organized cleanly under `src/` with strict separation between routing (`app/`), bounded-context features (`features/`), and cross-cutting primitives (`shared/`).

```text
sakani-frontend/
├── next.config.ts                                   # API rewrites (/api/v1/* -> :8080) & image config
├── tailwind.config.ts                               # Editorial Light tokens (or @theme in globals.css)
├── public/
│   └── images/
│       └── properties/                              # Local deterministic architectural fallback images
│           ├── hero-villa.jpg
│           ├── hero-interior.jpg
│           ├── apartment-1.jpg
│           ├── apartment-2.jpg
│           ├── villa-1.jpg
│           ├── studio-1.jpg
│           ├── house-1.jpg
│           └── room-1.jpg
└── src/
    ├── app/
    │   ├── globals.css                              # Tailwind directives + .editorial-shadow utilities
    │   ├── layout.tsx                               # [SERVER] Root layout, Plus Jakarta Sans + Inter, <AuthProvider>
    │   ├── (public)/
    │   │   ├── page.tsx                             # [SERVER] Homepage shell rendering PublicNavbar + Hero + Listings + ValueProps + Footer
    │   │   ├── login/
    │   │   │   └── page.tsx                         # [SERVER] Shell rendering LoginForm card
    │   │   └── register/
    │   │       └── page.tsx                         # [SERVER] Shell rendering RegisterForm card (reads ?role= searchParam)
    │   └── (dashboard)/
    │       └── dashboard/
    │           ├── layout.tsx                       # [CLIENT/GUARDED] AuthGuard + Sidebar + responsive mobile nav
    │           └── properties/
    │               └── page.tsx                     # [CLIENT] Owner Properties Portfolio workspace
    │
    ├── features/
    │   ├── identity/
    │   │   ├── types/
    │   │   │   └── auth.types.ts                    # Role, RegisterRequest, LoginRequest, AuthResponse, AuthUser
    │   │   ├── api/
    │   │   │   └── auth.api.ts                      # register(), login() wrapping apiClient
    │   │   ├── context/
    │   │   │   └── AuthContext.tsx                  # [CLIENT] AuthProvider, localStorage sync, isHydrated state
    │   │   ├── hooks/
    │   │   │   └── useAuth.ts                       # [CLIENT] Typed consumer hook for AuthContext
    │   │   └── components/
    │   │       ├── AuthGuard.tsx                    # [CLIENT] Protects /dashboard/*, enforces OWNER/ADMIN role
    │   │       ├── LoginForm.tsx                    # [CLIENT] Editorial Light login card + field error display
    │   │       └── RegisterForm.tsx                 # [CLIENT] Editorial Light register card + OWNER/TENANT role selector
    │   │
    │   └── property-management/
    │       ├── types/
    │       │   └── property.types.ts                # PropertyType, PropertyStatus, Commands, PropertyResponse, Filters
    │       ├── api/
    │       │   └── property.api.ts                  # getAll, getByStatus, getByOwner, getById, create, update, updateStatus, remove
    │       ├── utils/
    │       │   ├── property-image.ts                # Deterministic fallback image resolver by PropertyType (+ ID variant)
    │       │   └── property-metrics.ts              # Pure KPI calculations (total, available, rented, occupancy %, monthly MAD revenue)
    │       └── components/
    │           ├── PublicListingsSection.tsx        # [CLIENT] Hero Search Pill + "Latest Available Listings" 3-col grid
    │           ├── PropertyCard.tsx                 # [CLIENT] Reusable card supporting "public" and "owner" (grid/list) variants
    │           ├── StatusBadge.tsx                  # [SHARED/CLIENT] Renders AVAILABLE / RENTED / UNDER_MAINTENANCE / UNAVAILABLE pills
    │           ├── PortfolioKpiGrid.tsx             # [CLIENT] 4 KPI cards (Total, Available, Rented, Est. Monthly Revenue)
    │           ├── PortfolioFilterBar.tsx           # [CLIENT] Status pills, Type/City selects, unit count, Grid/List toggle
    │           ├── OwnerPropertiesWorkspace.tsx     # [CLIENT] Orchestrates owner fetch, search/filters, optimistic/confirmed mutations
    │           ├── PropertyFormDrawer.tsx           # [CLIENT] Slide-over Add/Edit drawer (Create & Update modes + validation)
    │           └── DeletePropertyDialog.tsx         # [CLIENT] Editorial confirmation modal before DELETE
    │
    └── shared/
        ├── api/
        │   ├── api-client.ts                        # Centralized fetch wrapper (Bearer token, 204 handling, error normalizer)
        │   └── api-error.types.ts                   # NormalizedApiError, BackendFieldErrors, BackendMessageError
        ├── components/
        │   ├── SakaniLogo.tsx                       # [SERVER] Geometric house SVG + Sakani wordmark
        │   ├── PublicNavbar.tsx                     # [CLIENT] Sticky glass header (auth-aware Sign In / Dashboard / Logout)
        │   ├── PublicFooter.tsx                     # [SERVER] Minimal footer matching Stitch spec
        │   ├── DualRoleValueSection.tsx             # [SERVER] "For Property Owners" & "For Tenants" bento cards
        │   └── DashboardSidebar.tsx                 # [CLIENT] 240px white sidebar + disabled SOON items + user profile card
        └── utils/
            └── formatters.ts                        # formatMAD(), formatArea(), getInitials()
```

### Server vs. Client Component Boundary Summary

| Component / Route | Type | Justification |
|---|---|---|
| `src/app/layout.tsx` | **Server Component** | Loads Google Fonts via `next/font/google`, sets HTML metadata, wraps children with Client `<AuthProvider>`. |
| `src/app/(public)/page.tsx` | **Server Component** | Composes static sections (`DualRoleValueSection`, `PublicFooter`) and mounts Client interactive sections (`PublicNavbar`, `PublicListingsSection`). |
| `PublicFooter`, `SakaniLogo`, `DualRoleValueSection` | **Server Components** | Zero client state or browser APIs required; zero JS shipped for static sections. |
| `PublicNavbar` | **Client Component** | Needs `useAuth()` after hydration to toggle between *Sign In / Get Started* and *Dashboard / Logout*. |
| `PublicListingsSection` | **Client Component** | Manages Hero Search Pill (`City`, `Property Type`, `Max Budget`) and live client filtering over `AVAILABLE` properties fetched via `/api/v1/properties?status=AVAILABLE`. |
| `LoginForm`, `RegisterForm` | **Client Components** | Form state, client/server validation feedback, `useAuth().setSession()`, and role-based `useRouter()` navigation. |
| `(dashboard)/dashboard/layout.tsx`, `AuthGuard`, `OwnerPropertiesWorkspace`, `PropertyFormDrawer` | **Client Components** | Requires `localStorage` JWT hydration, protected-route redirects, interactive filter/search/grid-list state, and authenticated CRUD mutations. |

---

## 3. TypeScript Contracts (Strict Backend DTO Alignment)

Every contract below maps 1:1 to the Spring Boot Java DTOs/Enums inspected in `sakani-backend`.

### 3.1 Identity Contracts (`src/features/identity/types/auth.types.ts`)

```typescript
/** Mirrors com.sakani.identity.domain.model.Role */
export type Role = 'TENANT' | 'OWNER' | 'ADMIN';

/** Mirrors com.sakani.identity.application.dto.RegisterRequest */
export interface RegisterRequest {
  firstName: string;          // @NotBlank
  lastName: string;           // @NotBlank
  username: string;           // @NotBlank, length 3..30
  email: string;              // @NotBlank, valid @Email
  password: string;           // @NotBlank, min 6 chars
  phoneNumber?: string;       // Optional
  address?: string;           // Optional
  role: Role;                 // @NotNull
}

/** Mirrors com.sakani.identity.application.dto.LoginRequest */
export interface LoginRequest {
  email: string;              // @NotBlank, valid @Email
  password: string;           // @NotBlank
}

/** Mirrors com.sakani.identity.application.dto.AuthResponse */
export interface AuthResponse {
  token: string;
  id: number;                 // Long in Java
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
}

/** Stored client-side user profile (excludes token for clean separation) */
export type AuthUser = Omit<AuthResponse, 'token'>;
```

### 3.2 Property Management Contracts (`src/features/property-management/types/property.types.ts`)

```typescript
/** Mirrors com.sakani.propertymanagement.domain.model.PropertyType */
export type PropertyType = 'APARTMENT' | 'HOUSE' | 'STUDIO' | 'VILLA' | 'ROOM';

/**
 * Mirrors com.sakani.propertymanagement.domain.model.PropertyStatus
 * Note: Backend defines 4 states; UI primary filter & quick-toggle focus on AVAILABLE <-> RENTED,
 * while badge rendering must safely handle UNDER_MAINTENANCE & UNAVAILABLE if returned by API.
 */
export type PropertyStatus = 'AVAILABLE' | 'RENTED' | 'UNDER_MAINTENANCE' | 'UNAVAILABLE';

/** Mirrors com.sakani.propertymanagement.application.dto.CreatePropertyCommand */
export interface CreatePropertyCommand {
  title: string;              // @NotBlank
  description?: string;       // Optional
  address: string;            // @NotBlank
  city: string;               // @NotBlank
  monthlyPrice: number;       // @NotNull, @Positive (> 0), BigDecimal in Java
  area: number;               // @NotNull, @Positive (> 0), Double in Java
  type: PropertyType;         // @NotNull
  ownerId: number;            // @NotNull (injected from authenticated AuthUser.id)
}

/**
 * Mirrors com.sakani.propertymanagement.application.dto.UpdatePropertyCommand
 * Note: Backend intentionally omits ownerId on update.
 */
export interface UpdatePropertyCommand {
  title: string;
  description?: string;
  address: string;
  city: string;
  monthlyPrice: number;
  area: number;
  type: PropertyType;
}

/** Mirrors com.sakani.propertymanagement.application.dto.UpdatePropertyStatusCommand */
export interface UpdatePropertyStatusCommand {
  status: PropertyStatus;     // @NotNull
}

/** Mirrors com.sakani.propertymanagement.application.dto.PropertyResponse */
export interface PropertyResponse {
  id: number;
  title: string;
  description: string | null;
  address: string;
  city: string;
  monthlyPrice: number;
  area: number;
  status: PropertyStatus;
  type: PropertyType;
  ownerId: number;
}

/** Client-side filtering state for Homepage & Owner Dashboard */
export interface PublicPropertyFilters {
  city: string | 'ALL';
  type: PropertyType | 'ALL';
  maxBudget: number | null;
}

export interface OwnerPortfolioFilters {
  search: string;
  status: 'ALL' | 'AVAILABLE' | 'RENTED';
  type: PropertyType | 'ALL';
  city: string | 'ALL';
  viewMode: 'grid' | 'list';
}
```

### 3.3 Backend Error Contracts (`src/shared/api/api-error.types.ts`)

Mirrors `com.sakani.core.exceptions.GlobalExceptionHandler`:

```typescript
/** Returned by handleNotFound (404) & handleBusinessRuleViolation (400) */
export interface BackendMessageError {
  timestamp: string;
  status: number;
  message: string;
}

/** Returned by handleValidationErrors (400) */
export interface BackendValidationError {
  timestamp: string;
  status: number;
  errors: Record<string, string>; // e.g. { email: "Invalid email format", password: "..." }
}

/** Unified error object thrown by apiClient across the frontend */
export interface NormalizedApiError {
  status: number;
  message: string;
  fieldErrors?: Record<string, string>;
}
```

> **Backend Edge-Case Warning:** `UserJpaEntity` enforces a DB `UNIQUE` constraint on `username`, while `RegisterService` only checks `existsByEmail(...)`. Registering a duplicate `username` throws an unhandled `DataIntegrityViolationException` (HTTP `500`). The error normalizer must fall back gracefully when Spring returns a default `500` payload instead of `GlobalExceptionHandler`’s structure.

---

## 4. API Client & CORS Strategy

### 4.1 Zero-CORS Strategy via Next.js `rewrites`

Spring Boot (`SecurityConfig.java`) does not declare a `CorsConfigurationSource` bean or `@CrossOrigin` annotations. To eliminate browser CORS preflight blocks completely during local development and cleanly decouple the backend origin from client code:

- **Proxy Rule in `next.config.ts`:**
  - `source`: `'/api/v1/:path*'`
  - `destination`: `` `${process.env.NEXT_PUBLIC_API_PROXY_TARGET ?? 'http://localhost:8080'}/api/v1/:path*` ``
- **Client Request Origin:** Every browser fetch targets **relative same-origin URLs** (`/api/v1/auth/login`, `/api/v1/properties`, etc.). The Next.js server transparently proxies requests to `http://localhost:8080/api/v1/...`.

### 4.2 Centralized HTTP Client (`src/shared/api/api-client.ts`)

Design a single typed `apiClient` wrapper around native `fetch` with these non-negotiable responsibilities:

1. **Base Path & Headers:**
   - Prepends `/api/v1` to relative endpoints.
   - Sets `Accept: application/json` on all requests and `Content-Type: application/json` whenever a request body is present.
2. **Automatic JWT Injection:**
   - Reads the active JWT from the centralized token accessor (backed by `localStorage` key `sakani_auth_token`).
   - Attaches `Authorization: Bearer <token>` automatically when a token exists (unless explicitly opted out via `skipAuth: true` for `/auth/login` and `/auth/register`).
3. **Response Handling:**
   - Checks `response.status === 204` (critical for `DELETE /api/v1/properties/{id}`) and resolves `undefined as T` without attempting `response.json()`.
   - Safely parses JSON only when `content-type` includes `application/json`.
4. **Error Normalization (`GlobalExceptionHandler` Parser):**
   - If `!response.ok`:
     - If payload contains `errors` (record of field messages from `MethodArgumentNotValidException`), throw `NormalizedApiError` with `message: "Please fix the highlighted validation errors."` and `fieldErrors: payload.errors`.
     - If payload contains `message` (from `ResourceNotFoundException`, `IllegalArgumentException`, or `IllegalStateException`), throw `NormalizedApiError` with `message: payload.message`.
     - Otherwise, map fallback HTTP codes (`401`/`403` -> `"Session expired or unauthorized."`, `500` -> `"An unexpected server error occurred. Please check if username/email is already taken or try again."`).
   - On `401 Unauthorized` (when backend JWT filter is enabled in the future), trigger an auth-clearing callback so stale tokens auto-logout cleanly.

### 4.3 Endpoint Mapping Table

| Module | Method & Function | Backend Endpoint | Request Payload | Success Status & Return Type |
|---|---|---|---|---|
| `auth.api.ts` | `register(dto)` | `POST /api/v1/auth/register` | `RegisterRequest` | `201` → `AuthResponse` |
| `auth.api.ts` | `login(dto)` | `POST /api/v1/auth/login` | `LoginRequest` | `200` → `AuthResponse` |
| `property.api.ts` | `getAvailableProperties()` | `GET /api/v1/properties?status=AVAILABLE` | — | `200` → `PropertyResponse[]` |
| `property.api.ts` | `getAllProperties()` | `GET /api/v1/properties` | — | `200` → `PropertyResponse[]` |
| `property.api.ts` | `getPropertiesByOwner(ownerId)` | `GET /api/v1/properties/owner/${ownerId}` | — | `200` → `PropertyResponse[]` |
| `property.api.ts` | `getPropertyById(id)` | `GET /api/v1/properties/${id}` | — | `200` → `PropertyResponse` |
| `property.api.ts` | `createProperty(cmd)` | `POST /api/v1/properties` | `CreatePropertyCommand` | `201` → `PropertyResponse` |
| `property.api.ts` | `updateProperty(id, cmd)` | `PUT /api/v1/properties/${id}` | `UpdatePropertyCommand` | `200` → `PropertyResponse` |
| `property.api.ts` | `updatePropertyStatus(id, cmd)` | `PATCH /api/v1/properties/${id}/status` | `UpdatePropertyStatusCommand` | `200` → `PropertyResponse` |
| `property.api.ts` | `deleteProperty(id)` | `DELETE /api/v1/properties/${id}` | — | `204` → `void` |

---

## 5. Auth, Hydration & Route Protection Flow

### 5.1 Storage & Hydration Safety (Zero SSR Hydration Mismatch)

Because `localStorage` does not exist during Next.js Server-Side Rendering (SSR), reading auth state directly in initial `useState` causes React hydration mismatches between server-rendered HTML (`logged out`) and client initial render (`logged in`).

**Architectural Solution:**
- Storage keys:
  - `sakani_auth_token` → raw JWT `string`
  - `sakani_auth_user` → serialized `AuthUser` (`{ id, username, email, firstName, lastName, role }`)
- `AuthContext` state shape:
  - `user: AuthUser | null` (initialized strictly to `null` on both server and first client render)
  - `token: string | null` (initialized strictly to `null`)
  - `isHydrated: boolean` (initialized to `false`, flipped to `true` inside a mount `useEffect` after safely reading and JSON-parsing `localStorage`; invalid JSON clears storage defensively)
  - `isAuthenticated: boolean` (`Boolean(token && user)`)
  - `setSession(auth: AuthResponse): void` (persists to `localStorage` and updates React context state)
  - `logout(): void` (clears `localStorage`, resets state, navigates to `/login` or `/`)
- **Rendering rule:** Components that depend on auth (`PublicNavbar` auth buttons, `AuthGuard`) must wait until `isHydrated === true` before redirecting or swapping UI branches; while `!isHydrated`, `AuthGuard` renders a minimal Editorial Light loading skeleton (`bg-surface`) matching the dashboard layout, and `PublicNavbar` renders a fixed-width skeleton placeholder (`w-36 h-9 rounded-full bg-surface-container-low animate-pulse`) to avoid CLS.

### 5.2 Authentication & Role Redirect Flow

```mermaid
sequenceDiagram
    actor U as User
    participant UI as LoginForm / RegisterForm
    participant API as auth.api -> Spring Boot
    participant Ctx as AuthContext + localStorage
    participant Guard as AuthGuard (/dashboard/properties)

    U->>UI: Submit credentials / registration
    UI->>API: POST /api/v1/auth/login or /register
    alt Validation or Auth Error (400)
        API-->>UI: { errors } or { message }
        UI-->>U: Display inline field errors / alert banner
    else Success (200 / 201)
        API-->>UI: AuthResponse { token, id, username, email, firstName, lastName, role }
        UI->>Ctx: setSession(response)
        alt role === "OWNER" or "ADMIN"
            UI->>Guard: router.replace("/dashboard/properties")
            Guard->>Guard: Check isHydrated && user.role
            Guard-->>U: Render Owner Properties Dashboard
        else role === "TENANT"
            UI-->>U: router.replace("/") (Homepage)
        end
    end
```

### 5.3 Route Access & Redirect Matrix

| Route | Unauthenticated | Authenticated (`TENANT`) | Authenticated (`OWNER` / `ADMIN`) |
|---|---|---|---|
| `/` | Allowed (public listings + *Sign In / Get Started*) | Allowed (public listings + user pill + *Logout*) | Allowed (public listings + *Dashboard* link + *Logout*) |
| `/login` | Allowed | Redirect to `/` | Redirect to `/dashboard/properties` |
| `/register` | Allowed (supports `?role=OWNER`) | Redirect to `/` | Redirect to `/dashboard/properties` |
| `/dashboard/properties` | Redirect to `/login` | Redirect to `/` | Allowed (loads `getPropertiesByOwner(user.id)`) |

### 5.4 Security by Design & Backend Gap Advisory

- **Client Validation:** Enforce the exact Spring Boot rules in forms before submission (`firstName`, `lastName` required; `username` 3–30 chars; valid `email`; `password` >= 6 chars; `monthlyPrice > 0`; `area > 0`) using pure TypeScript validators, while still displaying server-side `fieldErrors` returned by `GlobalExceptionHandler`.
- **Important Backend Security Note:** In [SecurityConfig.java](file:///c:/Users/hp/Desktop/sakani-backend/src/main/java/com/sakani/identity/infrastructure/adapter/out/security/SecurityConfig.java#L20), `/api/v1/properties/**` is currently configured as `.permitAll()`, and `PropertyController` does not yet extract the authenticated principal from JWT (it trusts `ownerId` passed in `CreatePropertyCommand` and allows any caller to update/delete by property `id`).
  - Frontend **must** still send `Authorization: Bearer <token>` on every protected call and verify `property.ownerId === user.id` in UI mutations.
  - A follow-up backend hardening ticket should wire a `JwtAuthenticationFilter` into `SecurityConfig` and derive `ownerId` from the verified JWT principal on write endpoints.

---

## 6. Property Imagery Strategy

Because `PropertyResponse` does not currently include an `imageUrl` property, all property cards must use a **deterministic fallback image resolver** (`src/features/property-management/utils/property-image.ts`) keyed by `PropertyType` and rotated deterministically by `property.id` so every card renders a crisp Moroccan architectural photograph with zero broken links.

### 6.1 Deterministic Mapping Contract

| `PropertyType` | Primary Asset(s) in `public/images/properties/` | Alt Text Pattern |
|---|---|---|
| `APARTMENT` | `['/images/properties/apartment-1.jpg', '/images/properties/apartment-2.jpg']` | `${title} — ${city} apartment` |
| `VILLA` | `['/images/properties/villa-1.jpg']` | `${title} — ${city} villa` |
| `STUDIO` | `['/images/properties/studio-1.jpg']` | `${title} — ${city} studio` |
| `HOUSE` | `['/images/properties/house-1.jpg']` | `${title} — ${city} house` |
| `ROOM` | `['/images/properties/room-1.jpg']` | `${title} — ${city} room` |

### 6.2 Resolution & Resilience Rules
1. **Deterministic Selection:** Pick `variants[Math.abs(property.id) % variants.length]` so an `APARTMENT` with ID `1` always shows `apartment-1.jpg` and ID `2` shows `apartment-2.jpg`, ensuring visual variety across cards without randomness between SSR/CSR renders.
2. **Local Static Assets Preferred Over Ephemeral CDN URLs:** Google Stitch’s `lh3.googleusercontent.com/aida/...` URLs are session-signed preview assets and may expire. Download/save local crisp architectural photos into `public/images/properties/` (referenced via `next/image` or standard `<img>` with fixed aspect/height `h-48` / `h-56` and `object-cover` matching Stitch).
3. **Graceful `onError` Fallback:** Attach a fallback handler pointing to `/images/properties/apartment-1.jpg` (or an inline neutral `surface-container-low` architectural placeholder) so a missing asset never displays a broken browser icon.
4. **Future-Proof Signature:** Function accepts `{ type: PropertyType; id: number; imageUrl?: string | null }` so the moment the backend adds `imageUrl` to `PropertyResponse`, existing cards switch seamlessly with zero component refactoring.

---

## 7. Architecture Decision Records (ADRs)

### ADR-001: Next.js `rewrites` Proxy vs. Spring Boot CORS Configuration
- **Context:** Frontend runs on `http://localhost:3000` and Spring Boot runs on `http://localhost:8080`, without CORS configured in `SecurityConfig.java`.
- **Alternatives Considered:**
  1. *Next.js `rewrites` proxy* (`/api/v1/:path*` -> `http://localhost:8080/api/v1/:path*`).
  2. *Spring Boot `CorsConfigurationSource`* allowing `http://localhost:3000`.
- **Trade-offs:** `rewrites` requires zero backend changes and avoids `OPTIONS` preflight overhead in local dev; however, in production if frontend and backend are hosted on separate domains without Next.js acting as reverse proxy, backend CORS or an API Gateway will still be required.
- **Decision:** Adopt **Next.js `rewrites`** parameterized via an environment variable (`NEXT_PUBLIC_API_PROXY_TARGET` defaulting to `http://localhost:8080`).

### ADR-002: Client-Hydrated `localStorage` Auth State vs. HTTP-Only Cookie BFF
- **Context:** `POST /api/v1/auth/login` and `/register` return a JWT directly in the JSON body (`AuthResponse.token`), not as a `Set-Cookie` header.
- **Alternatives Considered:**
  1. *`localStorage` + React `AuthContext` with `isHydrated` guard.*
  2. *Next.js Route Handler BFF (`/api/session`) storing the JWT in an `HttpOnly` cookie.*
- **Trade-offs:** `HttpOnly` cookies protect against XSS token theft and unlock Edge `middleware.ts` protection, but double the API surface via extra Next.js Route Handlers. `localStorage` + `AuthContext` integrates directly with `AuthResponse` and keeps the frontend pure SPA-over-App-Router, at the cost of requiring client-side route guards (`AuthGuard`) and strict XSS hygiene (no `dangerouslySetInnerHTML`).
- **Decision:** Adopt **`localStorage` + `AuthContext` with `isHydrated` gating** for Phase 1 velocity; migrate cleanly to an `HttpOnly` cookie BFF when backend JWT enforcement is finalized.

### ADR-003: Client-Side Filtering Over `/api/v1/properties?status=AVAILABLE` vs. Backend Query Specs
- **Context:** `PropertyController` currently exposes `GET /api/v1/properties?status=...` and `GET /api/v1/properties/owner/{ownerId}`, with **no** `city`, `type`, `maxPrice`, or `search` query parameters.
- **Alternatives Considered:**
  1. *Client-side filtering* on fetched `AVAILABLE` (Homepage) and `ownerId` (Dashboard) lists.
  2. *Extending Spring Boot* with JPA `Specification` query params + pagination.
- **Trade-offs:** Client-side filtering matches Stitch’s instant search/pill/dropdown interactions with zero backend changes, though it assumes a bounded catalog size (< ~500 properties).
- **Decision:** Implement **client-side filtering** inside `PublicListingsSection` and `OwnerPropertiesWorkspace`, keeping filter predicates isolated in pure functions so swapping to server-side pagination later only touches `property.api.ts`.

### ADR-004: Dashboard KPI Revenue Calculation & `PropertyStatus` Handling
- **Context:** Backend `PropertyStatus` includes `AVAILABLE`, `RENTED`, `UNDER_MAINTENANCE`, and `UNAVAILABLE`. Stitch’s dashboard displays 4 KPIs including *Estimated Monthly Revenue* and filters for `All | AVAILABLE | RENTED`.
- **Alternatives Considered:**
  1. *Sum `monthlyPrice` of `RENTED` units* as Estimated Monthly Revenue, and expose `AVAILABLE` / `RENTED` toggles while rendering all 4 status badges read-only if encountered.
  2. *Sum all properties regardless of status* and hide/ignore non-`AVAILABLE`/`RENTED` statuses.
- **Trade-offs:** Summing `RENTED` properties makes the one-click *Mark Rented* / *Mark Available* toggle dynamically update both *Rented Units (% occupied)* and *Estimated Monthly Revenue (MAD)*, aligning directly with the Homepage value-proposition copy.
- **Decision:** Compute *Estimated Monthly Revenue* as `sum(monthlyPrice)` where `status === 'RENTED'`, and render `UNDER_MAINTENANCE` / `UNAVAILABLE` cleanly via `StatusBadge` while disabling invalid `RENTED -> UNDER_MAINTENANCE` transitions in the UI.

---

## 8. Multi-Agent Handoff: Component & Implementation Checklist

### 8.1 Ordered Execution Plan for `senior-dev`

- [ ] **Step 1 — Bootstrap Next.js App & Design System Tokens**
  - Initialize `sakani-frontend` (`create-next-app` with App Router, TypeScript strict mode, Tailwind CSS, ESLint, `src/` dir) and install `lucide-react`.
  - Configure `next.config.ts` with `/api/v1/:path*` rewrite and image domains/local assets.
  - Configure `Plus Jakarta Sans` and `Inter` in `src/app/layout.tsx`, and register all Section 1 colors, radii, spacing, typography sizes, `.editorial-shadow`, and `.editorial-shadow-lg` utilities.
- [ ] **Step 2 — Shared Infrastructure & Contracts**
  - Create `src/shared/api/api-error.types.ts`, `src/shared/api/api-client.ts`, `src/shared/utils/formatters.ts` (`formatMAD`, `formatArea`, `getInitials`).
  - Create TypeScript DTO contracts in `src/features/identity/types/auth.types.ts` and `src/features/property-management/types/property.types.ts`.
  - Populate `public/images/properties/` with architectural images and implement `src/features/property-management/utils/property-image.ts` + `property-metrics.ts`.
- [ ] **Step 3 — Identity Feature & Auth Hydration**
  - Implement `src/features/identity/api/auth.api.ts` (`login`, `register`).
  - Implement `AuthContext.tsx` and `useAuth.ts` with `isHydrated` safe `localStorage` loading.
  - Implement `AuthGuard.tsx` enforcing route protection and role redirects (`OWNER` -> `/dashboard/properties`, `TENANT` -> `/`).
  - Build `/login` (`LoginForm.tsx`) and `/register` (`RegisterForm.tsx`) using Editorial Light cards, role selector pills (`OWNER` / `TENANT`), client validation matching Spring rules, and server `fieldErrors` mapping.
- [ ] **Step 4 — Shared Layout Shell & Homepage (`/`)**
  - Build `SakaniLogo.tsx`, `PublicNavbar.tsx` (auth-aware + responsive mobile menu), `DualRoleValueSection.tsx` (*List Your Property* -> `/register?role=OWNER` or `/dashboard/properties`, *Browse Homes* -> `#listings`), and `PublicFooter.tsx`.
  - Build `StatusBadge.tsx` and `PropertyCard.tsx` (supporting `variant="public"` and `variant="owner"` in both grid and list modes).
  - Build `PublicListingsSection.tsx` (Hero split with 2-photo collage + floating glass card + Floating Search Pill + *Latest Available Listings* grid fetching `/api/v1/properties?status=AVAILABLE`, with empty-state card and *"View all properties →"* reset).
- [ ] **Step 5 — Owner Dashboard (`/dashboard/properties`)**
  - Build `DashboardSidebar.tsx` (`240px` desktop sidebar + mobile drawer toggle, `Properties` active pill, disabled `SOON` badges on `Tenants` and `Contracts`, bottom user card with initials + role + logout).
  - Build `PortfolioKpiGrid.tsx` (4 KPI cards powered by live `property-metrics.ts`).
  - Build `PortfolioFilterBar.tsx` (Status pills `All | AVAILABLE | RENTED`, Type & City dropdowns, live `Showing X units`, Grid/List toggle).
  - Build `OwnerPropertiesWorkspace.tsx` fetching `/api/v1/properties/owner/${user.id}` and wiring one-click `Mark Rented` / `Mark Available` (`PATCH /api/v1/properties/{id}/status`).
- [ ] **Step 6 — Add/Edit Slide-Over Drawer & Delete Confirmation**
  - Build `PropertyFormDrawer.tsx` (slides in with `220ms cubic-bezier(0.2, 0, 0, 1)`, supports Create via `POST /api/v1/properties` with `ownerId: user.id` and Edit via `PUT /api/v1/properties/{id}` without `ownerId`, handles validation errors cleanly).
  - Build `DeletePropertyDialog.tsx` wired to `DELETE /api/v1/properties/{id}` (`204 No Content`), updating local state immediately on success.
- [ ] **Step 7 — Quality Polish & Accessibility Pass**
  - Verify keyboard navigation (`Tab`, `Esc` to close drawer/dialog), `aria-current`, `aria-pressed`, `aria-label` on icon buttons, `tabular-nums` alignment, and responsive breakpoints (`375px`, `768px`, `1280px`).

### 8.2 Verification Rules for `qa-tester`

- **Type Safety & Build Gate:** `npx tsc --noEmit` and `npm run build` must succeed with zero errors in strict mode.
- **Hydration & Auth Gate:** Verify zero React hydration warnings in browser console across `/`, `/login`, `/register`, and `/dashboard/properties` under both logged-out and logged-in `localStorage` states.
- **Role Protection Gate:**
  - Logging in as `TENANT` redirects to `/` and navigating manually to `/dashboard/properties` redirects back to `/`.
  - Logging in or registering as `OWNER` redirects to `/dashboard/properties` and loads only `GET /api/v1/properties/owner/{id}`.
- **API & Error Contract Gate:**
  - Triggering validation errors (`username` < 3 chars, `monthlyPrice` <= 0) displays backend `errors` map messages inline under matching fields.
  - Clicking *Delete* parses `204 No Content` cleanly without JSON parse exceptions.
  - Toggling *Mark Rented* / *Mark Available* updates card badge, KPI counters, and *Estimated Monthly Revenue* in real time.
- **Imagery Gate:** Every `PropertyType` (`APARTMENT`, `VILLA`, `STUDIO`, `HOUSE`, `ROOM`) renders a non-broken image (`naturalWidth > 0`) with zero `imageUrl` provided by the backend.
