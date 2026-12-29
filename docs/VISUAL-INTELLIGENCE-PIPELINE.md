# Visual Intelligence & Creation Pipeline

## Purpose

ONE-SWOOP accepts visual ideas as first-class creation inputs. People can sketch, paint, annotate, photograph, scan, upload, render, sculpt, or assemble visuals without translating an idea into code or specialist vocabulary first.

Each visual connects to its description, source files, revisions, measurements, interpretations, models, and possible ways to make or test it. Visual creation records connect to the same shared entity map as materials, biology, imaging, physics, environments, and fabrication.

## Visual input modes

- Freehand drawing with touch, mouse, or stylus; layers, colors, strokes, erasing, undo, and export.
- Image and photo references; diagrams, screenshots, microscopy, scientific images, maps, and annotated figures.
- Multi-view photographs and video for motion, changing geometry, and potential 3D reconstruction.
- 3D model formats and scene files, including meshes, CAD solids, assemblies, materials, and transforms.
- Rendered scenes, procedural models, simulation output, charts, and spatial maps.
- Audio/video paired with visual records when sound, movement, timing, or other signals matter.
- Natural-language descriptions, voice notes, dimensions, constraints, and user annotations.

## Visual intelligence stages

Each stage retains links to the original input and makes assumptions and uncertainty visible.

1. **Ingest and preserve** — retain the original file, metadata, dimensions, color space, time information, source, and annotations. Create a stable visual asset record and link it to related entities.
2. **Perceptual analysis** — identify regions, edges, contours, objects, text, symbols, repeated patterns, surfaces, and visible spatial relationships. Keep machine interpretation separate from the user's own description.
3. **Multi-scale inspection** — support whole-scene, object, component, texture, and fine-detail views; zoom, crop, rotate, compare, overlay, and align multiple sources.
4. **Geometry recovery** — estimate 2D shapes, dimensions, proportions, pose, depth, camera geometry, and 3D structure where source information supports it. Distinguish measured values from estimates.
5. **Cross-modal connection** — connect visual features with text, image sequences, video, audio, scans, physical measurements, material data, biological data, and mathematical models.
6. **Candidate interpretation** — produce multiple possible readings and candidate component breakdowns rather than silently selecting one. Let the user correct, annotate, merge, or reject them.
7. **Computational exploration** — connect extracted geometry and properties to CAD, material-property estimation, optical/acoustic/thermal/electrical models, mechanics, fluid and field simulations, biological models, and spatial environments as applicable.
8. **Makeability exploration** — generate candidate assemblies, part lists, fabrication routes, required tools, tolerances, test plans, and physical constraints. Identify missing measurements and unresolved assumptions.
9. **Iteration** — compare revisions, highlight changed regions, preserve branches, and connect test results back to the visual and its computational models.

## The visual-to-possibility loop

Sketch / photo / scan / render → visual analysis → editable geometry and annotations → connected concepts and candidate models → simulations and comparisons → candidate making routes → tests and observations → revised visual.

This is not a one-way pipeline. Measurements, simulations, material changes, and fabrication results should update the shared creation record and be viewable against the original idea.

## Computer intelligence capabilities to integrate

- Vision-language interpretation for open-ended descriptions and visual question answering.
- Segmentation and object/part detection for isolating regions and components.
- OCR and diagram understanding for labels, dimensions, equations, and schematic connections.
- Image registration and multi-view geometry for comparing sources and reconstructing spatial structure.
- Depth estimation and 3D reconstruction when sufficient visual evidence exists.
- CAD and mesh generation/editing for editable geometry, not just flat pictures.
- Scientific image processing for microscopy, ultrasound, photoacoustic, CT, MRI, thermal, and other modality-specific images.
- Physics/material/biology solvers that can consume structured geometry and measured data.
- Tool-using computer agents that can propose and run analyses, track provenance, and return visual results to the same workspace.

## Evidence and limits

A visual model can suggest what an image may depict, extract candidate geometry, and identify possible routes for investigation. A picture alone does not establish hidden composition, internal structure, material properties, biological function, safety, or physical feasibility. Such claims require suitable measurements, validated models, experiments, or other independent evidence.

Every result should be labeled as user-entered, directly measured, machine-extracted, estimated, simulated, or physically tested. Keep confidence, units, methods, source assets, and validation status with the result.

## Current implementation

The Visual Creation Studio currently includes:
- A browser-based touch/mouse sketch canvas with pen, line, arrow, rectangle, ellipse, brush color/size, eraser, undo, clear, and PNG export.
- Image-reference upload with an interactive inspector: zoom, pan, rotate, flip, image pins, attached notes, and original-file download.
- Video playback with current-frame capture into a linked visual record.
- Interactive orbit/zoom viewing for OBJ, STL, and PLY meshes, plus GLB/glTF viewing.
- PDF/SVG viewing, audio/video playback, CSV/TSV table previews, and JSON inspection.
- Saved visual records linked to the shared entity map; video frame captures retain a link to their source artifact.
- Original uploaded binary files stored in IndexedDB in the current browser, alongside workspace metadata and JSON export/import.

Not yet connected:
- Automated vision-language interpretation, object/part detection, or region segmentation.
- OCR, depth estimation, multi-view 3D reconstruction, and image registration.
- Editable 3D/CAD geometry creation, STEP/3MF viewing, or geometry-aware simulation.
- Instrument-specific scientific image decoding and measurement for DICOM, NIfTI, microscopy, photoacoustic, MRI, CT, and other scientific formats.
- Automated physics/material/biology analysis of uploaded visuals.
- Shared cloud asset storage and synchronized multi-person editing. IndexedDB assets are local to the browser and are not synchronized by the GitHub Pages deployment.

These are explicit development targets, not capabilities that the current sketchpad already performs.


## Complete visual representation catalogue

Treat these as compatible views of the same creation, not separate project types. A single artifact may have many linked representations, and each representation can be inspected at whole-object, component, surface, and fine-detail scales.

### 1. Human expression and concept capture
- Freehand sketches, doodles, paint, ink, pencil, marker, and stylus drawings.
- Handwriting, labels, callouts, arrows, notes, and annotated photographs.
- Moodboards, reference boards, collages, visual collections, and inspiration walls.
- Storyboards, comic panels, sequential concept frames, and visual narratives.
- Whiteboards, mind maps, concept maps, flowcharts, and relationship diagrams.
- Voice-described visuals and text prompts attached to the exact region or object being described.

### 2. Illustration, image, and graphic forms
- Raster images, vector drawings, icons, symbols, typography, posters, and infographics.
- Technical illustrations, assembly instructions, cutaways, and labeled diagrams.
- Scientific figures, plots, charts, tables rendered visually, and annotated data graphics.
- Photo references, macro photography, photogrammetry images, panoramas, and 360-degree imagery.
- Textures, material swatches, color maps, normal maps, displacement maps, and image masks.
- Layered compositions with editable objects, transparency, blend modes, and region annotations.

### 3. Geometry, product, and engineering views
- 2D plans, elevations, sections, profiles, dimensioned drawings, and orthographic projections.
- Isometric, axonometric, perspective, and exploded assembly views.
- 3D meshes, point clouds, voxel models, signed-distance fields, parametric solids, and surface models.
- CAD parts, assemblies, constraints, joints, tolerances, and motion envelopes.
- Wiring diagrams, circuit layouts, PCB views, piping/instrumentation diagrams, and system schematics.
- Mechanism diagrams, force diagrams, kinematic chains, component trees, and routing layouts.
- Structural, stress, strain, deformation, thermal, fluid, electromagnetic, acoustic, and optical result maps.

### 4. Materials and microscopic representations
- Macro appearance, finish, color, gloss, translucency, reflectance, and texture.
- Cross-sections, layer stacks, coatings, membranes, interfaces, and composite layouts.
- Micrographs, grain structures, fibers, pores, cracks, inclusions, phases, and defects.
- Atomic, molecular, crystal-lattice, polymer-chain, and molecular-assembly views.
- Spectral plots, diffraction patterns, phase diagrams, property maps, and composition maps.
- Simulated microstructures and multiscale links from molecular or microstructure views to bulk properties.

### 5. Biology, organism, and life-science views
- Whole-organism silhouettes, external morphology, poses, movement, and body proportions.
- Anatomy, organ systems, tissue layers, cellular structures, and subcellular components.
- Histology, pathology slides, microscopy, cell maps, and spatial omics visualizations.
- Genome maps, chromosome views, regulatory networks, molecular pathways, protein structures, and interaction maps.
- Physiological time series, organ function maps, body-system diagrams, and species-specific comparative anatomy.
- Growth, healing, repair, regeneration, aging, and morphology changes shown as time series or linked states.

### 6. Instrument and scientific imaging
- Optical and fluorescence microscopy; brightfield, darkfield, confocal, and electron microscopy.
- X-ray projection, radiography, fluoroscopy, CT, and micro-CT.
- MRI and functional MRI, including slices, volumes, segmentation overlays, and 3D reconstructions.
- Ultrasound, Doppler, elastography, and 3D/4D ultrasound.
- Photoacoustic imaging, including water-bath acquisition geometries and reconstructed signal maps.
- Thermal/infrared, hyperspectral, multispectral, spectroscopy, and spectral imaging.
- Electrical impedance tomography, magnetic and electromagnetic sensing, and other field-based reconstructions.
- Raw signals, sinograms, k-space or acquisition-space views, reconstructed images, and quality/control maps when available.

### 7. Time, motion, and dynamic views
- Video, frame sequences, stop-motion, animation, and keyframe timelines.
- Motion paths, trajectories, poses, skeletal rigs, deformation fields, and morph sequences.
- Before/after comparisons, synchronized multi-angle playback, and time-aligned sensor overlays.
- Growth, fluid flow, diffusion, wave propagation, field evolution, and changing environments.
- Interactive playback with frame selection, annotations, event markers, and links to source timestamps.

### 8. Spatial, environmental, and immersive views
- Maps, terrain, topography, bathymetry, elevation, contours, and geographic layers.
- Floor plans, site plans, room layouts, landscapes, habitats, gardens, buildings, and interior scenes.
- Coordinate axes, reference frames, spatial graphs, paths, navigation, and distance/scale overlays.
- Portals, openings, nested spaces, geometric transformations, and alternate spatial configurations.
- Real-time 3D scenes, virtual walkthroughs, panoramic environments, and immersive/VR-ready scenes.
- Weather, water, lighting, vegetation, ecological relationships, and environmental simulation layers.

### 9. Computation, data, and model visualizations
- Line, bar, scatter, histogram, contour, surface, vector-field, and phase-space plots.
- Heatmaps, uncertainty maps, sensitivity maps, parameter sweeps, optimization landscapes, and residual maps.
- Network graphs, connectomes, dependency maps, causal hypotheses, and provenance graphs.
- Side-by-side model comparisons, overlays, difference maps, and interactive dashboards.
- Equation-linked diagrams where selecting a variable highlights its location in the model and visual artifact.
- Simulation playback and interactive parameter controls whose outputs remain linked to the inputs and model version.

### 10. Shared visual operations
- Zoom, pan, rotate, crop, mirror, align, register, overlay, compare, annotate, measure, and inspect.
- Switch between 2D, 2.5D, 3D, section, exploded, schematic, and rendered views when source data supports them.
- Link a selected region, component, pixel/voxel, mesh part, time frame, or coordinate to entities and measurements.
- Preserve original, edited, derived, and generated versions with explicit lineage.
- Export previews and source assets in suitable interoperable formats without discarding the original.

## Visual intelligence should understand relationships between views

For example, a hand sketch of a device can link to a dimensioned drawing, a 3D assembly, a material cross-section, a simulation result, an exploded view, and a fabrication drawing. A biological image can link to a segmented region, tissue map, molecular pathway, and time-series observation. A world sketch can link to terrain geometry, water and lighting simulations, a navigable 3D scene, and its component assets.

The computer-intelligence layer should be able to move between these views, explain what corresponds across them, identify missing information, and create candidate derived views. It must preserve the original and label inferred or generated content rather than silently treating it as measured fact.

## Build target: visual workspace, not a gallery

The interface should provide:
- A canvas/board where people place, draw, arrange, annotate, and connect visual artifacts.
- A viewer appropriate to each format: image, diagram, video, 3D scene, CAD/mesh, scientific volume, or plot.
- A representation switcher showing every available view of the selected creation.
- A side-by-side comparison and overlay workspace.
- A visual-to-analysis panel that exposes machine interpretations, extracted geometry, measurements, assumptions, and unresolved questions.
- A connected creation map where visual regions and components link to materials, biology, physics, spatial models, and making plans.
- Shared project storage and collaboration so people and computer agents can work from the same source artifacts.

The workspace must not pretend that one viewer supports every file type. Unsupported formats should retain their original file, show metadata and a useful preview where possible, and clearly identify the missing viewer or analysis capability.



## Current Creation Studio intelligence field

The Creation Studio now has a persistent **Intelligence everywhere** dock that remains available while moving between Health Regeneration & Morphology, Matter Maker, the Visual Design Board, and the Connected Design Map. It captures a natural-language creation request, records the active view and existing workspace context, classifies relevant subject areas using local rules, produces a structured work brief, saves a request queue in browser-local workspace state, and exports those briefs as JSON.

This is the first shared interaction and context layer—not an autonomous general reasoning model. It does not yet interpret arbitrary images, derive scientific conclusions, run general-purpose physics or biological solvers, edit CAD geometry from language, or execute physical fabrication. The next intelligence capability must operate on the actual visual artifacts and design records in every area, preserve provenance and uncertainty, and return editable visual and computational results to the same workspace.
