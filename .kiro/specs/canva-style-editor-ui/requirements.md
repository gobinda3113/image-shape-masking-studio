# Requirements Document

## Introduction

This specification defines mobile responsiveness improvements for the existing Editor page. The desktop layout and all existing styling remain unchanged. The goal is to ensure the editor is fully usable on mobile devices (≤1024px) using the current design language and components — improving layout, touch usability, and element sizing so that all existing features work well on small screens.

## Glossary

- **Editor_Page**: The main image editing page component (`/editor` route) containing canvas, tool panels, and controls
- **Canvas_Area**: The central viewport displaying the masked/shaped image with zoom and drag interactions
- **Tool_Panel**: A UI container holding controls for a specific tool category (Shapes, Adjust, Design, Export)
- **Bottom_Sheet**: The existing sliding drawer that appears from the bottom on mobile, containing tool panel content
- **Bottom_Toolbar**: The existing fixed horizontal bar at the bottom of the mobile viewport with icon tabs
- **Image_Strip**: The horizontal row of thumbnails for switching between loaded images
- **Design_Token_System**: The existing CSS custom properties (variables) defining colors, shadows, typography, and spacing
- **Mobile_Viewport**: Any viewport with width ≤1024px where the mobile layout is active

## Requirements

### Requirement 1: Mobile Canvas Area Responsiveness

**User Story:** As a mobile user, I want the canvas area to use the full available screen space, so that I can see my image clearly on a small screen.

#### Acceptance Criteria

1. WHILE on Mobile_Viewport, THE Canvas_Area SHALL fill the full viewport width minus safe-area insets and occupy the vertical space between the site header and the Bottom_Toolbar
2. WHILE on Mobile_Viewport, THE Canvas_Area SHALL size the canvas element to fit within the available space with a maximum of 16px padding on each side
3. WHILE on Mobile_Viewport, THE Canvas_Area SHALL maintain the square aspect ratio of the canvas while fitting within available width and height constraints
4. THE Editor_Page SHALL preserve the existing desktop 3-column grid layout without any modifications for viewports above 1024px

### Requirement 2: Mobile Bottom Toolbar Usability

**User Story:** As a mobile user, I want the bottom tab bar to be easy to tap and clearly indicate which tool is active, so that I can switch between tools without errors.

#### Acceptance Criteria

1. WHILE on Mobile_Viewport, THE Bottom_Toolbar SHALL display four tabs (Shapes, Adjust, Design, Export) with each tab having a minimum tap target of 44x44px
2. WHILE on Mobile_Viewport, THE Bottom_Toolbar SHALL be fixed at the bottom of the viewport and respect safe-area-inset-bottom for devices with home indicators
3. WHEN a tab is active, THE Bottom_Toolbar SHALL visually distinguish it using the accent color (--color-accent) for the icon and label
4. WHEN a tab that is already active is tapped, THE Bottom_Toolbar SHALL close the Bottom_Sheet

### Requirement 3: Mobile Bottom Sheet Layout

**User Story:** As a mobile user, I want tool panels to appear in the bottom sheet with content that fits well on a small screen, so that I can adjust settings while still seeing my image.

#### Acceptance Criteria

1. WHEN a Bottom_Toolbar tab is tapped, THE Bottom_Sheet SHALL slide up from the bottom with a smooth transition (250-300ms)
2. THE Bottom_Sheet SHALL support the existing compact and expanded height states controlled by drag or toggle
3. WHILE the Bottom_Sheet is open, THE Canvas_Area SHALL remain partially visible above the sheet
4. THE Bottom_Sheet SHALL display a drag handle bar at the top for resize discoverability
5. THE Bottom_Sheet SHALL scroll its content vertically when content exceeds the sheet height

### Requirement 4: Mobile Touch-Friendly Controls

**User Story:** As a mobile user, I want sliders, buttons, and toggles to be large enough for comfortable finger interaction, so that I can make precise adjustments without frustration.

#### Acceptance Criteria

1. WHILE on Mobile_Viewport, THE Editor_Page SHALL render slider thumbs at minimum 22px diameter and slider tracks at minimum 8px height
2. WHILE on Mobile_Viewport, THE Editor_Page SHALL ensure all buttons have a minimum touch target of 44x44px
3. WHILE on Mobile_Viewport, THE Editor_Page SHALL space adjacent interactive elements with minimum 8px gap
4. WHILE on Mobile_Viewport, THE Editor_Page SHALL render toggle switches at minimum 48px width and 28px height

### Requirement 5: Mobile Shape Grid Responsiveness

**User Story:** As a mobile user, I want the shape selection grid to be appropriately sized for touch, so that I can select shapes accurately with my finger.

#### Acceptance Criteria

1. WHILE on Mobile_Viewport, THE Editor_Page SHALL display the shape grid with items at minimum 48x48px with 8px gap between items
2. WHILE on Mobile_Viewport, THE Editor_Page SHALL display shape category tabs as horizontal scrollable pills that wrap naturally within the sheet width
3. WHEN a shape is tapped, THE Canvas_Area SHALL immediately apply the shape mask to the active image
4. WHILE on Mobile_Viewport, THE Editor_Page SHALL display the shape grid in a 4-column layout that fits the sheet width

### Requirement 6: Mobile Image Strip Positioning

**User Story:** As a mobile user, I want the multi-image strip to be positioned where it does not overlap with the bottom toolbar, so that I can switch between images easily.

#### Acceptance Criteria

1. WHILE on Mobile_Viewport and multiple images are loaded, THE Image_Strip SHALL be positioned above the Bottom_Toolbar with a minimum 8px gap between them
2. WHILE on Mobile_Viewport, THE Image_Strip SHALL display thumbnails at a comfortable 44x44px minimum with adequate spacing for touch interaction
3. WHILE the Bottom_Sheet is open, THE Image_Strip SHALL remain accessible above the sheet or be hidden if space is insufficient
4. THE Image_Strip SHALL remain horizontally scrollable when there are more thumbnails than visible width allows

### Requirement 7: Mobile Export Panel Layout

**User Story:** As a mobile user, I want the export controls (format, compression, resize, buttons) to be arranged clearly within the bottom sheet, so that I can export my work without difficulty on a small screen.

#### Acceptance Criteria

1. WHILE on Mobile_Viewport, THE Export Tool_Panel SHALL display format selection pills (PNG, WebP, JPEG, SVG) in a single row that fits the sheet width
2. WHILE on Mobile_Viewport, THE Export Tool_Panel SHALL display the export preview tile at a size that fits within the sheet without excessive scrolling
3. WHILE on Mobile_Viewport, THE Export Tool_Panel SHALL display resize inputs (width, height) as full-width fields stacked vertically for easier input
4. WHILE on Mobile_Viewport, THE Export Tool_Panel SHALL display ratio preset buttons in a single horizontal scrollable row

### Requirement 8: Mobile Canvas Interaction

**User Story:** As a mobile user, I want canvas interactions (drag to reposition, zoom) to work correctly with touch gestures without conflicting with page scroll or bottom sheet gestures.

#### Acceptance Criteria

1. WHILE on Mobile_Viewport, THE Canvas_Area SHALL support touch-drag to reposition the image within the mask using pointer events
2. WHILE on Mobile_Viewport, THE Canvas_Area SHALL support pinch-to-zoom or scroll-wheel zoom that updates the displayed zoom percentage
3. THE Canvas_Area SHALL prevent accidental page scroll when interacting with the canvas by setting touch-action: none on the canvas stage
4. THE Canvas_Area SHALL not conflict with the Bottom_Sheet drag gesture (canvas touch stays within canvas bounds)

### Requirement 9: Mobile Empty State and Upload

**User Story:** As a mobile user, I want the empty state (no image loaded) to be clearly visible and easy to interact with, so that I know how to get started on my phone.

#### Acceptance Criteria

1. WHILE on Mobile_Viewport and no images are loaded, THE Editor_Page SHALL display the upload prompt (drop area / click area / upload button) sized to fit the available mobile canvas space
2. WHILE on Mobile_Viewport, THE Editor_Page SHALL support drag-and-drop upload as well as tap-to-open file picker
3. WHILE on Mobile_Viewport, THE Editor_Page SHALL display the sample image toggle in a position that does not overlap with the canvas toolbar or Bottom_Toolbar
4. IF more than 5 images are uploaded, THEN THE Editor_Page SHALL display an error toast message indicating the maximum limit

### Requirement 10: Feature Preservation

**User Story:** As a user, I want every existing feature to remain fully functional after the mobile responsiveness improvements, so that no capabilities are lost.

#### Acceptance Criteria

1. THE Editor_Page SHALL preserve all image upload capabilities (drag-and-drop, file picker, up to 5 images, sample image toggle) on Mobile_Viewport
2. THE Editor_Page SHALL preserve all shape masking features (50+ shapes, 5 categories, random blob generation, custom SVG path) on Mobile_Viewport
3. THE Editor_Page SHALL preserve all adjustment controls (Scale, Rotation, Offset X/Y, Brightness, Contrast, Saturation, Blur, 6 filter presets) on Mobile_Viewport
4. THE Editor_Page SHALL preserve all design/effects controls (background, border, shadow, glow) on Mobile_Viewport
5. THE Editor_Page SHALL preserve all export features (format selection, compression, resize, aspect lock, ratio presets, preview modal, ZIP export, size estimate) on Mobile_Viewport
6. THE Editor_Page SHALL preserve canvas interaction controls (zoom in/out, fit, drag-to-reposition, scroll zoom) on Mobile_Viewport
7. THE Editor_Page SHALL preserve template loading via URL parameters on Mobile_Viewport
8. THE Editor_Page SHALL preserve the reset-all-adjustments functionality on Mobile_Viewport

### Requirement 11: Accessibility

**User Story:** As a mobile user with accessibility needs, I want all ARIA labels, focus management, and keyboard support to remain intact, so that the editor stays usable with assistive technologies on mobile.

#### Acceptance Criteria

1. THE Editor_Page SHALL preserve all existing ARIA labels and roles on interactive elements in the mobile layout
2. WHEN the Bottom_Sheet opens, THE Editor_Page SHALL move focus to the sheet content
3. WHEN the Bottom_Sheet closes, THE Editor_Page SHALL return focus to the triggering Bottom_Toolbar tab
4. THE Editor_Page SHALL maintain sufficient color contrast (WCAG AA 4.5:1 minimum) for all interactive elements in both light and dark themes
5. THE Editor_Page SHALL preserve keyboard navigation (Tab, Enter, Escape) for all controls on mobile

### Requirement 12: Responsive Breakpoint Behavior

**User Story:** As a user, I want a clean transition between desktop and mobile layouts at 1024px, so that the editor works well regardless of how I access it.

#### Acceptance Criteria

1. WHILE the viewport width exceeds 1024px, THE Editor_Page SHALL render the existing desktop layout with no visual or structural changes
2. WHILE the viewport width is 1024px or less, THE Editor_Page SHALL render the mobile layout with Bottom_Toolbar, Bottom_Sheet, and touch-appropriate sizing
3. THE Editor_Page SHALL use the existing useMediaQuery hook for breakpoint detection
4. WHEN the viewport is resized across the 1024px breakpoint, THE Editor_Page SHALL adapt the layout without page reload or state loss
