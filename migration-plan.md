# Migration Plan: Upgrading Angular and Migrating to Spartan UI

## 1. Project Overview

This document outlines a plan for upgrading the Open TV application to the latest version of Angular and migrating its UI from Angular Material to Spartan UI.

**Current State:**

*   **Framework:** Angular 18.2.14
*   **UI Library:** Angular Material
*   **Architecture:** Module-based (not using standalone components)
*   **Platform:** Tauri (desktop application)

## 2. Goals

*   **Modernize the codebase:** Upgrade to the latest Angular features, including standalone components.
*   **Improve performance and maintainability:** Replace the heavyweight Angular Material library with the lightweight and unstyled Spartan UI.
*   **Enhance developer experience:** Leverage the power of Tailwind CSS for styling and create a more flexible and composable UI.
*   **Future-proof the application:** Position the application for future growth and development.

## 3. Phase 1: Upgrade to Angular 18 and Standalone Components

The first phase of the migration will focus on bringing the project up-to-date with the latest Angular features, primarily the adoption of standalone components.

### 3.1. Benefits of Standalone Components

*   **Simplified architecture:** No more `NgModule`s for components, directives, and pipes.
*   **Improved tree-shaking:** Smaller bundle sizes and better performance.
*   **Easier to reason about:** Components are self-contained and declare their own dependencies.

### 3.2. Migration Steps

1.  **Run the standalone migration schematic:** Angular provides a schematic to automate the migration process. Run the following command:

    ```bash
    ng generate @angular/core:standalone
    ```

2.  **Review and refactor:** The schematic will handle most of the migration, but it's essential to review the changes and refactor any code that requires manual intervention.

3.  **Remove unnecessary NgModules:** Once all components, directives, and pipes are standalone, you can safely remove the `NgModule` declarations from your application.

## 4. Phase 2: Replace Angular Material with Spartan UI

This phase involves replacing the existing Angular Material components with Spartan UI primitives.

### 4.1. Introduction to Spartan UI

Spartan UI is a collection of unstyled, accessible, and composable UI primitives for Angular. It provides the building blocks for creating a custom design system without the overhead of a pre-styled component library like Angular Material.

### 4.2. Component Mapping

| Angular Material Component | Spartan UI Primitive(s) |
| -------------------------- | ----------------------- |
| `mat-button` | `spartan-button` |
| `mat-card` | `spartan-card` |
| `mat-checkbox` | `spartan-checkbox` |
| `mat-dialog` | `spartan-dialog` |
| `mat-form-field` | `spartan-form-field` |
| `mat-icon` | `spartan-icon` |
| `mat-input` | `spartan-input` |
| `mat-menu` | `spartan-menu` |
| `mat-progress-bar` | `spartan-progress-bar` |
| `mat-select` | `spartan-select` |
| `mat-sidenav` | `spartan-sidenav` |
| `mat-slider` | `spartan-slider` |
| `mat-table` | `spartan-table` |
| `mat-tabs` | `spartan-tabs` |
| `mat-toolbar` | `spartan-toolbar` |

### 4.3. Migration Strategy

1.  **Install Spartan UI and Tailwind CSS:**

    ```bash
    npm install @spartan-ng/ui @spartan-ng/tailwind-config tailwindcss postcss autoprefixer
    ```

2.  **Configure Tailwind CSS:** Create a `tailwind.config.js` file and configure it to use the Spartan UI preset.

3.  **Replace components one by one:** Start with the simplest components and gradually move to the more complex ones. This will allow you to test and validate each component as you go.

4.  **Create custom components:** For more complex UI elements, you can create your own custom components by composing Spartan UI primitives.

## 5. Phase 3: Theming and Styling

With Spartan UI, you have complete control over the look and feel of your application.

### 5.1. Theming

Spartan UI uses CSS custom properties for theming. You can create a custom theme by defining a set of color variables in your global stylesheet.

### 5.2. Styling

Use Tailwind CSS utility classes to style your components. This will allow you to create a consistent and maintainable design system.

## 6. Phase 4: Testing and Validation

Thorough testing is crucial to ensure a successful migration.

### 6.1. Testing Strategy

*   **Unit tests:** Write unit tests for all your components and services.
*   **Integration tests:** Test the interaction between your components.
*   **End-to-end tests:** Use a framework like Cypress or Playwright to test your application from the user's perspective.

## 7. Timeline and Risks

### 7.1. Timeline

This is a high-level timeline and may vary depending on the complexity of the application.

*   **Phase 1 (Angular Upgrade):** 1-2 weeks
*   **Phase 2 (Spartan UI Migration):** 4-6 weeks
*   **Phase 3 (Theming and Styling):** 2-3 weeks
*   **Phase 4 (Testing and Validation):** 2-3 weeks

### 7.2. Risks and Mitigation

*   **Risk:** Breaking changes in Angular.
    *   **Mitigation:** Carefully review the Angular update guide and test the application thoroughly after the upgrade.
*   **Risk:** Learning curve for Spartan UI and Tailwind CSS.
    *   **Mitigation:** Provide training and resources for the development team.
*   **Risk:** Time-consuming migration process.
    *   **Mitigation:** Break down the migration into smaller tasks and prioritize the most critical components first.
