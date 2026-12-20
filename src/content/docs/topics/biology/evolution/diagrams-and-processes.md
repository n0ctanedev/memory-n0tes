---
title: "Evolution — Diagrams & Processes"
description: "NCERT Class XII Evolution experiments, evidence, mechanisms, adaptive radiation and dated timelines."
topic: biology
sidebar:
  label: "Diagrams & Processes"
  order: 5
---

# Evolution · Diagrams & Processes

These maps follow NCERT Biology Class XII, Chapter 6 (sections 6.1–6.9). Dates are the approximate textbook markers, not exact boundaries for every lineage.

## Chemical evolution and Miller's experiment (1953)

~~~mermaid
flowchart TD
  A["Primitive Earth"] --> B["Reducing atmosphere; high temperature; volcanic storms"]
  B --> C["Simple inorganic molecules"]
  C --> D["Organic molecules"]
  D --> E["Larger organic molecules"]
  E --> F["Non-cellular molecular systems"]
  F --> G["First cellular forms"]
~~~

**Miller's 1953 experiment**

~~~mermaid
flowchart TD
  A["CH4 + H2 + NH3 + water vapour"]
  B["Closed apparatus; about 800°C"]
  C["Electric discharge simulates lightning"]
  D["Vapour condenses and circulates"]
  E["Amino acids form"]
  A --> B --> C --> D --> E
~~~

**Read the conclusion correctly:** Miller demonstrated abiotic formation of organic molecules under simulated early-Earth conditions. He did not produce a living cell. Similar experiments reported sugars, nitrogen bases, pigments and fats.

## Fossils and geological evidence

~~~mermaid
flowchart TD
  A["Sediments accumulate in layers"]
  B["Older sediments become deeper strata"]
  C["Fossils are preserved in sedimentary rocks"]
  D["Compare fossils in different layers"]
  E["Use radioactive dating where suitable"]
  F["Reconstruct changes in life through geological time"]
  A --> B --> C --> D --> F
  C --> E --> F
~~~

**Interpretation:** fossils are preserved remains of past life forms. Different strata contain fossils from different geological periods. Fossil evidence is called palaeontological evidence.

## Comparative anatomy — homology

<figure>
  <img
    src="https://commons.wikimedia.org/wiki/Special:FilePath/Homology_vertebrates-en.svg"
    alt="Comparative forelimbs of dog, bird, whale and human showing corresponding bones in a shared structural plan."
    loading="lazy"
    style="display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;"
  />
  <figcaption>
    **Homologous forelimbs:** the same basic skeletal plan is modified for different functions. Source: <a href="https://commons.wikimedia.org/wiki/File:Homology_vertebrates-en.svg">Wikimedia Commons — Homology vertebrates-en.svg</a>, author Волков Владислав Петрович, CC BY-SA 4.0. <a href="https://creativecommons.org/licenses/by-sa/4.0/">Licence</a>.
  </figcaption>
</figure>

**NCERT examples of homology:** forelimbs of whale, bat, cheetah and human; thorn of *Bougainvillea* and tendril of *Cucurbita*; vertebrate hearts and brains.

- Same basic anatomical plan / origin, possibly different functions.
- Indicates common ancestry and divergent evolution.

## Comparative anatomy — analogy

**NCERT examples of analogy:** wings of butterfly and bird; eyes of octopus and mammals; flippers of penguin and dolphin; sweet potato (root modification) and potato (stem modification).

| Basis | Homology | Analogy |
|---|---|---|
| Basic anatomy / origin | Similar | Different |
| Function | May differ | Similar |
| Evolutionary pattern | Divergent | Convergent |

## Embryological evidence

~~~mermaid
flowchart TD
  A["Haeckel compared vertebrate embryos"]
  B["He proposed that embryonic features reflect evolutionary history"]
  C["Example: gill slits behind the head in vertebrate embryos"]
  D["Von Baer challenged the interpretation"]
  E["Embryos do not pass through the adult stages of other animals"]
  A --> B --> C
  B --> D --> E
~~~

**NCERT distinction:** Haeckel used embryological similarities as evidence. Von Baer rejected the claim that embryos pass through adult stages of other animals.

## Industrial melanism — the NCERT observations

~~~mermaid
flowchart TD
  A["1850s: before industrialisation"]
  B["Pale lichens cover tree trunks"]
  C["White-winged moths are better camouflaged"]
  D["1920: after industrialisation"]
  E["Smoke and soot darken tree trunks; lichens disappear"]
  F["Dark-winged moths are better camouflaged"]
  A --> B --> C
  D --> E --> F
~~~

- The **1850s** collection had more white-winged moths.
- By **1920**, dark-winged moths were more common in the same area.
- Predators more readily spotted moths that contrasted with the tree trunks.
- In rural areas without industrial pollution, melanic moths were less common.
- Neither variant was completely eliminated.

**Anthropogenic selection:** excessive use of herbicides, pesticides and drugs selects resistant variants. NCERT notes that resistance can become evident over months or years. This is natural selection acting on inherited variation, not organisms deliberately adapting.

## Natural selection and fitness

~~~mermaid
flowchart TD
  A["Population contains heritable variation"]
  B["Environment creates a selection pressure"]
  C["Individuals differ in survival and reproduction"]
  D["Some variants leave more progeny"]
  E["Those inherited variants become more common"]
  F["Population changes over generations"]
  A --> B --> C --> D --> E --> F
~~~

**Fitness means reproductive fitness:** the ability to leave more progeny in a particular environment. Selection acts on individuals, but evolutionary change is observed in populations over generations.

### NCERT's bacterial selection example

~~~mermaid
flowchart TD
  A["Bacterial colony A has variation"]
  B["Food / medium conditions change"]
  C["Only a pre-existing variant can use the changed food component"]
  D["That variant survives and multiplies"]
  E["Bacterial population B becomes abundant"]
  A --> B --> C --> D --> E
~~~

The selective condition favours a pre-existing inherited variant. Bacteria can multiply rapidly, so a population shift can occur over days; a similar change in longer-lived animals may take much longer.

### Lamarck and de Vries — distinguish the ideas

| Scientist | NCERT example / proposal | Key term |
|---|---|---|
| Lamarck | Giraffes supposedly stretched their necks to reach leaves; the acquired longer neck was proposed to pass to offspring. | Use and disuse; inheritance of acquired characters (not accepted). |
| Hugo de Vries | Studied evening primrose in the first decade of the 20th century; proposed sudden, large mutations could produce major changes. | Mutation; saltation |

- **Darwin:** evolution by gradual accumulation of heritable variations through natural selection.
- **De Vries:** large, sudden mutations; he called a single large evolutionary jump **saltation**.
- NCERT describes mutations as random and directionless.

## Adaptive radiation — Darwin's finches

<figure>
  <img
    src="https://commons.wikimedia.org/wiki/Special:FilePath/Finchadaptiveradiation.png"
    alt="Darwin's finches showing beak variation and ecological specialisation among Galápagos finches."
    loading="lazy"
    style="display:block;width:100%;max-width:100%;height:auto;max-height:min(70vh,760px);object-fit:contain;background-color:#FFFFFF;padding:0.75rem;box-sizing:border-box;margin-inline:auto;"
  />
  <figcaption>
    **Darwin's finches:** different beak forms are associated with different food niches. Source: <a href="https://commons.wikimedia.org/wiki/File:Finchadaptiveradiation.png">Wikimedia Commons — Finchadaptiveradiation.png</a>, Jackie Malvin, CC BY-SA 4.0. <a href="https://creativecommons.org/licenses/by-sa/4.0/">Licence</a>.
  </figcaption>
</figure>

**Adaptive radiation:** different species evolve from a common ancestral stock in a geographical area, adapting to different habitats or niches.

- Darwin's finches evolved from an ancestral seed-eating form on the Galápagos Islands.
- Different beak forms are associated with seed-eating, insectivorous and vegetarian diets.
- Australian marsupials are another NCERT example of adaptive radiation.

**NCERT Australian marsupial forms:** Tasmanian wolf, sugar glider, tiger cat, marsupial mole, banded anteater, koala, marsupial rat, bandicoot, wombat and kangaroo.

### Convergent evolution — placental and Australian marsupial forms

| Placental mammal | Australian marsupial |
|---|---|
| Mole | Marsupial mole |
| Anteater | Numbat (marsupial anteater) |
| Mouse | Marsupial mouse |
| Lemur | Spotted cuscus |
| Flying squirrel | Flying phalanger |
| Bobcat | Tasmanian tiger cat |
| Wolf | Tasmanian wolf |

Similar ecological forms evolved independently in different mammalian groups. Similarity of ecological role does not mean the forms share the same immediate ancestor.

## Hardy–Weinberg principle

For a gene with two alleles, $A$ and $a$:

~~~mermaid
flowchart TD
  A["Allele A frequency = p"]
  B["Allele a frequency = q"]
  C["p + q = 1"]
  D["AA = p²"]
  E["Aa = 2pq"]
  F["aa = q²"]
  G["p² + 2pq + q² = 1"]
  A --> C
  B --> C
  C --> D
  C --> E
  C --> F
  D --> G
  E --> G
  F --> G
~~~

### Five factors that disturb equilibrium

~~~mermaid
flowchart TD
  A["Hardy–Weinberg equilibrium"]
  B["Gene migration / gene flow"]
  C["Genetic drift"]
  D["Mutation"]
  E["Genetic recombination"]
  F["Natural selection"]
  G["Allele frequencies change"]
  A --> B --> G
  A --> C --> G
  A --> D --> G
  A --> E --> G
  A --> F --> G
~~~

**Founder effect:** when a small founding sample establishes a population, its allele frequencies may differ from those of the original population. This is associated with genetic drift.

## Dated NCERT timeline — evolution of life forms

| NCERT time marker | Event |
|---|---|
| About **3 billion years ago** | Non-cellular molecular forms may have appeared. |
| About **2,000 million years ago** | First cellular forms; probably single-celled. |
| About **500 million years ago** | Invertebrates were active. |
| About **350 million years ago** | Jawless fishes probably evolved; lobe-finned fishes are associated with the transition towards land. |
| About **320 million years ago** | Seaweeds and a few plant forms existed; plants invaded land before animals. |
| **1938** | A coelacanth, a lobe-finned fish thought to be extinct, was caught in South Africa. |
| About **200 million years ago** | Some land reptiles returned to water; *Ichthyosaurs* are an example. |
| About **65 million years ago** | Dinosaurs disappeared; NCERT states that the exact reason is uncertain. |

### Plant groups shown in NCERT Figure 6.9

| Earlier / ancestral groups | Later groups in the figure |
|---|---|
| Chlorophyte ancestors; tracheophyte ancestors | Rhynia-type plants, *Psilophyton*, *Zosterophyllum* |
| Progymnosperms; arborescent lycopods; seed ferns | Bryophytes, herbaceous lycopods, horsetails, ferns |
| Early seed-plant lines | Ginkgos, conifers, gnetales, cycads |
| Angiosperms | Monocotyledons and dicotyledons |

### Vertebrate groups shown in NCERT Figure 6.10

NCERT's vertebrate-evolution figure branches from early reptilian groups and distinguishes the sauropsid and synapsid lines. It includes extinct groups such as pelycosaurs, thecodonts, therapsids and dinosaurs, and modern groups including turtles, lizards, snakes, tuataras, crocodiles, birds and mammals.

## Dated NCERT timeline — origin and evolution of humans

| NCERT time / year | Form or event | Textbook marker |
|---|---|---|
| About **15 million years ago** | *Dryopithecus* and *Ramapithecus* | Hairy primates; *Ramapithecus* described as more man-like and *Dryopithecus* as more ape-like. |
| About **3–4 million years ago** | Upright-walking man-like primates in East Africa | Fossils from Ethiopia and Tanzania; about 4 feet tall. |
| About **2 million years ago** | Australopithecines | East African grasslands; stone weapons; mainly fruit-eating. |
| About **2 million years ago** | *Homo habilis* | Brain capacity about **650–800 cc**; probably did not eat meat. |
| **1891** (fossil discovery) | Java fossils of *Homo erectus* | The fossils were dated to about **1.5 million years ago**; brain about **900 cc**. |
| **100,000–40,000 years ago** | Neanderthal man | Brain about **1,400 cc**; Near East and Central Asia; used hides and buried their dead. |
| **75,000–10,000 years ago** | Modern *Homo sapiens* | Emerged in Africa and moved across continents. |
| About **18,000 years ago** | Prehistoric cave art | NCERT mentions the Bhimbetka rock shelter in Madhya Pradesh. |
| About **10,000 years ago** | Agriculture and settlements | Agriculture began and human settlements started. |

**Read the diagram and timeline correctly:** these are NCERT's broad fossil-age markers. Do not turn them into a claim that each named form was the direct parent of the next; human evolution has branching populations.

## Diagram practice checklist

- Origin of life: state what Miller's **1953** experiment demonstrated and what it did not demonstrate.
- Industrial melanism: remember the **1850s** and **1920** moth observations.
- Natural selection: describe heritable variation, differential reproductive success and change in progeny.
- Darwin vs Lamarck vs de Vries: distinguish natural selection, use/disuse and saltation.
- Adaptive radiation: use Darwin's finches and Australian marsupials.
- Hardy–Weinberg: write the equation and all five disturbing factors.
- Evolutionary timeline: remember **1938** for the coelacanth and **65 million years ago** for dinosaur disappearance.
- Human evolution: retain **1891** as the Java-fossil discovery year and the textbook brain-capacity figures.
