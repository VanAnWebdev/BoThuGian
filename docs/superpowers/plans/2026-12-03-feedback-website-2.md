# Feedback website 2 Implementation Plan

**Goal:** Apply the supplied visual corrections to the landing page and public menu.

**Architecture:** Keep React, CSS and existing GSAP motion. Use the document's customer and garden photos as optimized local WebP assets. Build the menu template as HTML using current dish names and prices, with the existing photo mapping.

**Spec:** feeback/Feedback website 2.docx, text and all 23 embedded images inspected.

## Tasks

1. Hero: central large mascot cropped at belly; show 60+ dishes and 450+ reviews; remove TVC button/dialog.
2. Correct NemChua and Booking mascot placement; remove the NemChua kicker. Replace Story's beef photo and add flipped mascot. Add the cooking mascot to Signature and inviting introduction.
3. Rebuild Space with the exact supplied title/copy and five large document photos, centered introduction and green backdrop. Remove review-topic emphasis.
4. Replace printed old menu pages with green/cream HTML menu sheets, current data/prices, local dish images, mascot and logo. Update home menu previews to match; preserve category navigation.
5. Verify build/tests, desktop/mobile layout, no image failures, all 75 menu entries/prices, anchor navigation and booking form.

## Constraints

Do not copy placeholder prices from the design samples. Do not reset local storage or alter orders. No dependency additions. Preserve transparent photo assets and original source files.
