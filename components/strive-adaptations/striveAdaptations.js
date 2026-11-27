// resources/scripts/blocks/striveAdaptations.js

// The four types of change in the value proposition. Colors are data-viz values.
const ADAPT_DIMENSIONS = [
  {key: 'framing', label: 'Framing', hint: 'The reason micro-businesses adopt', color: '#FF5533'},
  {key: 'scope', label: 'Scope', hint: 'What the product covers', color: '#287F66'},
  {key: 'identity', label: 'Product identity', hint: 'The name and face of the offer', color: '#FFA31D'},
  {key: 'distribution', label: 'Distribution', hint: 'How the solution reaches micro-businesses', color: '#9278DD'},
];

const ADAPT_STEPS = ['Proposal entering Strive EU', 'What changed', 'By the end of the program'];

// The nine Innovators that completed the full grant term.
// steps: [proposal, change, end of program]
const ADAPT_INNOVATORS = [
  {
    name: '[Winner A]',
    from: 'Direct and search sales',
    to: 'IT service firms and federations',
    area: 'Cybersecurity',
    country: 'Netherlands',
    dims: ['distribution'],
    summary: 'Direct and search acquisition moved to an IT service firm channel',
    steps: [
      'An automated cybersecurity monitor sold to small businesses by direct subscription, alongside a training program with Belgium’s largest small business association.',
      '[Winner A] moved acquisition to IT service firms. Micro-businesses now work with the IT advisor they already have instead of buying, configuring and maintaining tools themselves. Training content became short videos and simple tests.',
      'Delivered through 60+ IT service firms and business federations. 255 micro-businesses protected, and 74% of those offered the product adopted it. More than 4,000 vulnerabilities resolved.',
    ],
  },
  {
    name: '[Winner B]',
    from: 'A security scanning pitch',
    to: 'Time saved for micro-businesses and their IT firms',
    area: 'Cybersecurity',
    country: 'Czechia',
    dims: ['framing'],
    summary: 'The pitch shifted toward time savings for micro-businesses and their IT service firms',
    steps: [
      'A freemium platform that scans small businesses’ devices for vulnerabilities, distributed through IT service firms.',
      'Half of the small businesses reached had not yet decided to invest in cybersecurity at all. [Winner B] shifted its pitch toward the time micro-businesses and their IT service firms save.',
      '80% of users now automate security updates, up from 20%. 44 paid adoptions. IT service firms cut the time to onboard a new client from 3 to 5 days to under an hour.',
    ],
  },
  {
    name: '[Winner C]',
    from: 'An unnamed tool for experts',
    to: 'A named product, with an AI translator for owners',
    area: 'Cybersecurity',
    country: 'Belgium',
    dims: ['identity'],
    summary: 'An unnamed expert tool became the platform, with an AI translator tested with micro-businesses',
    steps: [
      'An automated scanning tool built for security experts, with reports written in technical language.',
      'Field tests with micro-businesses showed that owners needed plain answers. The tool became a named platform with an AI assistant that turns technical findings into plain-English actions.',
      'Security tests on 50 micro-businesses found an exploitable weakness in every one. 88% of the users interviewed adopted new security habits. A European cybersecurity firm acquired [Winner C] and will deploy the tool with its own customers.',
    ],
  },
  {
    name: '[Winner D]',
    from: 'An AI content hub',
    to: 'An assessment that recommends AI tools',
    area: 'AI',
    country: 'Denmark',
    dims: ['framing'],
    summary: 'A content hub became an assessment-first recommender, tested with micro-businesses',
    steps: [
      'A content hub pointing small businesses to AI tools and resources.',
      '[Winner D] replaced generic AI advice with a short assessment that produces a shortlist of AI tools suited to each business. The team tested the format with micro-businesses.',
      '280+ micro-businesses completed the assessment, and 85% rated it easy to use. 40% of those assessed plan to adopt a recommended tool. Local partners carry [Winner D] in six EU markets.',
    ],
  },
  {
    name: '[Winner E]',
    from: 'Revenue-based financing',
    to: 'An AI assistant, with one-click funding',
    area: 'AI',
    country: 'Luxembourg',
    dims: ['scope', 'identity'],
    summary: 'Capital and analytics became the [Winner E] assistant, with one-click funding added',
    steps: [
      'AI-driven, revenue-based financing for e-commerce micro-businesses, with a separate analytics layer.',
      'User research and the rapid advance of large language models led the team to a full pivot. The new product is a conversational agent that brings a business’s data and the financing layer into one interface.',
      'Beta launched in late 2025 and the paid version went live in February 2026. New paying clients signed every week across Australia, Europe and the US. Lending stays as a backend feature, with a US capital partnership entering rollout in May 2026.',
    ],
  },
  {
    name: '[Winner F]',
    from: 'Mandatory reporting as the reason to buy',
    to: 'Time savings as the lead reason',
    link: {href: '#winner-adventure', label: 'Make [Winner F]\u2019s calls yourself'},
    area: 'Sustainability',
    country: 'Sweden',
    dims: ['framing'],
    summary: 'Mandatory reporting gave way to motivators micro-businesses ranked higher, led by time savings',
    steps: [
      'Five sustainability use cases under test, including readiness for mandatory EU sustainability reporting. Sweden and France as testing markets.',
      'Micro-businesses ranked the five use cases. Time savings on reporting came first, climate footprint second and green funding third. The mandatory reporting pitch at the heart of the proposal ranked below these voluntary motivators.',
      'Positioning now leads with time savings. A functional prototype at grant close, and a pilot signed with a Swedish certification partner after the grant.',
    ],
  },
  {
    name: '[Winner G]',
    from: 'Direct sales to banks',
    to: 'Data providers serving banks',
    area: 'Sustainability',
    country: 'Germany',
    dims: ['distribution'],
    summary: 'Direct bank sales moved to indirect reach through climate data infrastructure',
    steps: [
      'Climate data on the small business loans that banks hold, sold directly to banks.',
      'Bank pilots stalled on procurement, certification and IT requirements. The savings banks pointed [Winner G] to their own data provider, and [Winner G] moved to selling through data infrastructure.',
      'Four banks ran pilots during the grant. Two paid projects followed it, and a contract reached signature with a data provider serving half of Germany’s savings banks.',
    ],
  },
  {
    name: '[Winner H]',
    from: 'A direct app',
    to: 'A connector embedded by partners',
    area: 'Embedded finance',
    country: 'Netherlands',
    dims: ['scope', 'distribution'],
    summary: 'A direct app became a connector embedded by partners, with a separate app for accounting firms',
    steps: [
      'An app that links small businesses’ bank, payment and bookkeeping accounts, sold directly to them.',
      '[Winner H] rebuilt the connector so banks, payment providers and accounting firms can embed it in their own tools, including a version that needs no development work from the partner. Accounting firms became a second channel.',
      'Seven partners live, with Mastercard among those signed during the grant. Accounting firm partners grew from one to four, each serving 10,000 to 20,000 small businesses. Users save 1 to 2 hours per account each month.',
    ],
  },
  {
    name: '[Winner I]',
    from: 'Sustainability-first pitch and commission',
    to: 'Commercial-first pitch and subscription',
    area: 'Sustainability',
    country: 'Netherlands',
    dims: ['framing', 'scope'],
    summary: 'Sustainability-first became commercial-first, and a new product line was added',
    steps: [
      'A platform that reroutes fashion returns to the next buyer instead of the warehouse, live with one webshop on two e-commerce platforms.',
      'Webshops responded more to margin and logistics savings than to sustainability language. They also wanted predictable pricing instead of a commission on savings.',
      'Commercial-first positioning, with a small consumer discount as the default incentive. A tiered monthly subscription replaced the commission. 44% of pilot consumers chose to forward their return, and six retailers were paying by April 2026.',
    ],
  },
];


export default () => ({
  dimensions: ADAPT_DIMENSIONS,
  steps: ADAPT_STEPS,
  innovators: ADAPT_INNOVATORS,
  sortKey: null,
  open: null,

  get rows() {
    if (!this.sortKey) return this.innovators;
    const key = this.sortKey;
    return [...this.innovators.filter((i) => i.dims.includes(key)), ...this.innovators.filter((i) => !i.dims.includes(key))];
  },

  get totalChanges() {
    return this.innovators.reduce((sum, i) => sum + i.dims.length, 0);
  },

  get activeDimension() {
    return this.dimensions.find((d) => d.key === this.sortKey) || null;
  },

  count(key) {
    return this.innovators.filter((i) => i.dims.includes(key)).length;
  },

  dim(key) {
    return this.dimensions.find((d) => d.key === key);
  },

  dimmed(item) {
    return this.sortKey && !item.dims.includes(this.sortKey);
  },

  sortBy(key) {
    const rowsEl = this.$refs.rows;
    const before = new Map();
    rowsEl.querySelectorAll('[data-row]').forEach((el) => before.set(el.dataset.row, el.getBoundingClientRect().top));
    this.sortKey = this.sortKey === key ? null : key;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Animate rows to their new positions
    this.$nextTick(() => {
      rowsEl.querySelectorAll('[data-row]').forEach((el) => {
        const delta = before.get(el.dataset.row) - el.getBoundingClientRect().top;
        if (!delta) return;
        el.style.transition = 'none';
        el.style.transform = `translateY(${delta}px)`;
        requestAnimationFrame(() => {
          el.style.transition = 'transform 450ms cubic-bezier(.2,.7,.2,1)';
          el.style.transform = '';
        });
      });
    });
  },

  toggle(name) {
    this.open = this.open === name ? null : name;
  },
});
