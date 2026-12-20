---
title: "Biotechnology — Principles and Processes — Diagrams & Processes"
description: "Flowcharts for recombinant DNA technology, PCR, electrophoresis and vector-based cloning."
topic: biology
sidebar:
  label: "Diagrams & Processes"
  order: 5
---

# Biotechnology — Principles and Processes · Diagrams & Processes

## Recombinant DNA technology — complete workflow

```mermaid
flowchart TD
  A["Identify the gene of interest"] --> B["Isolate source DNA and vector DNA"]
  B --> C["Cut both with the same restriction endonuclease"]
  C --> D["Separate DNA fragments by agarose gel electrophoresis"]
  D --> E["Excise and elute the desired fragment"]
  E --> F["Join insert to vector using DNA ligase"]
  F --> G["Introduce recombinant DNA into competent host"]
  G --> H["Select transformants"]
  H --> I["Screen recombinants"]
  I --> J["Multiply selected recombinant cells"]
  J --> K["Express desired gene product"]
  K --> L["Bioreactor scale-up"]
  L --> M["Downstream processing"]
```

**Sequence to reproduce:** isolate → cut → separate → elute → ligate → transform → select/screen → multiply/express → recover and purify.

## Restriction digestion and sticky ends

```mermaid
flowchart TD
  A["EcoRI recognition site<br/>5′–GAATTC–3′<br/>3′–CTTAAG–5′"]
  B["EcoRI cuts between G and A on both strands<br/>5′–G | AATTC–3′<br/>3′–CTTAA | G–5′"]
  C["Staggered cuts leave complementary 5′-AATT overhangs"]
  D["Matching sticky ends pair by complementary base pairing"]
  E["DNA ligase seals the sugar-phosphate backbones"]
  A --> B --> C --> D --> E
```

The EcoRI recognition sequence is palindromic: both strands have the same sequence when read in the 5′→3′ direction. EcoRI cuts the two strands at staggered positions, leaving short single-stranded 5′ overhangs (sticky ends). Matching overhangs can base-pair; DNA ligase then seals the sugar-phosphate backbone to make the recombinant DNA molecule.

## Polymerase chain reaction (PCR)

```mermaid
flowchart TD
  A["Template DNA + primers + dNTPs + Taq polymerase"]
  B["Denaturation: heat separates DNA strands"]
  C["Annealing: primers bind complementary target sites"]
  D["Extension: Taq polymerase synthesises DNA 5'-to-3'"]
  E["New double-stranded DNA"]
  A --> B --> C --> D --> E
  E -->|"Repeat cycles"| B
```

- Denaturation: separates template strands.
- Annealing: primers define the region to be copied.
- Extension: thermostable polymerase synthesises new DNA.

## Agarose gel electrophoresis

```mermaid
flowchart TD
  A["Load DNA into wells near cathode (−)"] --> B["Apply electric field"]
  B --> C["Negatively charged DNA moves towards anode (+)"]
  C --> D["Smaller fragments move farther"]
  D --> E["Stain and visualise DNA bands"]
  E --> F["Excise desired band"]
  F --> G["Elute DNA"]
```

**Interpretation:** migration distance is inversely related to fragment size under the same gel conditions. A DNA ladder/marker provides approximate size references.

## Plasmid vector logic

```mermaid
flowchart TB
  A["Cloning vector"] --> B["ori"]
  A --> C["Selectable marker"]
  A --> D["Unique cloning site"]
  B --> E["Replication in host"]
  C --> F["Identify transformants"]
  D --> G["Insert foreign DNA"]
  G --> H["Recombinant vector"]
```

## Screening by insertional inactivation

```mermaid
flowchart TD
  A["Vector reporter / marker gene"] --> B{"Foreign DNA inserted into marker?"}
  B -->|"No"| C["Marker remains functional"]
  B -->|"Yes"| D["Marker is disrupted"]
  C --> E["Non-recombinant phenotype"]
  D --> F["Recombinant phenotype"]
```

**Blue–white screening:** when the lacZ reporter is used with a chromogenic substrate, intact lacZ typically produces blue colonies; disrupted lacZ produces white colonies. Confirm the insert separately when needed.

## Bioreactor to product

```mermaid
flowchart LR
  A["Sterile nutrient medium"] --> B["Inoculate selected host"]
  B --> C["Control pH, temperature, oxygen and mixing"]
  C --> D["Monitor growth and product formation"]
  D --> E["Harvest culture"]
  E --> F["Recover and purify product"]
  F --> G["Formulate and quality-check"]
```

## Diagram practice checklist

- Recombinant DNA workflow: label insert, vector, restriction enzyme, ligase and host.
- EcoRI cut: write the recognition sequence in antiparallel orientation and mark sticky ends.
- PCR: label denaturation, annealing and extension in the correct order.
- Gel electrophoresis: mark wells/cathode, anode, direction of migration and fragment-size relationship.
- Stirred-tank bioreactor: label agitator, sparger, baffles, foam breaker and sensors.
