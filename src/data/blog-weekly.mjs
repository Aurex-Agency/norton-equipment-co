// Weekly guides, one per Monday, written by the scheduled "norton-weekly-seo"
// task (see docs/weekly-seo-routine.md). Newest first. Same format as
// blog-november.mjs: slug, title, seoTitle, metaDesc, date, readMins, img,
// imgAlt, topic, excerpt, answer, cta{title,text,intent,label}, related[],
// sourcesTitle, sourcesIntro, sources[], body (HTML), faqs[].
//
// House rules: no em dashes; no invented jobs, customers, staff credentials,
// inventory, or ratings; refurbished balers are "roughly half the cost of new";
// used balers are sold as-is; Norton is factory-authorized for MAX-PAK only;
// conveyors are not an advertised service; price figures are planning ranges.

const table = (caption, headers, rows) => `<div class="article-table" role="region" aria-label="${caption}" tabindex="0"><table><caption>${caption}</caption><thead><tr>${headers.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell, i) => (i ? `<td>${cell}</td>` : `<th scope="row">${cell}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

const PRICE_NOTE = '<p><em>About these numbers:</em> they are planning ranges drawn from what commercial equipment typically sells for, not a quote. Every Norton quote depends on the exact specification, condition, site preparation, delivery, and installation. Call <a href="tel:+16628387900">(662) 838-7900</a> for a number tied to your machine and your site.</p>';

export const WEEKLY_POSTS = [
  // ------------------------------------------------------------------
  // 2026-12-28: how to sell baled cardboard (backlog item 4; "how much is a
  // bale of cardboard worth" and its variants had about 50 impressions in 28
  // days at positions 15 to 27, and no page on the site is built for
  // selling bales; supports the baler cost and bale weight guides)
  // ------------------------------------------------------------------
  {
    slug: 'how-to-sell-baled-cardboard',
    title: 'How to Sell Baled Cardboard: Finding a Buyer, Bale Grades, and What Recyclers Pay',
    seoTitle: 'How to Sell Baled Cardboard: Buyers, Grades, Prices | Norton',
    metaDesc: 'How to sell baled cardboard: who buys OCC bales, the grades and bale specs they want, what a bale is worth in 2026, and how to set up a pickup.',
    date: '2026-12-28',
    readMins: 9,
    img: 'bale-stacks',
    imgAlt: 'Wire-tied bales of corrugated cardboard stacked outdoors and waiting for pickup',
    topic: 'Selling cardboard',
    excerpt: 'Who buys baled cardboard, what grades and bale specifications they ask for, what a bale is worth against published OCC prices, and the questions to settle before the first pickup.',
    answer: 'Baled cardboard (OCC, old corrugated containers) is bought by local recyclers and scrap yards, by haulers through their recycling programs, by brokers, and by paper mills that take full trailer loads. Published national averages for baled OCC ran roughly $60 to $100 a ton through 2026, so a 1,000 pound bale is worth about $30 to $50 at a mill price. A business selling a few bales a week to a local buyer is usually paid less, and sometimes the trade is free pickup instead of cash. Clean, dry, mill-size bales and a written agreement get the best terms.',
    cta: {
      title: 'Want bales your buyer will take?',
      text: 'Tell Norton how much cardboard you generate and what your recycler asks for. We will recommend a baler size that makes that bale, new or refurbished, installed and serviced.',
      intent: 'baler',
      label: 'Get a baler recommendation',
    },
    related: [
      { href: '/balers-recycling/', label: 'Balers and recycling equipment' },
      { href: '/balers-recycling/vertical-balers/', label: 'Vertical balers' },
      { href: '/balers-recycling/horizontal-balers/', label: 'Horizontal balers' },
      { href: '/cardboard-bale-weight/', label: 'Cardboard bale weights' },
      { href: '/blog/how-much-does-a-baler-cost/', label: 'How much does a cardboard baler cost?' },
      { href: '/blog/recycler-requirements-before-buying-baler/', label: 'Questions to ask your recycler' },
    ],
    sourcesTitle: 'Where these figures come from',
    sourcesIntro: 'Commodity prices change monthly and differ by region. Use these sources for context, and use a written quote from your own buyer for any decision:',
    sources: [
      { url: 'https://www.recyclingtoday.com/', label: 'Recycling Today, recovered paper and OCC market coverage' },
      { url: 'https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/paper-and-paperboard-material-specific-data', label: 'U.S. EPA, Paper and paperboard: material-specific data (corrugated box recycling rate)' },
      { url: 'https://www.recycledmaterials.org/', label: 'Recycled Materials Association (ReMA, formerly ISRI), publisher of the industry scrap specifications for paper stock grades' },
      { url: 'https://www.dol.gov/agencies/whd/fact-sheets/57-flsa-balers', label: 'U.S. Department of Labor, Fact Sheet #57: balers and compactors and workers under 18' },
    ],
    body: `<h2>Can you sell baled cardboard?</h2>
<p>Yes. Corrugated cardboard is one of the most recycled packaging materials in the country: the EPA reports that corrugated boxes were recycled at a rate of about 96 percent in 2018. Paper mills need that fiber to make new linerboard and boxes, and loose cardboard is expensive to move, so the trade runs on bales. Once you bale, your cardboard stops being trash you pay to haul and becomes a commodity someone may pay you for, or at least collect for free.</p>
<p>Whether it pays, and how much, comes down to four things: who you sell to, how much you have, how clean it is, and whether your bales match what the buyer wants. This guide works through each one. If you are still deciding whether to bale at all, start with <a href="/blog/baler-vs-compactor/">baler versus compactor</a> and the <a href="/blog/how-much-does-a-baler-cost/">baler cost guide</a>.</p>

<h2>Who buys baled cardboard?</h2>
<p>There are four kinds of buyer. Most small and mid-size businesses sell to the first two. Mill pricing is only realistic once you fill trailers on a regular schedule.</p>
${table('Who buys baled cardboard and what each expects', ['Buyer', 'What they usually want', 'How they usually pay', 'Best fit'], [
  ['Local recycler or scrap yard', 'Dry bales in any reasonable size, a minimum number of bales per pickup, or drop-off at their scale', 'A per-ton price on scale weight, or free pickup in place of payment', 'Stores and small sites producing a few bales a week'],
  ['Your waste hauler’s recycling program', 'Bales or loose cardboard in a recycling container, collected with your trash service', 'A rebate, a lower recycling charge, or no charge for the cardboard pull', 'Sites that want one vendor and a simple invoice'],
  ['Broker', 'Enough volume to combine with other generators into truckloads', 'A per-ton price tied to a market index, less the broker’s margin and freight', 'Multi-site retailers and mid-size warehouses'],
  ['Paper mill or mill-direct program', 'Full trailer loads of uniform, mill-size bales that meet the grade specification', 'Mill price per ton, with deductions for moisture or contamination', 'Distribution centers and plants running horizontal or two-ram balers'],
])}
<p>Call more than one buyer. Prices and terms differ more between local buyers than most people expect, and the one your hauler offers by default is not always the best deal. Before you choose a baler, the <a href="/blog/recycler-requirements-before-buying-baler/">questions to ask your recycler</a> guide lists what to confirm so the machine and the buyer fit each other.</p>

<h2>What is a bale of cardboard worth?</h2>
<p>Recyclers and mills buy OCC by the ton. Published national averages for baled OCC moved through a wide range during 2026, roughly $60 to $100 a ton depending on the month and region, after several years of swings in both directions. Recycling Today and the trade price services report these figures monthly.</p>
<p>Two cautions before you multiply. The published figure is a mill price for truckload quantities of mill-size bales delivered to the mill. A local buyer picking up a handful of bales from one site pays less, because it carries the freight, the handling, and the market risk. And the price you get today can change next quarter, so do not build a budget on the best month of the year.</p>
${table('What a cardboard bale is worth at published mill reference prices (2026 planning ranges)', ['Baler and bale', 'Typical bale weight', 'At $60 a ton', 'At $100 a ton'], [
  ['60 inch vertical baler', 'About 600 to 1,000 pounds', 'About $18 to $30', 'About $30 to $50'],
  ['72 inch high-density vertical, mill-size', 'About 750 to 1,100 pounds', 'About $23 to $33', 'About $38 to $55'],
  ['Auto-tie horizontal baler', 'About 1,000 to 1,800 pounds', 'About $30 to $54', 'About $50 to $90'],
])}
<p>These are reference values, not what a buyer will pay you. Bale weights come from the <a href="/cardboard-bale-weight/">cardboard bale weight guide</a>; your own bales depend on the machine, the cardboard, and how full the chamber is when it is tied. A local buyer’s price for a few bales from one site is usually below the mill reference, and sometimes the deal is free pickup with no payment.</p>

<h2>Grades: what makes a bale worth more or less</h2>
<p>Paper stock is sold by grade. The industry scrap specifications published by the Recycled Materials Association (formerly ISRI) define grades for corrugated containers, double-sorted corrugated, and new corrugated cuttings, among others. Most businesses produce ordinary OCC from boxes received. Box plants and converters that generate clean new cuttings can sell a higher grade.</p>
<p>Within a grade, the buyer pays for fiber and deducts for anything else. These are the usual reasons a bale is marked down or refused:</p>
<ul>
<li><strong>Moisture.</strong> Wet bales weigh more but contain less fiber, and mills deduct for excess moisture or reject soaked loads. Store bales under cover and off standing water.</li>
<li><strong>Wax-coated and treated boxes.</strong> Waxed produce and meat boxes do not repulp like ordinary corrugated. Keep them out unless your buyer says it accepts them.</li>
<li><strong>Food and grease.</strong> Food-soiled cardboard contaminates the bale. Pizza boxes and greasy liners belong in the trash stream.</li>
<li><strong>Plastic, foam, and strapping.</strong> Stretch film, foam blocks, packing peanuts, and plastic strapping are contaminants in an OCC bale. Some buyers take film as a separate baled commodity; ask before mixing.</li>
<li><strong>Trash.</strong> Paper cups, gloves, and floor sweepings in a cardboard bale are the fastest way to lose a buyer.</li>
</ul>
<p>The cleanest programs put a sign on the baler listing what goes in and what does not, and make it the trained operator’s job to check each armful of cardboard before it is loaded. Once material is in the chamber, it stays there; nobody reaches in to retrieve it.</p>

<h2>Bale size, weight, and wire</h2>
<p>Ask your buyer what bale it wants before you buy a baler or change one. Three things matter:</p>
<ul>
<li><strong>Size and weight.</strong> A buyer loading trailers wants bales heavy enough to fill a trailer to its weight limit. “Mill-size” usually means bales from a 72 inch high-density vertical or a horizontal baler, but the buyer’s own definition is the one that counts.</li>
<li><strong>Uniformity.</strong> Bales that are the same size stack and ship efficiently. Half-full bales tied to clear the chamber at the end of a shift cost the buyer handling.</li>
<li><strong>Ties.</strong> Use the wire specified for your baler model and material, tied the way the manual describes. Broken ties on a forklift turn a bale back into loose cardboard. The <a href="/blog/baling-wire-gauge-chart/">baling wire gauge and length guide</a> explains how to order the right wire, and Norton delivers <a href="/balers-recycling/baling-wire/">baling wire and bale ties</a> across the Mid-South.</li>
</ul>
<p>A store producing a few bales a week is usually well served by a 60 inch <a href="/balers-recycling/vertical-balers/">vertical baler</a>. A site selling by the trailer, or a buyer that pays a mill price only for heavier bales, points to a 72 inch high-density vertical or a <a href="/balers-recycling/horizontal-balers/">horizontal baler</a>. The <a href="/blog/vertical-baler-buyers-guide/">vertical baler buyer’s guide</a> covers the size decision.</p>

<h2>How to set up a cardboard sale, step by step</h2>
<ol>
<li><strong>Measure what you have.</strong> Count bales a week for a month, or estimate from the dumpster pulls you pay for now. Weigh a few bales if you can. Note seasonal peaks; a retailer can double its cardboard in the fourth quarter, as the <a href="/blog/retail-seasonal-cardboard-plan/">seasonal cardboard plan</a> explains.</li>
<li><strong>Call at least three buyers.</strong> A local recycler, your hauler, and a broker or a second recycler. Give each the same numbers: material, bales per week, bale size and weight, and how the bales are stored.</li>
<li><strong>Get the terms in writing.</strong> Price basis (fixed, or tied to an index and adjusted monthly), minimum pickup quantity, pickup schedule, who supplies a trailer or container, payment terms, and what happens to a contaminated or wet load.</li>
<li><strong>Plan storage and loading.</strong> Bales wait somewhere dry, with forklift access and a clear path to the dock. Count how many bales accumulate between pickups and make sure the space holds them.</li>
<li><strong>Keep the scale tickets.</strong> Payment is usually by scale weight at the buyer’s yard. Match tickets against your own bale counts so you notice if weights or payments drift.</li>
<li><strong>Review twice a year.</strong> Markets move. If your volume has grown or prices have changed, ask for a new quote rather than renewing on old terms.</li>
</ol>

<h2>Questions to ask a cardboard buyer</h2>
<ul>
<li>Do you pay per ton, and is that price fixed or adjusted monthly to an index?</li>
<li>How many bales do you need for a pickup, and how often will you come?</li>
<li>What bale size and weight do you want, and do you accept bales from a vertical baler?</li>
<li>What do you deduct for, and what makes you reject a load?</li>
<li>Do you supply a trailer or container, and is there a charge for it?</li>
<li>Do you also take film, mixed paper, or other materials, baled separately?</li>
<li>How and when do you pay, and do I receive the scale tickets?</li>
</ul>

<h2>A hypothetical example: what selling bales is worth to one store</h2>
<p>The figures below are a hypothetical illustration built on the same assumptions as the <a href="/blog/how-much-does-a-baler-cost/">baler cost guide</a>, not a Norton customer or a quote.</p>
<p>A grocery store bales its cardboard on a 60 inch vertical baler and makes about eight 700 pound bales a week, roughly 2.8 tons a week or 12 tons a month.</p>
${table('Hypothetical monthly value of 12 tons of baled OCC', ['Arrangement', 'What the store receives', 'Monthly value'], [
  ['Local buyer pays $40 a ton for picked-up bales', 'Cash, on scale weight', 'About $480'],
  ['Hauler collects bales at no charge', 'Free pickup, no payment', '$0, but no cardboard pull charges'],
  ['Mill reference price of $60 to $100 a ton', 'Only if the store could ship truckloads of mill-size bales', 'About $720 to $1,200 (reference only)'],
])}
<p>Notice where the money really is. For a single store the bigger number is usually the dumpster pulls it no longer pays for, not the check for the cardboard. In the cost guide’s example those pulls ran about $1,235 a month. Treat the bale revenue as a bonus that improves the payback, and get a written price before counting on it.</p>

<h2>Is it worth buying a baler just to sell cardboard?</h2>
<p>Rarely on bale revenue alone, and often once you add the avoided hauling. A business with a dumpster full of loose cardboard several times a week is paying to move air. Baling it cuts those pulls, frees dock space, and turns the cardboard into something a recycler will collect, usually at no charge and sometimes for a payment. A <a href="/balers-recycling/refurbished-balers/">refurbished baler</a> from Norton’s shop costs roughly half the cost of new and carries a shop warranty, which shortens the payback further. A used baler sold as-is costs less again but comes with no warranty.</p>
<p>If you are not sure the volume is there, a <a href="/services/waste-stream-consultations/">waste stream consultation</a> starts with what you throw away now and works out whether baling, compacting, or both makes sense.</p>

<h2>Keep baling safe while you sell more of it</h2>
<p>Selling cardboard tends to increase how much a site bales, which means more people near the machine. Follow the manufacturer’s manual and your facility’s written procedures. Operators load, cycle, tie, and eject; they never reach into the chamber and never bypass an interlock. Jams are cleared only by an authorized person after the machine is locked out under OSHA 29 CFR 1910.147, and the machine’s guards stay in place under 29 CFR 1910.212. Federal child labor rules in 29 CFR 570.63 bar anyone under 18 from operating or unloading a baler; 16 and 17 year olds may only load one that meets ANSI Z245.5 and the other conditions in the rule. The <a href="/blog/cardboard-baler-safety-training-guide/">baler safety and operator training guide</a> covers training and records in full.</p>

<h2>Where Norton fits</h2>
<p>Norton helps with the equipment that makes a saleable bale. We sell new and refurbished balers sized to the bale your buyer wants, install them, deliver wire, and keep them running with <a href="/services/baler-service/">baler service and repair</a> for every major brand. Ask your recycler what it pays and what it needs, then call <a href="tel:+16628387900">(662) 838-7900</a> or <a href="/request-a-quote/?interest=baler">tell us about your cardboard</a> and we will recommend a machine that makes that bale.</p>`,
    faqs: [
      { q: 'Who buys baled cardboard?', a: 'Local recyclers and scrap yards, waste haulers through their recycling programs, brokers who combine loads from several businesses, and paper mills that buy full trailer loads. Small and mid-size businesses usually sell to a local recycler or their hauler.' },
      { q: 'How much is a bale of cardboard worth?', a: 'Published national averages for baled OCC ran roughly $60 to $100 a ton through 2026, so a 1,000 pound bale is worth about $30 to $50 at a mill price. A local buyer collecting a few bales from one site usually pays less, and sometimes the trade is free pickup instead of payment.' },
      { q: 'How many bales do I need before a recycler will pick up?', a: 'It depends on the buyer. Local recyclers often set a minimum number of bales per pickup, and mills and brokers think in full trailer loads. Ask each buyer for its minimum and schedule, then make sure you have dry storage for the bales that build up between pickups.' },
      { q: 'What lowers the price of baled cardboard?', a: 'Moisture, wax-coated boxes, food and grease, plastic film, foam, strapping, and general trash. Buyers deduct for contamination and may reject a wet or dirty load, so store bales under cover and keep anything that is not clean corrugated out of the baler.' },
      { q: 'Do I need a mill-size bale to sell cardboard?', a: 'Not to sell it locally. Many local buyers accept bales from a 60 inch vertical baler. Mill pricing usually requires heavier, uniform bales from a 72 inch high-density vertical or a horizontal baler, shipped by the trailer load. Ask your buyer what it accepts before choosing a machine.' },
      { q: 'Should I sell cardboard through my waste hauler?', a: 'It is the simplest option and can be a good one, but compare it. Get the same numbers to a local recycler and a broker, and compare the written terms: price per ton or rebate, pickup schedule, container charges, and payment.' },
    ],
  },
  // ------------------------------------------------------------------
  // 2026-12-21:baling wire gauge and length chart (backlog item 5; queries
  // containing "wire" had 350 impressions in 28 days at position 35.9 with
  // no clicks, 334 of them on the baling wire product page)
  // ------------------------------------------------------------------
  {
    slug: 'baling-wire-gauge-chart',
    title: 'Baling Wire Gauge and Length Chart: How to Choose the Right Bale Ties',
    seoTitle: 'Baling Wire Gauge & Bale Tie Length Chart | Norton',
    metaDesc: 'Compare baling wire gauges and model-specific tie length examples. Learn what to check in your baler manual and what to send Norton for a wire quote.',
    date: '2026-12-21',
    readMins: 5,
    img: 'baling-wire',
    imgAlt: 'A twisted steel wire tie holding a compressed cardboard bale',
    topic: 'Baling wire',
    excerpt: 'Compare published wire specifications, see why tie length varies by machine, and get the details ready for your next order.',
    answer: 'Choose baling wire from the specification for your exact baler model and material. For cut ties, confirm the type, gauge, finish and length. For a machine with an automatic tier, confirm the continuous wire specification and package format. The examples on this page are specific to their sources, not universal sizes or a list of current Norton stock.',
    cta: {
      title: 'Need a baling wire quote?',
      text: 'Send Norton your baler make and model, the wire spec you have, and what you bale. Ask us to confirm fit, availability, and delivery options before ordering.',
      intent: 'wire',
      label: 'Request a baling wire quote',
    },
    related: [
      { href: '/balers-recycling/baling-wire/', label: 'Baling wire and bale ties' },
      { href: '/balers-recycling/vertical-balers/', label: 'Vertical balers' },
      { href: '/balers-recycling/horizontal-balers/', label: 'Horizontal balers' },
      { href: '/services/baler-service/', label: 'Baler service and repair' },
      { href: '/differences-single-loop-double-loop-bale-wire/', label: 'Single-loop vs. double-loop wire' },
      { href: '/cardboard-bale-weight/', label: 'Cardboard bale weights' },
    ],
    sourcesTitle: 'Where these examples come from',
    sourcesIntro: 'Use the current manual or manufacturer guidance for your exact machine. These references are examples, not a substitute for its specification:',
    sources: [
      { url: 'https://www.uline.com/BL_8971/Baling-Wire', label: 'Uline baling wire catalog: product format, gauge, and published break strength' },
      { url: 'https://harmony1.com/baling-wire/', label: 'Harmony Enterprises baling wire reference guide by model' },
    ],
    body: `<h2>What size baling wire should I order?</h2>
<p>Start with the make and model on the baler, not the width in its name. Look up the wire specification for that exact machine and the material you bale. If the label on your last bundle differs from the manual, or you do not have the manual, ask the manufacturer or <a href="/request-a-quote/?interest=wire">send Norton the model and the label</a> before reordering. Do not size a tie by measuring a bale alone.</p>
<p>On a cut tie, confirm the tie type, gauge, finish and length. On an auto-tie machine, check the specification for the tier and how the continuous wire is packaged. A cut-to-length tie and a box or stem of continuous wire are not interchangeable.</p>

<h2>Baling wire gauge chart: published supplier examples</h2>
<p>A lower gauge number generally means thicker wire within the same wire gauge system. That does not tell you the strength or fit on its own. Here are Uline catalog examples. The numbers are published break strengths for the products listed, not lifting ratings or Norton specifications.</p>
${table('Uline single-loop hand-tie wire examples', ['Gauge', 'Painted tie break strength', 'Galvanized tie break strength'], [
  ['14 gauge', '375 pounds', '450 pounds'],
  ['13 gauge', '500 pounds', '575 pounds'],
  ['12 gauge', '650 pounds', '725 pounds'],
  ['11 gauge', '850 pounds', '925 pounds'],
])}
<p>Uline lists automatic wire separately. For instance, its 12-gauge boxed wire is listed at 630 pounds, not the 650 or 725 pounds shown for its 12-gauge hand ties. Check the specification for the exact product and never use a bale tie as a lifting point.</p>

<h2>Bale tie lengths: examples by exact baler model</h2>
<p>Harmony publishes these wire pairings for its machines. The examples explain why width alone is not a reliable way to buy wire. Do not apply them to another make or model, or assume any example is in stock at Norton.</p>
${table('Selected Harmony manufacturer examples', ['Harmony baler model', 'Published tie length', 'Published gauge'], [
  ['M30STD and M42HD', '9.5 feet', '14 gauge'],
  ['M60CB', '14 feet', '13 gauge'],
  ['M72HD', '17 feet', '13 gauge'],
])}
<p>Material can matter even on the same machine: Harmony lists different wire for cardboard and PET on its S60XDRC. Use the manufacturer’s recommendation for both your model and material. If a recycler specifies “mill size,” ask it about the finished bale it accepts, but use the machine manufacturer’s guidance for the wire. The <a href="/cardboard-bale-weight/">bale weight guide</a> and <a href="/blog/recycler-requirements-before-buying-baler/">recycler requirements guide</a> explain what to ask the recycler.</p>

<h2>Single-loop, double-loop, and continuous wire</h2>
<p>Single-loop and double-loop ties are different cut wire formats. Continuous wire for an automatic tier is sold in formats such as boxes or stems. Confirm the type and finish, not just the gauge. See <a href="/differences-single-loop-double-loop-bale-wire/">single-loop vs. double-loop bale wire</a> for a side-by-side comparison, or <a href="/blog/two-ram-baler-guide/">the two-ram guide</a> for context on automatic tying.</p>

<h2>What to have ready when you order</h2>
<ul>
<li>Baler make and exact model. Include the tier model if it is separate.</li>
<li>Wire specification from the manual, including type, gauge, finish and length or package format. A photo of the last bundle label can help Norton identify what you have been using.</li>
<li>Material you bale, such as cardboard, film or PET. Note any recent material change or recurring tie failure.</li>
<li>Approximate number of bales per week and the manufacturer-specified ties per bale, if applicable. For cut ties, multiply those two counts to estimate weekly use, then confirm how many ties come in a bundle.</li>
<li>Delivery location or pickup preference.</li>
</ul>
<p>For example, eight bales a week at a manufacturer-specified five ties per bale would use 40 ties in a week. That is an inventory example, not a tie-count recommendation.</p>
<p>If ties keep breaking or an automatic tier repeatedly misfeeds, do not guess at a longer tie or heavier gauge. Follow the machine manual and your facility’s procedures, and ask the manufacturer or a qualified <a href="/services/baler-service/">service technician</a> to check what is wrong.</p>
<p>See Norton’s <a href="/balers-recycling/baling-wire/">baling wire product page</a> for wire types, then <a href="/request-a-quote/?interest=wire">request a wire quote</a> or call <a href="tel:+16628387900">(662) 838-7900</a> to confirm fit and current availability.</p>`,
    faqs: [
      { q: 'What gauge wire is used for cardboard bales?', a: 'There is no single cardboard-baling gauge. Check the manufacturer specification for your exact baler model and cardboard application, including the type, finish and length or package format.' },
      { q: 'What length bale ties does a 60 inch baler use?', a: 'It depends on the model and material. Harmony lists a 14-foot, 13-gauge tie for its M60CB. That example does not apply to every 60-inch baler.' },
      { q: 'What size baling wire does a 72 inch baler use?', a: 'Harmony lists a 17-foot, 13-gauge tie for its M72HD. For another machine, use its own wire specification rather than transferring that size.' },
      { q: 'Can I calculate the correct tie length from bale dimensions?', a: 'Do not use dimensions alone to order. The machine and tying system determine the wire specification. If the manual is missing, ask the manufacturer or send Norton the model and any previous wire label before ordering.' },
      { q: 'Is 12-gauge baling wire stronger than 14-gauge wire?', a: 'Compare the published ratings for the exact products. Uline lists a higher break strength for its 12-gauge painted hand tie than its 14-gauge equivalent, but a gauge number alone is not a rating or a fit recommendation.' },
      { q: 'How many ties do I need to order?', a: 'For cut ties, multiply your weekly bale count by the ties per bale specified by the manufacturer. Confirm the number of ties in each bundle before deciding how many bundles to order.' },
      { q: 'Does Norton deliver baling wire near Memphis?', a: 'Norton offers regional wire delivery. Call (662) 838-7900 or request a quote with your ZIP code, machine model, and wire specification to check availability and delivery options.' },
    ],
  },
  // ------------------------------------------------------------------
  // 2026-12-14: compactor safety training guide (backlog item 2; compactor
  // safety training / cardboard compactor safety / how to use a cardboard
  // compactor had 126 impressions in 28 days at positions 12 to 46, and
  // the only coverage was one section of the baler safety guide)
  // ------------------------------------------------------------------
  {
    slug: 'compactor-safety-training-guide',
    title: 'Compactor Safety Training: Chute Doors, Key Switches, Lockout, and Who May Operate a Commercial Compactor',
    seoTitle: 'Compactor Safety Training: Rules, Key Switches & Lockout | Norton',
    metaDesc: 'What compactor safety training must cover: the OSHA and child labor rules, who may load or operate, chute doors, key switches, container pulls, and lockout.',
    date: '2026-12-14',
    readMins: 10,
    img: 'n-chute',
    imgAlt: 'A commercial compactor with a fabricated steel loading chute, set between block walls',
    topic: 'Compactor safety',
    excerpt: 'The rules that apply to a commercial compactor, who may load, operate, and service one, a safe operating routine, the hazards by compactor type, container pulls, jam clearing under lockout, and the records to keep.',
    answer: 'Only trained, authorized employees who are 18 or older may operate a commercial trash compactor. Workers who are 16 or 17 may load one only when it meets ANSI Z245.2, has a key-controlled switch held by an adult, cannot cycle while being loaded, and carries the Department of Labor notice. Training covers the controls and emergency stop, approved materials, chute and access doors, container pulls, and the rule that nobody enters the charge box: jams are cleared under lockout by an authorized person.',
    cta: {
      title: 'Have the safety systems on your compactor checked.',
      text: 'Door interlocks, key switches, emergency stops, and gates wear like everything else. Tell us the make, model, and location and Norton can inspect the safety systems as part of a preventive maintenance visit.',
      intent: 'maintenance',
      label: 'Request a compactor safety inspection',
    },
    about: [
      { '@type': 'Legislation', name: '29 CFR 570.63, Hazardous Occupations Order No. 12 (paper-products machines)', url: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-A/part-570/subpart-E/section-570.63' },
      { '@type': 'Legislation', name: '29 CFR 1910.147, The control of hazardous energy (lockout/tagout)', url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147' },
      { '@type': 'Legislation', name: '29 CFR 1910.212, General requirements for all machines', url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.212' },
    ],
    related: [
      { href: '/services/preventive-maintenance/', label: 'Preventive maintenance programs' },
      { href: '/services/compactor-repair/', label: 'Compactor repair' },
      { href: '/services/equipment-evaluations/', label: 'Safety and compliance evaluations' },
      { href: '/trash-compactors/steel-options/', label: 'Gates, enclosures, and chutes' },
      { href: '/blog/trash-compactor-maintenance-checklist/', label: 'Compactor maintenance checklist' },
      { href: '/blog/cardboard-baler-safety-training-guide/', label: 'Baler safety and operator training' },
    ],
    sourcesTitle: 'Rules and references cited',
    sourcesIntro: 'The machine manual and your facility’s written procedures govern the specific compactor. These are the public sources this guide draws on:',
    sources: [
      { url: 'https://www.dol.gov/agencies/whd/fact-sheets/57-flsa-balers', label: 'U.S. Department of Labor, Fact Sheet #57: Hazardous Occupations Order No. 12, balers and compactors' },
      { url: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-A/part-570/subpart-E/section-570.63', label: 'eCFR, 29 CFR 570.63: occupations involving the operation of paper-products machines' },
      { url: 'https://www.osha.gov/control-hazardous-energy', label: 'OSHA, Control of hazardous energy (lockout/tagout)' },
      { url: 'https://www.osha.gov/machine-guarding', label: 'OSHA, Machine guarding' },
      { url: 'https://www.cdc.gov/niosh/face/', label: 'NIOSH Fatality Assessment and Control Evaluation (FACE) program reports' },
    ],
    body: `<h2>Who this guide is for</h2>
<p>You manage a store, a warehouse, a hospital loading dock, a hotel, or an apartment building with a commercial trash compactor, and you need to know who is allowed to use it, what they have to be taught, and what the rules actually say. This guide answers those questions for the machines most businesses run: <a href="/trash-compactors/stationary/">stationary compactors</a> that push waste into a detachable receiver container, <a href="/trash-compactors/self-contained/">self-contained compactors</a> for wet waste, and the vertical and chute-fed units in apartment trash rooms.</p>
<p>Norton has installed, serviced, and trained operators on commercial compactors across the Mid-South since 1997. The rules overlap heavily with balers, and our <a href="/blog/cardboard-baler-safety-training-guide/">baler safety and operator training guide</a> covers them in depth for that machine. This guide covers what is different about a compactor. It is not a substitute for the manufacturer’s manual, your facility’s written procedures, or legal advice. Where this guide and your manual disagree, follow the manual and ask the manufacturer.</p>

<h2>Why compactors hurt people</h2>
<p>The danger is inside the charge box, where the ram travels, out of sight from the loading position. NIOSH fatality reports describe the same patterns: a worker climbs into a hopper to free bridged material, reaches past a door while the ram moves, tapes or jumpers an interlock, or starts a machine while a coworker is inside or behind it. Nearly every case involves a defeated safeguard or an operator not trained on that machine.</p>

<h2>The rules that apply to a commercial compactor</h2>
<p>There is no OSHA standard titled “compactors.” The rules come from several places:</p>
${table('Rules that govern commercial compactor operation', ['Rule', 'What it covers on a compactor', 'Who it binds'], [
  ['<strong>OSHA 29 CFR 1910.212</strong> (machine guarding)', 'The point of operation, where the ram meets the charge box opening, must be guarded so no part of a person is in the danger zone during the cycle. On a compactor this means the chute or hopper, the loading door and its interlock, gates, and access panels.', 'Every employer'],
  ['<strong>OSHA 29 CFR 1910.147</strong> (lockout/tagout)', 'Clearing jams, cleaning the charge box, and maintenance require the compactor to be shut down, isolated from its energy source, and locked out by an authorized employee under a written procedure.', 'Every employer with powered equipment'],
  ['<strong>OSHA General Duty Clause</strong>, Section 5(a)(1)', 'Where no specific standard applies, the employer must still provide a workplace free of recognized hazards, including traffic around container pulls.', 'Every employer'],
  ['<strong>ANSI Z245.2</strong> (stationary compactors)', 'The voluntary consensus standard for the safety of stationary compactors: guarding, interlocks, controls, labels, and the owner’s duty to train operators. ANSI Z245.5 is the companion standard for balers.', 'Manufacturers, installers, and owners who adopt it; required for the minor-loading exception below'],
  ['<strong>FLSA Hazardous Occupations Order 12</strong>, 29 CFR 570.63', 'The federal child labor rule for paper-products machines. It covers “paper box compactors,” defined broadly as powered machines that stay in place while compacting refuse, including boxes, into a container or a truck. That takes in most commercial trash compactors.', 'Every employer with workers under 18'],
  ['<strong>OSHA 29 CFR 1910.132</strong> (PPE)', 'Gloves, eye protection, and footwear chosen from the employer’s written hazard assessment for the trash room or dock.', 'Every employer'],
])}
<p>Tennessee runs a state OSHA plan (TOSHA) that enforces standards at least as strict as the federal ones. Mississippi and Arkansas are federal OSHA states. Treat the rules above as the minimum.</p>

<h2>Who may load, operate, and service a compactor</h2>
<p>Three questions decide what a person may do at the machine: how old they are, whether they have been trained and authorized on that compactor, and whether they are authorized for lockout.</p>
${table('What each person may do at a commercial compactor', ['Person', 'Load material', 'Start, run, and stop the compactor', 'Clear jams, open access panels, or service'], [
  ['Under 16', 'No', 'No', 'No'],
  ['Age 16 or 17', 'Only on a compactor that meets the minor-loading conditions below', 'No', 'No'],
  ['18 or older, not trained on this machine', 'Only as the facility’s procedure allows, never at the controls', 'No', 'No'],
  ['18 or older, trained and authorized operator', 'Yes', 'Yes', 'No, unless also an authorized lockout employee'],
  ['Authorized lockout employee or service technician', 'Yes', 'Yes', 'Yes, under the written lockout procedure'],
  ['Hauler’s driver', 'No', 'Follows the facility’s and the hauler’s procedures for the pull', 'No'],
])}
<h3>Workers under 18</h3>
<p>Hazardous Occupations Order 12 prohibits anyone under 18 from operating or unloading a paper box compactor, or helping to. The 1996 exception lets a 16 or 17 year old <strong>load</strong> one, and only load it, when every condition in 29 CFR 570.63 is met:</p>
<ol>
<li>The compactor meets ANSI Z245.2-1992, or a later edition the Department of Labor has found to be at least as protective. The manufacturer’s compliance plate or documentation is your proof.</li>
<li>It has an on-off switch with a key lock or an equivalent system, and the key or control stays with an employee who is 18 or older.</li>
<li>It cannot be operated while it is being loaded. A working door or gate interlock is what does this.</li>
<li>The employer posts the required notice on the compactor stating that it meets the ANSI standard, that 16 and 17 year olds may load it but may not operate or unload it, and that no one under 16 may load, operate, or unload it.</li>
</ol>
<p>If the compactor is older than the 1992 standard, has no compliance documentation, or has a damaged or bypassed interlock, the exception does not apply and no one under 18 may load it. The Department of Labor’s <a href="https://www.dol.gov/agencies/whd/fact-sheets/57-flsa-balers">Fact Sheet 57</a> explains the notice and the approved standard editions.</p>
<h3>Adults: authorized means trained on this machine</h3>
<p>Being 18 is the floor, not the qualification. Each operator is trained on the specific compactor before running it, the employer keeps a written list of who is authorized, and the key stays out of reach of anyone not on the list. Experience on another brand does not count until someone trains them on yours.</p>

<h2>How to use a cardboard compactor safely: the operating routine</h2>
<p>Match these steps against your manual; every model differs.</p>
<ol>
<li><strong>Walk around first.</strong> Check that guards, gates, the chute or loading door, and access panels are closed and undamaged; the emergency stop is reachable and not blocked; there is no hydraulic fluid on the pad; and the container is seated and locked to the compactor.</li>
<li><strong>Check the container status.</strong> Read the full light or pressure gauge. A full container means stop loading and call for a pull, not run extra cycles.</li>
<li><strong>Load only approved material.</strong> Break down boxes. Keep out the items on the <a href="/what-you-should-never-put-into-a-commercial-compactor/">never-put-in-a-compactor list</a>: aerosol cans, propane cylinders, batteries, liquids in a dry compactor, hazardous waste, and anything the hauler or landfill excludes.</li>
<li><strong>Load from outside the danger zone.</strong> Material goes in through the chute, hopper, or door. Hands, arms, and feet stay outside the opening, and nobody leans, climbs, or steps into it.</li>
<li><strong>Close the door or gate, then cycle.</strong> Start the cycle only from the designated control with the door closed and everyone clear. Never start a machine you cannot see around.</li>
<li><strong>If material bridges, do not reach in.</strong> Cycle again with the door closed if the manual allows it. If it is still stuck, stop the machine, remove the key, and report it.</li>
<li><strong>Finish by securing the machine.</strong> Remove the key and return it to the person responsible for it. Keep the area around the chute and the pad clear.</li>
</ol>

<h2>Hazards and training points by compactor type</h2>
${table('Compactor safety training points by machine type', ['Compactor type', 'Specific hazard', 'What operators must be taught'], [
  ['<a href="/trash-compactors/stationary/">Stationary</a>, ground or dock fed', 'The open charge box behind the loading door or hopper; falls from a dock-level opening', 'The door or gate interlock; never stepping onto or into the hopper; where fall protection or guarding sits at a dock opening'],
  ['Through-wall chute or doghouse', 'The operator inside cannot see the ram or the area outside the wall', 'Who is allowed to start the cycle, from which control, and how to confirm the outside area is clear'],
  ['<a href="/trash-compactors/self-contained/">Self-contained</a>', 'Wet waste, liquid in the container, and slick pads; the whole unit leaves on the truck', 'Approved wet materials, spill and drain rules, and staying clear when the hauler disconnects power and loads the unit'],
  ['<a href="/trash-compactors/vertical-apartment/">Vertical and chute-fed apartment units</a>', 'Automatic start from a photo eye or timer when material drops down the chute', 'That the machine can start without anyone pressing a button, and that the chute discharge and the compactor are locked out before anyone works there'],
  ['<a href="/trash-compactors/pre-crusher/">Pre-crusher</a> and <a href="/trash-compactors/auger/">auger</a>', 'Very high force on bulky items, and on an auger a continuously turning screw', 'Approved materials, staying clear of the infeed, and that only authorized technicians open access covers'],
  ['Cart tippers', 'Pinch points between the cart, the cradle, and the hopper during the lift', 'Two-hand or hold-to-run controls where fitted, standing clear of the lift path, and never riding or steadying a lifting cart'],
])}
<p>Norton fabricates <a href="/trash-compactors/steel-options/">steel enclosures, gates, and chutes</a> that preserve the machine’s guarding and interlocks, and the <a href="/blog/commercial-compactor-installation-guide/">installation guide</a> explains how loading and guarding are planned before a machine goes in.</p>

<h2>Chute doors, interlocks, and key switches</h2>
<h3>Door and gate interlocks</h3>
<p>The interlock is the switch that stops the ram, or prevents a cycle, when a loading door, gate, or access panel is open. It is what makes the machine legal for a 16 or 17 year old to load, and it is what protects an adult who reaches toward the opening by habit. When it fails, the machine stops running, and the temptation is to tape the switch or jumper the circuit to finish the shift. Do not. A failed interlock is a stop-and-call-service condition, and the compactor stays out of service until it is repaired. The <a href="/trash-compactor-repair-signs/">compactor repair signs guide</a> lists the other out-of-service conditions.</p>
<h3>Key switches and every place a cycle can start</h3>
<p>Most commercial compactors start from a key switch at the loading point, and many also have a remote start, a second station inside the building, or an automatic start from a photo eye or a timer. Operators need to know every place the machine can be started, and where the emergency stop is without looking for it. The key controls who can operate; it is not lockout, because turning a key does not isolate the energy source.</p>

<h2>Container pulls and the hauler</h2>
<p>The container swap is a separate hazard that training often skips. The hauler’s roll-off truck winches the container onto its frame and pulls away, sometimes in a lot shared with customers and forklifts.</p>
<ul>
<li>Stop loading and keep everyone away from the container, the cable path, and the truck while it is being pulled or returned.</li>
<li>Never cycle a stationary compactor with the container detached. The ram can push material onto the pad or extend into open space.</li>
<li>Confirm the returned container is seated and locked before the first cycle; a gap at the seal spills waste and wears the machine.</li>
<li>Self-contained units are disconnected from power before they are loaded onto the truck. Agree with the hauler on who does that and how.</li>
</ul>

<h2>Jams, cleaning, and lockout/tagout</h2>
<p>Clearing a jam, removing material from behind the ram, or cleaning the charge box is servicing under 29 CFR 1910.147. The narrow exception for minor servicing during normal production does not cover reaching into a compactor that is still energized. A compliant procedure for your machine comes from the manual and your written energy-control program, and generally follows this order:</p>
<ol>
<li>Stop the machine with the normal control and remove the key.</li>
<li>Notify affected employees, including anyone at a remote start station.</li>
<li>Turn off the disconnect that feeds the compactor and the power unit.</li>
<li>The authorized employee applies a personal lock and tag to the disconnect.</li>
<li>Release or block stored energy as the manual directs. Hydraulic pressure and a ram held in an extended position are stored energy.</li>
<li>Verify isolation by trying to start the machine from every control. Nothing should move.</li>
<li>Clear the jam or clean the charge box, then remove tools, close covers, and confirm everyone is clear.</li>
<li>The person who applied the lock removes it, restores power, and tests the door interlock and emergency stop before the machine returns to service.</li>
</ol>
<p>Everyone else who works near the compactor is an affected employee and is trained to recognize a lockout and never to start a locked-out machine. If the jam keeps coming back, or the ram stalls, drifts, or sounds wrong, it is a repair, not a training issue. The <a href="/blog/compactor-repair-request-checklist/">compactor repair request checklist</a> lists what to have ready when you call Norton’s <a href="/services/compactor-repair/">compactor repair</a> team.</p>

<h2>What a compactor training program covers</h2>
<p>Use this as a syllabus and match each item to the manual for your model.</p>
<ul>
<li>The machine: its type, its controls, every start location, the emergency stop, and the full-container indication.</li>
<li>Approved and prohibited materials, including the hauler’s and the landfill’s restrictions.</li>
<li>The pre-use walk-around and what to do when something fails it.</li>
<li>Loading from outside the danger zone, and the absolute rule that nobody enters the charge box, hopper, or chute.</li>
<li>Interlocks, gates, and guards: what they do and why they are never bypassed.</li>
<li>Jams: stop, remove the key, report. Only authorized employees clear jams, under lockout.</li>
<li>Container pulls, truck traffic, and the self-contained disconnect.</li>
<li>Stop-and-call conditions: a failed interlock or emergency stop, a hydraulic leak, a ram that stalls or drifts, new noises, a container that will not seat, or repeated faults.</li>
<li>PPE from the facility’s hazard assessment, and housekeeping on the pad and in the trash room.</li>
<li>For supervisors: the minor-loading rules, the posted notice, and who holds the key.</li>
</ul>
<h3>How often to train, and what to keep on file</h3>
<p>Train before anyone runs the machine. Retrain after an incident or near miss, when the compactor, the procedure, or the job changes, and when an inspection shows someone is not following the procedure. Many facilities add an annual refresher, and the lockout standard requires each energy-control procedure to be inspected at least annually. Keep the list of authorized operators with training dates, the training content, the written lockout procedure and its annual inspection, the manual and ANSI documentation, the posted Department of Labor notice if minors load the machine, and maintenance records that show interlocks and emergency stops were tested. The <a href="/blog/trash-compactor-maintenance-checklist/">compactor maintenance checklist</a> gives operators a way to record what they see between service visits.</p>

<h2>Where Norton fits</h2>
<p>Norton installs compactors with operator training included, retrains crews on machines we did not sell, and tests interlocks, key switches, and emergency stops on every <a href="/services/preventive-maintenance/">preventive maintenance</a> visit. If you are not sure whether an older compactor meets the ANSI standard, an <a href="/services/equipment-evaluations/">equipment evaluation</a> documents the condition of its guarding and controls. Property managers running chute-fed systems will find more in the <a href="/blog/apartment-high-rise-compactors-property-managers-guide/">apartment compactor guide</a>. If a safety device on your compactor is damaged or bypassed, take the machine out of service and call <a href="tel:+16628387900">(662) 838-7900</a>, or <a href="/request-a-quote/?interest=maintenance">request a safety inspection</a>.</p>`,
    faqs: [
      { q: 'Is compactor safety training required by OSHA?', a: 'OSHA has no standard written only for compactors, but its machine guarding rule (29 CFR 1910.212), its lockout/tagout rule (29 CFR 1910.147), and the General Duty Clause apply, and the lockout rule requires training for authorized and affected employees. ANSI Z245.2 also puts operator training on the owner. In practice every operator should be trained on the specific machine and the training recorded.' },
      { q: 'Can a 16 or 17 year old use a trash compactor at work?', a: 'A 16 or 17 year old may load a compactor, and only load it, if the machine meets ANSI Z245.2, has a key-controlled switch held by an adult, cannot run while it is being loaded, and carries the posted Department of Labor notice. No one under 18 may operate or unload it, and no one under 16 may load, operate, or unload it.' },
      { q: 'How do you use a cardboard compactor safely?', a: 'Walk around the machine first, confirm the container is seated and not full, break down boxes, and load only approved material from outside the opening. Close the door or gate before starting the cycle from the designated control, keep everyone clear, and never reach or climb into the chute or charge box. If material jams, stop the machine, remove the key, and report it.' },
      { q: 'Is the key switch on a compactor the same as lockout?', a: 'No. The key switch is an operating control that limits who can start the machine. Lockout under OSHA 29 CFR 1910.147 means turning off the disconnect that feeds the compactor, applying a personal lock and tag, releasing or blocking stored hydraulic energy, and verifying the machine cannot start before anyone works inside it.' },
      { q: 'What should an operator do if a compactor jams?', a: 'Stop the machine, remove the key, keep everyone away, and report it to the supervisor. The operator does not reach in, climb into the hopper, or open access panels. An authorized employee clears the jam under the written lockout procedure, and a jam that keeps returning is reported for repair.' },
      { q: 'What does ANSI Z245.2 cover?', a: 'ANSI Z245.2 is the American National Standard for the safety of stationary compactors. It covers design, construction, guarding, interlocks, controls, labeling, installation, and the owner’s responsibilities for operation and training. It is voluntary on its own, but the federal rule that lets 16 and 17 year olds load a compactor requires the machine to meet it.' },
      { q: 'Can a compactor run while the container is being pulled?', a: 'No. Stop loading while the hauler pulls or returns the container, keep everyone away from the truck and cable, and never cycle a stationary compactor with the container detached. Confirm the returned container is seated and locked before the first cycle. Self-contained units are disconnected from power before the truck loads them.' },
      { q: 'How often should compactor operators be retrained?', a: 'Before first use, after any incident or near miss, whenever the machine, the procedure, or the job assignment changes, and when an inspection shows someone is not following the procedure. Many facilities add an annual refresher, and the lockout standard requires an annual inspection of each energy-control procedure.' },
    ],
  },
  // ------------------------------------------------------------------
  // 2026-12-07: two-ram baler buyer's guide (backlog item 11; two ram
  // baler / 2 ram baler / two ram balers / 2 ram balers had about 90
  // impressions in 7 days at positions 33 to 54, and the horizontal
  // guide that covers two-ram as one section is now indexed)
  // ------------------------------------------------------------------
  {
    slug: 'two-ram-baler-guide',
    title: 'Two-Ram Baler Buyer’s Guide: How It Works, What It Bales, and When It Beats an Auto-Tie',
    seoTitle: 'Two-Ram Baler Guide: How It Works, Materials & Sizing | Norton',
    metaDesc: 'How a two-ram baler works, which materials it handles, how it compares with closed-door and auto-tie horizontal balers, what it needs from your building, and what to inspect on a used one.',
    date: '2026-12-07',
    readMins: 10,
    img: 'n-two-ram',
    imgAlt: 'Baling equipment and forklifts on the floor of a large warehouse',
    topic: 'Two-ram balers',
    excerpt: 'How a two-ram baler makes and ejects a bale, the materials it is built for, a side-by-side with closed-door and auto-tie horizontals, site requirements, and a used-machine inspection list.',
    answer: 'A two-ram baler uses one hydraulic ram to compress material in a closed chamber and a second ram to push the finished bale out sideways through an automatic tier. Because every bale is made and cleared on its own, the machine can change materials between bales and hold density on springy material such as plastic bottles and film. It suits recyclers and plants that bale several commodities. A site that bales only cardboard, all shift, is usually better served by an open-end auto-tie horizontal baler.',
    cta: {
      title: 'Scope a two-ram baler around your materials.',
      text: 'Bring the list of materials you bale, the peak rate for each, your floor plan, and your buyers’ bale requirements. Norton will compare a two-ram system with an auto-tie horizontal and quote new and refurbished options with installation included.',
      intent: 'baler',
      label: 'Discuss a two-ram baler project',
    },
    related: [
      { href: '/balers-recycling/two-ram-balers/', label: 'Two-ram balers' },
      { href: '/balers-recycling/horizontal-balers/', label: 'Horizontal balers' },
      { href: '/balers-recycling/specialty-balers/', label: 'Specialty balers' },
      { href: '/balers-recycling/refurbished-balers/', label: 'Refurbished balers' },
      { href: '/balers-recycling/baling-wire/', label: 'Baling wire' },
      { href: '/services/rigging/', label: 'Machinery rigging' },
      { href: '/services/equipment-evaluations/', label: 'Pre-purchase evaluations' },
    ],
    sourcesTitle: 'Further reading',
    sourcesIntro: 'Manufacturer specifications govern the machine you are quoted, and the manual and your written procedures govern how it is run. For background and the rules referenced in this guide:',
    sources: [
      { url: 'https://maxpakbalers.com/', label: 'MAX-PAK balers (Norton is a factory-authorized MAX-PAK dealer)' },
      { url: 'https://www.recyclingtoday.com/', label: 'Recycling Today, equipment and commodity market coverage' },
      { url: 'https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling', label: 'U.S. EPA, Facts and figures about materials, waste and recycling' },
      { url: 'https://www.osha.gov/control-hazardous-energy', label: 'OSHA, control of hazardous energy (lockout/tagout, 29 CFR 1910.147)' },
      { url: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-O/section-1910.212', label: 'eCFR, 29 CFR 1910.212: general requirements for all machines (machine guarding)' },
    ],
    body: `<h2>Who this guide is for</h2>
<p>You run a recycling operation, a material recovery facility, a distribution center, or a plant that produces more than one recyclable material, and you are deciding what kind of horizontal baler the line should be built around.</p>
<p>This guide explains how a two-ram baler works, what it does better than a single-ram machine, where it is the wrong choice, what it needs from your building, and what to look at on a used one. Norton sells, installs, and services <a href="/balers-recycling/two-ram-balers/">two-ram balers</a> across the Mid-South and has worked on balers of every type since 1997. Two-ram systems are ordered and built to the job, so nothing here replaces the manufacturer’s specification for the machine you are quoted.</p>

<h2>How a two-ram baler works</h2>
<p>The name describes the design. A two-ram baler has two hydraulic cylinders set at a right angle to each other, and each one has a single job.</p>
<ol>
<li><strong>Feed.</strong> Material drops into a large open hopper above the chamber, almost always from an inclined conveyor.</li>
<li><strong>Compress.</strong> The main ram, sometimes called the gathering ram, pushes each charge of material forward into a closed bale chamber and compresses it against a fixed steel wall. It repeats until the chamber holds a full bale at the pressure set for that material.</li>
<li><strong>Eject and tie.</strong> The second ram, the ejector, pushes the finished bale out of the chamber sideways. As the bale passes through the exit, an automatic tier wraps and secures it with wire.</li>
<li><strong>Reset.</strong> The ejector retracts, the chamber is empty, and the main ram starts the next bale.</li>
</ol>
<p>Compare that with a single-ram <a href="/balers-recycling/horizontal-balers/">horizontal baler</a>. A closed-door machine compresses against a door that the operator opens to tie and eject each bale by hand. An open-end auto-tie machine has no door at all: the ram compresses each charge against the bales already in the chamber, and friction in a long, tapered extrusion channel supplies the resistance that creates density. That design is very fast on cardboard and paper, but the bale in progress always depends on the bales ahead of it.</p>
<p>In a two-ram, the bale is made against a fixed wall and then leaves completely. Three practical things follow from that:</p>
<ul>
<li><strong>Clean changeovers.</strong> The chamber is empty after every bale, so the next bale can be a different material. There is no partial bale of the old material to push through first.</li>
<li><strong>Density that does not depend on friction.</strong> Springy materials such as plastic bottles and film push back and slide. A closed chamber holds them under pressure until the bale is tied.</li>
<li><strong>A wide feed opening.</strong> Two-ram hoppers and chambers are large, so bulky material falls in without bridging as easily, and many applications need no shredding or pre-conditioning ahead of the baler. Confirm that for your material with the manufacturer.</li>
</ul>

<h2>Two-ram, auto-tie, or closed-door: the comparison</h2>
<p>All three are horizontal balers. They solve different problems, and the <a href="/blog/horizontal-baler-guide/">horizontal baler buyer’s guide</a> covers the single-ram designs in detail. This table puts the two-ram beside them.</p>
${table('Two-ram balers compared with single-ram horizontal balers', ['Factor', 'Closed-door horizontal', 'Open-end auto-tie horizontal', 'Two-ram'], [
  ['How the bale is made', 'Against a closed door; tied by hand', 'Against the previous bales in an extrusion channel; tied automatically', 'Against a fixed wall in a closed chamber; ejected sideways and tied automatically'],
  ['Best material', 'Cardboard and paper at moderate volume', 'Cardboard and paper, continuously, at high volume', 'Several materials, including plastics, film, cans, and non-ferrous metal, plus cardboard and paper'],
  ['Changing materials', 'Possible between bales, with manual tying', 'Slow; the chamber holds material from the last grade', 'Built for it; the chamber clears after every bale'],
  ['Typical cardboard bale', 'About 800 to 1,200 pounds', 'About 1,000 to 1,800 pounds', 'About 1,200 to 2,000 pounds or more'],
  ['Labor at the machine', 'An operator ties every bale', 'Minimal; fed by conveyor', 'Minimal; fed by conveyor, with an operator selecting the material'],
  ['Footprint', 'The smallest of the three', 'A long, straight line', 'An L shape: bales exit at a right angle to the feed'],
  ['Relative price', 'Lowest; from about $30,000 new', 'Higher; scales with throughput and the conveyor', 'The largest investment in the category; quoted as a system'],
  ['Who buys it', 'Operations that have outgrown a 72 inch vertical', 'Distribution centers, printers, box plants, and paper recyclers', 'Recyclers, material recovery facilities, and plants with several recyclable streams'],
])}
${PRICE_NOTE}
<p>The short version: if nearly everything you bale is cardboard or paper and it arrives all shift, an open-end auto-tie is usually the faster and less expensive machine. If you bale several materials, or the main material is one that a single-ram machine struggles to hold, the two-ram earns its price. The <a href="/blog/how-much-does-a-baler-cost/">baler cost guide</a> shows where each class sits.</p>

<h2>What a two-ram baler bales</h2>
<p>A two-ram is often described as a multi-material baler. That is accurate, with conditions. The machine has to be specified for the hardest material on your list, and the tie pattern, pressure, and bale length are set for each material.</p>
${table('Common two-ram baler materials and what to confirm', ['Material', 'Why a two-ram suits it', 'Confirm before ordering'], [
  ['Old corrugated cardboard (OCC)', 'Makes dense, uniform bales that load a trailer to weight', 'Whether cardboard volume alone would justify an auto-tie instead'],
  ['Mixed paper, office paper, newsprint', 'Dense bales and quick changes between grades', 'Your buyer’s grade definitions and limits on contamination'],
  ['PET and HDPE bottles and containers', 'Holds springy material under pressure until it is tied', 'Whether containers must be perforated or drained first, and the number of ties per bale'],
  ['Plastic film and stretch wrap', 'A closed chamber contains material that slides and expands', 'Feed method, since film wraps around conveyors and shafts, and the tie pattern'],
  ['Aluminum cans and non-ferrous metal', 'High pressing force and a heavy chamber', 'That the model, liners, and wear package are rated for metal'],
])}
<p>Three cautions. First, a baler is not a sorter. Buyers pay for clean, single-grade bales, so the sorting and storage ahead of the baler matter as much as the machine. Second, liquids, sealed or pressurized containers, batteries, and hazardous materials do not belong in any baler; follow the manual and your written procedures. Third, foam, textiles, and other unusual materials may call for a different machine entirely, which is what our <a href="/balers-recycling/specialty-balers/">specialty balers</a> page covers.</p>

<h2>When a two-ram baler is the right machine</h2>
<ul>
<li>You bale <strong>three or more materials</strong> on the same line, or expect to within the life of the machine.</li>
<li>Your main material is <strong>plastic containers, film, or cans</strong> rather than cardboard.</li>
<li>Your buyers want <strong>export or mill-density bales</strong> in a consistent size, and pay for them.</li>
<li>Your feed is <strong>bulky</strong> and bridges in a smaller hopper.</li>
<li>You have the <strong>volume and the building</strong> for a conveyor-fed line with bale storage and trailer loading.</li>
</ul>
<p>And when it is not:</p>
<ul>
<li>Nearly all of your material is cardboard. An auto-tie horizontal is usually the better tool, and below roughly 15 to 20 tons of cardboard a month a high-density vertical often costs less to own.</li>
<li>You have no room for the L-shaped footprint, the conveyor, and bale handling.</li>
<li>You do not have, and cannot economically get, three-phase power at the location.</li>
<li>You have no buyer lined up for the additional materials. Ask first; the <a href="/blog/recycler-requirements-before-buying-baler/">recycler requirements guide</a> lists the questions.</li>
</ul>
<p><strong>A hypothetical example:</strong> a regional recycler receives cardboard all day, plus PET bottles, HDPE jugs, and aluminum cans that each fill a bunker every few days. With a two-ram, the operator runs cardboard most of the shift, then clears each bunker in turn by selecting that material at the control panel, and every bale that comes out is a single grade. With one auto-tie machine, each change would mean pushing the previous material out of the chamber first. This example is illustrative and is not a Norton customer result.</p>

<h2>Sizing a two-ram baler</h2>
<p>Size the machine from the material, not from the catalog.</p>
<ol>
<li><strong>List every material and its peak rate.</strong> Pounds or tons per hour during the busiest period, for each one. Weekly averages hide the bottleneck.</li>
<li><strong>Find the hardest material.</strong> The material that needs the most force or wears the machine fastest sets the cylinder size, structure, and liner package.</li>
<li><strong>Get the bale specification from each buyer.</strong> Target weight, dimensions, and tie requirements. The <a href="/cardboard-bale-weight/">cardboard bale weight guide</a> shows typical weights by machine type.</li>
<li><strong>Plan the feed and the storage.</strong> A conveyor sized to the peak rate, bunkers or floor space to hold each material until there is enough for a run, and room for finished bales by grade.</li>
<li><strong>Add headroom.</strong> A two-ram is a long-lived capital purchase. Specify for the volume you expect several years out.</li>
</ol>
<p>If you are still deciding between a vertical, a single-ram horizontal, and a two-ram, the <a href="/how-to-choose-the-right-baler/">baler sizing guide</a> and its worksheet turn peak volume into a throughput requirement.</p>

<h2>What a two-ram baler needs from your building</h2>
${table('Site requirements for a two-ram baler line', ['Requirement', 'What to confirm', 'Why it matters'], [
  ['Floor space', 'The L-shaped machine, the conveyor, bunkers, bale exit, bale storage, forklift aisles, and service access on every side', 'Bales leave at a right angle to the feed, so the layout is wider than a straight auto-tie line'],
  ['Floor and pit', 'A slab rated for the machine and stacked bales; a formed pit if the conveyor is pit-fed', 'Horizontal balers commonly weigh 15,000 to 40,000 pounds, and two-ram machines more'],
  ['Power', 'Three-phase service sized to the power unit, commonly 460 volt, with a disconnect at the machine', 'Large balers can draw well over 50 horsepower across their motors'],
  ['Ceiling height', 'Hopper height plus the conveyor discharge above it', 'The chamber is loaded from above, so the line is taller than a closed-door machine'],
  ['Bale handling', 'A forklift rated for the heaviest bale, with the right attachment, and a clear path to the trailer', 'A 2,000 pound bale is beyond many warehouse forklifts once the load center is counted'],
  ['Delivery and setting', 'Truck access, door openings, and crane or heavy forklift access to the final position', 'The machine arrives in large sections and is set, leveled, and anchored by a rigging crew'],
])}
<p>Norton’s <a href="/services/rigging/">rigging</a> and <a href="/services/equipment-logistics/">installation</a> crews handle delivery, setting, and recommissioning, including relocating systems we did not originally install. Use the manufacturer’s drawings for final foundation, power, and clearance requirements.</p>

<h2>Wire, tying, and bale quality</h2>
<p>A two-ram ties each bale as it is ejected. The tier feeds wire from boxes or stems around the bale and twists it closed, and the number of wires is normally set by material: fewer on cardboard, more on plastics that push back against the ties.</p>
<p>The tier is the most maintenance-intensive part of any automatic baler, and wire is the most common cause of tier faults. Use the gauge and finish the tier is built for, keep it dry, and buy consistent wire. Norton delivers boxed and stem <a href="/balers-recycling/baling-wire/">baling wire</a> across the Mid-South; call with the machine make and model so the wire matches the tier.</p>

<h2>New, refurbished, or used</h2>
<p>Two-ram balers are heavy steel, large cylinders, and a hydraulic power unit, all of which can be rebuilt. That makes a reconditioned machine a real option when the lead time or the price of a new one does not fit. The <a href="/blog/used-vs-refurbished-balers/">used versus refurbished guide</a> explains the difference. A <a href="/balers-recycling/refurbished-balers/">refurbished baler</a> has been rebuilt and tested in Norton’s Byhalia shop, costs roughly half the cost of new, and carries a shop warranty with written terms. A <a href="/balers-recycling/used-balers/">used baler</a> is inspected and described but not rebuilt, and is sold as-is with no warranty. Availability in this class changes, so ask what is current rather than assuming a machine is in stock.</p>
<p>On any used two-ram, inspect or have a <a href="/services/equipment-evaluations/">Norton evaluation</a> report on:</p>
<ul>
<li>Chamber floor, side, and wall liners, and both ram faces, for wear, gouging, and gaps where material can pack.</li>
<li>Main and ejector cylinders: rod condition, seal leakage, and mount welds.</li>
<li>Hydraulic power unit: pump noise, fluid condition, cooling, filtration, hose age, and whether pressures hold at specification.</li>
<li>The automatic tier: wire guides, twister or knotter wear, and the fault history.</li>
<li>Controls: the age of the PLC and operator panel, material presets, photo eyes, limit switches, emergency stops, and the interlocks on every access door and gate.</li>
<li>Structure: cracks at cylinder mounts, the chamber wall the bale is pressed against, the hopper, and the frame.</li>
<li>What the machine baled. A machine that ran metal or glass-contaminated material wears differently from one that ran paper.</li>
<li>Hours, cycle counts, and maintenance records, where they exist.</li>
</ul>
<p>Test a used machine only as its manual allows, with guards and interlocks in place.</p>

<h2>Safety and maintenance on a two-ram line</h2>
<p>A two-ram line combines a large baler, a conveyor, and forklift traffic. Follow the manufacturer’s manual and your facility’s written procedures. OSHA’s lockout/tagout rule (29 CFR 1910.147) governs clearing jams, cleaning, and maintenance, and its machine guarding rule (29 CFR 1910.212) applies to the baler and the conveyor. ANSI Z245.5 is the voluntary national standard that manufacturers build balers to. Nobody enters the hopper or chamber, reaches past a guard, rides a conveyor, or bypasses an interlock, and a jam is cleared only by an authorized person after the equipment is locked out. Workers under 18 may not operate or unload a baler under 29 CFR 570.63. The <a href="/blog/cardboard-baler-safety-training-guide/">baler safety and operator training guide</a> covers training and records.</p>
<p>Maintenance follows the manual: hydraulic fluid and filtration, cooling, hoses, liner and wear plate inspection, tier service, and a function test of every emergency stop and interlock. A <a href="/services/preventive-maintenance/">preventive maintenance program</a> puts that on a schedule, and the <a href="/blog/commercial-baler-maintenance-checklist/">baler maintenance checklist</a> gives operators a way to record what they notice between visits. When the line is down, the <a href="/blog/baler-repair-service-call-guide/">baler repair guide</a> explains what a service call involves. Norton’s <a href="/services/baler-service/">baler service</a> technicians work on two-ram machines from every major manufacturer.</p>

<h2>What to bring to a two-ram baler quote</h2>
<ul>
<li>Every material you bale or plan to bale, with the peak and average rate for each.</li>
<li>Each buyer’s bale specification: weight, size, and ties.</li>
<li>A floor plan with ceiling height, column locations, and the path from tipping floor or receiving to the baler.</li>
<li>Available power: voltage, phase, and panel capacity at the location.</li>
<li>How material reaches the baler now, and what conveyors or sorting equipment already exist.</li>
<li>Forklift capacity and where finished bales will be stored and loaded.</li>
<li>Whether new, refurbished, or used is on the table, and your timeline.</li>
</ul>
<p>Norton scopes a two-ram project as a complete line: the machine, the feed, power coordination, rigging, installation, wire, operator training, and service afterward. Call <a href="tel:+16628387900">(662) 838-7900</a> or <a href="/request-a-quote/?interest=baler">describe your materials and volume</a>, and we will tell you plainly whether a two-ram or an auto-tie is the better fit.</p>`,
    faqs: [
      { q: 'What is a two-ram baler?', a: 'A two-ram baler is a horizontal baler with two hydraulic rams set at a right angle. The main ram compresses material against a fixed wall in a closed chamber, and the second ram ejects the finished bale sideways through an automatic tier. Because the chamber clears after every bale, the machine can switch between materials.' },
      { q: 'What is the difference between a two-ram baler and a single-ram baler?', a: 'A single-ram open-end baler compresses each charge against the bales ahead of it and extrudes them in a continuous line, which is fast on cardboard and paper. A two-ram baler makes each bale in a closed chamber and ejects it with a second ram, which gives clean material changes and better control of density on plastics, film, and cans.' },
      { q: 'What materials can a two-ram baler handle?', a: 'Cardboard, mixed paper, PET and HDPE containers, plastic film, aluminum cans, and non-ferrous metal are common. The machine has to be specified for the hardest material you plan to bale, so confirm each material against the manufacturer’s rating.' },
      { q: 'How much does a two-ram baler bale weigh?', a: 'Cardboard bales from a two-ram baler typically weigh about 1,200 to 2,000 pounds or more. Bale weight for plastics, film, and metals depends on the material, the pressure setting, and the bale length. Ask each buyer for a target weight and size before the machine is specified.' },
      { q: 'How much does a two-ram baler cost?', a: 'A two-ram baler is the largest investment in the baler category and is quoted as a system with its conveyor, power, rigging, and installation, so there is no single list price. For comparison, new closed-door horizontal balers start around $30,000 and two-ram systems cost well beyond that. A refurbished machine costs roughly half the cost of new.' },
      { q: 'Do I need a two-ram baler if I only bale cardboard?', a: 'Usually not. If nearly all of your material is cardboard or paper arriving all shift, an open-end auto-tie horizontal baler is normally faster and less expensive. A two-ram earns its price when you bale several materials or a material that a single-ram machine struggles to hold at density.' },
      { q: 'How much space and power does a two-ram baler need?', a: 'Plan for an L-shaped machine, a feed conveyor, storage for each material, bale staging, forklift aisles, and service access, with enough ceiling height for the hopper and conveyor discharge. Power is three-phase, commonly 460 volt, sized to the power unit. Use the manufacturer’s drawings for the exact model.' },
      { q: 'Is a used two-ram baler a good buy?', a: 'It can be, because the machine is mostly heavy steel and hydraulics that can be rebuilt. Inspect the liners, both cylinders, the power unit, the tier, the controls, and the structural welds, and find out what it baled. A used baler is sold as-is with no warranty; a refurbished one carries a shop warranty.' },
    ],
  },
  // ------------------------------------------------------------------
  // 2026-11-30: baler repair service call guide (backlog item 3; the
  // baler repair / baler repair near me cluster had about 1,700
  // impressions in 28 days at an average position of 40)
  // ------------------------------------------------------------------
  {
    slug: 'baler-repair-service-call-guide',
    title: 'Baler Repair Near Me: What a Service Call Involves, What Drives the Cost, and When to Replace',
    seoTitle: 'Baler Repair Near Me: Service Call Costs & What to Expect | Norton',
    metaDesc: 'What happens on a baler repair call, what drives the cost, the most common vertical and horizontal baler repairs, what to have ready, and when a rebuild or replacement makes more sense.',
    date: '2026-11-30',
    readMins: 10,
    img: 'baler-service',
    imgAlt: 'A finished paper bale on a pallet beside a commercial baler',
    topic: 'Baler service',
    excerpt: 'What a baler service call involves from the first phone call to the test cycle, what drives the bill, the repairs technicians see most, and how to decide between repair, rebuild, and replacement.',
    answer: 'A baler repair call has five parts: you describe the symptom and the machine, the shop schedules a technician based on urgency, the technician locks out the baler and diagnoses it, the repair is made or quoted, and the machine is tested with every interlock working. The cost depends mostly on travel distance, diagnosis and labor time, parts, and whether the call is scheduled or an emergency. Hydraulic leaks, door and latch faults, switch and control failures, and worn wear parts are the most common repairs. When a repair approaches half the price of a reconditioned replacement, compare both.',
    cta: {
      title: 'Baler down or acting up?',
      text: 'Tell Norton the make, model, and what the machine is doing. We service every brand of vertical, horizontal, and two-ram baler within about 100 miles of Memphis.',
      intent: 'repair',
      label: 'Request baler service',
    },
    related: [
      { href: '/services/baler-service/', label: 'Baler service and repair' },
      { href: '/services/preventive-maintenance/', label: 'Preventive maintenance' },
      { href: '/services/equipment-refurbishment/', label: 'Equipment refurbishment' },
      { href: '/services/equipment-evaluations/', label: 'Equipment evaluations' },
      { href: '/balers-recycling/refurbished-balers/', label: 'Refurbished balers' },
      { href: '/balers-recycling/used-balers/', label: 'Used balers' },
      { href: '/balers-recycling/baling-wire/', label: 'Baling wire' },
    ],
    sourcesTitle: 'Further reading',
    sourcesIntro: 'The manufacturer’s manual and your facility’s written procedures govern your machine. For the rules referenced in this guide:',
    sources: [
      { url: 'https://www.osha.gov/control-hazardous-energy', label: 'OSHA, control of hazardous energy (lockout/tagout, 29 CFR 1910.147)' },
      { url: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-O/section-1910.212', label: 'eCFR, 29 CFR 1910.212: general requirements for all machines (machine guarding)' },
      { url: 'https://www.ecfr.gov/current/title-29/subtitle-A/chapter-V/subchapter-A/part-570/subpart-E/section-570.63', label: 'eCFR, 29 CFR 570.63: minors and paper balers and compactors' },
      { url: 'https://maxpakbalers.com/', label: 'MAX-PAK balers (Norton is a factory-authorized MAX-PAK dealer)' },
    ],
    body: `<h2>Who this guide is for</h2>
<p>Your baler stopped, slowed down, started leaking, or quit making a full bale, and cardboard is stacking up in the back room. You searched for baler repair near you and found a list of phone numbers. This guide explains what should happen once you call one of them: how a service call works, what drives the bill, which repairs are most common, what to have ready, and how to tell when a machine is worth fixing and when it is time to rebuild or replace it.</p>
<p>Norton Equipment has repaired balers across Memphis, North Mississippi, and the Mid-South since 1997, from back-room 60 inch verticals to horizontal auto-tie and two-ram machines, on every major brand. What follows is how we run a call, but the questions apply to any service company you hire.</p>

<h2>First, make the machine safe</h2>
<p>Before anyone thinks about cost, stop using a baler that is leaking, making a new noise, faulting repeatedly, or behaving differently than it normally does. Press the emergency stop, keep people away, and tell your supervisor. Follow the manufacturer’s manual and your facility’s written procedures. Jams and repairs are handled only by an authorized person after the machine is locked out under OSHA’s lockout/tagout rule (29 CFR 1910.147). Nobody reaches into the chamber, climbs on the machine, or bypasses an interlock to get one more bale out of it. Workers under 18 may not operate or unload a baler under 29 CFR 570.63, and they should never be the ones trying to clear it.</p>
<p>The <a href="/blog/cardboard-baler-safety-training-guide/">baler safety and operator training guide</a> covers lockout, training records, and the child labor rules in full. The <a href="/blog/commercial-baler-troubleshooting/">baler troubleshooting guide</a> lists the few checks an operator can safely make, such as confirming the doors are closed, the key switch is on, and the emergency stop is reset, before calling for service.</p>

<h2>Who should repair your baler</h2>
<p>The first question is not which company is closest. It is who is responsible for the machine.</p>
${table('Who services the baler', ['Your situation', 'Who usually handles repairs', 'What to check'], [
  ['You own the baler outright', 'Any qualified service company you choose', 'Your PM records and any shop warranty on a refurbished machine'],
  ['Leased or supplied by your hauler or recycler', 'Usually the hauler or recycler, under your agreement', 'Read the agreement before calling anyone else; outside repairs can create disputes'],
  ['New machine still under manufacturer warranty', 'The dealer or a service company the manufacturer authorizes', 'Warranty terms and who must perform covered work'],
  ['Refurbished machine under a shop warranty', 'The shop that rebuilt it, for covered work', 'The written warranty terms and exclusions'],
  ['On a preventive maintenance program', 'The company running the program', 'How fault calls and response are handled in the agreement'],
])}
<p>If you are not sure what your agreement says, a service company can help you read it. Norton works on machines owned by the business or leased from anyone other than the hauler that services them.</p>

<h2>What happens on a baler service call</h2>
<ol>
<li><strong>The call.</strong> You describe the machine and the symptom. A good service desk asks for the make, model, and serial, what the baler is doing, when it started, any fault code or light, and whether the machine is completely down or still running poorly. The more specific you are, the more likely the technician arrives with the right parts.</li>
<li><strong>Scheduling.</strong> A machine that is completely down with cardboard piling up is handled differently from a slow leak on a machine that still cycles. At Norton, emergency service is available at emergency rates, and response depends on urgency and technician availability. Scheduled repairs are booked around your operating hours.</li>
<li><strong>Arrival and lockout.</strong> The technician talks with whoever saw the problem, then locks out the baler before opening panels or reaching any moving part.</li>
<li><strong>Diagnosis.</strong> Hydraulic pressure and fluid, cylinder and seals, hoses and fittings, motor and starter, limit switches, interlocks, the key switch, and the control circuit are checked in a logical order. On horizontal balers the tier, wire feed, and conveyor controls are part of the picture.</li>
<li><strong>Repair or quote.</strong> Many common faults are fixed on the first visit when the part is in stock. Larger jobs, such as a cylinder rebuild, a platen or door repair, or a part that has to be ordered, are quoted so you can approve the scope before the work.</li>
<li><strong>Test and record.</strong> The baler is cycled with the chamber empty and doors closed, every interlock and the emergency stop are tested, and the work is written up. If the cause was a loading habit or a material change, the technician should say so; Norton can retrain operators during a service visit using the instructions for your machine.</li>
</ol>

<h2>What drives the cost of a baler repair</h2>
<p>There is no honest flat price for a baler repair, because the same symptom can be a loose wire or a failed pump. What you can do is understand what the bill is made of and which parts of it you control.</p>
${table('What drives the cost of a baler repair', ['Cost factor', 'What it means', 'How to keep it down'], [
  ['Travel', 'Distance from the service company to your site, and the trip itself', 'Use a company based near you; Norton covers about 100 miles around Memphis from Byhalia'],
  ['Diagnosis time', 'Time spent finding the cause before anything is fixed', 'Report the symptom, fault codes, and when it started; send photos taken from a safe position'],
  ['Labor', 'Time to make the repair and test the machine', 'Clear access to the baler and the panel; have someone available who knows the machine'],
  ['Parts', 'Hoses, seals, switches, valves, pumps, motors, or structural steel', 'Give the make, model, and serial so the right parts come on the first trip'],
  ['Timing', 'Scheduled work versus emergency, after-hours, or weekend response', 'Report early signs before the machine stops; a slow leak is cheaper than a dead machine'],
  ['Machine type', 'Horizontal auto-tie and two-ram balers have more systems than a vertical', 'Keep the manual and wiring diagrams with the machine'],
  ['Condition and history', 'Neglected machines tend to need several repairs at once', 'Preventive maintenance and an operator checklist between visits'],
])}
<p>When you call for a price, expect the service company to explain its trip, labor, and emergency rates and to quote larger repairs before doing them. If you are buying or inheriting a machine and want to know what it will need, an <a href="/services/equipment-evaluations/">equipment evaluation</a> is quoted as a flat fee per machine and gives you a written condition report with repair prices before money moves.</p>

<h2>The most common baler repairs</h2>
<p>Most service calls trace back to a short list of wear items and failures. The table below shows what a technician typically finds. It is not a substitute for diagnosis, and none of it is a job for an operator.</p>
${table('Common baler problems and what the repair usually involves', ['Symptom', 'Common causes', 'What the repair usually involves'], [
  ['Will not start', 'Door not latched, interlock or key switch fault, tripped overload, blown fuse, control fault', 'Testing the safety circuit, switches, starter, and controls; replacing the failed component'],
  ['Starts but will not finish a cycle', 'Limit switch out of adjustment or failed, low fluid, valve or pressure problem', 'Adjusting or replacing switches, checking fluid and pressure, valve repair'],
  ['Ram slow or drifting', 'Worn pump, internal cylinder leak, contaminated or low fluid, relief valve', 'Pump or cylinder seal work, fluid and filter change, valve adjustment by the technician'],
  ['Hydraulic leak', 'Worn hose, loose fitting, failed seal', 'Replacing hoses or fittings, resealing the cylinder, cleaning up and refilling'],
  ['Door will not latch or close', 'Worn latch, sprung door, bent hinge, misadjusted switch', 'Latch and hinge repair, door straightening or rebuild in the shop'],
  ['Loose or misshapen bales', 'Material change, wear, pressure loss, platen damage', 'Pressure and cylinder checks, platen and chamber repair, operator retraining'],
  ['Wire breaks or will not tie', 'Wrong wire gauge or length, tier wear on horizontals', 'Matching wire to the machine, tier adjustment or parts'],
  ['Keeps tripping or faulting', 'Overheating, electrical fault, failing motor or starter, switch wear', 'Electrical diagnosis, motor or starter repair, cooling checks'],
])}
<p>Two of those rows are often not repairs at all. Wire breaks usually trace to the wrong tie for the chamber, which the <a href="/balers-recycling/baling-wire/">baling wire page</a> helps match, and loose bales often follow a change in what is going into the machine. The <a href="/blog/commercial-baler-troubleshooting/">troubleshooting guide</a> walks through all ten common problems in more detail.</p>

<h2>What to have ready before you call</h2>
<ul>
<li>Make, model, and serial number from the nameplate, and whether it is vertical, horizontal, or two-ram.</li>
<li>What the baler is doing, in plain words: will not start, stops mid-cycle, slow, leaking, noisy, loose bales, will not tie or eject.</li>
<li>When it started, and anything that changed: a storm or power outage, a new material, a new operator, a recent repair.</li>
<li>Any fault light, code, or message on the panel.</li>
<li>Photos or a short video taken from a safe position with the machine stopped. Do not open panels or enter the chamber to get them.</li>
<li>Who owns the machine, and any warranty or service agreement.</li>
<li>Site access: hours, dock or door to use, a contact on site, and whether the baler can be locked out during business hours.</li>
</ul>
<p>The same approach works for any equipment; our <a href="/blog/compactor-repair-request-checklist/">compactor repair request checklist</a> follows it step by step for compactors.</p>

<h2>Repair, rebuild, or replace?</h2>
<p>Balers are mostly thick steel and one or two hydraulic cylinders, so most of them are worth repairing for a long time. The decision changes when the steel itself is failing or when repairs start arriving in a cluster.</p>
${table('Repair, rebuild, or replace a baler', ['Situation', 'Usually the better choice', 'Why'], [
  ['One failed component on a sound machine', 'Repair', 'Hoses, switches, seals, and latches are routine wear items'],
  ['Repeated hydraulic and door repairs, sound chamber', 'Rebuild', 'A <a href="/services/equipment-refurbishment/">refurbishment</a> resets the hydraulics, doors, and controls at a fraction of replacement cost'],
  ['Cracked chamber, failed platen, or a quote near half the price of a reconditioned machine', 'Compare repair with a refurbished replacement', 'At that point a rebuilt machine with a shop warranty may cost about the same as the repair'],
  ['Machine too small for current volume', 'Replace with the right size', 'A repaired baler that cannot keep up is still the wrong baler'],
])}
<p>Norton’s rule of thumb is that when repair costs approach about half the price of a reconditioned replacement, we tell you and show you both numbers. A <a href="/balers-recycling/refurbished-balers/">refurbished baler</a> from our Byhalia shop costs roughly half the cost of new and carries a shop warranty. A <a href="/balers-recycling/used-balers/">used baler</a> costs less but is sold as-is with no warranty. For current price ranges by size, see <a href="/blog/how-much-does-a-baler-cost/">how much a cardboard baler costs</a>; if the volume question is the real issue, the <a href="/blog/vertical-baler-buyers-guide/">vertical baler buyer’s guide</a> and <a href="/blog/horizontal-baler-guide/">horizontal baler guide</a> cover sizing. The <a href="/blog/used-vs-refurbished-balers/">used versus refurbished guide</a> lists what to inspect on any replacement.</p>

<h2>How to choose a baler repair company near you</h2>
<ul>
<li><strong>Do they work on your brand?</strong> Most independent shops service every major make. Ask anyway, and ask whether they stock common parts for it.</li>
<li><strong>How far away are they?</strong> Distance affects the trip charge and how quickly a technician can return if a part has to be ordered.</li>
<li><strong>Can they repair steel?</strong> Doors, platens, and chambers wear. A company with its own fabrication shop can repair them instead of only quoting replacements.</li>
<li><strong>How do they handle emergencies?</strong> Ask how emergency calls are prioritized and what the emergency rates are, in writing.</li>
<li><strong>Will they quote before larger work?</strong> You should approve the scope and price of anything beyond a routine repair.</li>
<li><strong>Do they test every interlock and leave a record?</strong> A repair is not finished until the safety circuit has been tested and the work is documented.</li>
<li><strong>Do they offer preventive maintenance?</strong> The company that fixes your machine should be able to keep it from breaking the same way again.</li>
</ul>
<p>Norton services every major brand, including MAX-PAK, Harris American, Marathon, PTR, BACE, Cram-A-Lot, and International Baler, and is a factory-authorized dealer for <a href="/brands/max-pak/">MAX-PAK</a>. Our fabrication shop in Byhalia repairs doors, platens, and chambers in-house, and we sell parts to customers whose own technicians do the work.</p>

<h2>Fewer repair calls: preventive maintenance</h2>
<p>Most baler failures announce themselves first: a weeping hose, a slower ram, a door that needs a shove to latch. A <a href="/services/preventive-maintenance/">preventive maintenance program</a> puts a technician on the machine on a schedule to check the hydraulics, doors, switches, interlocks, and structure and to document what is wearing. Between visits, operators can use the <a href="/blog/commercial-baler-maintenance-checklist/">baler maintenance checklist</a> to record what they notice without touching anything they should not. The hypothetical payback example in the baler cost guide budgets about $100 a month, averaged, for preventive maintenance on a 60 inch baler; your own proposal depends on the machine, the duty, and the visit frequency. That is usually far less than one emergency call and a week of cardboard on the floor.</p>
<p>If your baler needs attention now, call <a href="tel:+16628387900">(662) 838-7900</a> or <a href="/request-a-quote/?interest=repair">request baler service online</a>. Tell us the make, model, and what it is doing, and we will tell you how we would approach it. Read more about Norton’s <a href="/services/baler-service/">baler service and repair</a>.</p>`,
    faqs: [
      { q: 'How much does a baler repair cost?', a: 'It depends on travel distance, how long diagnosis takes, labor, parts, and whether the call is scheduled or an emergency. A hose or switch replacement is a small job; a cylinder rebuild or chamber repair is a larger one that should be quoted before the work. Ask the service company to explain its trip, labor, and emergency rates up front.' },
      { q: 'How quickly can a technician get to a down baler?', a: 'It depends on the company, your distance from them, and their schedule. At Norton, emergency service is available at emergency rates, and response depends on urgency and technician availability. Tell us the machine is completely down when you call (662) 838-7900.' },
      { q: 'Who repairs a baler my hauler or recycler supplied?', a: 'Usually the hauler or recycler, under your agreement. Read the agreement before calling another company, because outside repairs on equipment you do not own can create disputes. If you own the machine, or lease it from someone other than the company that services it, you can choose any qualified service company.' },
      { q: 'Can I fix a baler myself?', a: 'Operators can make the safe checks in the manual, such as confirming the doors are closed, the key switch is on, and the emergency stop is reset. Repairs, adjustments, and clearing jams are for an authorized, trained person after the machine is locked out under OSHA 29 CFR 1910.147. Never reach into the chamber or bypass an interlock.' },
      { q: 'What information should I give the service company?', a: 'The make, model, and serial number, what the baler is doing, when it started, any fault code, photos taken from a safe position with the machine stopped, who owns the machine, and when and how the technician can get to it.' },
      { q: 'Is an old baler worth repairing?', a: 'Often yes, because balers are mostly steel. When a repair approaches about half the price of a reconditioned replacement, compare both. A Norton refurbished baler costs roughly half the cost of new and carries a shop warranty; a used baler costs less but is sold as-is with no warranty.' },
      { q: 'Do you repair every brand of baler?', a: 'Norton services vertical, horizontal, and two-ram balers from every major brand, including MAX-PAK, Harris American, Marathon, PTR, BACE, Cram-A-Lot, and International Baler, within about 100 miles of Memphis. Norton is a factory-authorized dealer for MAX-PAK.' },
      { q: 'How do I avoid emergency baler repairs?', a: 'Put the machine on a preventive maintenance schedule, have operators record leaks, noises, and slow cycles on a checklist, use the right baling wire, and report changes early. A slow leak or a door that needs a push is cheaper to fix before the machine stops.' },
    ],
  },
  // ------------------------------------------------------------------
  // 2026-11-23: vertical baler buyer's guide (backlog item 1)
  // ------------------------------------------------------------------
  {
    slug: 'vertical-baler-buyers-guide',
    title: 'Vertical Baler Buyer’s Guide: 30 to 72 Inch, What Size You Need, and What It Costs to Run',
    seoTitle: 'Vertical Baler Buyer’s Guide: 30 to 72 Inch Sizes & Costs | Norton',
    metaDesc: 'How to choose a vertical cardboard baler: 30, 42, 60, and 72 inch sizes compared on bale weight, volume, power, space, price, and running cost, plus what to check before you buy.',
    date: '2026-11-23',
    readMins: 11,
    img: 'n-vertical-balers',
    imgAlt: 'New vertical cardboard balers lined up for delivery at Norton Equipment',
    topic: 'Vertical balers',
    excerpt: 'The four common vertical baler sizes compared on bale weight, volume, power, space, and price, how to size one from your own cardboard, and what it costs to run.',
    answer: 'Most businesses that need a vertical baler need a 60 inch machine: it makes 600 to 1,000 pound bales, runs on single-phase power in many models, and handles a few bales a week up to several a day. Smaller 30 to 42 inch machines suit tight back rooms with light volume. A 72 inch high-density baler makes mill-size bales for sites that sell OCC or produce over roughly 10 tons a month. New verticals run about $6,000 to $20,000; refurbished cost roughly half of new.',
    cta: {
      title: 'Get the right size the first time.',
      text: 'Tell Norton how much cardboard you produce, where the baler would go, and what power is there. We will recommend a chamber size and quote new and refurbished side by side, installed.',
      intent: 'baler',
      label: 'Size and price a vertical baler',
    },
    related: [
      { href: '/balers-recycling/vertical-balers/', label: 'Vertical balers' },
      { href: '/balers-recycling/refurbished-balers/', label: 'Refurbished balers' },
      { href: '/balers-recycling/used-balers/', label: 'Used balers' },
      { href: '/balers-recycling/baling-wire/', label: 'Baling wire' },
      { href: '/services/baler-service/', label: 'Baler service and repair' },
      { href: '/services/equipment-logistics/', label: 'Delivery and installation' },
      { href: '/how-to-choose-the-right-baler/', label: 'What size baler do I need?' },
    ],
    sourcesTitle: 'Further reading',
    sourcesIntro: 'Manufacturer specifications govern the machine you are quoted. For the rules and background referenced in this guide:',
    sources: [
      { url: 'https://maxpakbalers.com/vertical-balers/', label: 'MAX-PAK vertical baler specifications (Norton is a factory-authorized MAX-PAK dealer)' },
      { url: 'https://www.ecfr.gov/current/title-29/subtitle-A/chapter-V/subchapter-A/part-570/subpart-E/section-570.63', label: 'eCFR, 29 CFR 570.63: minors and paper balers and compactors' },
      { url: 'https://www.osha.gov/control-hazardous-energy', label: 'OSHA, control of hazardous energy (lockout/tagout, 29 CFR 1910.147)' },
      { url: 'https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling', label: 'U.S. EPA, Facts and figures about materials, waste and recycling' },
    ],
    body: `<h2>Who this guide is for</h2>
<p>You are paying for cardboard dumpster pulls, or your back room is full of flattened boxes, and someone has said the word baler. A vertical baler is the machine most stores, restaurants, hotels, schools, and warehouses end up with: a steel chamber about the size of a doorway that an operator loads from the front, compresses with a hydraulic ram from above, ties with wire, and ejects as a finished bale. The catalog question is which one. Vertical balers come in chamber widths from about 30 to 72 inches, and the wrong size costs you either floor space and money you did not need to spend, or a machine that cannot keep up.</p>
<p>Norton has sold, installed, and serviced vertical balers across Memphis and the Mid-South since 1997, and rebuilds them in our Byhalia shop. This guide walks through the sizes, how to match one to your volume, what the machine needs from your building, what it costs to buy and to run, and what to check before you sign.</p>

<h2>Vertical baler sizes compared</h2>
<p>Vertical balers are named by the width of the bale chamber. Width sets the bale size, the bale size sets the bale weight, and the bale weight decides whether a recycler will pay for it, haul it free, or charge you. Here are the four common classes.</p>
${table('Vertical baler sizes compared', ['Chamber size', 'Typical bale weight', 'Fits about this much cardboard', 'Power', 'Typical new price', 'Who it fits'], [
  ['30 inch', 'About 100 to 300 pounds', 'A few bales a week; light, steady volume', 'Usually single-phase', 'About $6,000 to $10,000 (small class)', 'Convenience stores, small restaurants, offices, tight back rooms'],
  ['42 inch', 'Up to roughly 500 pounds', 'Several bales a week', 'Single-phase on many models', 'About $6,000 to $10,000 (small class)', 'Pharmacies, smaller retail, light manufacturing, schools'],
  ['60 inch', 'About 600 to 1,000 pounds', 'A few bales a week up to several a day', 'Many run 208 to 230 volt single-phase; three-phase options', 'About $9,000 to $15,000', 'Grocery, big-box and mid-size retail, hotels, warehouses, most manufacturers'],
  ['72 inch high-density', 'About 750 to 1,100 pounds, mill-size', 'Heavy daily volume, roughly up to 15 tons a month', 'Often three-phase', 'About $14,000 to $20,000 or more with options', 'Distribution and high-volume retail sites that sell bales by the ton'],
])}
${PRICE_NOTE}
<p>The 60 inch class is the most common commercial baler because it sits where most businesses’ volume does, and its bale is heavy enough that many recyclers will collect it. Above about 15 to 20 tons a month, or when baling becomes someone’s full-time job, the conversation moves to a horizontal baler; the <a href="/blog/horizontal-baler-guide/">horizontal baler guide</a> covers that step. For the full price picture across every class, see <a href="/blog/how-much-does-a-baler-cost/">how much a cardboard baler costs</a>.</p>

<h2>How to size a vertical baler from your own cardboard</h2>
<p>Average volume is the wrong number. Size to the busiest week of the year, because that is when a too-small machine leaves boxes on the floor.</p>
<ol>
<li><strong>Count what you throw away now.</strong> How many cardboard dumpster pulls do you pay for in a month, and how full is the container at each pull? Your hauler invoices hold the answer. A store paying for several pulls a week has a strong case for a baler.</li>
<li><strong>Estimate the peak.</strong> Note your busiest receiving days and seasonal peaks. Retail volume around the holidays can run well above the yearly average; the <a href="/blog/retail-seasonal-cardboard-plan/">seasonal cardboard plan</a> covers how to plan for it.</li>
<li><strong>Convert to bales.</strong> Divide expected cardboard weight per week by the bale weight of the class you are considering. If a 42 inch machine would need to be emptied twice a day, step up to a 60 inch. If a 60 inch machine is producing a bale or more every shift and your recycler pays more for mill-size bales, look at a 72 inch.</li>
<li><strong>Ask the recycler first.</strong> Find out what bale weight and size they accept, how many bales they need for a pickup, and whether they pay, haul free, or charge. The <a href="/blog/recycler-requirements-before-buying-baler/">recycler requirements guide</a> lists the questions. Many buyers want 1,000 pound class bales before they pay; smaller bales may only earn free pickup.</li>
<li><strong>Leave room to grow.</strong> A machine that is right on the edge today is undersized the first time volume rises.</li>
</ol>
<p>The <a href="/how-to-choose-the-right-baler/">baler sizing guide</a> and its <a href="/resources/baler-sizing-worksheet.html">printable worksheet</a> turn these numbers into a recommendation, and the <a href="/cardboard-bale-weight/">cardboard bale weight guide</a> shows typical bale weights and what a bale is worth.</p>

<h2>What a vertical baler needs from your building</h2>
<p>Vertical balers are far simpler to install than compactors. There is no concrete pad, no receiver container, and no roll-off truck approach. They still need the right spot.</p>
${table('Site checklist for a vertical baler', ['Requirement', 'What to confirm', 'Why it matters'], [
  ['Floor space', 'The machine footprint plus room to open the door, eject and tip the bale, and bring a pallet jack or forklift in', 'The bale has to leave the machine and the room; a baler wedged into a corner becomes a storage problem'],
  ['Ceiling height', 'Overall machine height from the spec sheet against ceiling, lights, sprinklers, and ductwork', 'The cylinder sits on top of the chamber; larger machines are tall'],
  ['Floor', 'Level concrete rated for the machine and a full bale', 'A 60 inch vertical weighs on the order of two tons; it is anchored to the slab'],
  ['Power', 'Voltage and phase at the location, a dedicated circuit, and a disconnect within sight of the machine', 'Many verticals run single-phase; high-density and three-phase models need three-phase service'],
  ['Delivery path', 'Door widths, aisle turns, and dock access from the truck to the final spot', 'The machine arrives on a pallet and is set by forklift; after-hours delivery is common in retail'],
  ['Bale storage', 'Where finished bales wait for pickup, and how many', 'A missed pickup should not block the receiving door'],
])}
<p>Norton’s <a href="/services/equipment-logistics/">delivery and installation crew</a> sets verticals in retail back rooms and warehouses routinely: deliver, set, anchor, connect to the circuit, test the interlocks and a full cycle, and train the people who will run it.</p>

<h2>Features that matter on a vertical baler</h2>
<ul>
<li><strong>Interlocked doors and key-controlled start.</strong> The loading gate and bale door should be interlocked so the ram cannot move with either open, and the machine should start with a key switch that a supervisor controls. These features are what make the machine compliant and safe to run.</li>
<li><strong>ANSI Z245.5 compliance and documentation.</strong> The voluntary national standard for balers. Under federal child labor rules (29 CFR 570.63), 16 and 17 year olds may only load a baler that meets the standard, cannot operate or unload it, and the required notice must be posted on the machine. Workers under 16 may not load it at all. If anyone under 18 works near your baler, buy a compliant machine.</li>
<li><strong>Bale ejection.</strong> Most verticals eject the bale with the ram and a chain or strap assist. Powered or easier ejection saves time and strain on 60 and 72 inch bales.</li>
<li><strong>Full-bale indicator and cycle controls.</strong> A light or counter that tells the operator when to tie saves wire and keeps bale weights consistent.</li>
<li><strong>Power unit.</strong> Single-phase units are simpler to install; three-phase units cycle faster on high-density machines. Match the unit to what the building already has.</li>
<li><strong>Wire tie slots and tie method.</strong> Verticals use four or five manual bale ties. Check the tie length and gauge the machine calls for before you order wire; the <a href="/balers-recycling/baling-wire/">baling wire page</a> covers matching ties to the chamber.</li>
</ul>

<h2>What a vertical baler costs to run</h2>
<p>The purchase price is the visible number. The running cost is small but real, and it decides whether the baler pays for itself.</p>
${table('Typical running costs of a vertical baler', ['Cost', 'What drives it', 'Planning figure'], [
  ['Baling wire', 'Four or five ties per bale; gauge and length set by the chamber', 'A few dollars per bale'],
  ['Electricity', 'A 5 to 15 horsepower motor running under a minute per cycle', 'Small enough to ignore at a few bales a day'],
  ['Preventive maintenance', 'Hydraulic fluid and filter, hoses, door latches, interlock and emergency stop testing', 'A quarterly visit runs a few hundred dollars'],
  ['Operator time', 'Loading, cycling, tying, and ejecting', 'A few minutes per cycle plus tying; roughly 20 to 40 minutes of operator time per bale, depending on size'],
  ['Repairs', 'Hose failures, seal leaks, worn latches, switch faults', 'Lowest on machines with regular maintenance'],
])}
<p>Operator time is the cost buyers forget. <strong>A hypothetical example:</strong> a store making eight bales a week at about 30 minutes of operator time each spends about four labor hours a week baling. That is usually far less than the time spent breaking down and hauling boxes to a dumpster, but it is not zero, and it is why a site producing a bale every hour should be looking at a larger machine or a horizontal baler. This example is illustrative, not a Norton customer result.</p>
<p>Maintenance is what keeps the machine safe and the running cost low. Operators should follow the <a href="/blog/commercial-baler-maintenance-checklist/">baler maintenance checklist</a> between visits, and Norton’s <a href="/services/preventive-maintenance/">preventive maintenance program</a> covers the hydraulic and safety checks on a schedule. When something does go wrong, the <a href="/blog/commercial-baler-troubleshooting/">baler troubleshooting guide</a> explains what an operator can safely check and when to call <a href="/services/baler-service/">baler service</a>.</p>

<h2>New, refurbished, or used vertical baler</h2>
<p>Vertical balers are mostly a thick steel chamber and one hydraulic cylinder, which makes a rebuilt machine a sound choice for many buyers. The <a href="/blog/used-vs-refurbished-balers/">used versus refurbished guide</a> explains the difference in detail.</p>
${table('New, refurbished, and used vertical balers compared', ['Factor', 'New', 'Refurbished', 'Used, as-is'], [
  ['Price', 'Full', 'Roughly half the cost of new', 'Lowest; reflects condition'],
  ['Condition', 'Factory new', 'Rebuilt in Norton’s Byhalia shop: cylinder resealed or rebuilt, hydraulics flushed and tested, chamber and doors repaired, interlocks verified, cycle-tested under load', 'Inspected and described; not rebuilt'],
  ['Warranty', 'Manufacturer warranty', 'Shop warranty with written terms', 'None; sold as-is'],
  ['Best for', 'Buyers who want the latest controls and a factory warranty', 'Most first-time buyers who want a lower price without the risk', 'Buyers with their own maintenance crew or a need for a spare'],
])}
<p>See current options on the <a href="/balers-recycling/refurbished-balers/">refurbished balers</a> and <a href="/balers-recycling/used-balers/">used balers</a> pages, or ask for a <a href="/services/equipment-evaluations/">pre-purchase evaluation</a> of a machine you found elsewhere.</p>

<h2>What to check on a used vertical baler</h2>
<ul>
<li>Chamber walls, platen, and floor for cracks, bulges, and gaps where cardboard can wedge.</li>
<li>Cylinder rod and seals for scoring and leaks; oil under the machine is a warning.</li>
<li>Hydraulic hoses for age, cracking, and chafing; pump noise and fluid condition.</li>
<li>Door latches and hinges: the door should close and lock without force.</li>
<li>Every interlock and the emergency stop, tested with the machine empty. The ram must not move with a door open.</li>
<li>Key switch, warning labels, and the ANSI Z245.5 documentation.</li>
<li>Electrical: the voltage and phase on the nameplate match your building.</li>
</ul>
<p>Test a used machine only as the manual allows, with the chamber empty and doors closed. Never reach into the chamber, and never bypass an interlock to see the ram move.</p>

<h2>Safety and who may run the baler</h2>
<p>There is no baler-specific OSHA standard, but OSHA’s lockout/tagout rule (29 CFR 1910.147) covers clearing jams and maintenance, and its machine guarding rule (29 CFR 1910.212) applies to the machine. ANSI Z245.5 is the voluntary benchmark that manufacturers build to. Follow the manufacturer’s manual and your facility’s written procedures. Operators load, cycle, tie, and eject; they never reach into the chamber, never ride or climb on the machine, and never bypass an interlock. A jam is cleared only by an authorized person after the machine is locked out. The <a href="/blog/cardboard-baler-safety-training-guide/">baler safety and operator training guide</a> covers training, records, and the child labor rules in full.</p>

<h2>Questions to ask before you buy a vertical baler</h2>
<ul>
<li>What chamber size do you recommend for my volume, and why?</li>
<li>What bale weight will it make with my cardboard, and will my recycler accept it?</li>
<li>Does it run on the power I have at that location?</li>
<li>Is the price installed, with delivery, anchoring, power hookup, testing, and operator training?</li>
<li>Does it meet ANSI Z245.5, with a key switch and the required notice?</li>
<li>What wire does it take, and can you deliver it?</li>
<li>Can you quote new and refurbished side by side?</li>
<li>Who services it, and how far away are they?</li>
</ul>
<p>Norton quotes new and refurbished verticals side by side, installs them, delivers wire on scheduled routes, and services every major brand. Call <a href="tel:+16628387900">(662) 838-7900</a> or <a href="/request-a-quote/?interest=baler">tell us about your cardboard</a> and we will recommend a size before we recommend a machine. If you are still deciding whether you need a baler or a compactor, start with <a href="/blog/baler-vs-compactor/">baler versus compactor</a>.</p>`,
    faqs: [
      { q: 'What size vertical baler do I need?', a: 'Most businesses need a 60 inch vertical baler, which makes 600 to 1,000 pound bales and handles a few bales a week up to several a day. A 30 or 42 inch machine suits small back rooms with light volume. A 72 inch high-density machine suits sites producing roughly 10 tons a month or more that sell bales by the ton.' },
      { q: 'How much does a vertical baler cost?', a: 'New vertical balers typically run about $6,000 to $20,000. Small 30 to 42 inch machines sit at the low end, 60 inch machines at roughly $9,000 to $15,000, and 72 inch high-density models at about $14,000 to $20,000 or more. Refurbished machines cost roughly half the cost of new. These are planning ranges, not quotes.' },
      { q: 'How much does a vertical baler bale weigh?', a: 'It depends on the chamber. A 30 inch machine makes bales of about 100 to 300 pounds, a 42 inch up to roughly 500, a 60 inch about 600 to 1,000, and a 72 inch high-density about 750 to 1,100 pounds. Actual weight depends on the cardboard, how full the chamber is when tied, and the machine’s force.' },
      { q: 'Can a vertical baler run on single-phase power?', a: 'Many can. Numerous 30 to 60 inch vertical balers run on 208 to 230 volt single-phase power, which is why they are easy to install in retail back rooms. High-density 72 inch machines and faster models often need three-phase. Confirm the voltage and phase at the exact location before ordering.' },
      { q: 'How much space does a vertical baler need?', a: 'Plan for the machine footprint plus room to open the door, eject and tip the bale, and bring in a pallet jack or forklift, and check the overall height against the ceiling, lights, and sprinklers. Also plan where finished bales wait for pickup. Measure the spot and the delivery path before you request quotes.' },
      { q: 'Can a 16 or 17 year old use a vertical baler?', a: 'Only to load it, and only if the baler meets ANSI Z245.5, cannot be operated while being loaded, and has the required notice posted, under 29 CFR 570.63. Workers under 18 may not operate or unload it, and workers under 16 may not load it. Check the regulation and your state rules.' },
      { q: 'When should I choose a horizontal baler instead?', a: 'When cardboard volume passes roughly 15 to 20 tons a month, when baling has become someone’s full-time job, or when your recycler wants heavier, uniform bales than a vertical can make. Below that, a 60 or 72 inch vertical usually costs less to buy, install, and run.' },
      { q: 'Is a refurbished vertical baler a good buy?', a: 'For many first-time buyers it is the best value. A Norton refurbished baler has been rebuilt in our Byhalia shop, cycle-tested under load, and carries a shop warranty, at roughly half the cost of new. A used baler sold as-is costs less but has no warranty, so it suits buyers with their own maintenance crew.' },
    ],
  },
];

// Refreshes to legacy archive posts, merged over the original entries by slug
// (same mechanism as SEPTEMBER_UPDATES and NOVEMBER_UPDATES).
export const WEEKLY_UPDATES = {};

// Pages whose visible content or links changed in a weekly release, with the
// date of that change, for sitemap lastmod. Example:
//   ['balers-recycling/vertical-balers/index.html', '2026-11-23']
export const WEEKLY_UPDATED_PAGES = new Map([
  ['balers-recycling/vertical-balers/index.html', '2026-12-28'],
  ['balers-recycling/index.html', '2026-12-28'],
  ['blog/how-much-does-a-baler-cost/index.html', '2026-12-28'],
  ['blog/self-contained-vs-stationary-compactors/index.html', '2026-12-28'],
  ['balers-recycling/refurbished-balers/index.html', '2026-11-23'],
  ['services/baler-service/index.html', '2026-12-02'],
  ['brands/max-pak/index.html', '2026-11-23'],
  ['index.html', '2026-12-28'],
  ['blog/index.html', '2026-12-28'],
  ['balers-recycling/two-ram-balers/index.html', '2026-12-21'],
  ['balers-recycling/horizontal-balers/index.html', '2026-12-07'],
  ['cardboard-bale-weight/index.html', '2026-12-07'],
  ['services/index.html', '2026-11-30'],
  ['services/compactor-repair/index.html', '2026-12-14'],
  ['trash-compactors/self-contained/index.html', '2026-12-14'],
  ['blog/commercial-compactor-installation-guide/index.html', '2026-12-14'],
  ['blog/commercial-baler-troubleshooting/index.html', '2026-12-14'],
  ['balers-recycling/used-balers/index.html', '2026-11-30'],
  ['trash-compactors/stationary/index.html', '2026-11-30'],
  ['balers-recycling/baling-wire/index.html', '2026-12-21'],
  ['blog/commercial-baler-maintenance-checklist/index.html', '2026-12-21'],
  ['differences-single-loop-double-loop-bale-wire/index.html', '2026-12-21'],
]);
