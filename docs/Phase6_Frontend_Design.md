# Phase 6: Frontend Design

## 1. Folder Structure

```
frontend/src/
├── app/                  # Next.js App Router (Pages & Layouts)
│   ├── layout.tsx
│   ├── page.tsx          # Landing Page
│   ├── login/            # Auth pages
│   ├── register/
│   ├── dashboard/        # Role-based dashboards
│   └── events/           # Event discovery and details
├── components/           # Reusable UI components
│   ├── ui/               # Base components (Buttons, Inputs)
│   ├── layout/           # Navbar, Footer
│   └── domain/           # EventCard, TicketModal
├── lib/                  # Utilities and Services
│   ├── api.ts            # Axios/Fetch wrappers
│   ├── auth.ts           # Token management
│   └── utils.ts          # Helper functions
└── types/                # TypeScript Interfaces
```

## 2. State Management

- **Global State**: React Context will manage the authenticated user's state (Token, Role, Profile info).
- **Local State**: React `useState` and `useReducer` for form handling and component-level toggles.
- **Server State**: Managed via Next.js server components where applicable, or standard SWR/Fetch client-side.

## 3. Responsive Layout & Accessibility

- Use Tailwind CSS grid and flexbox for mobile-first responsive design.
- Semantic HTML (e.g., `<nav>`, `<main>`, `<article>`).
- ARIA attributes where standard HTML semantics fall short.
- Keyboard navigation support for interactive elements.

## 4. Error Handling & Loading

- Generic Error boundaries (`error.tsx` in Next.js).
- Toast notifications for API success/failure responses.
- Skeleton loaders during data fetch operations.
