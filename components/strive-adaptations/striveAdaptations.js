// resources/scripts/blocks/striveAdaptations.js
// What changed during the grant: four types of change, each an expandable section listing the
// innovators that made it. Each innovator opens to three stages: set out to, what changed, ended up.

// true: innovator names and product names; false: descriptors such as "A. Cybersecurity startup, Netherlands"
const ADAPT_SHOW_NAMES = false;

const ADAPT_THEMES = [
  {key: 'framing', label: 'Framing', hint: 'The reason micro-businesses adopt', color: '#FF5533'},
  {key: 'scope', label: 'Scope', hint: 'What the product covers', color: '#287F66'},
  {key: 'identity', label: 'Product identity', hint: 'The name and face of the offer', color: '#FFA31D'},
  {key: 'distribution', label: 'Distribution', hint: 'How the solution reaches micro-businesses', color: '#9278DD'},
];

const ADAPT_STAGES = ['What they set out to do', 'What changed', 'Where they ended up'];

const ADAPT_INNOVATORS = [
  {
    letter: 'A',
    area: 'Cybersecurity',
    country: 'Netherlands',
    dims: ['distribution'],
    from: 'Direct and search sales',
    to: 'IT service firms and federations',
    steps: [
      'To sell an automated cybersecurity monitor to small businesses by direct subscription, alongside a staff training program with Belgium’s largest small business association.',
      'Moved sales to IT service firms, so micro-businesses work with the IT advisor they already have instead of buying, configuring and maintaining tools themselves. Training content became short videos and simple tests.',
      'Delivered through 60+ IT service firms and business federations. 255 micro-businesses protected, and 74% of those offered the product adopted it. More than 4,000 vulnerabilities resolved.',
    ],
  },
  {
    letter: 'B',
    area: 'Cybersecurity',
    country: 'Czechia',
    dims: ['framing'],
    from: 'A security scanning pitch',
    to: 'Time saved for micro-businesses and their IT firms',
    steps: [
      'To offer small businesses a free platform that scans their devices for vulnerabilities, distributed through IT service firms.',
      'Half of the small businesses reached had not yet decided to invest in cybersecurity at all. The pitch shifted to the time micro-businesses and their IT service firms save.',
      '80% of users now automate security updates, up from 20%. 44 paid adoptions. IT service firms cut the time to onboard a new client from 3 to 5 days to under an hour.',
    ],
  },
  {
    letter: 'C',
    area: 'Cybersecurity',
    country: 'Belgium',
    dims: ['identity'],
    from: 'An unnamed tool for experts',
    to: 'A branded platform with an AI translator for owners',
    steps: [
      'To build an automated security scanner for small businesses. It started as a tool for experts, with reports in technical language.',
      'Field tests with micro-businesses showed that owners needed plain answers. The tool became a branded platform with an AI assistant that turns technical findings into plain-English actions.',
      'Security tests on 50 micro-businesses found an exploitable weakness in every one. 88% of the users interviewed adopted new security habits. A European cybersecurity firm acquired the company and will offer the tool to its own customers.',
    ],
  },
  {
    letter: 'D',
    area: 'AI',
    country: 'Denmark',
    dims: ['framing'],
    from: 'An AI content hub',
    to: 'An assessment that recommends AI tools',
    steps: [
      'To build a content hub that points small businesses to AI tools and resources.',
      'Replaced generic AI advice with a short assessment that produces a shortlist of AI tools suited to each business, tested with micro-businesses.',
      '280+ micro-businesses completed the assessment, and 85% rated it easy to use. 40% of those assessed plan to adopt a recommended tool. Local partners now offer it in six EU markets.',
    ],
  },
  {
    letter: 'E',
    area: 'AI',
    country: 'Luxembourg',
    dims: ['scope', 'identity'],
    from: 'Revenue-based financing',
    to: 'An AI assistant with one-click funding',
    steps: [
      'To offer e-commerce micro-businesses AI-driven, revenue-based financing, with a separate analytics layer.',
      'User research and the rapid advance of large language models led to a full pivot: a conversational AI agent that brings a business’s data and the financing layer into one interface.',
      'Beta launched in late 2025 and the paid version went live in February 2026. New paying clients signed every week across Australia, Europe and the US. Lending stays as a backend feature, with a US capital partnership entering rollout in May 2026.',
    ],
  },
  {
    letter: 'F',
    area: 'Sustainability',
    country: 'Sweden',
    dims: ['framing'],
    from: 'Mandatory reporting as the reason to buy',
    to: 'Time savings as the lead reason',
    steps: [
      'To test five sustainability use cases with small businesses in Sweden and France, led by readiness for mandatory EU sustainability reporting.',
      'Micro-businesses ranked the use cases. Time savings on reporting came first, climate footprint second and green funding third. The mandatory reporting pitch at the heart of the proposal ranked below all three.',
      'Positioning now leads with time savings. A functional prototype at grant close, and a pilot signed with a Swedish certification partner after the grant.',
    ],
  },
  {
    letter: 'G',
    area: 'Sustainability',
    country: 'Germany',
    dims: ['distribution'],
    from: 'Direct sales to banks',
    to: 'Data providers serving banks',
    steps: [
      'To sell banks climate data on the small business loans they hold.',
      'Bank pilots stalled on procurement, certification and IT requirements. The savings banks pointed the team to their own data provider, and sales moved to data infrastructure.',
      'Four banks ran pilots during the grant. Two paid projects followed it, and a contract reached signature with a data provider serving half of Germany’s savings banks.',
    ],
  },
  {
    letter: 'H',
    area: 'Embedded finance',
    country: 'Netherlands',
    dims: ['scope', 'distribution'],
    from: 'A direct app',
    to: 'A connector embedded by partners',
    steps: [
      'To sell small businesses an app that links their bank, payment and bookkeeping accounts.',
      'Rebuilt the connector so banks, payment providers and accounting firms can embed it in their own tools, including a version that needs no development work from the partner. Accounting firms became a second channel.',
      'Seven partners live, with Mastercard among those signed during the grant. Accounting firm partners grew from one to four, each serving 10,000 to 20,000 small businesses. Users save 1 to 2 hours per account each month.',
    ],
  },
  {
    letter: 'I',
    area: 'Sustainability',
    country: 'Netherlands',
    dims: ['framing', 'scope'],
    from: 'Sustainability-first pitch and commission',
    to: 'Commercial-first pitch and subscription',
    steps: [
      'To reroute fashion returns to the next buyer instead of the warehouse, pitched on sustainability. It was live with one webshop on two e-commerce platforms.',
      'Webshops responded more to margin and logistics savings than to sustainability language. They also wanted predictable pricing instead of a commission on savings.',
      'Commercial-first positioning, with a small consumer discount as the default incentive. A tiered monthly subscription replaced the commission. 44% of pilot consumers chose to forward their return, and six retailers were paying by April 2026.',
    ],
  },
];

// Resolve each innovator for the chosen mode
const resolve = (i) => {
  const named = ADAPT_SHOW_NAMES && i.named ? i.named : {};
  return {
    ...i,
    title: `${i.letter}. ${i.area} startup, ${i.country}`,
    meta: ADAPT_SHOW_NAMES ? `${i.area} · ${i.country}` : '',
    to: named.to || i.to,
    steps: i.steps.map((s, n) => (named.steps && named.steps[n]) || s),
  };
};

export default () => ({
  themes: ADAPT_THEMES,
  stages: ADAPT_STAGES,
  innovators: ADAPT_INNOVATORS.map(resolve),
  openTheme: 'framing',
  openStory: null,

  inTheme(key) {
    return this.innovators.filter((i) => i.dims.includes(key));
  },

  theme(key) {
    return this.themes.find((t) => t.key === key);
  },

  // Other types of change the same innovator made, shown as small markers
  others(item, key) {
    return item.dims.filter((d) => d !== key).map((d) => this.theme(d));
  },

  toggleTheme(key) {
    this.openTheme = this.openTheme === key ? null : key;
    this.openStory = null;
  },

  toggleStory(id) {
    this.openStory = this.openStory === id ? null : id;
  },
});
