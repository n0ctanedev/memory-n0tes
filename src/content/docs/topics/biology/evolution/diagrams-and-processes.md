---
title: "Evolution — Diagrams & Processes"
description: "Visual maps for chemical evolution, natural selection, population genetics, adaptive radiation and human evolution."
topic: biology
sidebar:
  label: "Diagrams & Processes"
  order: 5
---

# Evolution · Diagrams & Processes

## Chemical evolution — conceptual sequence

~~~mermaid
flowchart TD
  A["Simple inorganic substances on early Earth"] --> B["Energy sources: lightning, UV and volcanic activity"]
  B --> C["Organic monomers"]
  C --> D["Organic polymers"]
  D --> E["Aggregates / protobiont-like systems"]
  E --> F["More organised self-maintaining systems"]
  F --> G["Early cellular life"]
~~~

This is a simplified conceptual model, not a proven, fully reconstructed historical sequence. The Miller–Urey experiment supports the possibility of abiotic organic synthesis; it did not demonstrate the complete pathway or produce a living cell.

## Evidence from comparative anatomy

<figure>
  <img
    src="https://commons.wikimedia.org/wiki/Special:FilePath/Homology_vertebrates-en.svg"
    alt="Comparative forelimb diagram showing corresponding bones in dog, bird, whale and human; the shared structural plan illustrates homology."
    loading="lazy"
    style="max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;"
  />
  <figcaption>
    **Homologous forelimbs:** the same basic skeletal plan is modified for different functions. Source: <a href="https://commons.wikimedia.org/wiki/File:Homology_vertebrates-en.svg">Wikimedia Commons — Homology vertebrates-en.svg</a>, author Волков Владислав Петрович, CC BY-SA 4.0. <a href="https://creativecommons.org/licenses/by-sa/4.0/">Licence</a>.
  </figcaption>
</figure>

**Interpretation:** similarity in the underlying bone arrangement supports common ancestry even though the limbs perform different functions. This is divergent evolution.

## Adaptive radiation — Darwin's finches

<figure>
  <img
    src="https://commons.wikimedia.org/wiki/Special:FilePath/Finchadaptiveradiation.png"
    alt="Adaptive radiation diagram showing a large-billed ancestral Galápagos finch giving rise to finch forms with different beaks and ecological specialisations."
    loading="lazy"
    style="max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;"
  />
  <figcaption>
    **Darwin's finches:** beak and body differences are associated with different food niches. Source: <a href="https://commons.wikimedia.org/wiki/File:Finchadaptiveradiation.png">Wikimedia Commons — Finchadaptiveradiation.png</a>, Jackie Malvin, CC BY-SA 4.0. <a href="https://creativecommons.org/licenses/by-sa/4.0/">Licence</a>.
  </figcaption>
</figure>

## Natural selection — population-level sequence

~~~mermaid
flowchart TD
  A["Heritable variation exists in a population"] --> B["Environmental conditions create different selection pressures"]
  B --> C["Individuals differ in survival and reproductive success"]
  C --> D["Some heritable variants contribute more offspring"]
  D --> E["Allele frequencies change over generations"]
  E --> F["Population becomes adapted to the current environment"]
  F -->|"Environment may change"| B
~~~

Selection changes the frequency of heritable variants. It does not create the variation and does not guarantee progress toward a predetermined goal.

## Three patterns of natural selection

| Pattern | What is selected? | Expected distributional change |
|---|---|---|
| Stabilising | Intermediate phenotype | Both extremes are selected against; distribution narrows around the mean. |
| Directional | One extreme phenotype | Distribution shifts toward that extreme. |
| Disruptive | Both extreme phenotypes | Intermediate phenotype is selected against; distribution may become bimodal. |

## Population-genetic mechanisms

~~~mermaid
flowchart TD
  A["Population gene pool"] --> B["Mutation"]
  A --> C["Recombination"]
  A --> D["Gene flow"]
  A --> E["Genetic drift"]
  A --> F["Natural selection"]
  B --> G["Allele frequencies may change"]
  D --> G
  E --> G
  F --> G
  C --> H["New allele combinations / genotype frequencies"]
  G --> I["Evolution across generations"]
  H --> I
~~~

- Mutation introduces new alleles.
- Recombination rearranges existing alleles into new combinations.
- Gene flow transfers alleles between populations.
- Genetic drift changes frequencies by chance.
- Natural selection changes frequencies through differential reproductive success.

## Founder effect and bottleneck effect

~~~mermaid
flowchart TD
  A["Large source population with varied alleles"] --> B["Small group leaves"]
  B --> C["Founder effect"]
  A --> D["Chance event sharply reduces population"]
  D --> E["Bottleneck effect"]
  C --> F["New / recovering population has a changed gene pool"]
  E --> F
~~~

**Founder effect:** a small group starts a new population.

**Bottleneck effect:** a chance event leaves only a small group of survivors from the original population.

Both are forms of genetic drift. They can remove alleles and reduce genetic variation.

## Hardy–Weinberg equilibrium

For two alleles $A$ and $a$:

~~~mermaid
flowchart TD
  A["Allele frequencies"] --> B["p = frequency of A"]
  A --> C["q = frequency of a"]
  B --> D["p + q = 1"]
  C --> D
  D --> E["Random union of gametes"]
  E --> F["AA = p²"]
  E --> G["Aa = 2pq"]
  E --> H["aa = q²"]
  F --> I["p² + 2pq + q² = 1"]
  G --> I
  H --> I
~~~

**Conditions:** large population, random mating, no mutation, no migration/gene flow and no natural selection at the locus.

**Disturbing factors:** mutation, recombination (as a reshuffling force), gene flow, genetic drift and natural selection. The Hardy–Weinberg equation is a null model used to detect departures from equilibrium; it is not a claim that real populations never evolve.

## Human evolution — broad sequence

~~~mermaid
flowchart TD
  A["Early hominin ancestors"] --> B["Australopithecines"]
  B --> C["Early Homo lineages"]
  C --> D["Several later Homo populations"]
  D --> E["Neanderthal lineage"]
  D --> F["Homo sapiens lineage"]
~~~

This is a simplified teaching sequence, not a literal single-file ancestor-to-descendant chain. Human evolution is branching, and several hominin lineages overlapped in time.

## Diagram practice checklist

- Homology: identify the corresponding skeletal elements in vertebrate forelimbs and connect the shared plan to common ancestry.
- Adaptive radiation: explain how finch beak variation relates to different ecological niches.
- Natural selection: distinguish the source of heritable variation from the selection process.
- Hardy–Weinberg: identify $p$, $q$, $p^2$, $2pq$ and $q^2$.
- Genetic drift: distinguish the founder effect from the bottleneck effect.
- Human evolution: put the broad forms in sequence while remembering that the actual tree is branching.
