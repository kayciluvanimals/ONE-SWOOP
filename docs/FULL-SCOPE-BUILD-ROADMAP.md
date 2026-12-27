# ONE-SWOOP — Full-Scope Build Roadmap

This roadmap is a scope-preservation document. It describes the complete EISIAU direction and the sequence in which working software can be developed. **The sequence is not a priority ranking of what matters.** A first deliverable must never be mistaken for the full destination.

## Scope-preservation rules

1. The [EISIAU Capability Map](EISIAU-CAPABILITY-MAP.md) remains the complete scope index.
2. Build order is an engineering sequence only; it does not remove, downgrade, or replace any capability area.
3. Keep every domain connected through the universal Analyzer / Connectome. Do not split the project into unrelated mini-apps.
4. Each capability records its current state: working software, computationally explorable, research/engineering target, or long-range target.
5. A simulation, visualization, page, model, or saved record is not by itself a physical demonstration.
6. Keep unknowns, assumptions, units, source data, methods, uncertainty, and validation status attached to results.
7. Preserve existing records during schema changes. Migrations must add missing fields without overwriting user data.
8. Keep the full scope discoverable from the public homepage and contributor guide.

## Development streams

### A. Everything Analyzer — genuinely multimodal
- Ingest text, tabular data, images, audio, video, geometry, scientific files, and sensor streams through format-aware adapters.
- Preserve original files, metadata, timestamps, coordinate systems, acquisition settings, units, and provenance.
- Add image dimension/color/statistical inspection, audio waveform/spectral analysis, video frame/timing analysis, table statistics, and geometry measurements.
- Register each asset and derived result in the universal entity graph.
- Add cross-modal alignment, comparison, segmentation, feature extraction, and uncertainty reporting.
- Later connect validated scientific models and supported acquisition devices.
- Acceptance: multiple media types can be imported, inspected, linked to entities, exported with metadata, and re-opened without losing provenance.

### B. Material Maker — computational material exploration
- Define compositions, phases, microstructures, interfaces, defects, processing conditions, and target properties.
- Start with explicit mixture rules and unit-aware calculations; add bounds and sensitivity analysis.
- Grow into validated property models for mechanical, thermal, optical, acoustic, electrical, magnetic, chemical, and biological behavior.
- Compare candidates against target requirements and connect results to fabrication and testing plans.
- Include polymers, alloys, ceramics, composites, hydrogels, coatings, membranes, biomaterials, metamaterials, and responsive structures.
- Acceptance: every result identifies its equation/model, inputs, units, assumptions, applicability, uncertainty, and whether it is measured, calculated, or predicted.

### C. EISIAU Environments and Spatial Systems
- Represent spaces, coordinate systems, geometry, boundaries, terrain, water, atmosphere, lighting, materials, habitats, and moving entities.
- Begin with coordinate geometry and small numerical field simulations.
- Grow into physics-based environment, fluid, thermal, acoustic, optical, ecological, and agent-interaction models.
- Connect environment designs to Material Maker, Analyzer, imaging/sensing, LifePrint, and Creation & Making.
- Include islands, fields, forests, gardens, beaches, soft sands, starry waters, living buildings, responsive spaces, and animal-chosen habitats.
- Acceptance: each simulation exposes its coordinate system, equations, boundary conditions, numerical method, parameters, units, and validation limits.

### D. Full creation path
Mind / intent → formal description → analysis → calculation → candidate design → material and component selection → simulation → fabrication planning → physical integration → measurement → iteration.

The creation path is not limited to 3D printing. It includes many kinds of physical components, materials, devices, sensors, actuators, assemblies, environments, and systems.

### E. Entire EISIAU scope remains connected
Keep biology, imaging, BodyScanatron 4000, LifePrint, repair, regeneration, morphology, longevity, portals, spacetime, wormhole mathematics, exotic-matter questions, scalar-field and redshift concepts, higher-dimensional/5D models, Quozzi Space Traveler, non-harmful transport, living environments, animal choice and wellbeing, collaboration, and future discoveries visible in the same scope map.

## Current software slice

The first computational additions are deliberately small and inspectable:
- Material Maker: a fraction-weighted property estimate with explicit linear-mixing assumptions.
- Environment & Spatial: coordinate-distance calculation and a simple 2D diffusion-style numerical demonstration.
- Analyzer: next implementation stream is file-aware multimodal ingestion, with media assets linked to the universal entity graph.

These are foundations to expand—not substitutes for the full capability map.
