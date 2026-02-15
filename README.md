# Project Documentation & Technical Assessment

## 1. Setup Instructions
- Clone the repository.
- Run `npm install` to install dependencies.
- Run `npm run dev` to start the development server.
- Run `npm run build` to verify production-ready type-checking and bundling.

## 2. Architecture Overview

### Folder Structure
The project is organized using a feature-based structure within a standard Vue/Vite layout:
- `src/components/tasks`: Modularized components specifically for task management (Form, Block, Search).
- `src/stores`: Centralized state management using Pinia.
- `src/types`: Centralized TypeScript interfaces to ensure strict type-checking across components and stores.
- `src/utils`: Common utility functions (formatting, date handling, mock API helpers).

This structure ensures that as the application grows, developers know exactly where to put new logic, and cross-component concerns are easily shared.

### State Management Approach
I used **Pinia** with a "Store-per-feature" pattern.
- **State**: Reactive refs for `tasks`, `isLoading`, and `isAdding`.
- **Getters (Computed)**: Used `filteredTasks` to provide a reactive view of the data without mutating the source state. This keeps the filtering logic outside of the UI components.
- **Actions**: Defined async functions like `fetch`, `add`, and `updateStatus` using `async/await` and a `sleep` utility to simulate real-world API latency and error-handling requirements.

### Component Hierarchy & Patterns
- **Reusable UI**: `Spinner.vue` is a low-level, presentational component.
- **Components**: `TaskForm`, `TaskBlock`, and `SearchForm` were built as modular, reusable pieces that communicate through props, events, and the central store.
- **Communication**: Prop-drilling is minimized by using Pinia for global state, while local parent-child communication is handled via `props` and `emits` (e.g., closing the modal form).

## 3. Trade-offs & Decisions

- **Mock Data Strategy**: I used a local JSON file combined with a custom `sleep` utility to simulate network latency. This ensures the application logic is ready for a real API integration while keeping the setup simple for this task.
- **Computed Filtering**: Filtering is handled entirely through a Pinia computed getter. This ensures the UI stays reactive and consistent regardless of how many filters are applied.
- **Prioritization**: I focused on structural quality, type safety, and error handling (form validation) over complex UI animations or extra features to ensure the codebase remains maintainable and clean.
- **Future Improvements**: Given more time, I would implement:
    - **Localization & RTL Support**: Full i18n support and RTL styling for languages like Arabic.
    - **Dark Mode**: A design system that supports theme switching.
    - **Mobile Expansion**: Implementing PWA capabilities and Capacitor support to transform the dashboard into a cross-platform mobile app.

## 4. Scalability Question (10,000 Tasks & WebSockets)

Handling 10,000 tasks requires shifting from a "load everything" mindset to a "partial performance" mindset:
1.  **UI Performance**: Implement **Virtual Scrolling** (using `vue-virtual-scroller`). This ensures only the ~10 visible items are rendered in the DOM, preventing browser lag with 10k items.
2.  **Data Persistence**: Move the storage to a **Normalized State** (Pinia Store) where tasks are stored as an object indexed by ID for O(1) lookups during WebSocket updates.
3.  **WebSocket Integration**: Use a dedicated service or Pinia action to listen to events. To prevent UI flickering, use **Batch Updates** (e.g., `requestAnimationFrame` or a 100ms throttle) if updates come in rapidly.
4.  **Web Workers**: Offload heavy filtering/sorting of the 10,000 items to a **Web Worker** to keep the main thread (UI) responsive.

## 5. Technical Leadership Question

**Core Problem**: I worked on a legacy HR system built with PHP and MySQL. The attendance reports were extremely slow, sometimes taking 20+ seconds to generate or timing out entirely as the employee database grew.

**Constraints**: I was working on this solo and had to optimize the system without breaking existing business logic or completely rewriting the legacy database layer.

**Solution**: 
1.  **Profiling**: I implemented a custom logger to capture every query executed during a report generation. This revealed a significant "N+1" problem and redundant, identical queries.
2.  **Request-Level Caching**: I implemented a simple but effective request-level cache. I stored retrieved data in global arrays/objects indexed by the lookup key (e.g., employee ID or date). 
3.  **Eager Loading Optimization**: I refactored the data retrieval to use single, optimized queries (eager loading) rather than multiple lazy-loaded calls inside loops. I then cached these results in memory for the duration of the request, allowing for O(1) lookups during the calculation phase of the report.

**Outcome**: Report generation time dropped from 20+ seconds to 1~2 seconds. The solution was maintainable because it addressed the root cause (database pressure) rather than just patching the UI.

