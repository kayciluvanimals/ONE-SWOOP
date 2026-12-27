# ONE-SWOOP Visual Representation Field

## Purpose

The Visual Representation Field is the shared outside-the-head workspace for expressing, inspecting, comparing, and developing creations. It is not a code viewer. People should be able to contribute through drawings, images, diagrams, 3D assets, animation, spatial layouts, scans, and simulations. Computer intelligence should be able to inspect the same artifacts and connect observations to the universal creation map.

## Visual forms that belong together

- Freehand sketches, annotated drawings, and layered concept boards.
- Reference photographs, screenshots, textures, material samples, and image collections.
- 2D diagrams: block diagrams, circuit diagrams, flow diagrams, connectome maps, schematics, and dimensioned drawings.
- 3D models: meshes, solids, assemblies, sculpted forms, and scene files.
- CAD and fabrication geometry: parts, constraints, dimensions, cross-sections, exploded views, and manufacturing drawings.
- Materials visualization: layers, microstructures, pores, fibers, grains, interfaces, optical appearance, and property maps.
- Biology visualization: organisms, anatomy, cells, tissues, morphology, spatial organization, and time-based changes.
- Imaging: microscopy, ultrasound, photoacoustic, MRI, CT, thermal, optical, spectroscopy, and other instrument outputs.
- Motion: animation, video, deformation, growth, motion paths, and before/after sequences.
- Spatial and environmental views: maps, terrain, habitats, buildings, portals, coordinate systems, and immersive scenes.
- Computational visuals: plots, field maps, simulations, parameter sweeps, uncertainty views, and side-by-side model comparisons.

## Shared artifact record

Every visual artifact should have one durable record connected to the same entity and connection map. The record should retain:
- Original file or editable source, plus a preview when available.
- Representation type and format.
- Creator/contributor and creation/update times where available.
- Title, freeform description, tags, and connected entities.
- Dimensions, units, coordinate conventions, scale, and orientation when relevant.
- Layers, annotations, variants, and parent/derived-artifact links.
- Source, acquisition method, instrument, processing history, and conditions when relevant.
- Interpretation notes, extracted features, measurements, model outputs, and uncertainty as separate attributed records.
- Status labels that distinguish user depiction, imported observation, computed result, prediction, and physical test.

## Computer-vision and multimodal inspection

The computer-intelligence layer should be able to:
1. View the original artifact and its preview at suitable resolution.
2. Identify representation type and parse supported file structures.
3. Describe visible components, geometry, layout, labels, and relationships.
4. Extract dimensions, contours, regions, layers, features, and coordinate data where technically supported.
5. Compare different views or versions of the same creation.
6. Connect visual features to text, equations, materials, biological entities, physical models, and fabrication plans.
7. Ask for missing scale, units, orientation, material, boundary conditions, or intended function rather than silently guessing.
8. Generate alternate views, annotated diagrams, cross-sections, renderings, and simulation visualizations.
9. Preserve links from every interpretation back to the exact source artifact and distinguish observation from inference.

## From visualization to making

A visual creation can move through a connected sequence:
- Express: draw, describe, upload, model, or assemble.
- Interpret: inspect geometry, components, labels, layers, and intended behavior.
- Connect: link the visual to relevant entities, materials, biology, equations, spatial models, and references.
- Explore: create alternate designs, parameter variations, views, and simulations.
- Evaluate: calculate or simulate with explicit assumptions, units, and uncertainty.
- Prepare: derive dimensions, parts, process steps, and test plans.
- Compare: retain results and revisions alongside the original design.

The sequence is not a mandatory gate. Contributors can enter at any point and move between representations.

## Current implementation status

Already present in the current visual workspace:
- Browser-based drawing canvas with pen, line, arrow, rectangle, ellipse, color, brush size, eraser, undo, clear, PNG export, and save-to-workspace action.
- Image-reference upload and interactive inspection with zoom, pan, rotate, flip, image pins, attached notes, and original-file download.
- Video playback and frame capture into linked visual records.
- Interactive OBJ, STL, PLY, GLB, and glTF viewing; PDF/SVG, audio/video, CSV/TSV, and JSON previews.
- Visual creation records connected to the shared entity map; captured video frames retain their source link.
- Original uploaded files stored in browser-local IndexedDB, plus the existing JSON workspace export/import.
- A visual world surface and visual connection graph.

Still to implement:
- Shared cloud binary asset storage and access across browsers/contributors; current IndexedDB assets remain local to one browser.
- Editable 3D geometry, CAD/solid viewing and conversion for formats such as STEP and 3MF.
- Diagram/whiteboard layers, richer editable shape objects, and visual version comparison.
- Video/animation timeline, multi-frame extraction, and synchronized multi-view playback.
- Instrument-specific scientific image analysis and segmentation/measurement.
- Computer-vision interpretation connected to the visual artifact records.
- Shared live collaboration and synchronized visual editing.

A file being uploaded or displayed does not mean it has been scientifically interpreted, physically tested, or made. Each stage must be recorded accurately.

## Connection rule

The visual field, GitHub source, entity map, analysis modules, and future contributor tools are parts of ONE-SWOOP. Visual artifacts should not become isolated attachments or disconnected side projects. The GitHub repository remains the shared source for the app and its modules; the running visual workspace is the human-facing place to work with them. Deployment should update from the same repository branch.
