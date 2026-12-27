---
title: "Sexual Reproduction in Flowering Plants — Diagrams & Processes"
description: "NCERT source figures and compact process maps for gametophyte development, pollination, fertilisation and seed formation."
sidebar:
  label: "Diagrams & Processes"
  order: 5
---

# Sexual Reproduction in Flowering Plants · Diagrams & Processes

Use the anatomical figures as labelled drawing references. Process maps below are sequence aids; they do not replace a properly labelled biological diagram. Source and attribution details are recorded in [Resources](/topics/biology/sexual-reproduction-in-flowering-plants/resources/).

## Flower and reproductive whorls

<figure>
  <img src="https://philoid.com/assets/ncert/2026/lebo101/OEBPS/Images/1580.png" alt="NCERT typical flower diagram with calyx, corolla, androecium and gynoecium." loading="lazy" style="max-width:100%;max-height:min(70vh,760px);height:auto;object-fit:contain" />
  <figcaption>Typical flower · NCERT Fig. 1.1.</figcaption>
</figure>

## T.S. of anther and microsporangium

<figure>
  <img src="https://philoid.com/assets/ncert/2026/lebo101/OEBPS/Images/1702.png" alt="NCERT transverse section of young anther and enlarged microsporangium showing the four wall layers and sporogenous tissue." loading="lazy" style="max-width:100%;max-height:min(70vh,760px);height:auto;object-fit:contain" />
  <figcaption>Young anther and microsporangium · NCERT Fig. 1.3. Memorise the wall layers from outside to inside: epidermis → endothecium → middle layers → tapetum.</figcaption>
</figure>

## Microsporogenesis and male gametophyte

~~~mermaid
flowchart TB
  A["Sporogenous tissue"] --> B["Microspore mother cell (2n)"]
  B -->|"Meiosis"| C["Tetrad: four microspores (n)"]
  C -->|"Separation and maturation"| D["Pollen grain"]
  D --> E["Vegetative cell + generative cell"]
  E -->|"Generative-cell mitosis"| F["Two male gametes"]
  E -->|"Vegetative-cell growth"| G["Pollen tube"]
  F --> H["Male gametophyte ready for fertilisation"]
  G --> H
~~~

**Remember:** the meiotic product is the microspore tetrad. The pollen grain and two male gametes arise during subsequent gametophytic development.

## Ovule, megasporogenesis and embryo-sac development

<figure>
  <img src="https://philoid.com/assets/ncert/2026/lebo101/OEBPS/Images/abc.png" alt="NCERT labelled anatropous ovule showing funicle, hilum, integuments, micropyle, chalaza and nucellus." loading="lazy" style="max-width:100%;max-height:min(70vh,760px);height:auto;object-fit:contain" />
  <figcaption>Ovule structure · NCERT Fig. 1.7.</figcaption>
</figure>

~~~mermaid
flowchart TB
  A["Megaspore mother cell (2n)"] -->|"Meiosis"| B["Four megaspores (n)"]
  B --> C["Three degenerate"]
  B --> D["One functional megaspore (n)"]
  D -->|"Three mitoses"| E["Eight nuclei"]
  E --> F["Three antipodals"]
  E --> G["Egg + two synergids"]
  E --> H["Central cell + two polar nuclei"]
  F --> I["Mature embryo sac: 7 cells, 8 nuclei"]
  G --> I
  H --> I
~~~

<figure>
  <img src="https://philoid.com/assets/ncert/2026/lebo101/OEBPS/Images/1893.png" alt="NCERT sequence of megasporogenesis and mature 8-nucleate, 7-celled embryo sac." loading="lazy" style="max-width:100%;max-height:min(70vh,760px);height:auto;object-fit:contain" />
  <figcaption>Megasporogenesis and embryo-sac development · NCERT Fig. 1.8. The two polar nuclei occupy one central cell.</figcaption>
</figure>

## Pollination routes

~~~mermaid
flowchart TB
  A["Pollen reaches a stigma"] --> B{"Where did it originate?"}
  B -->|"Same flower"| C["Autogamy"]
  B -->|"Different flower, same plant"| D["Geitonogamy"]
  B -->|"Different plant, same species"| E["Xenogamy"]
  C --> F["Genetic self-pollination"]
  D --> F
  E --> G["Genetically cross-pollinated"]
~~~

| Agent | Key floral/pollen adaptation | Typical example |
|---|---|---|
| Wind | Light, dry pollen; exposed anthers; feathery stigma | Maize, grasses |
| Water | Pollen/flower movement adapted to surface or submerged water | *Vallisneria*, *Zostera* |
| Insects/other animals | Often conspicuous or scented flowers; nectar/reward; sticky pollen | Many flowering plants |

**Aquatic exception to remember:** water hyacinth and water lily flowers rise above water and are generally insect- or wind-pollinated. Do not label every aquatic plant as hydrophilous.

## Pollen–pistil interaction

~~~mermaid
flowchart TB
  A["Pollen lands on stigma"] --> B{"Compatible?"}
  B -->|"No"| C["Recognition and rejection"]
  B -->|"Yes"| D["Pollen germinates"]
  D --> E["Pollen tube grows through style"]
  E --> F["Tube enters ovule"]
  F --> G["Tube enters synergid via filiform apparatus"]
  G --> H["Two male gametes released"]
~~~

## Double fertilisation

~~~mermaid
flowchart TB
  A["Two male gametes enter embryo sac"]
  A --> B["Male gamete 1 + egg (n)"]
  A --> C["Male gamete 2 + two polar nuclei (n+n)"]
  B --> D["Syngamy"]
  C --> E["Triple fusion"]
  D --> F["Zygote (2n)"]
  E --> G["Primary endosperm nucleus (3n)"]
  F --> H["Embryo"]
  G --> I["Endosperm"]
~~~

## Post-fertilisation: ovule to seed, ovary to fruit

~~~mermaid
flowchart TB
  A["After fertilisation"] --> B["Zygote"]
  A --> C["Primary endosperm nucleus"]
  A --> D["Ovule"]
  A --> E["Ovary"]
  B --> F["Embryo"]
  C --> G["Endosperm"]
  D --> H["Seed: seed coat + embryo + food reserve"]
  E --> I["Fruit: pericarp from ovary wall"]
~~~

## Dicot and monocot embryo references

<figure>
  <img src="https://philoid.com/assets/ncert/2026/lebo101/OEBPS/Images/2204.png" alt="NCERT dicot embryo showing two cotyledons and the embryonal axis with plumule, epicotyl, hypocotyl and radicle." loading="lazy" style="max-width:100%;max-height:min(70vh,760px);height:auto;object-fit:contain" />
  <figcaption>Dicot embryo · NCERT Fig. 1.14(a).</figcaption>
</figure>

<figure>
  <img src="https://philoid.com/assets/ncert/2026/lebo101/OEBPS/Images/2195.png" alt="NCERT labelled grass embryo showing scutellum, plumule, coleoptile, radicle and coleorhiza." loading="lazy" style="max-width:100%;max-height:min(70vh,760px);height:auto;object-fit:contain" />
  <figcaption>Grass embryo · NCERT Fig. 1.14(b). Scutellum is the single cotyledon; coleoptile encloses the plumule and coleorhiza encloses the radicle.</figcaption>
</figure>

<figure>
  <img src="https://philoid.com/assets/ncert/2026/lebo101/OEBPS/Images/2265.png" alt="NCERT figure showing seed structure and fruit examples, including a false fruit." loading="lazy" style="max-width:100%;max-height:min(70vh,760px);height:auto;object-fit:contain" />
  <figcaption>Seed structure and fruit examples · NCERT Fig. 1.15.</figcaption>
</figure>

## Special modes — keep the outcomes separate

~~~mermaid
flowchart TB
  A["Special reproductive outcomes"]
  A --> B["Apomixis"]
  A --> C["Parthenocarpy"]
  A --> D["Polyembryony"]
  B --> E["Embryo / seed without fertilisation"]
  C --> F["Fruit without fertilisation"]
  D --> G["More than one embryo in one seed"]
~~~

## Drawing checklist

- **Anther:** show the two lobes, four microsporangia, wall layers and sporogenous tissue.
- **Pollen grain:** label exine, germ pore, intine, vegetative cell/nucleus and generative cell.
- **Ovule:** label funicle, hilum, integuments, micropyle, chalaza, nucellus and embryo sac.
- **Embryo sac:** show egg apparatus at the micropylar end, central cell with two polar nuclei and three antipodals at the chalazal end.
- **Dicot embryo:** show two cotyledons, plumule, epicotyl, hypocotyl, radicle and root cap.
- **Grass embryo:** show scutellum, plumule, coleoptile, radicle and coleorhiza.

## Figure provenance

All static anatomical figures are sourced from the NCERT Class XII Biology chapter, Reprint 2026–27, through its accessible 2026 image assets. They are not hand-redrawn. See [Resources](/topics/biology/sexual-reproduction-in-flowering-plants/resources/) for the original textbook locator, asset paths and figure-by-figure audit.
