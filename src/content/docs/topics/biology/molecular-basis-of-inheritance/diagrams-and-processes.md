---
title: "Molecular Basis of Inheritance — Diagrams & Processes"
description: "DNA structure, packaging, replication, genetic information flow, lac operon and DNA fingerprinting."
topic: biology
sidebar:
  label: "Diagrams & Processes"
  order: 5
---

# Molecular Basis of Inheritance · Diagrams & Processes

## DNA double helix

<figure class="anatomy-figure">
  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/DNA_double_helix.svg" alt="Scientific illustration of a DNA double helix showing two intertwined nucleotide strands and paired bases." loading="lazy" style="display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;margin-inline:auto;display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;" />
  <figcaption>Source: <a href="https://commons.wikimedia.org/wiki/File:DNA_double_helix.svg">Wikimedia Commons — DNA double helix.svg</a> · Biochemlife · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption>
</figure>

**Label checklist:** antiparallel strands; 5′ and 3′ ends; sugar-phosphate backbone on the outside; A–T and G–C pairs on the inside; two hydrogen bonds in A–T and three in G–C.

## DNA packaging: nucleosome

<figure class="anatomy-figure">
  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Basic_units_of_chromatin_structure.svg" alt="Scientific schematic of a histone octamer, DNA wrapped into a nucleosome and higher levels of chromatin packing." loading="lazy" style="display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;margin-inline:auto;display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;" />
  <figcaption>Source: <a href="https://commons.wikimedia.org/wiki/File:Basic_units_of_chromatin_structure.svg">Wikimedia Commons — Basic units of chromatin structure.svg</a> · David O. Morgan, <i>The Cell Cycle: Principles of Control</i> (2007); reuse permitted by the copyright holder for any purpose with attribution (Commons CC-notice).</figcaption>
</figure>

**Remember:** histone octamer = 2 × H2A + 2 × H2B + 2 × H3 + 2 × H4. DNA is negatively charged; histones are positively charged. Histone H1 associates with linker DNA and helps higher-order packing.

## DNA replication

<figure class="anatomy-figure">
  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Eukaryotic_DNA_replication.svg" alt="DNA replication fork diagram showing parental templates, newly synthesised strands and the replication fork." loading="lazy" style="display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;margin-inline:auto;display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;" />
  <figcaption>Source: <a href="https://commons.wikimedia.org/wiki/File:Eukaryotic_DNA_replication.svg">Wikimedia Commons — Eukaryotic DNA replication.svg</a> · LadyofHats · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>.</figcaption>
</figure>

### Replication sequence

~~~mermaid
flowchart TD
  A["Origin of replication"] --> B["Helicase opens parental DNA"]
  B --> C["Primase lays RNA primers"]
  C --> D["DNA polymerase extends 5′ → 3′"]
  D --> E["Leading strand: continuous"]
  D --> F["Lagging strand: Okazaki fragments"]
  F --> G["RNA primers removed and replaced"]
  E --> H["Ligase seals nicks"]
  G --> H
  H --> I["Two semiconservative DNA molecules"]
~~~

**Fork rules:** both new strands are synthesised 5′→3′. The leading strand grows continuously towards the fork. The lagging strand grows discontinuously away from the fork; ligase joins its Okazaki fragments.

### Meselson–Stahl result

~~~mermaid
flowchart TD
  A["Start: ¹⁵N-labelled parental DNA"] --> B["Transfer cells to ¹⁴N medium"]
  B --> C["After 1 generation"]
  C --> D["100% hybrid DNA: ¹⁵N/¹⁴N"]
  D --> E["After 2 generations"]
  E --> F["50% hybrid + 50% light DNA: ¹⁴N/¹⁴N"]
~~~

**Read the density result:** generation 1 produces one intermediate band; generation 2 produces an intermediate band and a light band. This is the key evidence for semiconservative replication.

## Search for genetic material: Hershey–Chase

<figure class="anatomy-figure">
  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Hersheychaseexperiment.gif" alt="Diagram of the Hershey–Chase bacteriophage experiment comparing radioactive phosphorus-labelled DNA with radioactive sulphur-labelled protein." loading="lazy" style="display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;margin-inline:auto;display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;" />
  <figcaption>Source: <a href="https://commons.wikimedia.org/wiki/File:Hersheychaseexperiment.gif">Wikimedia Commons — Hersheychaseexperiment.gif</a> · Thomasione · public domain, released by author.</figcaption>
</figure>

| Label | What it identifies | Where it is found after infection |
|---|---|---|
| ³²P | Phage DNA | Mostly bacterial pellet |
| ³⁵S | Phage protein coat | Mostly supernatant |

The inference is that DNA, not the phage protein coat, entered the bacterial cell and carried hereditary information.

## Central dogma

~~~mermaid
flowchart LR
  D["DNA"] -->|"transcription"| R["RNA"]
  R -->|"translation"| P["Polypeptide / protein"]
  D -->|"replication"| D
  V["RNA genome in some viruses"] -->|"reverse transcription"| D
~~~

This shows the usual flow of information. Reverse transcription is a special viral pathway, not the standard route of gene expression.

## Transcription unit and RNA processing

~~~mermaid
flowchart LR
  P["Promoter"] --> S["Structural gene"] --> T["Terminator"]
  S --> H["Primary transcript / hnRNA"]
  H --> C["5′ capping"]
  C --> A["3′ poly-A tail"]
  A --> I["Splicing: remove introns, join exons"]
  I --> M["Mature mRNA"]
~~~

**Direction:** RNA polymerase reads the template strand 3′→5′ and synthesises RNA 5′→3′. The promoter defines the template and coding strands for a gene.

## Translation

~~~mermaid
flowchart TD
  A["mRNA binds small ribosomal subunit"] --> B["Initiator tRNA pairs with AUG"]
  B --> C["Large subunit joins"]
  C --> D["Charged tRNAs enter by codon–anticodon pairing"]
  D --> E["Peptide bond formation"]
  E --> F["Ribosome translocates; chain elongates"]
  F --> G{"Stop codon in A site?"}
  G -->|"No"| D
  G -->|"Yes"| H["Release factor frees polypeptide"]
~~~

**Ribosome sites:** A = aminoacyl-tRNA entry; P = peptidyl-tRNA; E = exit. Amino acids are attached to their specific tRNAs before the ribosome uses them.

## Lac operon

<figure class="anatomy-figure">
  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Lac_Operon.svg" alt="Lac operon schematic comparing repressor binding when lactose is absent with inducer-bound repressor and transcription when lactose is present." loading="lazy" style="display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;margin-inline:auto;display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;" />
  <figcaption>Source: <a href="https://commons.wikimedia.org/wiki/File:Lac_Operon.svg">Wikimedia Commons — Lac Operon.svg</a> · T. A. Raju · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption>
</figure>

~~~mermaid
flowchart TD
  A["Lactose absent"] --> B["Active repressor"]
  B --> C["Repressor binds operator"]
  C --> D["Structural genes OFF"]
  E["Lactose available"] --> F["Allolactose binds repressor"]
  F --> G["Repressor cannot bind operator"]
  G --> H["RNA polymerase transcribes lacZ, lacY, lacA"]
  H --> I["Operon ON"]
~~~

| Gene / region | Role |
|---|---|
| i | Repressor protein |
| Promoter | RNA polymerase binding region |
| Operator | Repressor binding region |
| lacZ | β-galactosidase |
| lacY | Permease |
| lacA | Transacetylase |

## DNA fingerprinting: classical VNTR method

<figure class="anatomy-figure">
  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/DNA_Profiling_-_RFLP_Analysis.svg" alt="DNA profiling illustration showing sample lanes and different fragment-band patterns in an agarose gel for comparing DNA samples." loading="lazy" style="display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;margin-inline:auto;display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;" />
  <figcaption>Source: <a href="https://commons.wikimedia.org/wiki/File:DNA_Profiling_-_RFLP_Analysis.svg">Wikimedia Commons — DNA Profiling - RFLP Analysis.svg</a> · Phoenix_src · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption>
</figure>

~~~mermaid
flowchart TD
  A["Collect biological sample"] --> B["Isolate DNA"]
  B --> C["Cut DNA with restriction enzymes"]
  C --> D["Separate fragments by gel electrophoresis"]
  D --> E["Transfer fragments to membrane: Southern blot"]
  E --> F["Hybridise labelled VNTR probe"]
  F --> G["Detect bands by autoradiography"]
  G --> H["Compare DNA profiles"]
~~~

**Interpret the gel:** DNA is negatively charged and moves towards the positive electrode. Smaller fragments move farther than larger fragments. In the classical method, VNTR differences create different fragment lengths and band positions.

## Diagram practice checklist

- DNA: label antiparallel direction, backbone, A–T (2 H-bonds), G–C (3 H-bonds).
- Nucleosome: label histone octamer, DNA, linker region and H1 where shown.
- Replication fork: label helicase, leading strand, lagging strand, primers, Okazaki fragments and ligase.
- Transcription: identify promoter, structural gene, terminator, template strand and coding strand.
- Translation: label mRNA, codon, tRNA, anticodon, amino acid, ribosomal subunits and A/P/E sites.
- Lac operon: identify i, promoter, operator, z, y and a genes; draw both OFF and ON states.
- DNA fingerprinting: write the classical VNTR sequence in order, including Southern blot and probe hybridisation.
