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
- A browser-based touch/mouse sketch canvas.
- Brush color and size, eraser, undo, clear, and PNG export.
- Image-reference upload and preview.
- Saved visual creation records linked to the shared entity map.
- Local browser persistence and the existing JSON workspace export/import.

Not yet connected:
- Automated vision-language interpretation or object/part detection.
- Segmentation, OCR, depth estimation, or multi-view 3D reconstruction.
- Editable 3D/CAD generation and geometry-aware simulation.
- Automated physics/material/biology analysis of uploaded visuals.
- Shared cloud asset storage and synchronized multi-person editing.

These are explicit development targets, not capabilities that the current sketchpad already performs.
