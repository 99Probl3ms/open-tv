# Spartan UI Migration Plan

## Executive Summary

This document provides a comprehensive, step-by-step plan for migrating the Open TV application from Angular Material to Spartan UI.

**Current Status:** Angular 18.2.14 with standalone components ✅
**Target:** Replace Angular Material with Spartan UI + Tailwind CSS

**Good News:** The migration scope is **MINIMAL**! Only the Menu module is used across the entire application.

---

## Current Angular Material Usage Analysis

### Summary Statistics

- **Total Material Components Used:** 1 (MatMenu only)
- **Total Files to Modify:** ~7 files
- **Total Material Occurrences:** ~30 across the codebase
- **Migration Complexity:** **LOW** ✅

### Complete Material Component Inventory

#### Components Currently Used

| Component/Directive | Usage Count | Files Used In |
|---------------------|-------------|---------------|
| `<mat-menu>` | 2 | 2 files |
| `<mat-menu-item>` (button) | 9 | 2 files |
| `[matMenuTriggerFor]` | 2 | 2 files |
| `<ng-template matMenuContent>` | 2 | 2 files |
| `MatMenuTrigger` (TS) | 4 | 3 files |
| `MatMenu` (TS) | 2 | 2 files |
| `MatMenuContent` (TS) | 2 | 2 files |
| `MatMenuItem` (TS) | 2 | 2 files |

#### Files Requiring Changes

1. **src/app/channel-tile/channel-tile.component.html** - 11 Material uses
2. **src/app/channel-tile/channel-tile.component.ts** - 4 imports
3. **src/app/home/sort-button/sort-button.component.html** - 3 uses
4. **src/app/home/sort-button/sort-button.component.ts** - 3 imports
5. **src/app/home/sort-button/sort-item/sort-item.component.html** - 1 use
6. **src/app/home/sort-button/sort-item/sort-item.component.ts** - 1 import
7. **src/app/memory.service.ts** - 2 uses (MatMenuTrigger reference)
8. **src/main.ts** - 2 uses (MatMenuModule import)

### Material Components NOT Used (Can Skip)

The following common Material components are **NOT** present in the codebase:

- ❌ MatButton / MatIconButton
- ❌ MatCard
- ❌ MatDialog
- ❌ MatFormField / MatInput / MatSelect
- ❌ MatCheckbox / MatRadio
- ❌ MatIcon
- ❌ MatToolbar
- ❌ MatSidenav
- ❌ MatProgressBar / MatProgressSpinner
- ❌ MatSlider
- ❌ MatTable / MatPaginator / MatSort
- ❌ MatTabs
- ❌ MatTooltip (using ngbTooltip from ng-bootstrap instead)
- ❌ MatSnackBar
- ❌ MatBottomSheet
- ❌ MatChips
- ❌ MatBadge
- ❌ MatRipple
- ❌ MatExpansionPanel
- ❌ MatStepper
- ❌ MatDatepicker
- ❌ MatAutocomplete

---

## Migration Phases

### Phase 1: Setup and Configuration (Est. 2-4 hours)

#### 1.1 Install Spartan UI and Tailwind CSS

```bash
npm install @spartan-ng/ui-core @spartan-ng/ui-menu-brain @spartan-ng/ui-menu-helm
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

#### 1.2 Configure Tailwind CSS

**File: `tailwind.config.js`**

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

#### 1.3 Import Tailwind CSS

**File: `src/styles.css`**

Add at the top:

```css
@import 'tailwindcss/base';
@import 'tailwindcss/components';
@import 'tailwindcss/utilities';
```

#### 1.4 Remove Angular Material Theme

**File: `angular.json`**

Remove from `styles` array:

```json
"node_modules/@angular/material/prebuilt-themes/pink-bluegrey.css"
```

---

### Phase 2: Replace Menu Components (Est. 4-6 hours)

#### 2.1 Channel Tile Context Menu

**Current Implementation:**
- File: `src/app/channel-tile/channel-tile.component.html`
- Lines: 78-109
- Functionality: Right-click context menu with 8 options

**Migration Steps:**

1. **Install Spartan Menu Components:**

```bash
npx @spartan-ng/cli@latest add ui-menu
```

2. **Update TypeScript Imports:**

**File: `src/app/channel-tile/channel-tile.component.ts`**

Replace:
```typescript
import { MatMenuTrigger, MatMenu, MatMenuContent, MatMenuItem } from '@angular/material/menu';
```

With:
```typescript
import { BrnMenuTriggerDirective } from '@spartan-ng/ui-menu-brain';
import { HlmMenuComponent, HlmMenuItemDirective, HlmMenuItemRadioDirective } from '@spartan-ng/ui-menu-helm';
```

3. **Update Component Imports Array:**

Replace `MatMenuTrigger, MatMenu, MatMenuContent, MatMenuItem` with Spartan equivalents.

4. **Update HTML Template:**

Replace:
```html
<button [matMenuTriggerFor]="rightMenu">...</button>

<mat-menu #rightMenu="matMenu">
  <ng-template matMenuContent>
    <button mat-menu-item>Option 1</button>
    <button mat-menu-item>Option 2</button>
  </ng-template>
</mat-menu>
```

With:
```html
<button [brnMenuTriggerFor]="rightMenu">...</button>

<hlm-menu #rightMenu>
  <button hlmMenuItem>Option 1</button>
  <button hlmMenuItem>Option 2</button>
</hlm-menu>
```

**Specific Menu Items to Replace:**
- Favorite channel
- Record channel
- Start recording now
- Download options
- EPG
- Edit channel
- Share playlist
- Delete channel

#### 2.2 Sort Button Menu

**Current Implementation:**
- File: `src/app/home/sort-button/sort-button.component.html`
- Lines: 14-24
- Functionality: Sort options dropdown

**Migration Steps:**

1. **Update TypeScript Imports:**

**File: `src/app/home/sort-button/sort-button.component.ts`**

Replace Material imports with Spartan Menu imports (same as above).

2. **Update HTML Template:**

Replace `mat-menu` with `hlm-menu` structure.

3. **Update Sort Item Component:**

**File: `src/app/home/sort-button/sort-item/sort-item.component.ts`**

Replace `MatMenuItem` import with `HlmMenuItemDirective`.

**File: `src/app/home/sort-button/sort-item/sort-item.component.html`**

Replace `mat-menu-item` with `hlmMenuItem` directive.

#### 2.3 Update Memory Service

**File: `src/app/memory.service.ts`**

Replace:
```typescript
import { MatMenuTrigger } from '@angular/material/menu';

public currentContextMenu?: MatMenuTrigger;
```

With:
```typescript
import { BrnMenuTriggerDirective } from '@spartan-ng/ui-menu-brain';

public currentContextMenu?: BrnMenuTriggerDirective;
```

---

### Phase 3: Update Main Configuration (Est. 1 hour)

#### 3.1 Remove Material Module

**File: `src/main.ts`**

Remove:
```typescript
import { MatMenuModule } from '@angular/material/menu';

importProvidersFrom(MatMenuModule)
```

Add Spartan providers if needed (Spartan UI typically works with standalone components without global providers).

---

### Phase 4: Styling and Theming (Est. 4-6 hours)

#### 4.1 Create Custom Menu Styles

Since Spartan UI is unstyled by default, create custom styles using Tailwind CSS.

**File: Create `src/app/styles/menu.css`**

```css
/* Menu Container */
.menu-container {
  @apply bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700;
  @apply min-w-[200px] p-1;
}

/* Menu Item */
.menu-item {
  @apply w-full px-4 py-2 text-left text-sm;
  @apply hover:bg-gray-100 dark:hover:bg-gray-700;
  @apply rounded transition-colors;
  @apply focus:outline-none focus:ring-2 focus:ring-blue-500;
}

/* Menu Item Active/Selected */
.menu-item-active {
  @apply bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-400;
}

/* Menu Separator */
.menu-separator {
  @apply my-1 border-t border-gray-200 dark:border-gray-700;
}

/* Context Menu Trigger */
.context-menu-trigger {
  @apply cursor-context-menu;
}
```

Import in `src/styles.css`:
```css
@import './app/styles/menu.css';
```

#### 4.2 Apply Styles to Components

Update templates to use the custom Tailwind classes.

#### 4.3 Dark Mode Support (Optional)

Add dark mode toggle if desired:

```typescript
// In main component or service
export class ThemeService {
  toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
  }
}
```

---

### Phase 5: Testing and Validation (Est. 6-8 hours)

#### 5.1 Functional Testing

**Test Cases:**

1. **Channel Tile Context Menu:**
   - [ ] Right-click opens menu
   - [ ] Menu items are clickable
   - [ ] Favorite toggle works
   - [ ] Record options work
   - [ ] Download options work
   - [ ] EPG opens correctly
   - [ ] Edit channel works
   - [ ] Share playlist works
   - [ ] Delete channel works
   - [ ] Menu closes after selection
   - [ ] Click outside closes menu

2. **Sort Button Menu:**
   - [ ] Click opens sort menu
   - [ ] Sort options are selectable
   - [ ] Selected sort is applied
   - [ ] Menu closes after selection
   - [ ] Visual indicator shows selected sort

3. **Memory Service:**
   - [ ] Context menu reference updates correctly
   - [ ] Only one menu open at a time
   - [ ] Menu positioning is correct

#### 5.2 Visual Testing

- [ ] Menu appears in correct position
- [ ] Menu has proper styling (background, borders, shadows)
- [ ] Hover states work correctly
- [ ] Focus states are visible
- [ ] Menu items have proper spacing
- [ ] Icons (if any) display correctly
- [ ] Text is readable and properly sized
- [ ] Dark mode works (if implemented)
- [ ] Responsive behavior on different screen sizes

#### 5.3 Performance Testing

- [ ] Menu opens/closes smoothly
- [ ] No lag or jank
- [ ] Bundle size comparison (before/after)
- [ ] Load time comparison

#### 5.4 Accessibility Testing

- [ ] Keyboard navigation works (Tab, Arrow keys, Enter, Escape)
- [ ] Screen readers can announce menu items
- [ ] Focus trap works correctly
- [ ] ARIA attributes are correct
- [ ] Color contrast meets WCAG standards

#### 5.5 Browser Testing

- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Electron (Tauri webview)

---

### Phase 6: Cleanup and Optimization (Est. 2-3 hours)

#### 6.1 Remove Angular Material

```bash
npm uninstall @angular/material @angular/cdk
```

#### 6.2 Update package.json

Remove all references to `@angular/material` and `@angular/cdk`.

#### 6.3 Clean Up Imports

Search for any remaining Material imports:

```bash
grep -r "@angular/material" src/
```

Remove any found.

#### 6.4 Remove Material Styles

Ensure `angular.json` has no Material theme imports.

#### 6.5 Bundle Size Analysis

```bash
npm run build -- --stats-json
npx webpack-bundle-analyzer dist/open-tv/stats.json
```

Compare before and after migration.

---

## Detailed Implementation Guide

### Step-by-Step Checklist

#### Pre-Migration

- [ ] Create a new branch: `git checkout -b spartan-ui-migration`
- [ ] Backup current state
- [ ] Document current Material usage (already done above)
- [ ] Review Spartan UI documentation
- [ ] Set up development environment

#### Phase 1: Setup (Day 1)

- [ ] Install Spartan UI packages
- [ ] Install Tailwind CSS
- [ ] Configure Tailwind config
- [ ] Update styles.css with Tailwind imports
- [ ] Remove Material theme from angular.json
- [ ] Test that app still builds

#### Phase 2: Menu Migration (Days 2-3)

##### Channel Tile Menu

- [ ] Install Spartan Menu with CLI
- [ ] Update channel-tile.component.ts imports
- [ ] Update channel-tile.component.html template
- [ ] Test right-click menu opens
- [ ] Test all menu items function correctly
- [ ] Apply Tailwind styles

##### Sort Button Menu

- [ ] Update sort-button.component.ts imports
- [ ] Update sort-button.component.html template
- [ ] Update sort-item.component.ts imports
- [ ] Update sort-item.component.html template
- [ ] Test sort menu opens
- [ ] Test sort options work
- [ ] Apply Tailwind styles

##### Memory Service

- [ ] Update memory.service.ts imports
- [ ] Update MatMenuTrigger references
- [ ] Test context menu coordination

#### Phase 3: Configuration (Day 3)

- [ ] Remove MatMenuModule from main.ts
- [ ] Remove all Material imports
- [ ] Test app still builds
- [ ] Test app runs without errors

#### Phase 4: Styling (Days 4-5)

- [ ] Create menu.css with Tailwind utilities
- [ ] Style menu container
- [ ] Style menu items
- [ ] Style hover states
- [ ] Style focus states
- [ ] Add transitions/animations
- [ ] Test dark mode (optional)
- [ ] Polish visual appearance

#### Phase 5: Testing (Days 6-7)

- [ ] Complete functional testing checklist
- [ ] Complete visual testing checklist
- [ ] Complete performance testing
- [ ] Complete accessibility testing
- [ ] Complete browser testing
- [ ] Fix any bugs found

#### Phase 6: Cleanup (Day 8)

- [ ] Remove @angular/material package
- [ ] Remove @angular/cdk package
- [ ] Clean up unused imports
- [ ] Run bundle size analysis
- [ ] Document changes
- [ ] Update migration-plan.md

#### Post-Migration

- [ ] Run full test suite
- [ ] Build production bundle
- [ ] Compare bundle sizes
- [ ] Create pull request
- [ ] Code review
- [ ] Merge to main

---

## Timeline Estimate

| Phase | Duration | Total Time |
|-------|----------|------------|
| **Phase 1:** Setup | 2-4 hours | 2-4 hours |
| **Phase 2:** Menu Migration | 4-6 hours | 6-10 hours |
| **Phase 3:** Configuration | 1 hour | 7-11 hours |
| **Phase 4:** Styling | 4-6 hours | 11-17 hours |
| **Phase 5:** Testing | 6-8 hours | 17-25 hours |
| **Phase 6:** Cleanup | 2-3 hours | 19-28 hours |

**Total Estimated Time:** 19-28 hours (~3-4 working days for one developer)

---

## Risk Assessment

### Low Risks ✅

- **Minimal Material usage** - Only one module to replace
- **Small scope** - Only 7 files to modify
- **No complex components** - Just menus
- **Already using standalone components** - No module refactoring needed

### Medium Risks ⚠️

- **Styling from scratch** - Spartan is unstyled, requires Tailwind expertise
- **Context menu behavior** - Need to ensure right-click menus work identically
- **Memory service integration** - Menu trigger references need updating

### Mitigation Strategies

1. **Styling:** Create comprehensive menu.css early, test frequently
2. **Behavior:** Write detailed test cases, compare side-by-side with current implementation
3. **Integration:** Update memory service first, test menu coordination thoroughly

---

## Success Criteria

### Must Have ✅

- [ ] All menu functionality works identically to current implementation
- [ ] No console errors or warnings
- [ ] Build succeeds without Material dependencies
- [ ] All existing tests pass
- [ ] Bundle size is same or smaller

### Should Have 👍

- [ ] Menu styling matches or improves current design
- [ ] Smooth animations and transitions
- [ ] Accessible to keyboard and screen readers
- [ ] Works in all major browsers
- [ ] Performance is same or better

### Nice to Have 🎁

- [ ] Dark mode support
- [ ] Custom menu themes
- [ ] Improved UX over Material menus
- [ ] Smaller bundle size
- [ ] Better accessibility

---

## Resources

### Documentation

- **Spartan UI:** https://www.spartan.ng/
- **Spartan Menu:** https://www.spartan.ng/components/menu
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Angular 18:** https://angular.dev/

### Code Examples

- **Spartan Menu Example:** https://www.spartan.ng/examples/menu
- **Context Menu Example:** Check Spartan docs for right-click implementation

### Tools

- **Bundle Analyzer:** `npx webpack-bundle-analyzer`
- **Lighthouse:** Chrome DevTools for performance testing
- **axe DevTools:** Chrome extension for accessibility testing

---

## Notes

- This migration is **low complexity** due to minimal Material usage
- Consider this a **proof of concept** for future UI library migrations
- The main work is styling with Tailwind CSS, not component replacement
- Memory service reference update is critical - test thoroughly
- Bundle size should decrease after removing Material/CDK

---

## Appendix A: Current Menu Implementations

### Channel Tile Context Menu Structure

```
Right Menu (rightMenu)
├── Favorite channel (toggleFavorite)
├── Record channel (recordChannel)
├── Start recording now (recordChannelNow)
├── Download options
│   ├── Catchup video
│   ├── Catchup audio
│   └── Live
├── EPG (epgChannel)
├── Edit channel (editChannel)
├── Share playlist (sharePlaylist)
└── Delete channel (deleteChannel)
```

### Sort Menu Structure

```
Sort Menu (rightMenu)
├── Sort by Name
├── Sort by Number
├── Sort by Recently Added
├── Sort by Favorites
└── Sort by Custom Order
```

---

## Appendix B: Spartan UI vs Angular Material

### Component Comparison

| Feature | Angular Material | Spartan UI |
|---------|------------------|------------|
| **Styling** | Fully styled | Unstyled (headless) |
| **Bundle Size** | Large (~500kb) | Small (~50kb) |
| **Customization** | Theme system | Full CSS control |
| **Dependencies** | @angular/cdk | Minimal |
| **Complexity** | High | Low-Medium |
| **Flexibility** | Limited | High |
| **Learning Curve** | Medium | Low (with Tailwind) |
| **Accessibility** | Built-in | Built-in |

### Why Spartan UI?

1. **Smaller bundle size** - Significantly lighter weight
2. **Full design control** - No theme constraints
3. **Modern approach** - Headless UI pattern
4. **Better performance** - Less overhead
5. **Tailwind integration** - Utility-first CSS
6. **Future-proof** - No framework lock-in

---

## Appendix C: Command Reference

### Installation Commands

```bash
# Install Spartan UI
npm install @spartan-ng/ui-core @spartan-ng/ui-menu-brain @spartan-ng/ui-menu-helm

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Add Spartan Menu via CLI
npx @spartan-ng/cli@latest add ui-menu

# Uninstall Angular Material
npm uninstall @angular/material @angular/cdk
```

### Build Commands

```bash
# Development build
npm run watch

# Production build
npm run build

# Build with stats
npm run build -- --stats-json

# Analyze bundle
npx webpack-bundle-analyzer dist/open-tv/stats.json
```

### Testing Commands

```bash
# Run unit tests
npm test

# Run e2e tests (if available)
npm run e2e

# Lint
npm run lint
```

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-10-30 | Claude Code | Initial migration plan created |

---

## Contact & Support

For questions or issues during migration:
- Review Spartan UI documentation: https://www.spartan.ng/
- Check Angular 18 docs: https://angular.dev/
- Create GitHub issue in project repository

---

**End of Migration Plan**
