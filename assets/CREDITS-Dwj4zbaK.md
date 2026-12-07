# Omics artwork and figure credits

## Manhattan plot

`manhattan-meta-analysis.png` is the unmodified 1344 × 960 PNG from **OmicSHIELD**, Figure 5.11, “Manhattan plot of the meta-analysis results”. It depicts the book's synthetic multi-cohort GWAS example, not a finding from named participating institutions. The PNG remains the source reference; the deck now uses a native Canvas plot **redrawn from Figure 5.11**. The slide notes carry the synthetic-data context.

- Authors/copyright: Bioinformatic Research Group in Epidemiology (BRGE).
- Source: https://github.com/isglobal-brge/OmicSHIELD/blob/031f4b4034406e8735fb46416a302cad0ca652a2/docs/OmicSHIELD_bookdown_files/figure-html/unnamed-chunk-13-1.png
- Generation context: https://github.com/isglobal-brge/OmicSHIELD/blob/031f4b4034406e8735fb46416a302cad0ca652a2/05-gwas_analysis.Rmd (`ds.metaGWAS`, `metaBetaValues`, `manhattan(meta_bvalues, pvalCol = 6)`).
- Licence: https://github.com/isglobal-brge/OmicSHIELD/blob/031f4b4034406e8735fb46416a302cad0ca652a2/LICENSE

The figure's credit link bundles this notice with the built deck.

### Digitisation

`manhattan-meta-analysis.json` is generated reproducibly by `node scripts/omics/digitise-manhattan.cjs` from the bundled PNG (SHA-256 recorded in the JSON). No original participant or variant data are available here. This is a digitisation of the published picture, not a reconstruction of its underlying GWAS table.

- Calibrate y using the printed 3, 5, 7 and 9 tick centres (657, 479.5, 302 and 124.5 source pixels). The displayed range is 1.5–9. Calibrate x to the 21 chromosome tick centres and original plot edges; keep the unequal chromosome widths. The five repeating source colour bands locate chromosome boundaries.
- Mask the pink ink (red − green > 35 and blue − green > 15). A two-pass chamfer distance transform finds recoverable circular centres with radii 5–7.5 source pixels; local maxima within eight pixels are thinned. This retains 258 distinguishable visible marks, with a few source pixels of localisation uncertainty (roughly 0.03 in −log10 p); isolated disks are located to about one pixel. In the dense overplot, hidden/merged points cannot be separated reliably; no hidden points or identifiers are inferred.
- Preserve the opaque lower point cloud by tracing its continuous pink-ink envelope from the baseline, every two source pixels. The native plot fills that measured silhouette under the recovered circles. These envelope vertices are **not additional variants**. This retains the published dense base without fabricating individual low points.
- Independently enumerate every connected pink component above the dashed line at y=391: exactly one isolated disk, retained by its pixel centroid (−log10 p ≈7.146). It is above the lower reference (6) and below the solid upper reference at y=275 (≈7.304). No point crosses the upper line. Both lines retain the original solid/dashed distinction.
- `points` columns are chromosome, normalised source x and −log10 p; there are no genomic coordinates, locus names, gene labels or invented findings. Alternating deck blue/teal replaces the source pink palette; only the mark above the lower reference becomes pink after the build.


```text
MIT License

Copyright (c) 2022 Bioinformatic Research Group in Epidemiology (BRGE)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Original schematic artwork

The dsOmics package icon in `components/diagrams/objectives/PackageIcon.vue`, and the assay, group, server, researcher and result-sheet symbols in `components/diagrams/omics/`, are original project vector artwork. They are explanatory symbols, not official package logos or measured outputs. No third-party artwork or generated bitmap was used for these diagrams. Component code follows the repository's licensing policy.

The reused genotype resource and source/server world retain their existing notices in `lib/world/models/CREDITS.md` and `public/models/CREDITS.md`.

## dsOmics 3D sequences

- Sample card, shaded vial icon and projected sample handoff: original project SVG artwork in `components/diagrams/omics/`. No participant or sample models are used; the final view returns to the existing analyst.
- Double helix and chromosome rods: original procedural project geometry. Helix spacing and four lit rungs are explanatory, with no claimed sequence, genomic positions, rsIDs or genes. Rungs become the existing resource's example 0/1/2 cells; these are not participant measurements. Rows remain variants and columns people, as labelled on the original resource model.
- Upright chromosome lengths: NCBI Genome Reference Consortium, **Human Genome Assembly GRCh38**, “Chromosome lengths / Total length (bp)” (placed scaffolds plus estimated gaps): https://www.ncbi.nlm.nih.gov/grc/human/data?asm=GRCh38, consulted 7 December 2026. Values for chromosomes 1–21 are stored verbatim in `chromosome-lengths.json`. This uses the chromosome-length table, not the longer “all scaffolds” totals. These numerical assembly facts determine relative upright heights only.
- The example plot contains 21 chromosome bands; the 3D row therefore shows 1–21, not a complete human karyotype. Rod shape/waist is generic and is not a cytoband or centromere map. During the handoff the rods rescale to the source plot's measured band widths; no new genomic coordinate calibration is inferred. The highlighted chromosome comes directly from the existing digitised high point (chromosome 20), not from a new biological claim. The plotted points, thresholds and dense ink envelope are unchanged.


### Computation diagrams and returning analyst

The genotype-group bars, variant sweep and forest plot in `OmicsLocalTest.vue` / `OmicsForest.vue` are original SVG artwork. Their unlabelled coordinates explain comparison, uncertainty and relative precision; they are not measurements, additional GWAS results, or inputs to Figure 5.11. The pooling operation follows the pinned dsOmicsClient `metaBetaValues.R` cited in `kb/dsomics.md`. M01 reuses the existing DataSHIELD analyst/workstation and its unchanged typing pose; its original model provenance remains in `public/models/CREDITS.md`. No new person, pose or downloaded asset was added.

The depth-tested rung halos and anchored variant label are original procedural/vector artwork. The pooled
diamond’s motion into an existing ordinary plot point is an explanatory handoff, not a calculation from the
conceptual forest coordinates to that published value. No point, identifier or measured value was added.
