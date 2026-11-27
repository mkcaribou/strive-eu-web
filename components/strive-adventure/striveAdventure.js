// resources/scripts/blocks/striveAdventure.js

// result: taken = the route [Winner F] took; tested = tried, then dropped; dropped = ruled out
const ADVENTURE_STEPS = [
  {
    date: 'Q4 2024',
    lane: 'Market',
    question: 'Where should [Winner F] test first?',
    context: '[Winner F] has four candidate sectors and four candidate countries, but budget to test only a few. A team workshop in January 2025 settles it.',
    trail: 'Tourism in France and Sweden',
    options: [
      {label: 'Tourism in France and Sweden', result: 'taken', text: 'France has the largest tourism market of the four countries and is the home country of one team member. Sweden is [Winner F]’s home market. Interviews later surfaced seasonality and trusted local anchors across rural and urban tourism.'},
      {label: 'Tourism in Germany and Italy', result: 'dropped', text: 'Both stayed on the long list until the January 2025 workshop, which chose France and Sweden instead.'},
      {label: 'Construction', result: 'tested', text: 'Construction stayed in scope at first, with no testing budget behind it. All user testing in May 2025 ran in tourism, and construction was paused for the rest of the grant.'},
    ],
    kept: ['Tourism in France and Sweden'],
    dropped: ['Germany and Italy', 'Construction'],
  },
  {
    date: 'January 2025',
    lane: 'Value proposition',
    question: 'The EU has simplified reporting rules for smaller firms. [Winner F]’s pitch rests on them. What now?',
    context: 'The proposal sold [Winner F] as the answer to mandatory sustainability reporting under the EU’s Corporate Sustainability Reporting Directive (CSRD). The rule change removes much of that pressure.',
    trail: 'Five use cases under test',
    options: [
      {label: 'Keep mandatory reporting as the main driver', result: 'dropped', text: 'Expert interviews in October 2024 had already found that most small businesses are exempt. The January 2025 simplification removed the driver.'},
      {label: 'Test a wider set of use cases with micro-businesses', result: 'taken', text: '[Winner F] added new green business offerings and climate risk preparation to its use cases, taking the total to five, and put all five in front of micro-businesses.'},
      {label: 'Pitch [Winner F] as an AI sustainability team member', result: 'tested', text: '[Winner F] tried this framing in the same period. Later testing showed a stronger reason to buy, and the framing was dropped.'},
    ],
    kept: ['Five use cases under test'],
    dropped: ['Mandatory reporting as the main driver'],
  },
  {
    date: 'February to Q2 2025',
    lane: 'Product',
    question: 'How should the AI answer sustainability questions?',
    context: '[Winner F] started with an AI assistant built on a general-purpose model. Sustainability advice has to be accurate, and errors are costly for a small business.',
    trail: 'Answers grounded in a curated knowledge base',
    options: [
      {label: 'Use a general-purpose AI model as it is', result: 'dropped', text: 'This was the starting concept. It gave way once grounded answers proved more reliable.'},
      {label: 'Ground answers in a curated knowledge base', result: 'taken', text: 'Tests in February 2025 showed that grounding answers in retrieved sources reduced errors, although tone still varied with how a question was phrased. A curated knowledge base, with templates that make answers transparent, proved enough for the product.'},
    ],
    kept: ['Curated knowledge base', 'Modular focus areas: energy, waste, water', 'Simple-first design with optional depth'],
    dropped: ['A general-purpose model on its own'],
  },
  {
    date: 'Q1 to Q2 2025',
    lane: 'Value proposition',
    question: 'Micro-businesses ranked the five use cases. Which came first?',
    context: '[Winner F] interviewed micro-businesses in tourism and asked them to rank the five use cases by how much they mattered.',
    trail: 'Saving time on reporting ranked first',
    options: [
      {label: 'Saving time on reporting', result: 'taken', text: 'Ranked first. Micro-businesses said they would pay for a tool that saved them time on reporting.'},
      {label: 'Improving their climate footprint', result: 'tested', text: 'Ranked second. It stayed in the product as a supporting use case.'},
      {label: 'Attracting green funding', result: 'tested', text: 'Ranked third. It stayed in the product as a supporting use case.'},
      {label: 'Finding new green business offerings', result: 'dropped', text: 'Ranked fourth. Kept as a secondary feature, outside the core product.'},
      {label: 'Preparing for climate risks', result: 'dropped', text: 'Ranked fifth overall, with a split: a weak motivator in Sweden and a strong one in France. Kept as a secondary feature.'},
    ],
    kept: ['Saving time on reporting', 'Improving climate footprint', 'Attracting green funding'],
    dropped: ['New green business offerings', 'Preparing for climate risks'],
  },
  {
    date: 'Q2 2025',
    lane: 'Value proposition',
    question: 'How should [Winner F] describe itself to micro-businesses?',
    context: 'Two framings are on the table. One came from the original concept. The other came from the ranking.',
    trail: 'Time savings as the lead message',
    options: [
      {label: 'A virtual member of the sustainability team', result: 'dropped', text: 'Time savings proved a stronger reason to buy, so this framing was dropped.'},
      {label: 'A tool that saves time on reporting', result: 'taken', text: '[Winner F] made time savings its lead message. The value proposition became explicit: time saved and risk reduced.'},
    ],
    kept: ['Time savings as the lead message'],
    dropped: ['The AI team member framing'],
  },
  {
    date: 'Q3 2025 to Q2 2026',
    lane: 'Market',
    question: 'Who pays for [Winner F]?',
    context: 'Micro-businesses value the tool but have little budget for sustainability advice. [Winner F] needs a buyer or a partner that funds access.',
    trail: 'Certification bodies',
    options: [
      {label: 'Micro-businesses, directly', result: 'dropped', text: 'Micro-businesses showed little willingness to pay directly. A model funded by partners or intermediaries became necessary.'},
      {label: 'Swedish regional authorities', result: 'dropped', text: 'No traction after rounds of outreach.'},
      {label: 'Green loan providers', result: 'dropped', text: 'No traction after rounds of outreach.'},
      {label: 'EU grant programs', result: 'dropped', text: '[Winner F] applied to several EU grants in late 2025 and reached the finals, but did not receive funding.'},
      {label: 'Certification bodies', result: 'taken', text: 'The signal came from micro-business interviews in May 2025 and was confirmed in partner interviews in August 2025. A Swedish certification partner signed a pilot after the grant.'},
    ],
    kept: ['Certification bodies'],
    dropped: ['Direct payment by micro-businesses', 'Regional authorities', 'Green loan providers', 'EU grants'],
  },
];

const ADVENTURE_LANDING = [
  {label: 'Buyer', text: 'Certification bodies, starting with a Swedish certification partner'},
  {label: 'Lead use case', text: 'A certification assistant: readiness scans, document preparation and simple checklists'},
  {label: 'Message', text: 'Time saved on reporting and certification, and risk reduced'},
  {label: 'Product at grant close', text: 'A functional prototype with a curated knowledge base, onboarding assessment, document upload and modular focus areas'},
];

export default () => ({
  steps: ADVENTURE_STEPS,
  landing: ADVENTURE_LANDING,
  stage: 'play', // play | end (the first call shows straight away)
  index: 0,
  picks: [], // first pick per step, by option index
  viewing: null, // option shown in the outcome panel

  get step() {
    return this.steps[this.index];
  },

  get picked() {
    return this.picks[this.index] !== undefined;
  },

  get option() {
    return this.viewing === null ? null : this.step.options[this.viewing];
  },

  get message() {
    if (this.score === this.steps.length) return 'You read the evidence the way [Winner F] did at every turn.';
    if (this.score >= 4) return 'Close. A few calls went the way the original plan pointed, before the evidence came in.';
    return 'The evidence pointed somewhere else. It surprised [Winner F] too.';
  },

  get score() {
    return this.picks.filter((p, i) => this.steps[i].options[p].result === 'taken').length;
  },

  get setAside() {
    return this.steps.slice(0, this.picked ? this.index + 1 : this.index).reduce((sum, s) => sum + s.dropped.length, 0);
  },

  verdict(result) {
    return {
      taken: '[Winner F] went this way',
      tested: '[Winner F] tried this, then moved on',
      dropped: '[Winner F] ruled this out',
    }[result];
  },

  start() {
    this.stage = 'play';
    this.index = 0;
    this.picks = [];
    this.viewing = null;
    this.focusTop();
  },

  choose(i) {
    if (!this.picked) this.picks[this.index] = i;
    this.viewing = i;
    this.$nextTick(() => {
      const panel = this.$refs.outcome;
      if (panel && panel.getBoundingClientRect().top > window.innerHeight * 0.75) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        panel.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'nearest'});
      }
    });
  },

  next() {
    if (this.index < this.steps.length - 1) {
      this.index += 1;
      this.viewing = null;
    } else {
      this.stage = 'end';
    }
    this.focusTop();
  },

  optionState(i) {
    if (!this.picked) return 'open';
    return this.step.options[i].result;
  },

  // Move focus to the new screen's heading without jumping the page
  focusTop() {
    this.$nextTick(() => {
      const heading = this.$refs.heading;
      if (heading) heading.focus({preventScroll: true});
      const top = this.$el.getBoundingClientRect().top;
      if (top < 0) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.$el.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'start'});
      }
    });
  },
});
