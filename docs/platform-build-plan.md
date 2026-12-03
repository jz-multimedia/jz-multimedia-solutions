# JZ Studio Pro — Product & delivery plan

## Product decisions
- Product name: **JZ Studio Pro**
- Visual direction: **minimal, light, professional**
- First editor: **Photo Studio**
- Company/brand owner: JZ Multimedia
- Public site and editor are separate but connected experiences.

## Product experience
The public site introduces the suite and routes customers into focused studios. The suite roadmap includes:
1. Photo Studio — first browser editor.
2. Vector Studio — vector paths, shapes, typography and layouts.
3. Video Studio — multitrack video/audio timeline, titles and export.
4. Motion Studio — keyframes, animation curves and compositing.
5. AI Creative Studio — provider-backed image/video generation.
6. Asset Library — reusable assets, templates and project resources.

## Current implementation on redesign
- Replaced the previous dark/gold concept with a responsive minimal JZ Studio Pro marketing experience.
- Added a dedicated Photo Studio workspace.
- Photo Studio supports local image upload/drop, browser-side brightness/contrast/saturation/blur, grayscale/warm/vivid looks, rotate, flip, zoom, reset and PNG export. A first layer stack supports image, centered text and rectangle/circle shape layers, visibility toggles, layer opacity, layer ordering and delete for non-image layers. Basic undo/redo history is included for committed changes.
- Text and shape layers can now be selected and repositioned directly on the canvas by dragging; double-click text to edit it, use arrow keys to nudge the selected layer (Shift for larger steps), and +/- to resize selected text. Layer selection, opacity, ordering and visibility are supported. Resize handles, font family/color controls, vector pen paths and masks are not implemented yet. Undo/redo records committed edits (for example, slider changes after release), not every pointer movement.
- Images are processed in the browser; the current editor does not upload them to a server.
- The Photo Studio is a functional first-stage browser editor, not a Photoshop replacement. Layers, masks, selections, pen paths, text layers, crop handles, background removal, cloud projects and AI tools remain future work.
- The other studio cards are roadmap information, not active editors.

## Architecture direction
Keep the existing static HTML/CSS/JavaScript deployment working for the public site and early browser tools. For customer accounts, private cloud projects, sync, shared asset libraries, AI provider secrets, generation queues and payments, introduce a secure server-side backend. Never put privileged keys in browser JavaScript.

## Delivery stages
1. **Experience & Photo Studio:** responsive public website, Photo Studio core, accessibility, browser testing.
2. **Photo depth:** non-destructive layers, crop/selection, text and shape layers, masks, undo/redo, presets and more export formats.
3. **Project foundation:** account ownership, autosave, private project storage and version history.
4. **Vector and video:** separate purpose-built workspaces and their own rendering/export pipelines.
5. **Motion and AI:** keyframe engine, compositing and provider-backed AI jobs with transparent usage/cost controls.
6. **Commercial launch:** plans, credits, payments, abuse controls, monitoring, privacy/terms review and launch readiness.

## Safety / owner approval
All work remains on the `redesign` branch and in the existing pull request. Do not merge to `main`, change the live website, activate paid services, connect paid AI APIs or introduce pricing without explicit approval.