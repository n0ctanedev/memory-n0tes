// @ts-check

import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const docsRoot = resolve(process.cwd(), 'src/content/docs/topics');
/** @param {string} subject @param {string} relativePath */
const hasDoc = (subject, relativePath) => ['.md', '.mdx'].some((ext) =>
  existsSync(resolve(docsRoot, subject, relativePath + ext)),
);

/**
 * @typedef {{ slug: string, label: string } | { label: string, collapsed: true, items: SidebarItem[] }} SidebarItem
 * @typedef {{ label: string, id: string, icon: string, link: string, items: SidebarItem[] }} SidebarTopic
 */

/**
 * @param {string} subject
 * @param {string} slug
 * @param {string} title
 * @param {'derivations'|'diagrams-and-processes'} [middlePage]
 * @returns {SidebarItem}
 */
const chapter = (subject, slug, title, middlePage = subject === 'biology' ? 'diagrams-and-processes' : 'derivations') => {
  /** @type {SidebarItem[]} */
  const items = [];
  /** @param {string} page @param {string} label */
  const add = (page, label) => {
    const relativePath = page ? slug + '/' + page : slug + '/index';
    if (hasDoc(subject, relativePath)) {
      items.push({
        slug: 'topics/' + subject + '/' + slug + (page ? '/' + page : ''),
        label,
      });
    }
  };

  add('', 'Overview');
  add('general-mcq', 'General MCQ');
  add('formula-sheet', 'Formula Sheet');
  add('rule-sheet', 'Rule Sheet');
  add(middlePage, middlePage === 'diagrams-and-processes' ? 'Diagrams & Processes' : 'Derivations');
  add('boards-questions', 'Boards Questions');

  if (subject !== 'biology') {
    add('jee-mains', 'JEE Main');
    add('jee-advanced', 'JEE Advanced');
  }
  if (subject !== 'maths') add('neet', 'NEET');
  add('resources', 'Resources');

  return { label: title, collapsed: true, items };
};

/**
 * @param {string} label
 * @param {string} id
 * @param {string} icon
 * @param {string} slug
 * @param {Array<[string, string]>} chapters
 * @param {boolean} [formulaSheet]
 * @returns {SidebarTopic | null}
 */
const subjectTopic = (label, id, icon, slug, chapters, formulaSheet = true) => {
  /** @type {SidebarItem[]} */
  const items = [];
  if (hasDoc(slug, 'index')) items.push({ slug: 'topics/' + slug, label: 'Overview' });
  if (hasDoc(slug, 'syllabus')) items.push({ slug: 'topics/' + slug + '/syllabus', label: 'Syllabus' });
  if (formulaSheet && hasDoc(slug, 'formula-sheet')) {
    items.push({ slug: 'topics/' + slug + '/formula-sheet', label: 'Formula Sheet' });
  }
  if (hasDoc(slug, 'calculus-formula-sheet')) {
    items.push({ slug: 'topics/' + slug + '/calculus-formula-sheet', label: 'Calculus Formula Sheet' });
  }

  const registeredChapters = chapters
    .filter(([chapterSlug]) => hasDoc(slug, chapterSlug + '/index'))
    .map(([chapterSlug, title]) => chapter(
      slug,
      chapterSlug,
      title,
      slug === 'biology' ? 'diagrams-and-processes' : 'derivations',
    ));
  items.push(...registeredChapters);
  if (registeredChapters.length === 0) return null;

  return { label, id, icon, link: '/topics/' + slug + '/', items };
};

/** @type {Array<[string, string]>} */
const maths = [["relations-and-functions","Relations and Functions"],["continuity-and-differentiability","Continuity and Differentiability"],["applications-of-derivatives","Applications of Derivatives"],["integrals","Integrals"],["applications-of-integrals","Applications of the Integrals"],["vector-algebra","Vector Algebra"],["probability","Probability"]];
/** @type {Array<[string, string]>} */
const physics = [["electric-charges-and-fields","Electric Charges and Fields"],["electrostatic-potential-and-capacitance","Electrostatic Potential and Capacitance"]];
/** @type {Array<[string, string]>} */
const chemistry = [["solutions","Solutions"],["chemical-kinetics","Chemical Kinetics"],["electrochemistry","Electrochemistry"]];
/** @type {Array<[string, string]>} */
const biology = [["human-reproduction","Human Reproduction"]];

/** @satisfies {import('@n0ctanedev/starlight-n0ct').N0ctConfig} */
const config = {
  title: 'Memory N0tes',
  description: 'Compact Class XII notes: Odisha Elements Mathematics and NCERT Physics, Chemistry and Biology.',
  favicon: '/favicon.svg',
  // Keep the Starlight-N0ct v2 navbar share action enabled.
  shareButton: true,

  sidebar: {
    topicDisplay: 'dropdown',
    topics: [
      subjectTopic('Maths', 'maths', 'lucide:sigma', 'maths', maths),
      subjectTopic('Physics', 'phys', 'lucide:atom', 'phys', physics),
      subjectTopic('Chemistry', 'chem', 'lucide:flask-conical', 'chem', chemistry),
      subjectTopic('Biology', 'biology', 'lucide:dna', 'biology', biology, false),
    ].filter((topic) => topic !== null),
  },

  versioning: false,

  // Search ranking is deliberately tag-first. Content is Pagefind's baseline
  // weight (1), followed by description, title, then page tags.
  search: {
    maxResults: 12,
    proximity: {},
    ranking: {
      metaWeights: { tags: 12, title: 8, description: 4 },
    },
  },

  integrations: {
    basePath: {},
    announcement: {
      enabled: true,
      displayMode: 'rotate',
      rotateInterval: 5000,
      showRotateIndicator: true,
      announcements: [
        {
          id: 'chapter-maths-relations-functions-2026-12-18',
          content: 'Maths - Relations and Functions notes have been added with CHSE-core relation and function properties, a separate JEE extension and verified revision sourcing.',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open notes',
            href: '/topics/maths/relations-and-functions/',
          },
          endDate: '2027-02-18',
        },
        {
          id: 'chapter-maths-cnd-notes-refactor-2026-12-17',
          content: 'Maths - Continuity and Differentiability notes have been refactored with CHSE explanations, synced revision videos and a filled JEE Main extension.',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/continuity-and-differentiability/',
          },
          endDate: '2027-02-17',
        },
        {
          id: 'chapter-maths-aoi-notes-refactor-2026-12-17',
          content: 'Maths - Applications of the Integrals notes have been refactored with clearer strip selection, standard curves and worked area examples.',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/applications-of-integrals/',
          },
          endDate: '2027-02-17',
        },
        {
          id: 'chapter-maths-cnd-2026-12-17',
          content: 'Maths - Continuity and Differentiability has been added with CHSE notes and separate JEE practice.',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/continuity-and-differentiability/',
          },
          endDate: '2027-02-17',
        },
        {
          id: 'chapter-maths-aoi-2026-12-17',
          content: 'Maths - Applications of the Integrals has been added with CHSE area methods and separate JEE practice.',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/applications-of-integrals/',
          },
          endDate: '2027-02-17',
        },
        {
          id: 'chapter-biology-human-reproduction-2026-12-13',
          content: 'Biology has arrived on Memory N0tes: Human Reproduction is the first Biology chapter. Have a look and help improve the format with your suggestions!',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/biology/human-reproduction/',
          },
          endDate: '2027-02-13',
        },
        {
          id: 'chapter-chem-solutions-2026-12-12',
          content: 'Chemistry - Solutions has been refactored with CHSE notes, worked board practice and complete entrance question banks. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/chem/solutions/',
          },
          endDate: '2027-02-12',
        },
        {
          id: 'chapter-chem-chemical-kinetics-2026-12-12',
          content: 'Chemistry - Chemical Kinetics is now available with CHSE notes, worked practice and separate JEE/NEET banks. Check it out.',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/chem/chemical-kinetics/',
          },
          endDate: '2027-02-12',
        },
        {
          id: 'chapter-chem-electrochemistry-2026-12-12',
          content: 'Chemistry - Electrochemistry is now available with CHSE notes, worked practice and separate JEE/NEET banks. Check it out.',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/chem/electrochemistry/',
          },
          endDate: '2027-02-12',
        },
        {
          id: 'chapter-maths-aod-2026-12-12',
          content: 'Maths - A.O.D. have been added... Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/applications-of-derivatives/',
          },
          endDate: '2027-01-11',
        },
        {
          id: 'chapter-maths-integrals-2026-12-12',
          content: 'Maths - Integrals have been refactored... Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/integrals/',
          },
          endDate: '2027-02-01',
        },
        {
          id: 'chapter-maths-vector-algebra-2026-12-12',
          content: 'Maths - Vector Algebra now has rapid revision notes and verified short/extended recaps. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/vector-algebra/',
          },
          endDate: '2027-02-01',
        },
        {
          id: 'chapter-maths-probability-2026-12-12',
          content: 'Maths - Probability has been rebuilt with CHSE-core notes and complete practice banks. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/probability/',
          },
          endDate: '2027-02-01',
        },
        {
          id: 'chapter-physics-electrostatic-potential-capacitance-2026-12-12',
          content: 'Physics - Electrostatic Potential and Capacitance has been rebuilt with CHSE-scope notes and complete entrance practice. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/phys/electrostatic-potential-and-capacitance/',
          },
          endDate: '2027-02-01',
        },
        {
          id: 'chapter-physics-electric-charges-fields-2026-12-12',
          content: 'Physics - Electric Charges and Fields has been rebuilt with CHSE-scope notes and complete entrance practice. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/phys/electric-charges-and-fields/',
          },
          endDate: '2027-02-01',
        },
      ],
    },
    kbd: {},
    llmsTxt: {},
    scrollToTop: { smoothScroll: true },
    llmActions: {},
    sidebarSwipe: {},
    linksValidator: {},
    tags: { show: false },
    blog: {
      prefix: 'blog',
      navigation: 'header-start',
      metrics: { readingTime: true, words: 'rounded' },
      authors: {
        n0ctanedev: {
          name: 'N0ctane._.Dev',
          title: 'The Dev Guy',
          picture: 'https://github.com/n0ctanedev.png',
          url: 'https://github.com/n0ctanedev',
        },
      },
    },
    // Enable Starlight-N0ct's built-in Starlight Image Zoom integration.
    imageZoom: {},
    codeblocks: {},
    katex: { strict: 'warn' },
    mermaid: { theme: 'default' },
    quiz: {
      manifest: true,
      validate: true,
      quizDefaults: {
        autoNumber: true,
        shuffle: true,
        confetti: false,
      },
    },
    pwa: {
      installButton: true,
      appleTouchIcon: 'pwa-192.png',
      notifications: {
        enabled: true,
        blog: { enabled: true, sender: 'Blog Updates' },
        announcements: { enabled: true, sender: 'Chapter Updates' },
        push: { endpoint: 'https://memory-n0tes-push.n0ctanedev.workers.dev' },
      },
    },
  },

  icons: { iconDir: './src/icons', include: { lucide: ['*'] } },

  footer: {
    text: 'Odisha Elements Maths • NCERT Physics · Chemistry · Biology',
    links: [
      { label: 'NCERT Textbooks', link: 'https://ncert.nic.in/textbook.php', newTab: true },
      { label: 'GitHub', link: 'https://github.com/n0ctanedev/memory-n0tes', newTab: true },
    ],
    icons: [{ icon: 'lucide:github', link: 'https://github.com/n0ctanedev/memory-n0tes', label: 'GitHub', newTab: true }],
  },

  theme: {
    defaultTheme: 'n0ctane',
    glow: 'subtle',
    contentWidth: '68rem',
    sidebarWidth: '18rem',
    themes: {
      n0ctane: {
        label: 'N0ctane',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(115deg, #F25CFF 0%, #8C42FF 52%, #00E5FF 100%)',
            palette: {
              primary: '#F25CFF', secondary: '#8C42FF', accent: '#00E5FF',
              surface: '#131626', text: '#E6EAF8', highlight: '#2A85FF',
              highlightText: '#080A15', background: '#0B0D17',
            },
            codePalette: {
              background: '#0D1020', foreground: '#E6EAF8',
              comment: '#A3AED1', keyword: '#FF8DD6', string: '#9FE6B8',
              number: '#FFD18A', function: '#79DDF8', type: '#BDAAFF',
              variable: '#E8ECFA', tag: '#72DCEB', attribute: '#F6A8D8',
              punctuation: '#C0CBE5', invalid: '#FF829A',
            },
          },
          light: {
            brandGradient: 'linear-gradient(115deg, #B72DBF 0%, #7540CE 52%, #00AFC2 100%)',
            palette: {
              primary: '#B72DBF', secondary: '#7540CE', accent: '#00AFC2',
              surface: '#FFFFFF', text: '#211D32', highlight: '#286DCE',
              highlightText: '#FFFFFF', background: '#F6F5FB',
            },
            codePalette: {
              background: '#F3F1F8', foreground: '#29253D',
              comment: '#68627F', keyword: '#92247E', string: '#08764D',
              number: '#875400', function: '#00688F', type: '#5D3BA5',
              variable: '#29253D', tag: '#006F88', attribute: '#92266B',
              punctuation: '#514B64', invalid: '#B42345',
            },
          },
        },
      },
      github: {
        label: 'GitHub',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(115deg, #4493F8 0%, #8957E5 52%, #3FB950 100%)',
            palette: {
              primary: '#4493F8', secondary: '#8957E5', accent: '#3FB950',
              surface: '#161B22', text: '#E6EDF3', highlight: '#1F6FEB',
              highlightText: '#FFFFFF', background: '#0D1117',
            },
          },
          light: {
            brandGradient: 'linear-gradient(115deg, #0969DA 0%, #8250DF 52%, #1A7F37 100%)',
            palette: {
              primary: '#0969DA', secondary: '#8250DF', accent: '#1A7F37',
              surface: '#FFFFFF', text: '#1F2328', highlight: '#DDF4FF',
              highlightText: '#0550AE', background: '#F6F8FA',
            },
          },
        },
      },

      catppuccin: {
        label: 'Catppuccin',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(115deg, #CBA6F7 0%, #F5C2E7 52%, #89DCEB 100%)',
            palette: {
              primary: '#CBA6F7', secondary: '#F5C2E7', accent: '#89DCEB',
              surface: '#313244', text: '#CDD6F4', highlight: '#89B4FA',
              highlightText: '#1E1E2E', background: '#1E1E2E',
            },
            codePalette: {
              background: '#1E1E2E', foreground: '#CDD6F4',
              comment: '#6C7086', keyword: '#CBA6F7', string: '#A6E3A1',
              number: '#FAB387', function: '#89B4FA', type: '#F9E2AF',
              variable: '#CDD6F4', tag: '#F38BA8', attribute: '#89DCEB',
              punctuation: '#BAC2DE', invalid: '#F38BA8',
            },
          },
          light: {
            brandGradient: 'linear-gradient(115deg, #8839EF 0%, #EA76CB 52%, #179299 100%)',
            palette: {
              primary: '#8839EF', secondary: '#EA76CB', accent: '#179299',
              surface: '#E6E9EF', text: '#4C4F69', highlight: '#1E66F5',
              highlightText: '#FFFFFF', background: '#EFF1F5',
            },
            codePalette: {
              background: '#EFF1F5', foreground: '#4C4F69',
              comment: '#9CA0B0', keyword: '#8839EF', string: '#40A02B',
              number: '#FE640B', function: '#1E66F5', type: '#DF8E1D',
              variable: '#4C4F69', tag: '#D20F39', attribute: '#179299',
              punctuation: '#5C5F77', invalid: '#D20F39',
            },
          },
        },
      },
      'rose-pine': {
        label: 'Rosé Pine',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(115deg, #C4A7E7 0%, #EBBCBA 52%, #9CCFD8 100%)',
            palette: {
              primary: '#C4A7E7', secondary: '#EBBCBA', accent: '#9CCFD8',
              surface: '#1F1D2E', text: '#E0DEF4', highlight: '#403D52',
              highlightText: '#E0DEF4', background: '#191724',
            },
            codePalette: {
              background: '#191724', foreground: '#E0DEF4',
              comment: '#6E6A86', keyword: '#C4A7E7', string: '#9CCFD8',
              number: '#F6C177', function: '#31748F', type: '#EBBCBA',
              variable: '#E0DEF4', tag: '#EB6F92', attribute: '#9CCFD8',
              punctuation: '#908CAA', invalid: '#EB6F92',
            },
          },
          light: {
            brandGradient: 'linear-gradient(115deg, #907AA9 0%, #D7827E 52%, #56949F 100%)',
            palette: {
              primary: '#907AA9', secondary: '#D7827E', accent: '#56949F',
              surface: '#FFFAF3', text: '#464261', highlight: '#CEC9D6',
              highlightText: '#464261', background: '#FAF4ED',
            },
            codePalette: {
              background: '#FAF4ED', foreground: '#464261',
              comment: '#9893A5', keyword: '#907AA9', string: '#286983',
              number: '#EA9D34', function: '#286983', type: '#D7827E',
              variable: '#464261', tag: '#B4637A', attribute: '#56949F',
              punctuation: '#797593', invalid: '#B4637A',
            },
          },
        },
      },
      evergreen: {
        label: 'Evergreen',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(115deg, #A9C89B 0%, #C5C69A 52%, #85B9A0 100%)',
            palette: { primary: '#A9C89B', secondary: '#C5C69A', accent: '#85B9A0', surface: '#16221B', text: '#E1E9DF', highlight: '#31473A', highlightText: '#ECF2E8', background: '#0E1511' },
            codePalette: { background: '#111A15', foreground: '#E1E9DF' },
          },
          light: {
            brandGradient: 'linear-gradient(115deg, #52764C 0%, #7A7442 52%, #367761 100%)',
            palette: { primary: '#52764C', secondary: '#7A7442', accent: '#367761', surface: '#FBFCF7', text: '#29372C', highlight: '#DFE9D9', highlightText: '#2D3B2E', background: '#F1F5ED' },
            codePalette: { background: '#F4F7EF', foreground: '#29372C' },
          },
        },
      },
      ember: {
        label: 'Ember',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(115deg, #E6A18B 0%, #D98C83 52%, #CDA4A0 100%)',
            palette: { primary: '#E6A18B', secondary: '#D98C83', accent: '#CDA4A0', surface: '#231A1B', text: '#F0E3DE', highlight: '#4A3032', highlightText: '#F5E9E4', background: '#141011' },
            codePalette: { background: '#1B1315', foreground: '#F0E3DE' },
          },
          light: {
            brandGradient: 'linear-gradient(115deg, #A84E4B 0%, #A85F53 52%, #875B63 100%)',
            palette: { primary: '#A84E4B', secondary: '#A85F53', accent: '#875B63', surface: '#FFF9F5', text: '#392A2A', highlight: '#F1DEDA', highlightText: '#442A2B', background: '#FAF2ED' },
            codePalette: { background: '#FFF6F1', foreground: '#392A2A' },
          },
        },
      },
      saffron: {
        label: 'Saffron',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(115deg, #E2C27A 0%, #D9A76D 52%, #B9BD8C 100%)',
            palette: { primary: '#E2C27A', secondary: '#D9A76D', accent: '#B9BD8C', surface: '#231F16', text: '#EEE7D7', highlight: '#4A402B', highlightText: '#F2EBD7', background: '#14130C' },
            codePalette: { background: '#1B1810', foreground: '#EEE7D7' },
          },
          light: {
            brandGradient: 'linear-gradient(115deg, #896629 0%, #96653A 52%, #667344 100%)',
            palette: { primary: '#896629', secondary: '#96653A', accent: '#667344', surface: '#FFFCF4', text: '#383022', highlight: '#EFE4C8', highlightText: '#40331D', background: '#F8F4E8' },
            codePalette: { background: '#FCF8ED', foreground: '#383022' },
          },
        },
      },
      blush: {
        label: 'Blush',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(115deg, #DDA7C4 0%, #C79DBA 52%, #B9A4D0 100%)',
            palette: { primary: '#DDA7C4', secondary: '#C79DBA', accent: '#B9A4D0', surface: '#221A21', text: '#EFE3EC', highlight: '#493447', highlightText: '#F5EAF2', background: '#141015' },
            codePalette: { background: '#1B141B', foreground: '#EFE3EC' },
          },
          light: {
            brandGradient: 'linear-gradient(115deg, #99577C 0%, #986486 52%, #75628D 100%)',
            palette: { primary: '#99577C', secondary: '#986486', accent: '#75628D', surface: '#FFFAFC', text: '#3B2D38', highlight: '#F0DFE8', highlightText: '#43303B', background: '#F8F1F5' },
            codePalette: { background: '#FCF5F8', foreground: '#3B2D38' },
          },
        },
      },
      nord: {
        label: 'Nord',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(110deg, #88C0D0 0%, #81A1C1 55%, #8FBCBB 100%)',
            palette: {
              primary: '#88C0D0', secondary: '#81A1C1', accent: '#8FBCBB',
              surface: '#3B4252', text: '#ECEFF4', highlight: '#5E81AC',
              highlightText: '#ECEFF4', background: '#2E3440',
            },
            codePalette: {
              background: '#2E3440', foreground: '#ECEFF4',
              comment: '#7B88A1', keyword: '#81A1C1', string: '#A3BE8C',
              number: '#B48EAD', function: '#88C0D0', type: '#EBCB8B',
              variable: '#ECEFF4', tag: '#8FBCBB', attribute: '#D08770',
              punctuation: '#D8DEE9', invalid: '#BF616A',
            },
          },
          light: {
            brandGradient: 'linear-gradient(110deg, #5E81AC 0%, #81A1C1 55%, #5E9FA6 100%)',
            palette: {
              primary: '#5E81AC', secondary: '#81A1C1', accent: '#5E9FA6',
              surface: '#E5E9F0', text: '#2E3440', highlight: '#D8DEE9',
              highlightText: '#2E3440', background: '#ECEFF4',
            },
            codePalette: {
              background: '#ECEFF4', foreground: '#2E3440',
              comment: '#68758A', keyword: '#5E81AC', string: '#3B6B45',
              number: '#8C5B76', function: '#4C789E', type: '#8A641E',
              variable: '#2E3440', tag: '#397B78', attribute: '#985B45',
              punctuation: '#4C566A', invalid: '#B5484D',
            },
          },
        },
      },
      flexoki: {
        label: 'Flexoki',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(110deg, #DA702C 0%, #D0A215 52%, #879A39 100%)',
            palette: {
              primary: '#DA702C', secondary: '#D0A215', accent: '#879A39',
              surface: '#1C1B1A', text: '#CECDC3', highlight: '#4385BE',
              highlightText: '#100F0F', background: '#100F0F',
            },
            codePalette: {
              background: '#100F0F', foreground: '#CECDC3',
              comment: '#878580', keyword: '#DA702C', string: '#879A39',
              number: '#D0A215', function: '#4385BE', type: '#BC5215',
              variable: '#CECDC3', tag: '#66800B', attribute: '#CE5D97',
              punctuation: '#B7B5AC', invalid: '#D14D41',
            },
          },
          light: {
            brandGradient: 'linear-gradient(110deg, #BC5215 0%, #DA702C 52%, #66800B 100%)',
            palette: {
              primary: '#BC5215', secondary: '#4385BE', accent: '#66800B',
              surface: '#F2F0E5', text: '#100F0F', highlight: '#DAD8CE',
              highlightText: '#100F0F', background: '#FFFCF0',
            },
            codePalette: {
              background: '#FFFCF0', foreground: '#100F0F',
              comment: '#6F6E69', keyword: '#BC5215', string: '#66800B',
              number: '#8A6A00', function: '#205EA6', type: '#AF3029',
              variable: '#100F0F', tag: '#3D6B3D', attribute: '#A02F6F',
              punctuation: '#575653', invalid: '#AF3029',
            },
          },
        },
      },
    },
  },

  starlight: {
    lastUpdated: true,
    editLink: { baseUrl: 'https://github.com/n0ctanedev/memory-n0tes/edit/main/src/content/docs/' },
    customCss: ['./src/styles/custom.css'],
  },
};

export default config;
