/**
 * Shared AIO / GEO markup for One Chuan Grove.
 *
 * This is a single-project site. Every public project page (any index.html
 * not listed in EXCLUDE) gets the same RealEstateListing, FAQ answers, Key
 * Facts table and author block. Utility pages get the agent graph only.
 *
 * Future pages: add the HTML file, then run `node ops/aio.mjs apply`.
 * `node ops/check-aio.mjs` fails the pull request until that page has the markup.
 *
 * Facts below are copied from the fact ledger already published on the site
 * (facts.json, /facts/, llms.txt). Do not add a row that is not in that ledger.
 *
 * Not publicly served: /ops/* is a 404 in netlify.toml.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const UPDATED = '2026-12-02';
export const UPDATED_LABEL = '2 December 2026';

export const ORIGIN = 'https://the-one-chuan-grove.sg';
export const JACK_ID = `${ORIGIN}/#jack`;
export const AGENCY_ID = `${ORIGIN}/#agency`;
export const PROJECT_ID = `${ORIGIN}/#project`;
export const LISTING_ID = `${ORIGIN}/#listing`;

export const AUTHOR_SENTENCE = 'Written and reviewed by Jack Leow (CEA R074023I), PropNex Realty Pte Ltd (CEA Licence L3008022J).';

/** Pages that are not a project / listing page. Agent markup still applies. */
export const EXCLUDE = new Set([
  'about/index.html',
  'privacy/index.html',
  'register/index.html',
  'thank-you/index.html',
  '404.html',
  'google3a98157436f9af5a.html',
]);

/**
 * Six rows maximum. Wording is the fact ledger's, so the table, the short FAQ
 * and schema match. The project name is the table caption, not a seventh row.
 * Left out: unit mix (reported, one source), a selling price (none confirmed,
 * so the listing has no offers), and the 16 July 2030 signboard date.
 * Est. TOP is the developer's estimate for 2030, not an official TOP date.
 */
export const KEY_FACTS = [
  {
    name: 'Developer',
    q: 'Which company is developing One Chuan Grove?',
    value: 'Chuan Grove Pte Ltd (Sing Holdings Residential 65%, Sunway Developments 35%)',
  },
  {
    name: 'Location',
    q: 'What is the location of One Chuan Grove?',
    value: 'Chuan Grove, off Lorong Chuan, District 19, OCR',
  },
  {
    name: 'Tenure',
    q: 'What is the tenure of One Chuan Grove?',
    value: '99-year leasehold',
  },
  {
    name: 'Total units',
    q: 'How many homes does One Chuan Grove have?',
    value: '1,056 homes',
  },
  {
    name: 'Est. TOP',
    q: 'What is the estimated TOP of One Chuan Grove?',
    value: "2030 (developer's estimate; may change)",
  },
  {
    name: 'Nearest MRT',
    q: 'What is the nearest MRT to One Chuan Grove?',
    value: 'Lorong Chuan MRT (CC14), estimated walk (Sing Holdings, Apr 2026: about 250 m / within 5 minutes)',
  },
];

const START = '<!-- key-facts:start -->';
const END = '<!-- key-facts:end -->';

const CSS = '.keyfacts{padding:28px 0 4px}.keyfacts h2{font-size:clamp(1.35rem,2.2vw,1.85rem);margin:0 0 4px}.keyfacts caption{caption-side:top;border-top:0;border-bottom:1px solid var(--line)}.keyfacts .author-note{margin:14px 0 0;font-size:.9375rem;color:var(--ink2)}.author-note a{font-weight:600}.keyfacts .faq{margin-top:4px}';

/** schema.org properties this site is allowed to emit. A typo fails the check. */
const KNOWN_KEYS = new Set([
  '@context', '@graph', '@type', '@id',
  'name', 'legalName', 'alternateName', 'jobTitle', 'url', 'telephone', 'sameAs',
  'contactPoint', 'identifier', 'worksFor', 'parentOrganization', 'knowsAbout',
  'propertyID', 'value', 'contactType', 'areaServed', 'availableLanguage',
  'address', 'streetAddress', 'addressLocality', 'addressRegion', 'postalCode', 'addressCountry',
  'inLanguage', 'publisher', 'about', 'description',
  'numberOfAccommodationUnits', 'geo', 'latitude', 'longitude', 'containedInPlace',
  'additionalProperty', 'tourBookingPage',
  'isPartOf', 'dateModified', 'breadcrumb', 'author', 'lastReviewed', 'reviewedBy', 'mainEntity',
  'itemListElement', 'position', 'item',
  'acceptedAnswer', 'text',
  'leaseLength', 'unitCode', 'unitText',
  'citation', 'contentUrl', 'creator', 'datePublished', 'distribution', 'encodingFormat',
  'headline', 'height', 'image', 'isAccessibleForFree', 'license', 'mainEntityOfPage',
  'primaryImageOfPage', 'width',
]);

export function relPath(file) {
  return path.relative(ROOT, file).split(path.sep).join('/');
}

export function isCondo(rel) {
  return (rel === 'index.html' || rel.endsWith('/index.html')) && !EXCLUDE.has(rel);
}

export function htmlFiles() {
  const out = [];
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === '.git' || ent.name === 'node_modules' || ent.name === 'ops') continue;
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p);
      else if (ent.name.endsWith('.html')) out.push(p);
    }
  };
  walk(ROOT);
  return out.sort();
}

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function decode(s) {
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (m, ent) => {
    const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
    if (named[ent]) return named[ent];
    if (ent[0] === '#') {
      const hex = ent[1] === 'x' || ent[1] === 'X';
      const cp = hex ? parseInt(ent.slice(2), 16) : parseInt(ent.slice(1), 10);
      if (!Number.isNaN(cp)) return String.fromCodePoint(cp);
    }
    return m;
  });
}

function strip(s) {
  return decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

export function extractFaqs(html) {
  const out = [];
  const token = '<details class="q">';
  let i = 0;
  while ((i = html.indexOf(token, i)) !== -1) {
    const summaryOpen = html.indexOf('<summary>', i);
    const summaryClose = html.indexOf('</summary>', summaryOpen);
    const divOpen = html.indexOf('<div>', summaryClose);
    const re = /<\/?div\b[^>]*>/g;
    re.lastIndex = divOpen;
    let depth = 0;
    let divEnd = -1;
    let m;
    while ((m = re.exec(html))) {
      if (m[0].startsWith('</')) depth -= 1;
      else depth += 1;
      if (depth === 0) {
        divEnd = m.index;
        break;
      }
    }
    if (summaryOpen < 0 || summaryClose < 0 || divOpen < 0 || divEnd < 0) {
      throw new Error('Unclosed FAQ details at index ' + i);
    }
    out.push({
      q: strip(html.slice(summaryOpen + '<summary>'.length, summaryClose)),
      a: strip(html.slice(divOpen + '<div>'.length, divEnd)),
    });
    i = divEnd;
  }
  return out;
}

function typesOf(node) {
  if (!node || node['@type'] == null) return [];
  return Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
}

function hasType(node, t) {
  return typesOf(node).includes(t);
}

const PAGE_TYPES = new Set(['WebPage', 'AboutPage', 'ProfilePage', 'CollectionPage', 'ContactPage', 'ItemPage']);

function isPrimaryPage(node) {
  if (hasType(node, 'FAQPage') || hasType(node, 'RealEstateListing')) return false;
  return typesOf(node).some((t) => PAGE_TYPES.has(t));
}

function jackNode() {
  // No telephone, email, or CEA registration start/end dates. The mobile in the
  // supplied agent file is not confirmed for schema, and this site's existing
  // footer already carries the published call button separately.
  return {
    '@type': ['Person', 'RealEstateAgent'],
    '@id': JACK_ID,
    name: 'Jack Leow',
    alternateName: 'Leow Thai Chee',
    jobTitle: 'Property Agent',
    url: 'https://sellingsgproperty.com',
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'CEA Registration Number',
      value: 'R074023I',
    },
    parentOrganization: { '@id': AGENCY_ID },
    worksFor: { '@id': AGENCY_ID },
    areaServed: { '@type': 'Country', name: 'Singapore' },
    sameAs: [
      'https://sellingsgproperty.com',
      'https://www.propertyguru.com.sg/agent/jack-leow-14745618',
    ],
    knowsAbout: [
      'One Chuan Grove',
      'Singapore new launch condominiums',
      'Lorong Chuan',
      'District 19 property',
    ],
  };
}

function agencyNode() {
  return {
    '@type': 'RealEstateAgent',
    '@id': AGENCY_ID,
    name: 'PropNex Realty Pte Ltd',
    legalName: 'PropNex Realty Pte. Ltd.',
    url: 'https://sg.propnex.com/',
    telephone: '+65 6820 8000',
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'CEA Estate Agent Licence', value: 'L3008022J' },
      { '@type': 'PropertyValue', propertyID: 'UEN', value: '199903004H' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '480 Lorong 6 Toa Payoh, #10-01 HDB Hub East Wing',
      addressLocality: 'Singapore',
      postalCode: '310480',
      addressCountry: 'SG',
    },
    areaServed: { '@type': 'Country', name: 'Singapore' },
  };
}

function listingNode() {
  // Pre-launch: no confirmed price, so no offers block.
  return {
    '@type': 'RealEstateListing',
    '@id': LISTING_ID,
    name: 'One Chuan Grove',
    url: `${ORIGIN}/`,
    description: `One Chuan Grove. ${KEY_FACTS.map((f) => `${f.name}: ${f.value}`).join('. ')}.`,
    dateModified: UPDATED,
    inLanguage: 'en-SG',
    author: { '@id': JACK_ID },
    reviewedBy: { '@id': JACK_ID },
    publisher: { '@id': AGENCY_ID },
    about: { '@id': PROJECT_ID },
    leaseLength: {
      '@type': 'QuantitativeValue',
      value: 99,
      unitCode: 'ANN',
      unitText: 'years',
    },
  };
}

function preferWebpUrl(url) {
  if (typeof url !== 'string' || !/\.png($|\?)/i.test(url)) return url;
  const webpUrl = url.replace(/\.png(?=$|\?)/i, '.webp');
  const local = path.join(ROOT, webpUrl.replace(/^https:\/\/the-one-chuan-grove\.sg/i, '').split('?')[0]);
  return fs.existsSync(local) ? webpUrl : url;
}

function rewriteImageField(value) {
  if (typeof value === 'string') return preferWebpUrl(value);
  if (Array.isArray(value)) return value.map(rewriteImageField);
  if (value && typeof value === 'object') {
    if (typeof value.url === 'string') value.url = preferWebpUrl(value.url);
    if (typeof value.contentUrl === 'string') value.contentUrl = preferWebpUrl(value.contentUrl);
  }
  return value;
}

function preferWebpImages(node) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    node.forEach(preferWebpImages);
    return;
  }
  if ('image' in node) node.image = rewriteImageField(node.image);
  if ('primaryImageOfPage' in node) node.primaryImageOfPage = rewriteImageField(node.primaryImageOfPage);
  for (const key of Object.keys(node)) {
    if (key === 'image' || key === 'primaryImageOfPage') continue;
    if (node[key] && typeof node[key] === 'object') preferWebpImages(node[key]);
  }
}

function keyFactsBlock() {
  const rows = KEY_FACTS.map((f) => `<tr><th scope="row">${esc(f.name)}</th><td>${esc(f.value)}</td></tr>`).join('');
  const faqs = KEY_FACTS.map((f) => `<details class="q"><summary>${esc(f.q)}</summary><div><p>${esc(f.value)}</p></div></details>`).join('');
  return `${START}
<section class="keyfacts" id="key-facts" aria-labelledby="key-facts-heading">
<div class="wrap">
<h2 id="key-facts-heading">Key Facts at a Glance</h2>
<div class="tbl"><table class="ledger">
<caption>Key Facts at a Glance for One Chuan Grove. Each detail is repeated word for word in the questions under this table and in this page's structured data. Est. TOP is the developer's estimate for completion, not an official TOP date. No developer price list has been released. Last updated <time datetime="${UPDATED}">${UPDATED_LABEL}</time>.</caption>
<thead><tr><th scope="col">Fact</th><th scope="col">Detail</th></tr></thead>
<tbody>${rows}</tbody>
</table></div>
<p class="author-note">${AUTHOR_SENTENCE} <a href="https://eservices.cea.gov.sg/aceas/public-register/" rel="noopener">Verify on the CEA register</a>. Last updated <time datetime="${UPDATED}">${UPDATED_LABEL}</time>.</p>
<div class="faq" id="key-facts-faq">${faqs}</div>
</div>
</section>
${END}`;
}

function matchingClose(html, start) {
  const re = /<\/?div\b[^>]*>/g;
  re.lastIndex = start;
  let depth = 0;
  let m;
  while ((m = re.exec(html))) {
    if (m[0].startsWith('</')) depth -= 1;
    else depth += 1;
    if (depth === 0) return m.index + m[0].length;
  }
  throw new Error('Unbalanced div at ' + start);
}

function placeBlock(html, rel) {
  const block = keyFactsBlock();
  const s = html.indexOf(START);
  const e = html.indexOf(END);
  if (s !== -1 && e !== -1 && e > s) {
    return html.slice(0, s) + block + html.slice(e + END.length);
  }
  let at;
  if (rel === 'index.html') {
    const i = html.indexOf('class="trust-strip"');
    if (i < 0) throw new Error('index.html: trust strip not found');
    const wrapStart = html.lastIndexOf('<div class="wrap">', i);
    at = matchingClose(html, wrapStart);
  } else {
    const ph = html.indexOf('<div class="phead">');
    if (ph < 0) throw new Error(rel + ': page header not found');
    at = matchingClose(html, ph);
  }
  return html.slice(0, at) + '\n' + block + '\n' + html.slice(at);
}

function patchGraph(graph, { condo, faqs, canonical }) {
  const jackAt = graph.findIndex((n) => n['@id'] === JACK_ID);
  if (jackAt >= 0) graph[jackAt] = jackNode();
  else graph.unshift(jackNode());

  const agencyAt = graph.findIndex((n) => n['@id'] === AGENCY_ID);
  if (agencyAt >= 0) graph[agencyAt] = agencyNode();
  else graph.splice(1, 0, agencyNode());

  const website = graph.find((n) => hasType(n, 'WebSite'));
  if (website) {
    website.publisher = { '@id': AGENCY_ID };
    website.author = { '@id': JACK_ID };
  }

  const project = graph.find((n) => n['@id'] === PROJECT_ID);
  if (project) {
    const props = Array.isArray(project.additionalProperty) ? project.additionalProperty : [];
    for (const fact of KEY_FACTS) {
      const existing = props.find((p) => p && p.name === fact.name);
      if (existing) existing.value = fact.value;
      else props.push({ '@type': 'PropertyValue', name: fact.name, value: fact.value });
    }
    project.additionalProperty = props;
  }

  const page = graph.find((n) => isPrimaryPage(n));
  if (page) {
    page.author = { '@id': JACK_ID };
    page.reviewedBy = { '@id': JACK_ID };
    page.publisher = { '@id': AGENCY_ID };
    page.dateModified = UPDATED;
    if (condo) page.mainEntity = { '@id': LISTING_ID };
  }

  const listingAt = graph.findIndex((n) => hasType(n, 'RealEstateListing'));
  if (condo) {
    const node = listingNode();
    if (listingAt >= 0) graph[listingAt] = node;
    else {
      const projAt = graph.findIndex((n) => n['@id'] === PROJECT_ID);
      graph.splice(projAt + 1, 0, node);
    }
    const faqAt = graph.findIndex((n) => hasType(n, 'FAQPage'));
    const mainEntity = faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    }));
    const faqId = (faqAt >= 0 && graph[faqAt]['@id']) || `${canonical}#faq`;
    const faqNode = { '@type': 'FAQPage', '@id': faqId, mainEntity };
    if (faqAt >= 0) graph[faqAt] = faqNode;
    else graph.push(faqNode);
  } else if (listingAt >= 0) {
    graph.splice(listingAt, 1);
  }

  for (const node of graph) {
    if (node && Object.prototype.hasOwnProperty.call(node, 'offers')) delete node.offers;
  }
  preferWebpImages(graph);
}

function applyHtml(html, rel) {
  const condo = isCondo(rel);
  if (!html.includes('application/ld+json')) {
    if (condo) throw new Error(rel + ': condo page has no JSON-LD');
    return html;
  }
  if (!html.includes(CSS)) {
    if (!html.includes('</style>')) throw new Error(rel + ': no style block');
    html = html.replace('</style>', CSS + '</style>');
  }
  const metaRe = /<meta property="article:modified_time" content="[^"]*">/;
  if (!metaRe.test(html)) throw new Error(rel + ': no article:modified_time');
  html = html.replace(metaRe, `<meta property="article:modified_time" content="${UPDATED}">`);
  if (condo) html = placeBlock(html, rel);
  if (!html.includes(AUTHOR_SENTENCE)) {
    if (!/<p class="byline">/.test(html)) throw new Error(rel + ': no byline for the author line');
    html = html.replace(/<p class="byline">[\s\S]*?<\/p>/, (m) => `${m}\n<p class="author-note">${AUTHOR_SENTENCE} <a href="https://eservices.cea.gov.sg/aceas/public-register/" rel="noopener">Verify on the CEA register</a>.</p>`);
  }
  html = html.replace(/<p class="byline">[\s\S]*?<\/p>/, (m) => {
    if (m.includes('Last updated')) return m;
    return m.replace('</p>', `<span>Last updated <time datetime="${UPDATED}">${UPDATED_LABEL}</time></span></p>`);
  });

  const scriptRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const sm = html.match(scriptRe);
  if (!sm) throw new Error(rel + ': JSON-LD script missing');
  const data = JSON.parse(sm[1]);
  if (!Array.isArray(data['@graph'])) throw new Error(rel + ': JSON-LD has no @graph');
  const canonM = html.match(/<link rel="canonical" href="([^"]+)">/);
  const canonical = canonM ? canonM[1] : ORIGIN + '/';
  const faqs = condo ? extractFaqs(html) : [];
  patchGraph(data['@graph'], { condo, faqs, canonical });
  const json = JSON.stringify(data);
  // A function replacement so "$" in prices is not treated as a pattern.
  return html.replace(scriptRe, () => `<script type="application/ld+json">${json}</script>`);
}

function titleTags(html) {
  return [...html.matchAll(/<title>[^<]*<\/title>/g)].map((m) => m[0]).join('\n');
}

export function apply() {
  if (KEY_FACTS.length > 6) throw new Error('Key Facts table is capped at 6 rows');
  for (const file of htmlFiles()) {
    const rel = relPath(file);
    const before = fs.readFileSync(file, 'utf8');
    const after = applyHtml(before, rel);
    if (titleTags(after) !== titleTags(before)) throw new Error(rel + ': page title must stay unchanged');
    if (after !== before) fs.writeFileSync(file, after);
  }
  const smPath = path.join(ROOT, 'sitemap.xml');
  const sm = fs.readFileSync(smPath, 'utf8').replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${UPDATED}</lastmod>`);
  fs.writeFileSync(smPath, sm);
}

function walkKeys(node, trail, errors, rel) {
  if (Array.isArray(node)) {
    node.forEach((item, i) => walkKeys(item, `${trail}[${i}]`, errors, rel));
    return;
  }
  if (!node || typeof node !== 'object') return;
  for (const key of Object.keys(node)) {
    if (!KNOWN_KEYS.has(key)) errors.push(`${rel}: unknown schema.org key ${trail}.${key}`);
    walkKeys(node[key], `${trail}.${key}`, errors, rel);
  }
}

function jsonLdScripts(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
}

export function check() {
  const errors = [];
  for (const file of htmlFiles()) {
    const rel = relPath(file);
    const html = fs.readFileSync(file, 'utf8');
    const condo = isCondo(rel);
    const scripts = jsonLdScripts(html);
    if (scripts.length === 0) {
      if (condo) errors.push(`${rel}: missing JSON-LD`);
      continue;
    }
    if (scripts.length !== 1) errors.push(`${rel}: expected one JSON-LD script, found ${scripts.length}`);
    let data;
    try {
      data = JSON.parse(scripts[0][1]);
    } catch (e) {
      errors.push(`${rel}: JSON-LD does not parse (${e.message})`);
      continue;
    }
    if (/jackleowtc@propnex\.com|"email"|8062\s*1538|6580621538/i.test(scripts[0][1])) {
      errors.push(`${rel}: JSON-LD must not include Jack's email, Jack's mobile, or an email property`);
    }
    if (/"offers"\s*:/.test(scripts[0][1])) {
      errors.push(`${rel}: pre-launch listing must not include offers`);
    }
    if (/"validFrom"|"validThrough"|"registrationStart"|"registrationEnd"/.test(scripts[0][1])) {
      errors.push(`${rel}: JSON-LD must not include registration start or end dates`);
    }
    if (!scripts[0][1].includes('R074023I') || !scripts[0][1].includes('L3008022J')) {
      errors.push(`${rel}: JSON-LD missing R074023I or L3008022J`);
    }
    walkKeys(data, '$', errors, rel);
    const graph = data['@graph'];
    if (!Array.isArray(graph)) {
      errors.push(`${rel}: JSON-LD has no @graph`);
      continue;
    }
    const jack = graph.find((n) => n['@id'] === JACK_ID);
    const agency = graph.find((n) => n['@id'] === AGENCY_ID);
    if (!jack || !hasType(jack, 'RealEstateAgent') || !hasType(jack, 'Person')) {
      errors.push(`${rel}: Jack Leow must be Person and RealEstateAgent at ${JACK_ID}`);
    } else {
      if (jack.parentOrganization?.['@id'] !== AGENCY_ID) errors.push(`${rel}: Jack parentOrganization must reference the agency once`);
      if (jack.worksFor?.['@id'] !== AGENCY_ID) errors.push(`${rel}: Jack worksFor must reference the agency`);
      if (jack.telephone || jack.email || jack.contactPoint) errors.push(`${rel}: Jack schema must omit phone, email and contact point`);
      const idText = JSON.stringify(jack.identifier || {});
      if (!idText.includes('R074023I')) errors.push(`${rel}: Jack identifier missing R074023I`);
    }
    if (!agency || !hasType(agency, 'RealEstateAgent')) {
      errors.push(`${rel}: PropNex must be a RealEstateAgent at ${AGENCY_ID}`);
    } else if (!JSON.stringify(agency.identifier || {}).includes('L3008022J')) {
      errors.push(`${rel}: agency identifier missing L3008022J`);
    }
    const page = graph.find((n) => isPrimaryPage(n));
    if (!page) errors.push(`${rel}: missing WebPage`);
    else {
      if (page.author?.['@id'] !== JACK_ID) errors.push(`${rel}: WebPage author must reference Jack`);
      if (page.reviewedBy?.['@id'] !== JACK_ID) errors.push(`${rel}: WebPage reviewedBy must reference Jack`);
      if (page.publisher?.['@id'] !== AGENCY_ID) errors.push(`${rel}: WebPage publisher must reference PropNex`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(page.dateModified || '')) errors.push(`${rel}: WebPage dateModified missing`);
      const meta = html.match(/<meta property="article:modified_time" content="([^"]*)">/);
      if (!meta || meta[1] !== page.dateModified) errors.push(`${rel}: article:modified_time must match dateModified`);
    }
    const updatedTimes = [...html.matchAll(/Last updated <time datetime="([^"]+)">/g)].map((m) => m[1]);
    if (updatedTimes.length === 0) errors.push(`${rel}: visible Last updated date missing`);
    else if (page && updatedTimes.some((t) => t !== page.dateModified)) errors.push(`${rel}: visible Last updated time must match dateModified`);
    if (!html.includes(AUTHOR_SENTENCE)) errors.push(`${rel}: visible author line missing`);

    const listings = graph.filter((n) => hasType(n, 'RealEstateListing'));
    const faqNodes = graph.filter((n) => hasType(n, 'FAQPage'));
    if (!condo) {
      if (listings.length) errors.push(`${rel}: utility page should not carry a RealEstateListing`);
      continue;
    }
    if (listings.length !== 1) errors.push(`${rel}: expected one RealEstateListing`);
    else {
      const listing = listings[0];
      if (listing['@id'] !== LISTING_ID) errors.push(`${rel}: listing @id must be ${LISTING_ID}`);
      if (listing.author?.['@id'] !== JACK_ID) errors.push(`${rel}: listing author must reference Jack`);
      if (listing.reviewedBy?.['@id'] !== JACK_ID) errors.push(`${rel}: listing reviewedBy must reference Jack`);
      if (listing.publisher?.['@id'] !== AGENCY_ID) errors.push(`${rel}: listing publisher must reference PropNex`);
      if (listing.about?.['@id'] !== PROJECT_ID) errors.push(`${rel}: listing about must reference the project`);
      if (listing.dateModified !== page?.dateModified) errors.push(`${rel}: listing dateModified must match the page`);
      if (listing.leaseLength?.value !== 99 || listing.leaseLength?.unitText !== 'years') errors.push(`${rel}: listing leaseLength must be 99 years`);
      for (const fact of KEY_FACTS) {
        if (!String(listing.description || '').includes(fact.value)) errors.push(`${rel}: listing description missing ${fact.name}`);
      }
    }
    if (!html.includes('id="key-facts"')) errors.push(`${rel}: Key Facts block missing`);
    else {
      const mainStart = html.indexOf('<main');
      const mainEnd = html.indexOf('</main>');
      const main = html.slice(mainStart, mainEnd);
      const pos = main.indexOf('id="key-facts"');
      if (pos < 0 || pos / main.length > 0.2) {
        errors.push(`${rel}: Key Facts block is not within the top 20% of the page`);
      }
      const blockEnd = html.indexOf(END, html.indexOf('id="key-facts"'));
      const block = html.slice(html.indexOf('id="key-facts"'), blockEnd);
      if (!block.includes('Key Facts at a Glance') || !block.includes('<caption') || !block.includes('<th') || !block.includes('<td')) {
        errors.push(`${rel}: Key Facts table needs a caption, th and td`);
      }
      const rowCount = (block.match(/<th scope="row">/g) || []).length;
      if (rowCount > 6 || rowCount !== KEY_FACTS.length) errors.push(`${rel}: Key Facts table must have exactly ${KEY_FACTS.length} rows and no more than 6`);
      if (/<(img|picture|svg|script)\b/i.test(block)) errors.push(`${rel}: Key Facts block must not include images or scripts`);
      for (const fact of KEY_FACTS) {
        const row = new RegExp(`<th scope="row">${fact.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</th><td>([\\s\\S]*?)</td>`);
        const rm = block.match(row);
        if (!rm || strip(rm[1]) !== fact.value) errors.push(`${rel}: Key Facts row mismatch for ${fact.name}`);
      }
    }
    const faqs = extractFaqs(html);
    if (faqNodes.length !== 1) errors.push(`${rel}: expected one FAQPage built from the visible questions`);
    else {
      const main = faqNodes[0].mainEntity || [];
      if (main.length !== faqs.length) errors.push(`${rel}: FAQPage has ${main.length} questions, the page shows ${faqs.length}`);
      else {
        faqs.forEach((f, i) => {
          if (main[i]['@type'] !== 'Question' || main[i].acceptedAnswer?.['@type'] !== 'Answer') {
            errors.push(`${rel}: FAQ item ${i} is not a Question with an Answer`);
          } else if (main[i].name !== f.q || main[i].acceptedAnswer.text !== f.a) {
            errors.push(`${rel}: FAQPage item ${i} does not match the visible question`);
          }
        });
      }
    }
    for (const fact of KEY_FACTS) {
      const found = faqs.find((f) => f.q === fact.q);
      if (!found) errors.push(`${rel}: visible FAQ missing "${fact.q}"`);
      else if (found.a !== fact.value) errors.push(`${rel}: FAQ answer for ${fact.name} is not the Key Facts wording`);
    }
    const project = graph.find((n) => n['@id'] === PROJECT_ID);
    const props = project?.additionalProperty || [];
    for (const fact of KEY_FACTS) {
      const hit = props.find((p) => p.name === fact.name && p.value === fact.value);
      if (!hit) errors.push(`${rel}: schema additionalProperty missing ${fact.name}`);
    }
  }
  return errors;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const cmd = process.argv[2] || 'check';
  if (cmd === 'apply') {
    apply();
    const errors = check();
    if (errors.length) {
      console.error(errors.join('\n'));
      process.exit(1);
    }
    console.log('Applied AIO markup and the check passed.');
  } else if (cmd === 'check') {
    const errors = check();
    if (errors.length) {
      console.error(errors.join('\n'));
      process.exit(1);
    }
    console.log('AIO check passed.');
  } else {
    console.error('Use: node ops/aio.mjs apply|check');
    process.exit(2);
  }
}
