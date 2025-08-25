
# Project Overview

This is a web application built with React, Vite, and TypeScript. It uses Tailwind CSS for styling and shadcn-ui for UI components. The project is set up with a standard Vite project structure.

## Building and Running

To get the project running locally, follow these steps:

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```
    This will start the development server at `http://localhost:8080`.

3.  **Build for production:**
    ```bash
    npm run build
    ```
    This will create a `dist` directory with the production-ready files.

4.  **Lint the code:**
    ```bash
    npm run lint
    ```

## Development Conventions

*   **Styling:** The project uses Tailwind CSS for styling. Utility classes are preferred over custom CSS.
*   **Components:** Reusable UI components are located in the `src/components` directory. The project uses shadcn-ui, so new components should be added using the shadcn-ui CLI.
*   **Routing:** The project uses React Router for routing. Routes are defined in `src/App.tsx`.
*   **State Management:** The project uses React Query for data fetching and caching.
*   **Linting:** The project uses ESLint for code linting. Please run `npm run lint` before committing any changes.
