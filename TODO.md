# TODO - Premium SaaS UI Redesign (SmartPark PSSMS)

## Milestone 1: Setup & design system

- [ ] Install UI dependencies (framer-motion, lucide-react, optional classnames)
- [ ] Add theme tokens / dark mode readiness approach
- [ ] Create reusable UI components: GlassCard, BadgeStatus, FormField (floating labels), Skeleton, ToastProvider, DataTable

## Milestone 2: App shell

- [ ] Implement DashboardLayout with collapsible Sidebar + sticky Topbar
- [ ] Replace Navbar usage with new layout navigation
- [ ] Add route structure for authenticated pages

## Milestone 3: Page redesign

- [ ] Redesign Login page (premium auth UI)
- [ ] Add Dashboard page (stats cards, revenue overview, charts placeholders, activity table)
- [ ] Refactor Entry page into premium form
- [ ] Refactor Exit page into premium UI with skeleton/preview states
- [ ] Refactor ParkingSlots page with filters and premium slot cards
- [ ] Refactor Reports page using DataTable (search/sort/pagination)
- [ ] Add Users page (table + actions)
- [ ] Add Settings page (profile/theme/preferences forms)

## Milestone 4: Polish & UX

- [ ] Add framer-motion transitions (page + component)
- [ ] Add loading skeletons + empty states on all pages
- [ ] Replace alert() with toast notifications
- [ ] Ensure accessibility basics (focus states, keyboard navigation hints)

## Milestone 5: Test

- [ ] Smoke test all routes
- [ ] Verify tables/forms UI behavior
- [ ] Verify dark/light mode toggle
