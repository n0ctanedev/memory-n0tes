---
title: "Biotechnology and its Applications — Diagrams & Processes"
description: "Flowcharts for Bt toxin action, RNA interference, recombinant insulin, ADA gene therapy and molecular diagnosis."
topic: biology
sidebar:
  label: "Diagrams & Processes"
  order: 5
---

# Biotechnology and its Applications · Diagrams & Processes

## Applications at a glance

```mermaid
flowchart TD
  A["Biotechnology applications"] --> B["Agriculture"]
  A --> C["Medicine"]
  A --> D["Transgenic animals"]
  A --> E["Ethics and biosafety"]
  B --> B1["Bt crops"]
  B --> B2["RNA interference"]
  C --> C1["Recombinant insulin / vaccines"]
  C --> C2["Gene therapy"]
  C --> C3["Molecular diagnosis"]
  C --> C4["Stem-cell technology"]
  D --> D1["Physiology and disease models"]
  D --> D2["Biological products"]
  D --> D3["Vaccine / chemical safety"]
  E --> E1["GEAC"]
  E --> E2["Biopiracy / patents"]
```

## Bt toxin — activation and action

```mermaid
flowchart TD
  A["Bacillus thuringiensis produces Cry crystals"] --> B["Inactive protoxin ingested by susceptible larva"]
  B --> C["Alkaline midgut solubilises crystal"]
  C --> D["Gut proteases activate protoxin"]
  D --> E["Active toxin binds midgut epithelial cells"]
  E --> F["Pores form in cell membrane"]
  F --> G["Cells swell and lyse"]
  G --> H["Insect larva dies"]
```

**Must remember:** activation occurs in the alkaline insect gut; the active toxin damages the midgut epithelium by pore formation.

## RNA interference in nematode-resistant tobacco

```mermaid
flowchart TD
  A["Nematode-specific gene sequence"] --> B["Introduced into tobacco using Agrobacterium vector"]
  B --> C["Plant produces sense and antisense RNA"]
  C --> D["Complementary RNAs pair → dsRNA"]
  D --> E["RNA interference pathway activated"]
  E --> F["Complementary nematode mRNA is silenced / degraded"]
  F --> G["Nematode gene expression is blocked"]
  G --> H["Plant gains resistance"]
```

## Recombinant human insulin

```mermaid
flowchart TD
  A["Prepare DNA sequences for insulin A and B chains"] --> B["Express separately in E. coli"]
  B --> C["Recover and purify A-chain and B-chain polypeptides"]
  C --> D["Join chains using disulphide bonds"]
  D --> E["Mature recombinant human insulin"]
```

**Insulin structure:** A chain = 21 amino acids; B chain = 30 amino acids. C-peptide is present in proinsulin but is removed during maturation.

## ADA deficiency — classical ex-vivo gene therapy

```mermaid
flowchart TD
  A["Collect patient's lymphocytes"] --> B["Introduce functional ADA cDNA using retroviral vector in culture"]
  B --> C["Select / expand modified lymphocytes"]
  C --> D["Infuse cells back into patient"]
  D --> E["Cells provide ADA activity"]
  E --> F["Repeated infusions may be needed"]
```

**Why repeated?** Mature lymphocytes have a limited lifespan. Long-term correction would require successful gene transfer into suitable long-lived stem cells or another durable strategy.

## Molecular diagnosis — choose the method

```mermaid
flowchart TD
  A["Disease-associated target"] --> B{"What needs detection?"}
  B -->|"Very small amount of DNA"| C["PCR amplification"]
  B -->|"Specific complementary DNA/RNA sequence"| D["Labelled nucleic-acid probe"]
  B -->|"Antigen or antibody"| E["ELISA"]
  C --> F["More target copies for detection"]
  D --> G["Hybridisation and label detection"]
  E --> H["Antigen-antibody interaction signal"]
```

## Transgenic animal applications

```mermaid
flowchart TD
  A["Transgenic animal"] --> B["Study normal physiology / development"]
  A --> C["Disease models"]
  A --> D["Biological products"]
  A --> E["Vaccine safety"]
  A --> F["Chemical toxicity testing"]
```

## Diagram practice checklist

- Bt toxin: show crystal/protoxin, alkaline midgut, active toxin, pore formation and cell lysis.
- RNAi: show sense + antisense RNA, dsRNA and silencing of the complementary mRNA.
- Insulin: draw A/B chains and disulphide links; do not place C-peptide in mature insulin.
- ADA gene therapy: distinguish ex-vivo lymphocyte modification from in-vivo delivery.
- Molecular diagnosis: distinguish PCR amplification, probe hybridisation and ELISA.
