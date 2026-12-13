---
title: "Human Reproduction — Diagrams & Processes"
description: "Labelled structures, gametogenesis, menstrual cycle, fertilisation and implantation sequences."
sidebar:
  label: "Diagrams & Processes"
  order: 5
---

# Human Reproduction · Diagrams & Processes

## Male reproductive pathway

**Sperm route:** Seminiferous tubules → rete testis → vasa efferentia → epididymis → vas deferens → ejaculatory duct → urethra → external urethral opening.

- **Seminiferous tubules:** site of sperm formation.
- **Epididymis:** sperm maturation and temporary storage.
- **Accessory glands:** their secretions join sperm to form semen.

## Female reproductive pathway

**Ovum route:** Ovary → peritoneal cavity near the fimbriae → infundibulum → ampulla → isthmus → uterus.

- **Infundibulum:** funnel-shaped end with fimbriae that collect the ovulated secondary oocyte.
- **Ampulla:** wider middle part; the ampullary–isthmic junction is the usual site of fertilisation.
- **Isthmus:** narrow part joining the uterus.

## Spermatogenesis

\`\`\`mermaid
flowchart TD
  A["Spermatogonium (2n)"] -->|"mitosis / growth"| B["Primary spermatocyte (2n)"]
  B -->|"meiosis I"| C["2 secondary spermatocytes (n)"]
  C -->|"meiosis II"| D["4 spermatids (n)"]
  D -->|"spermiogenesis"| E["4 spermatozoa (n)"]
  E -->|"spermiation"| F["Released into tubule lumen"]
\`\`\`

**Control:** hypothalamic GnRH → anterior pituitary LH and FSH. LH stimulates Leydig cells to release androgens; FSH acts on Sertoli cells, which support spermatogenesis and release factors including inhibin.

## Oogenesis

\`\`\`mermaid
flowchart TD
  A["Oogonium (2n)"] --> B["Primary oocyte (2n)"]
  B -->|"begins meiosis I before birth; arrests in prophase I"| C["Primary follicle / growing follicle"]
  C --> D["Secondary oocyte (n) + first polar body (n)"]
  D -->|"arrests at metaphase II; ovulation"| E["Secondary oocyte released"]
  E -->|"sperm entry triggers completion of meiosis II"| F["Ovum (n) + second polar body"]
  F --> G["Fusion of haploid nuclei"]
  G --> H["Zygote (2n)"]
\`\`\`

**Key distinction:** meiosis I is completed just before ovulation; meiosis II is completed only after sperm entry.

## Menstrual cycle — ovarian and uterine events

\`\`\`mermaid
flowchart LR
  A["Menstrual phase<br/>Endometrium sheds"] --> B["Follicular / proliferative<br/>Follicle grows; endometrium repairs"]
  B --> C["Ovulation<br/>LH surge; secondary oocyte released"]
  C --> D["Luteal / secretory<br/>Corpus luteum; progesterone"]
  D -->|"No fertilisation: corpus luteum regresses"| A
  D -->|"Pregnancy: hCG maintains corpus luteum"| E["Endometrium maintained"]
\`\`\`

- The cycle is often described as approximately 28 days; normal cycles vary.
- Follicular and proliferative phases overlap in time but describe ovarian and uterine events respectively.
- Ovulation follows the LH surge; the luteal phase follows ovulation.

## Fertilisation → implantation

\`\`\`mermaid
flowchart TD
  A["Ovulated secondary oocyte"] --> B["Sperm reaches ampullary–isthmic junction"]
  B --> C["Sperm–oocyte membrane fusion"]
  C --> D["Secondary oocyte completes meiosis II"]
  D --> E["Male and female pronuclei form"]
  E --> F["Syngamy → zygote"]
  F --> G["Cleavage: 2 → 4 → 8 → 16 blastomeres"]
  G --> H["Morula"]
  H --> I["Blastocyst: trophoblast + inner cell mass"]
  I --> J["Attachment and embedding in endometrium"]
  J --> K["Implantation"]
\`\`\`

**Blastocyst parts:** trophoblast is the outer cell layer; inner cell mass develops into the embryo. Trophoblast contributes to chorionic villi and placenta formation.

## Parturition and lactation

\`\`\`mermaid
flowchart TD
  A["Signals from fully developed foetus / placenta"] --> B["Fetal ejection reflex"]
  B --> C["Maternal oxytocin release"]
  C --> D["Uterine contractions intensify"]
  D --> B
  D --> E["Parturition / delivery"]
  E --> F["Lactation begins"]
  F --> G["Prolactin: milk synthesis"]
  F --> H["Oxytocin: milk ejection"]
\`\`\`

## Diagram practice checklist

- Male system: label testis, epididymis, vas deferens, seminal vesicle, prostate, urethra and penis.
- Female system: label ovary, fimbriae, infundibulum, ampulla, isthmus, uterus, cervix and vagina.
- Seminiferous tubule: identify germ cells at successive stages and Sertoli cells.
- Ovary: identify developing follicles, mature Graafian follicle, ovulation site and corpus luteum.
- Blastocyst: label trophoblast, inner cell mass and blastocoel.
