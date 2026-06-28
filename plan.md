# Plan: Collaborative Boardrooms Interface

Implement a high-tech, collaborative boardroom system within the Vantage Marketplace, featuring Instagram/TikTok style navigation, dual-room selection, robotic avatars with digital text-boards, and administrative master control.

## Scope Summary
- **In-App Navigation**: Instagram/TikTok style tabs with dot indicators for boardroom selection.
- **Dual-Room System**: Two distinct chambers: "Sellers' Corporate" and "Buyers' Consumer".
- **Robotic Avatar System**: Stylized avatars holding digital whiteboards for text-based interaction (no A/V).
- **Admin Master Switch**: A reactive toggle in the "Private HQ" (Admin Dashboard) to control public visibility of the boardrooms.
- **Branding & Theme**: Integration of "Crowned King Fish King" imagery, Vantage Coins, and luxury golden theme elements.

## Auth & RLS model
**Auth in scope:** no (using existing client-side logic)
**Model:** no_auth_public_read (persistence via localStorage/IndexedDB as per user opt-out)
**RLS strategy:** N/A (no database)
**Frontend implication:** The "Master Toggle" state will be persisted in `localStorage`.

## Migration baseline
**Local migrations in project:** none
**User confirmed proceed on connected DB:** not_applicable

## Affected Areas
- `src/components/NavigationDock.tsx` or `src/components/Navbar.tsx`: To add the Boardroom entry point.
- `src/components/Admin/Dashboard.tsx`: To add the Master Toggle switch.
- `src/App.tsx`: To handle routing/state for the Boardroom views.
- `src/components/Boardroom/BoardroomTabs.tsx` (New): Main container for boardroom navigation.
- `src/components/Boardroom/RoomView.tsx` (New): The actual room interface with avatars and text-boards.
- `src/lib/db.ts`: To manage the boardroom's public visibility state in localStorage.

## Phases

### Phase 1: Infrastructure & Admin Control
- Add a `boardrooms_enabled` key to the client-side storage logic in `src/lib/db.ts`.
- Update `src/components/Admin/Dashboard.tsx` to include a "Master Boardroom Toggle".
- Ensure the toggle updates the storage and is reactive.

### Phase 2: Boardroom Navigation Component
- Create `src/components/Boardroom/BoardroomTabs.tsx`.
- Implement the Instagram/TikTok style tab switcher with dot indicators.
- Add the landing choice: "Sellers Corporate Boardroom" vs "Buyers Consumer Boardroom".

### Phase 3: Avatar & Chat Logic (Visual)
- Create `src/components/Boardroom/RoomView.tsx`.
- Design the "Robotic Avatar" component: A stylized figure holding a digital whiteboard.
- Implement text-rendering logic: User types in a box, and the text appears on the avatar's whiteboard.
- Add decorative elements: Floating Vantage Coins, logos, and the "Crowned King Fish King" emblem.

### Phase 4: Integration & Visibility Gate
- Update `src/components/Navbar.tsx` or `src/components/NavigationDock.tsx` to conditionally show the Boardroom tab based on the Admin Master Switch.
- Ensure the routing in `src/App.tsx` respects the visibility gate.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the Boardroom UI, Avatar system, and Admin toggle integration.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** Implement the entire Boardroom feature set as a Single-Page Experience.
- **Files:**
    - `src/components/Admin/Dashboard.tsx` (Add toggle)
    - `src/components/Navbar.tsx` (Add tab/visibility)
    - `src/lib/db.ts` (Add persistence for toggle)
    - `src/App.tsx` (Route integration)
    - Create `src/components/Boardroom/` directory with `BoardroomTabs.tsx` and `RoomView.tsx`.
- **Depends on:** none
- **Acceptance criteria:**
    - Admin toggle in `/office-vantage` dashboard successfully hides/shows the Boardroom tab for public users.
    - Boardroom tab features Instagram-style navigation with dots.
    - Avatars correctly display user-typed text on digital boards.
    - No audio/video components are used.
    - Branding (Fish King, Coins) is prominent and follows the luxury theme.
