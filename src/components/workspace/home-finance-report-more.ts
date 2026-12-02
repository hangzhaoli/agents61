import { REPORT_PAGES, type ReportPage } from './home-finance-reports';

export type { ReportPage };

/** Extra industry paragraph, appended to the industry page. */
export const INDUSTRY_MORE: Record<string, string> = {
  'aapl-compounder':
    'Distribution is the part of the industry people skip. The carrier subsidy, the retail store, and the trade-in program are how the installed base gets refreshed without a price war. A channel that stuffs units shows up as rising inventory at carriers and a weaker services attach the following year. A channel that is healthy shows up as stable upgrade rates and a services line that does not need a new hardware cycle to grow. Those are industry facts, and they belong in the note next to the gross margin.',
  'msft-invert':
    'The seat business and the capacity business buy from different budgets. A chief information officer can renew Office and still cut a cloud bill in the same quarter. Treating “commercial growth” as one industry hides that split. The kill-condition gets sharper when you say which budget slowed. If the renewal budget is intact and the capacity budget is being optimized, the utility story was about seats, and the cycle story was about servers. Inversion should name the budget.',
  'brk-release':
    'Float has a cost of its own. If underwriting loses money, the float is borrowed at a bad rate, and the investment income has to cover that cost before it is economic profit. The insurance industry’s combined ratio is therefore the first operating number after this news, not the stock price and not the equity book. Railroad volume and utility allowed returns are the second and third. A note that cannot order those three has let the obituary set the agenda.',
  'cost-quality':
    'The club industry’s real estate is part of the product. A warehouse that is too far, or a parking lot that is full at noon, changes the fee’s value even if the merchandise is cheap. Competitors can copy a private label. They cannot copy a ten-minute drive that members already make twice a week. When renewal falls, ask whether the location and the habit failed before you blame the SKU.',
  'meta-print':
    'Attention is not sold in one auction. The feed, Reels, and messaging have different prices per impression and different costs to serve. A quarter can “beat” because the expensive surface grew impressions while the price per impression fell. That is a mix shift inside the ads industry, and it is the opposite of pricing power. The note should say which surface produced the dollar.',
  'nvda-print':
    'Lead times are an industry statistic, not a boast. A lead time that stretches means the stack is tight somewhere: wafer, memory, packaging, or the buyer’s own power hookup. A lead time that collapses means that layer came free. Revenue can still rise for a quarter after lead times collapse, because the backlog is being shipped. The earnings note that ignores lead times will call a clearing backlog a new wave of demand.',
  'jpm-nii':
    'Wholesale funding and retail deposits are different industries inside one balance sheet. Brokered cash and wealth deposits reprice in weeks. A branch savings account reprices when the bank decides to move the posted rate. A money-center that looks cheap on earnings can be a franchise that is quietly replacing sticky deposits with hot money. The peer page has to show deposit beta, or it is not a bank comparison.',
  'amzn-split':
    'Retail media is not a footnote to e-commerce. It is an auction attached to a shopping query, closer to search advertising than to a packaged-goods margin. Once ads are large enough to move operating income, a retail margin that “improved” may be an advertising toll, not a better warehouse. Split them. The industry that pays is the one you are underwriting.',
  'msft-dcf':
    'Terminal value is where a cloud model cheats. Fading growth to a software multiple while capital expenditure is still at a build-out level counts the same dollar as both a toll and a construction project. The industry assumption has to be written as a year when spend falls as a share of sales. If you cannot name that year, the terminal number is a mood.',
  'googl-sens':
    'Query volume, price per click, and the cost of the click are three industries’ worth of numbers living in one revenue line. Paid clicks can rise because more queries happened, or because the auction showed more ads. The second one is a quality risk. A sensitivity that moves only the margin, and never the mix of clicks, will miss a deterioration that still looks like growth.',
  'v-fcf':
    'Incentives are the industry’s price war. They do not show up as a lower sticker. They show up as a contra-revenue line that grows faster than volume. Two networks can both report record volume and only one of them is giving the toll back to keep a large issuer. The comps page that stops at volume has not looked at the price.',
  'unh-margin':
    'Medicare Advantage, commercial risk, and Medicaid do not share a pricing season. A blended medical cost ratio can look stable while one book is already past the point where next year’s bid can catch it. The industry discipline is to read the book that reprices slowest. That is usually the government book, and it is the one a single multiple conceals.',
  'mega-peers':
    'Index membership is not an industry. These five names share a sleeve because they are large and liquid. A relative-value trade that buys the cheap sleeve and sells the expensive sleeve is a bet that the sleeve mean-reverts. It mean-reverts only if the profit pools are the same kind of thing. They are not. The trade is an industry error wearing a factor costume.',
  'nvda-avgo':
    'A custom chip is a contract. A merchant chip is a catalog. Contracts get renewed or cancelled by one buyer. Catalogs get repriced by a market. The year those two diverge is the year the pair stops being a pair. Put the customer concentration of the custom book on the page, or do not call them comps.',
  banks:
    'Credit cycles do not arrive in the same loan book. Cards turn first. Commercial real estate turns late and in size. A money-center peer set that is still being ranked on last year’s return on equity is a set that has not looked at which book is turning. The row that matters is the one that will not show up in earnings for two quarters.',
  payments:
    'Cross-border yield is a mix business pretending to be a toll increase. Travel and e-commerce across currencies pay more than domestic debit. A network that grows that mix looks like it raised price. A network that loses it looks like it cut price. Neither may have touched the posted assessment. Say the mix before you say the strategy.',
  'buffett-news':
    'The equity book is marked to market. The railroad, the utility, and the insurance reserves are not. A down day in the book can dominate reported earnings while the operating industries are unchanged. Anyone who reads the next quarterly headline as “Berkshire earned less because Buffett died” has confused an accounting mark with the businesses. Separate them before the print arrives, so the print cannot do it for you.',
  'fed-path':
    'Transmission is slow in housing and fast in the discount rate people type into a spreadsheet. The same cut, if it arrives, will be called a fact by the equity note months before the mortgage market has cleared a new volume of sales. A path note that does not say which industry it is talking about will be used to justify all of them. Refuse that use.',
  'ai-capex':
    'Power is the layer most likely to be mistaken for a chip story. A data center that cannot get interconnection does not care how many accelerators were announced. The contract that matters is the one for megawatts, the queue position, and the price of the watt. A spend chart that has no power line is a chart of intentions.',
  'oil-shock':
    'Products and crude are different markets that share a headline. A refinery outage can spike gasoline while crude is well supplied. A shipping delay can spike freight while the barrel at the dock is unchanged. The two-week checklist has to say which price moved. “Oil” is not a precise enough noun for the note.',
};

export const REPORT_MORE: Record<string, ReportPage[]> = {
  'aapl-compounder': [
    {
      heading: 'Services, named one line at a time',
      paragraphs: [
        'The services toll is not one product. The store’s commission, the payments fee, advertising inside the ecosystem, cloud storage, and the subscription bundle do not grow for the same reason and do not face the same regulator. A note that says “services grew” has averaged them. The store is a take rate under political pressure. Payments are a volume business attached to the device. Advertising is an auction. The bundle is a renewal. Write the line that actually moved.',
        'Attach per device is the industry ratio that connects hardware to the toll. If the base is flat and attach rises, the engine is the toll. If the base grows and attach falls, the engine is still hardware, and the services story is a mix. This page exists so that ratio is not left inside a single percentage.',
      ],
    },
    {
      heading: 'Capital return is the residual, not the thesis',
      paragraphs: [
        'Buybacks should be sized against free cash after the investment the base requires: the silicon, the stores, and the content deals. A repurchase larger than that residual is a claim that the future base needs less capital. That claim can be true. It has to be stated. A per-share chart that rises while the residual shrinks is the financial-engineering version of the compounder, and it is the version this note is built to catch.',
        'Dividends, if they ever become the story, are the same test with a different costume. The question remains whether the toll funds the distribution. The share count is not the business.',
      ],
    },
  ],
  'brk-release': [
    {
      heading: 'What the next filing has to be asked',
      paragraphs: [
        'The next 10-Q does not need to eulogize anyone. It needs to show the combined ratio, railroad volume and price, the utility’s earned return, and the size of the cash pile. Those four numbers tell you whether the operating industries moved. The equity book’s mark tells you whether the market moved. If the commentary adds a sentence about repurchases or about who allocates capital, that sentence is news. If it does not, the blank from December 1 is still a blank.',
        'Do not grade the filing by whether the stock was up that week. Grade it by whether the four operating numbers are still the same industries you could have described the month before the release.',
      ],
    },
  ],
  'meta-print': [
    {
      heading: 'What would count as hardware becoming an industry',
      paragraphs: [
        'Reality Labs becomes an industry of its own when a user comes back without being subsidized by the ads budget, and when a developer can charge for something that is not a demo. Until then it is a research program funded by an auction. The loss line shrinking because headcount was cut is a budget fact. The loss line shrinking because hardware revenue and retention rose together is the first evidence that a second industry exists. One quarter of the second kind is not a decade. Three prints of it would change the description.',
        'Keep that test on its own page so a strong ads quarter cannot be asked to bless the hardware.',
      ],
    },
  ],
  'nvda-print': [
    {
      heading: 'The custom chip does not have to win to matter',
      paragraphs: [
        'A hyperscaler’s own accelerator takes the workloads that are repetitive enough to design for. It does not have to beat the merchant GPU at the hardest training run. It only has to peel off the volume that was paying the scarcity premium. That is how a gross margin gives back while the flagship part still looks unmatched. The industry note should say which workloads are candidates for that peel, and which are not.',
        'Networking and software can outlast the premium. They are not proven by the premium. Give them their own sentence, and do not let them launder a cycle into a toll.',
      ],
    },
    {
      heading: 'The buyer’s return is the demand',
      paragraphs: [
        'The customers are few. Their return on a cluster is utilization times the price they can charge for the work, minus power, depreciation, and the chip. If that return is thin, the next order is a lagging indicator of a decision already going wrong. If that return is fat, a short lead time is a supply fact, not the end of demand. The earnings page that cannot say which of those it is looking at has only described the supplier.',
        'This is still not a rating. It is the demand side of the same stack.',
      ],
    },
  ],
  'amzn-split': [
    {
      heading: 'Three industries, three reinvestment clocks',
      paragraphs: [
        'Logistics reinvestment is warehouses, vans, and the last mile. It earns its keep if unit cost falls as volume rises. Cloud reinvestment is data centers and accelerators. It earns its keep if utilization and price cover depreciation. Advertising reinvestment is mostly sales and ranking, and it should throw off cash almost immediately. A single capital-expenditure number mixes three clocks. The clock that is long and unearned is the one that can sink owner earnings while the other two look fine.',
        'Name the clock that dominated the year. Then say what would tell you, a year from now, that it earned its keep.',
      ],
    },
  ],
  'msft-dcf': [
    {
      heading: 'Write the year the build is supposed to fade',
      paragraphs: [
        'Every serious skeleton has a year when capital expenditure as a share of sales steps down, and a reason taken from the industry: utilization is full, the accelerator generation has been absorbed, or the seat price now covers inference. If that year is “sometime later,” the terminal value is doing the work the operating assumptions refused to do. Put the year on the page. Move it. Show the range again.',
        'A higher number that only appears when the fade is early is not a better business. It is an earlier assumption. Label it as such.',
      ],
    },
  ],
  banks: [
    {
      heading: 'Deposit beta before the multiple',
      paragraphs: [
        'Rank the three franchises on how fast deposits reprice, not on the earnings multiple. A bank that passed through less of the last hiking cycle has a cheaper raw material. A bank that matched market rates immediately was renting its balance sheet. Those are different companies in the same weather. The credit row still matters, but a comps page that starts with price-to-earnings will never get to the raw material.',
        'If the betas have converged, say the franchises got more alike. If they have not, the peer set is already telling you it is three stories.',
      ],
    },
  ],
  'buffett-news': [
    {
      heading: 'The operating industries, listed so the tape cannot reorder them',
      paragraphs: [
        'Insurance float and the combined ratio. The western railroad’s volume, price, and service. The regulated utility’s allowed return. The cash pile as an option, not as a personality. The equity book as a mark. That is the order. A news day will reverse it, because the book is famous and the railroad is not. The research page keeps the order anyway.',
        'Nothing in that list was amended on December 1, 2026. The release named a death, an age, a chairman, and a chief executive. The industries stay on the filing schedule they already had.',
      ],
    },
    {
      heading: 'A later document is the only thing that fills a blank',
      paragraphs: [
        'Cause of death, if it is ever stated, belongs to the family and to a subsequent sentence from the company. It does not change float. A letter that changes repurchase policy, names a dividend, or describes a plan for the book is a capital-allocation document, and it should be read as one. Until that document exists, sentences about “what he would have wanted done with the cash” are fiction.',
        'The next annual meeting can honor a person and still not change a railroad. Do not ask the eulogy to do the work of the 10-K.',
      ],
    },
  ],
  'ai-capex': [
    {
      heading: 'A contract is not a headline',
      paragraphs: [
        'Take-or-pay power, a reserved foundry slot, and a pre-leased shell survive a pause in orders. A spot purchase of accelerators does not. The hangover shows up first in the layer that was selling hope by the quarter, and last in the layer that already got paid to wait. The note should put each dollar of the spend chart into one of those two buckets before it talks about opportunity.',
        'If you cannot tell which bucket a company is in, you do not yet have an industry view. You have a ticker that went up with the headline.',
      ],
    },
  ],
};

export function pagesFor(id: string, take: number): ReportPage[] {
  const base = (REPORT_PAGES[id] ?? []).map((page, index) => {
    if (index !== 1 || !INDUSTRY_MORE[id]) return page;
    return { ...page, paragraphs: [...page.paragraphs, INDUSTRY_MORE[id]] };
  });
  const all = [...base, ...(REPORT_MORE[id] ?? [])];
  if (take >= all.length) return all;
  const figure = all.findIndex((page) => page.figure);
  const priority = [1, figure, all.length - 1, 0, ...all.map((_, index) => index)].filter(
    (index) => index >= 0
  );
  const chosen: number[] = [];
  for (const index of priority) {
    if (chosen.length >= take) break;
    if (!chosen.includes(index)) chosen.push(index);
  }
  chosen.sort((a, b) => a - b);
  return chosen.map((index) => all[index]);
}
