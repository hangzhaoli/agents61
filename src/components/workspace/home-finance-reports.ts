export type ReportPage = {
  heading: string;
  paragraphs: string[];
  /** Chart sits inside this page, after the prose. */
  figure?: boolean;
};

/** Five-page desk notes. Figures are illustrations, not live filings. */
export const REPORT_PAGES: Record<string, ReportPage[]> = {
  'aapl-compounder': [
    {
      heading: 'The question is the engine, not the next iPhone',
      paragraphs: [
        'Apple is being underwritten here as a ten-year compounder. The installed base throws off services cash, and the device refresh keeps that base from decaying. A holiday quarter, a launch weekend, or a single miss against a whisper number does not decide the hold. The note asks whether owner earnings are still produced by the product and the base, or whether the per-share number is being held up by a smaller share count.',
        'Buybacks are a distribution of cash the business has already earned. They are not a substitute for the business. If services growth and the installed base stop funding returns of capital, earnings per share can still look tidy while the engine is weaker. That is the difference between a compounder and a financial-engineering story, and it is the split this note refuses to blur.',
      ],
    },
    {
      heading: 'Industry: the premium phone is a toll on an installed base',
      paragraphs: [
        'The smartphone industry no longer grows by putting a first phone into a new hand. Replacement cycles have stretched, unit growth in the developed world is flat to down, and the profit pool has concentrated in the premium tier. Samsung still ships volume across the whole price ladder. Chinese OEMs compete on hardware specification at lower prices and have taken share in markets where the premium brand is not the default. Google sells a small number of its own phones and, more importantly, the operating system almost everyone else uses. The industry’s unit statistics are a poor map of where the money is.',
        'The second profit pool is not the handset. It is everything that sits on a phone the customer already owns: the store, payments, advertising inside the ecosystem, cloud storage, and the subscription bundle. That pool has the economics of a toll. It does not require a new device every year, and it does not get competed away by a cheaper slab of glass. Carriers still subsidize switches, and regulation of the store’s take rate is a live political fact in several jurisdictions, but the industry structure is an installed-base toll sitting on top of a mature hardware market.',
        'A desk that models this industry as a gadget cycle is using the old profit pool. The relevant industry questions are the length of the replacement cycle, the share of premium units, the attach of services per device, and whether regulation cuts the store toll faster than the base grows. Market share of units, by itself, is the wrong scoreboard.',
      ],
    },
    {
      heading: 'Where Apple sits inside that industry',
      paragraphs: [
        'Apple’s position is the installed base, not the next point of unit share. The hardware still has to be good enough that the base does not leave, and the gross margin on the device is the evidence that the premium tier is holding. Services are the toll on that base. Wearables and the Mac are adjacent hardware that keep people inside the same account. None of those lines should be averaged into “product revenue” and then forgotten.',
        'China is the industry exposure that can move the base without a global recession. Local competitors are stronger there, and the replacement decision is more political and more price-sensitive than in the United States. A weak China quarter is a fact about one geography. A multi-year decline in the installed base, or a services slowdown that tracks the hardware rather than the account, is a fact about the engine. The note keeps those apart.',
      ],
    },
    {
      heading: 'Figure 1 is an owner-earnings bridge, not a forecast',
      paragraphs: [
        'The bars below are a worked example of the bridge this note cares about: cash the product and the base produce, set next to the path of per-share support from buybacks. They are not a live extract from a 10-K, and they are not a price target. Read them as the shape of the argument. The level of any one year is illustrative.',
        'If the bridge keeps rising because the base and the services toll are funding it, the compounder description is still intact. If the bridge only rises because the share count fell, the figure has already shown the financial-engineering version of the story. That is the use of the chart. It is one page of a five-page note.',
      ],
      figure: true,
    },
    {
      heading: 'What would falsify the hold',
      paragraphs: [
        'The falsifier is not one miss. It is two years in which gross margin and services growth both roll over, and the only support left for earnings is a smaller share count. A store-fee ruling that cuts the toll, followed by a base that stops growing, would be the same kind of evidence. A single product cycle that is merely late is not.',
        'Until that evidence shows up in the filings, the note stays a study of the engine. It does not name a buy price, a sell price, or a rating. The industry can stay a premium-toll industry and the shares can still be the wrong price. Those are separate sentences, and this note only writes the first one.',
      ],
    },
  ],
  'msft-invert': [
    {
      heading: 'Start from what would make the story a cycle',
      paragraphs: [
        'The consensus treats Microsoft’s cloud growth and Copilot attach as if they were a new utility with a permanent take. Inversion starts by asking what would make that pair look like a cycle. The franchise can be excellent and the price can still assume a permanence the numbers have not earned. Cheering the slide deck is not the work.',
        'Three facts have to stay separate. Commercial bookings are demand. The capital expenditure required to serve those bookings is the cost of the demand. Attach of an assistant is either dollars on the invoice or a demo. A year in which bookings slow, spend stays elevated, and attach remains a narrative is the shape of a broken assumption. This note names that shape. It does not name a level at which the shares are cheap.',
      ],
    },
    {
      heading: 'Industry: three clouds, one capex race, software seats underneath',
      paragraphs: [
        'Public cloud is an oligopoly. Amazon, Microsoft, and Google hold the capacity that large enterprises actually buy, and the long tail of smaller clouds does not set the price. Switching costs are real because data, identity, and the sales relationship sit in one tenant. That structure can support high incremental margins when utilization is full. It does not make growth a law of nature. Cloud growth has already decelerated once, and it can decelerate again when customers optimize bills rather than open new workloads.',
        'Under the cloud sits the older software industry: seats of Office, Windows, security, and the developer tools. That is a renewal business. Price increases and seat growth are different levers, and both can look like “cloud” in a consolidated number if the desk does not separate them. The new layer is inference. Training and serving large models consume accelerators, power, and data-center space. Hyperscalers are in a capital race to own that layer. A race can be rational for the winner and still destroy the return on the capital that was spent to enter it.',
        'The industry question is whether AI spend is a new seat that customers renew, or a cost that the cloud vendors must eat to keep the old seats. Copilot-style products are the test. If attach shows up as a price increase on a renewal, the software industry has absorbed the new layer. If attach shows up as a demo while capital expenditure keeps climbing, the cloud industry is funding a cycle and calling it a utility.',
      ],
    },
    {
      heading: 'What Microsoft is being asked to prove',
      paragraphs: [
        'Azure is the cloud franchise. Office and the commercial cloud bundle are the seat franchise. GitHub, security, and LinkedIn are smaller engines that should be named when they move the quarter and ignored when they do not. The consolidated growth rate mixes all of them. Inversion refuses the mix. Bookings say whether customers committed. The remaining performance obligation says whether that commitment has a duration. Capital expenditure says what it cost to be ready. Revenue says what was delivered.',
        'Copilot is the product the permanence story needs. A usage chart is not an invoice. The note wants the attach in dollars, the renewal price with and without the assistant, and the gross margin after the inference cost. Until those three exist, “AI is in every seat” is a sentence about the industry narrative, not about this company’s economics.',
      ],
    },
    {
      heading: 'Figure 1 is a growth path that is allowed to slow',
      paragraphs: [
        'The bars are a worked path of cloud growth that does not go up in a straight line. They are not Microsoft’s reported Azure figure, and they are not a forecast to trade. The point of the shape is that a still-excellent franchise can post a lower growth rate without the industry structure having broken. Permanence was the assumption. Deceleration is the ordinary life of a large oligopoly.',
        'Read the figure next to capital expenditure, which is not drawn here on purpose. A falling growth bar with a rising spend bar is the kill-shape. A falling growth bar with spend that comes down in proportion is a mature toll road. The chart alone cannot tell those apart. The page exists so the reader does not treat a single growth print as the whole note.',
      ],
      figure: true,
    },
    {
      heading: 'The kill-condition, and nothing else',
      paragraphs: [
        'Growth and attach have to be earned in the reported numbers together. If only one of them is real, the permanent story is the part that fails. The specific kill-condition is a year of slower bookings, capital expenditure that stays high, and an assistant whose revenue cannot be found on the invoice. Two of those three can be survived. All three together retire the utility claim.',
        'This note does not produce a buy line, a sell line, or a discount to a private-market round. Inversion is a way to find the assumption that is doing the work. Once that assumption is named, the price is a separate argument, and it is not this argument.',
      ],
    },
  ],
  'brk-release': [
    {
      heading: 'What the December 1 release actually said',
      paragraphs: [
        'Berkshire Hathaway said on December 1, 2026 that Warren Buffett, Chairman Emeritus, died peacefully at 96. The release identifies Howard Buffett as Chairman of the board and Greg Abel as Chief Executive Officer. It recalls the September 2026 retirement as Chairman. The next annual meeting is the place the company said it would honor him. That is the record. A research note that adds a cause, a place, or a portfolio order is no longer reading the release.',
        'The same release does not give a cause of death. It does not instruct the equity portfolio, the repurchase policy, or a special dividend. Filling those blanks from a headline, a cable hit, or a prior letter is how a news day turns into fiction. Insurance float, the railroad, energy, and the cash pile still have to be read from the latest 10-K and 10-Q. An obituary does not rewrite them.',
      ],
    },
    {
      heading: 'Industry: a float machine, a railroad, and a utility, not a stock tip',
      paragraphs: [
        'Berkshire is not an industry. It is several industries under one capital allocator, and the news has to land on those industries or it is just a tape story. The largest economic engine is property-and-casualty insurance. Float is premiums held until claims are paid. The industry earns an underwriting profit when the combined ratio stays under 100, and it earns an investment profit on the float either way. Reinsurance and primary insurance do not have the same cycle. Catastrophe years reset pricing. A chairman’s death does not reset the loss reserves.',
        'BNSF is a western railroad in a duopoly-like industrial structure with Union Pacific as the other large system. Volume follows grain, coal, intermodal, and industrial production. Pricing follows the regulatory and competitive constraint of a network that shippers cannot easily duplicate. Energy is a set of regulated utilities. Allowed returns are political. They do not gap because an equity portfolio gaps. Manufacturing, services, and retail sit underneath as a collection of operating companies whose earnings were already being run by managers who were not the chairman.',
        'The equity book and the cash pile are capital allocation, not an operating industry. They matter because the cash has to be redeployed, and because the book is concentrated. They are also the part of the company the release said nothing about. An industry note that starts with “what happens to Apple in the portfolio” has skipped the businesses that produce the float and the operating earnings.',
      ],
    },
    {
      heading: 'Operating earnings were already a system',
      paragraphs: [
        'The succession the release describes was not a surprise bolted on after the fact. The chief executive was already in the job, and the chairman role had already moved in September 2026. The research question is whether operating autonomy and capital return stay on the path that was already published, not whether a daily signature still appears on a letter. Insurance underwriting, the railroad’s volume and price, and the utility’s allowed return are the operating facts. They are measurable without a personality.',
        'Cash is the awkward fact. A large cash balance is an option on future prices and a drag on current returns. The release does not say the option will be spent, raised, or returned. Anyone who writes a dividend, a buyback acceleration, or a forced sale of the equity book into that silence is writing a different document. This note leaves the silence blank.',
      ],
    },
    {
      heading: 'Figure 1 is the earnings mix the release did not change',
      paragraphs: [
        'The bars are an illustrative mix of insurance, railroad, energy, other operating earnings, and investment income. They are a teaching layout so the reader can see that the company is a set of industries. They are not this year’s segment table, and they are not a forecast of what the stock does in the week after the release.',
        'The useful reading is proportional. Insurance and the operating companies are the franchise. Investment income moves with rates and with the size of the book. A news note that cannot point at those buckets has not started the industry work. The chart is here so the known operating mix is not visually smaller than the unknown cause of death.',
      ],
      figure: true,
    },
    {
      heading: 'Two stories that need a falsifier',
      paragraphs: [
        '“Nothing changes” fails if capital return or operating autonomy actually shifts: a new repurchase rule, a dividend the company had refused, or a public change in who allocates the cash. “The franchise breaks” fails if operating earnings and float were already running without a daily signature, which the segment results can confirm or deny over the next several quarters. Both stories are lazy until one of those facts arrives.',
        'The tape can do whatever it does on the day. This note does not follow it, and it does not produce a buy or a sell. The release established a death, an age, a chairman, and a chief executive. Cause, place, and the book stay unknown until a document says otherwise.',
      ],
    },
  ],
  'cost-quality': [
    {
      heading: 'The asset is the fee, not the merchandise margin',
      paragraphs: [
        'Costco is a membership business that happens to sell merchandise. The renewal rate and the traffic that supports it are the asset. Merchandise margin is the supporting act: it is kept thin so the fee still feels obvious. A desk that opens with the price-earnings ratio has not started. The compounder question is whether members still find the fee cheaper than the alternative of shopping elsewhere.',
        'Renewal can stay high while a single region or a single category looks noisy. One soft month of big-ticket discretionary goods is not a broken club. Renewal and traffic fading together for more than a year is a broken club. The note watches the fee, the traffic, and the warehouses, in that order.',
      ],
    },
    {
      heading: 'Industry: warehouse clubs sell a subscription to low prices',
      paragraphs: [
        'The United States warehouse-club industry is a three-player structure. Costco, Sam’s Club, and BJ’s cover the format. Traditional grocery, Walmart supercenters, and hard discounters sit next to it and compete for the same stomach and the same household budget, but they do not sell the same product. The club sells a limited assortment in bulk, at a merchandise margin that would embarrass a supermarket, and charges an annual fee for the right to walk in. The fee is where the operating profit lives. The pallet is the proof that the fee is deserved.',
        'Limited SKUs are an industrial choice, not a marketing line. A few thousand items, turned fast, keep working capital low and keep the member from needing a comparison shop on every trip. Kirkland-style private label is how the club captures the brand margin it refuses to give to national brands. Gasoline and ancillary services pull visits. E-commerce is a convenience layer on top of a treasure-hunt warehouse, not a separate industry with its own profit pool. When a club starts to look like a normal retailer with a normal margin and a normal SKU count, it has left the industry that made the fee make sense.',
        'The competitive threat is not a cheaper can of tuna. It is a household that decides the fee is no longer obvious: a discounter that matches the unit price without a membership, or a club whose own renewal machinery gets lazy. International warehouses are the same model in a different wage and real-estate market. They extend the industry. They do not change its economics.',
      ],
    },
    {
      heading: 'What has to stay true inside Costco',
      paragraphs: [
        'Renewal in the United States and Canada is the cleanest number, because the model is mature there. International renewal is younger and noisier. Traffic, average ticket, and warehouse openings tell you whether the fee is being supported by habit. A higher membership fee is only a good sign if renewal holds after the increase. A fee increase that is followed by a renewal dip is the company spending the asset.',
        'Merchandise margin should stay boring. A sudden expansion in gross margin is not evidence of a better retailer. In this industry it can be evidence that the club has started to keep the pennies it used to give the member, which is how the fee stops feeling obvious. The note treats a fatter merchandise margin with suspicion until renewal and traffic say the member still agrees.',
      ],
    },
    {
      heading: 'Figure 1 is a renewal path, not last quarter’s rate',
      paragraphs: [
        'The bars are a worked path for the renewal question. They are not a quote of the last reported rate, and they are not a forecast. The shape is the point: a high, stable renewal is the industry’s profit pool made visible. A smooth line is not the same thing as a permanent line.',
        'Put traffic and new warehouses next to this figure when you do the real work. Renewal can be flattered by a mix shift toward longer-tenured members while new warehouses bring in people who do not stay. The chart on this page is only the fee. The other two legs of the stool are in the prose above, on purpose.',
      ],
      figure: true,
    },
    {
      heading: 'When the fee is no longer being earned',
      paragraphs: [
        'The falsifier is renewal and traffic fading together for more than a year, especially after a fee increase. A warehouse opening pace that outruns the member’s willingness to drive is the same fact in a different costume. One region, one category, or one quarter of discretionary weakness is not the falsifier.',
        'The note refuses a rating. The club industry can keep its structure and the multiple can still be the wrong one. This page asks you to watch the fee first. Price comes after the asset is still there.',
      ],
    },
  ],
  'meta-print': [
    {
      heading: '“They beat” is not a reading of the company',
      paragraphs: [
        'A Meta earnings note that stops at the headline has not read the company. Family of Apps produces the cash. Reality Labs is the spend that has to be explained. Buybacks can lift per-share figures without proving that the bet on hardware is working. The print is useful only after those three are separated.',
        'Advertising demand, the cost of serving it, and the loss line on Reality Labs move for different reasons. Averaging them into one operating margin is how a quarter gets mislabeled. This note keeps the ads engine and the hardware experiment on different pages of the same report.',
      ],
    },
    {
      heading: 'Industry: attention is sold to advertisers, and hardware is a different industry',
      paragraphs: [
        'Digital advertising is an oligopoly of attention. Meta and Alphabet take the majority of incremental ad dollars in most years. Amazon has built a third pool by selling ads against purchase intent on its own property. TikTok and other short-video apps compete for time, which is the raw material, not for the invoice. Connected television takes brand budgets that used to sit in linear TV. The industry’s pricing is an auction. Impressions, price per impression, and the mix of Reels versus the older feed are the three numbers that tell you whether demand is real.',
        'Meta’s apps sit in the social and short-video part of that industry. The open web, search queries, and retail search are adjacent markets with different auctions. A strong quarter for search advertising does not prove a strong quarter for social advertising, and the reverse is also true. Regulatory risk is part of the industry structure: app-store fees, tracking limits, and competition cases change the cost of distribution. They are not a side paragraph. They are a cost of staying in the auction.',
        'Reality Labs is not the ads industry. Headsets and glasses are a hardware and platform attempt, closer to a console cycle than to an auction. The ads business funds it. A shrinking loss can mean the hardware is finding users and revenue, or it can mean the company simply spent less. Those are opposite conclusions. The industry test is engagement and hardware revenue, not the accounting residual of a smaller budget.',
      ],
    },
    {
      heading: 'How to split this print',
      paragraphs: [
        'Start with Family of Apps revenue and its margin. Then split the revenue story into impressions and price, and say which one moved. Reels can grow impressions while the price per impression is still catching up to the older feed. That is a mix story, not automatically a demand story. Costs of serving video are higher than costs of serving a photo feed. Margin that expands because video got cheaper to serve is a different fact from margin that expands because the auction tightened.',
        'Then read Reality Labs as its own industry. Revenue, the loss, and whether the loss shrank because of sales or because of a cut. Capital expenditure on AI infrastructure belongs next to the ads engine, because ranking and generation are now a cost of staying in the auction. Do not bury that spend inside “opex” and then declare the quarter clean.',
      ],
    },
    {
      heading: 'Figure 1 keeps the segments from being averaged',
      paragraphs: [
        'The bars are an illustrative contrast among ads, other revenue, Reality Labs, operating cost, and free cash. They are not this quarter’s segment table. The shape is the argument: one bar produces the cash, one bar consumes it, and free cash is what is left after both. A note that shows only earnings per share has already thrown this figure away.',
        'Use the figure to stop the sentence “margins expanded.” Ask which bar moved. If the ads bar and the free-cash bar moved together, the engine had a good quarter. If only the loss bar shrank, you have learned something about a budget, not about a new industry.',
      ],
      figure: true,
    },
    {
      heading: 'What this quarter does not prove',
      paragraphs: [
        'It does not prove a decade of hardware profit. What would advance that thesis is a loss line that shrinks because engagement and hardware revenue show up, sustained over several prints, not because the budget was cut once. It also does not prove that the ads auction will clear at this price forever. A tracking or competition ruling that raises the cost of distribution, or a shift of time to a surface Meta does not own, is the industry falsifier.',
        'No target price follows from the split. The finished earnings note names which engine paid, which experiment consumed, and which fact would change that description next quarter. That is the whole assignment.',
      ],
    },
  ],
  'nvda-print': [
    {
      heading: 'One strong quarter is not a decade',
      paragraphs: [
        'Nvidia’s data-center line is the whole argument, and one strong quarter does not make it a decade. Scarcity and a cycle can print the same gross margin for a while. The question is whether the customers buying the systems can earn a return after they install them. If they cannot, the orders were a build, and builds end.',
        'Supply catching up is not a moral failure of the business. It is how a merchant chip cycle ends. Orders slipping while the scarcity premium in gross margin gives back is the falsifier. A desk that only repeats the capital-expenditure headline of the customers has not separated the supplier from the buyer’s return on capital.',
      ],
    },
    {
      heading: 'Industry: merchant GPUs sit in the middle of a stack',
      paragraphs: [
        'The accelerator industry is not “AI.” It is a stack. Design sits with Nvidia and a handful of custom programs. Manufacturing sits at TSMC, on a leading process that is capacity-constrained. High-bandwidth memory sits with a few memory makers and is often the tighter bottleneck. Packaging, power, and the data-center building are the physical constraints after the chip exists. A shortage at any one layer can look like demand for the chip. A surplus at any one layer can look like a collapse in demand for the chip. The note has to say which layer moved.',
        'The buyers are mostly a few hyperscalers and a smaller set of model labs and enterprises. That customer concentration is the industry structure. When four buyers pause, the merchant looks like it lost the market. Custom silicon is the competitive response: Broadcom and Marvell help design ASICs, and Google, Amazon, and others field their own accelerators where the workload is stable enough to justify a dedicated part. Custom silicon does not have to “beat” the merchant GPU. It only has to take the workloads that are repetitive, which is how a scarcity premium gets competed away without a price war on the hardest training runs.',
        'Gross margin is the tell. A scarcity premium is a high margin on a part the buyer cannot dual-source. A mature merchant market is a lower margin with more units. Both can produce rising revenue for a time. The industry analysis is not complete until the note says whether this print is the premium, the volume, or a mix that is about to flip.',
      ],
    },
    {
      heading: 'How to read the data-center line',
      paragraphs: [
        'Separate training systems from inference, and separate the GPU from networking and software, when the disclosure allows it. Networking can be a real franchise of its own and still be pulled through by the GPU cycle. Software and the developer lock-in are the part of the story that could outlive a hardware downcycle. They are not proven by a single gross-margin print. China export rules are a policy constraint on one geography, not a substitute for the global supply-and-demand balance.',
        'Customer return on capital is the demand side. If the buyers’ utilization and pricing of their own AI services fall while they keep ordering, the orders are a lagging indicator. If orders slip first, the cycle is already in the merchant’s number. The earnings note should say which of those two sequences it is looking at, and what the next print would have to show to confirm it.',
      ],
    },
    {
      heading: 'Figure 1 is a worked path, not the segment table',
      paragraphs: [
        'The bars are an illustrative path of the data-center mix through a build and a give-back. They are not Nvidia’s latest segment table and not a forecast. The peak and the step down are drawn so the reader can see that a cycle has a shape. A chart that only rises is a poster, not an analysis.',
        'Put gross margin and customer orders next to this path in the real work. Revenue can stay high for a year after the scarcity premium has already started to leak. The figure’s job is to keep “up a lot from three years ago” from being mistaken for “still scarce.”',
      ],
      figure: true,
    },
    {
      heading: 'The kill-condition',
      paragraphs: [
        'The story breaks if orders slip and the scarcity premium in gross margin gives back, while the buyers’ own return on the installed systems is still unproven. One of those facts is a warning. The set of them is the end of the scarcity claim. A new product generation that resets the premium is a possible reply, and it has to show up as margin and lead times, not as a keynote.',
        'The note stops there. It does not tell you to own or to sell the shares. The industry can remain the merchant that owns the hardest training runs and still be priced as if the premium never mean-reverts. That pricing argument is a different page from this one.',
      ],
    },
  ],
  'jpm-nii': [
    {
      heading: 'Do not average the quarter into “the bank beat”',
      paragraphs: [
        'JPMorgan’s quarter is two stories that should not be averaged. Net interest income is a rate and deposit story. Credit cost is a loan-book story. A headline that mixes them hides which one actually moved. Fees can cushion either story for a quarter. They do not change the test.',
        'If charge-offs rise while deposit costs stay high, the print has become a credit story wearing a rate costume. If credit stays dull and the net interest margin is the only swing factor, say that plainly. The earnings note exists to force that sentence.',
      ],
    },
    {
      heading: 'Industry: money-center banks earn a spread, then pay for credit',
      paragraphs: [
        'The United States money-center industry is a handful of firms with national deposit franchises, card books, markets businesses, and wholesale credit. JPMorgan, Bank of America, Wells Fargo, and Citigroup are the set. Regional banks are a different industry with more commercial real estate and less markets revenue. Comparing a money center to a regional on a single price-earnings ratio is how peer sets go stale. Capital rules, the Fed’s balance sheet, and the path of policy rates are the industry weather. They hit every franchise, and they do not hit every asset mix the same way.',
        'Net interest income is the spread between what the bank earns on loans and securities and what it pays for deposits and wholesale funding. Deposit beta is the industry’s competitive fact: when rates rise, how fast does the cost of deposits rise. A sticky retail deposit base is a moat. A base that reprices through brokers and wealth cash is not. Card is a separate engine inside the same holding company, with its own loss curve. Markets revenue is a third engine, episodic, and should not be capitalized as if it were net interest income.',
        'Credit cost is the other half of the industry. Consumer credit, cards, commercial loans, and office real estate do not default together. A benign charge-off line during a rate shock means the industry is still in a rate story. A rising charge-off line means the cycle has changed character. Provisioning can lead or lag the actual loss. The note has to say which one this quarter’s number is.',
      ],
    },
    {
      heading: 'Which engine moved at JPMorgan',
      paragraphs: [
        'The firm is the most complete version of the industry: a consumer franchise, a card book, an investment bank, and a deposit base that competitors treat as the standard. That completeness is why “the bank” is a bad noun. Consumer net interest, wholesale net interest, card losses, and markets fees can each explain the quarter. Pick the one that explained it, and say what the others did not do.',
        'Capital return is not the story of the quarter unless the quarter was about capital. Buybacks and the dividend are a distribution after the spread and the credit cost. A note that leads with the buyback has skipped the industry. Regulatory capital is the constraint that decides whether the distribution can continue. Mention it when it binds. Do not use it as decoration.',
      ],
    },
    {
      heading: 'Figure 1 lines up the split',
      paragraphs: [
        'The bars are a teaching layout of net interest income, fees, credit cost, expenses, and earnings. They are not this quarter’s 10-Q. The point is visual separation. If the earnings bar only “works” because the fee bar was large, say so. If it works because credit cost was small, say that instead.',
        'A rate story and a credit story produce similar earnings bars for a quarter and then diverge. The figure cannot show the divergence that has not happened yet. It can stop the reader from treating one bar as the business. That is enough for this page.',
      ],
      figure: true,
    },
    {
      heading: 'When the costume changes',
      paragraphs: [
        'The falsifier of “this is a rate story” is charge-offs that rise while deposit costs stay high, especially in card, where the loss curve is fast. The falsifier of “credit is fine so the franchise is cheap” is a net interest margin that was the only thing holding earnings up, followed by a deposit remix the bank does not control. Fees do not rescue either falsifier for more than a quarter or two.',
        'Nothing here is a rating on the stock. The industry earns a spread and then pays for credit. The note’s job is to say which of those two sent the quarter.',
      ],
    },
  ],
  'amzn-split': [
    {
      heading: 'Retail and AWS do not deserve one sentence',
      paragraphs: [
        'Amazon’s retail operation and Amazon Web Services do not belong in one sentence. Retail can look busy while AWS is the profit pool that pays for the company. Advertising is a third engine and should be named, not folded into “other.” The quarter is carried by whichever of those engines produced the incremental profit, not by the one with the loudest revenue.',
        'Capital expenditure belongs on the same page. A profit pool that must be rebuilt every year with new data centers is a different underwriting from a profit pool that throws off cash. The earnings note that celebrates operating income and ignores the spend has not finished the sentence.',
      ],
    },
    {
      heading: 'Industry: three profit pools that share a logo',
      paragraphs: [
        'United States e-commerce is a logistics industry with a storefront. Amazon, Walmart, and a long tail of Shopify merchants compete for the order. The cost structure is fulfillment, last mile, and returns. Margins are thin because the customer can see the price. Grocery and everyday essentials are a frequency business. Discretionary goods are a cycle. International retail is the same industry with worse unit economics in several countries. A strong holiday package count can coexist with no incremental profit. That is normal for this industry, and it should not be reported as a surprise.',
        'Cloud is the oligopoly described in every serious infrastructure note: Amazon, Microsoft, and Google, with high incremental margins when utilization is healthy and a capital race when a new workload, currently AI training and inference, forces a build. AWS is the profit pool. Its growth and its margin can move in opposite directions for a year if the company is spending ahead of revenue. Ads are the third industry. Retail media sells the intent of a person who is already shopping. It is closer to a toll on the storefront than to a social-media auction, and it has become large enough that burying it inside retail margin hides the real engine.',
        'The industry mistake is to value “Amazon” on retail revenue and then feel clever about the multiple. Retail revenue is the wrong denominator. Operating profit by segment, and the capital expenditure required to keep each segment’s growth, is the map. A company can lead three industries and still have only one of them paying for the equity.',
      ],
    },
    {
      heading: 'Which engine paid for this quarter',
      paragraphs: [
        'Write the quarter as three lines: retail operating income after fulfillment, AWS operating income, and advertising. Then write capital expenditure beside them, split between the logistics network and the data centers if the disclosure allows. If it does not, say that the split is unavailable rather than inventing it. North American retail and international retail are not the same line either. One can fund itself while the other consumes.',
        'The falsifier for “AWS is the business” is simple and specific. AWS growth and AWS margin compress together, for more than a single digestion quarter, while retail does not suddenly become a high-return industry. A capex cycle that earns its keep shows up later as margin. A capex cycle that does not earn its keep shows up as growth that costs more every year. The note should say which pattern the last several prints resemble.',
      ],
    },
    {
      heading: 'Figure 1 is the profit mix, with spend left visible',
      paragraphs: [
        'The bars put retail, AWS, ads, other, and capital expenditure on one picture so the loud revenue line cannot crowd out the profit line. They are illustrative. They are not the latest segment footnote. Capital expenditure is drawn as a bar on purpose, even though it is not profit, because leaving it off is how this company gets misread.',
        'If the AWS bar is doing the work, the prose should say so in plain language. If ads are the incremental surprise, say that. If retail revenue grew and retail profit did not, the figure has done its job by making that obvious. Do not let a single earnings-per-share number replace the picture.',
      ],
      figure: true,
    },
    {
      heading: 'What the note will not conclude',
      paragraphs: [
        'It will not call the company a retailer, a cloud utility, or an advertising platform as if those were interchangeable. It will not treat one peak capex year as proof that the spend never returns cash, or one margin beat as proof that the build is over. The assignment is the split, the industry each piece sits in, and the paired growth-and-margin test for AWS.',
        'There is no buy line at the end. Owner earnings are whatever is left after the engine that actually pays has funded the engines that do not. Identify that engine first.',
      ],
    },
  ],
  'msft-dcf': [
    {
      heading: 'A model is a list of choices, not a discovered price',
      paragraphs: [
        'A discounted-cash-flow page for Microsoft is a list of assumptions. Revenue growth, margin, reinvestment, the cost of capital, and the terminal growth rate each have to be written down as choices. Hiding them inside one “fair value” is how a model pretends to be a fact. Readers who want a single buy-below price will not get one here. The range is the product.',
        'The base case is not destiny. It is the set of choices the desk is willing to defend in public. A lower discount rate produces a higher number without the business having improved. That sentence belongs on the first page, before anyone looks at the figure.',
      ],
    },
    {
      heading: 'Industry assumptions that the model is secretly making',
      paragraphs: [
        'The growth rate you type in is an industry claim. Public cloud is an oligopoly of three, not a GDP-plus line item, and oligopoly growth decelerates as the base gets large. Typing last year’s Azure growth into year ten is a claim that the industry never matures. The software seat business underneath can grow with price and with headcount. Those are slower, more durable inputs, and they should not be given the cloud’s growth rate just because the company reports them in one segment.',
        'Margin is an industry claim about competition and about capital. A mature software toll can carry a very high incremental margin. A cloud business in an accelerator-and-power race cannot, not while it is building. Reinvestment is the line that makes this honest. If capital expenditure stays at a build-out level and the model still fades to a software terminal margin, the terminal value is being asked to believe two industries at once.',
        'The cost of capital is not a fact about Microsoft. It is a fact about rates, about the equity risk the desk is willing to own, and about how long the AI spend cycle lasts. Treat it as a dial. The figure on the next pages exists only to show what the dial does. Terminal growth above the long-run economy is a claim that this company outgrows the world forever. Write that claim down or do not use the number.',
      ],
    },
    {
      heading: 'What has to be on the page before the range',
      paragraphs: [
        'Five lines, each with a source that is either a filing or an explicit choice: revenue growth by year, operating margin, reinvestment as a percent of sales or as capital expenditure minus depreciation, the discount rate, and terminal growth. If any line is a plug, say it is a plug. The cash flows that result are an output. They are not evidence.',
        'Sensitivity is the work. Move the discount rate and hold the business still. Then move margin and hold the discount rate still. Then move terminal growth. A model that only publishes the base case has used the industry story as decoration. The desk should be able to point at which assumption does the most damage when it is wrong.',
      ],
    },
    {
      heading: 'Figure 1 moves only the discount rate',
      paragraphs: [
        'The bars show a value index falling as the discount rate rises, with the business held constant. They are not a fair-value table and not a quote of the stock. The shape is the lesson. A lower rate manufactures a higher number. Nothing in the industry got better between the left bar and the right bar.',
        'Do not read the tallest bar as the bull case. The bull case would be a better business: higher durable growth, or a margin that survives the capital race. This figure refuses to smuggle that improvement in through the discount rate. If you want the bull case, write a second page and change the operating assumptions on purpose.',
      ],
      figure: true,
    },
    {
      heading: 'When the skeleton breaks',
      paragraphs: [
        'The model breaks if capital expenditure stays high and growth does not arrive to use it. It also breaks if the terminal margin is a software margin while the company is still a builder of data centers. Say that before anyone treats the base case as a destination. A range that does not include this break is a sales document.',
        'No rating follows. The honest product of the page is the range, the assumption that moves it most, and the industry fact that would retire the base case. A single fair value is the thing this note is built not to print.',
      ],
    },
  ],
  'googl-sens': [
    {
      heading: 'Is the spend defending the cash machine, or building a second one',
      paragraphs: [
        'Alphabet’s valuation fight is whether AI spending defends the search cash machine or tries to become a second one. Those are different uses of capital, and a single multiple cannot tell them apart. Defense of search can be a rational cost of keeping the toll. A second machine has to earn its own return, on a schedule, against cloud incumbents who already have the customers.',
        'The low, base, and high cases people want are usually margin stories in disguise. A higher margin case that spends the cash is not automatically the better case. If capital expenditure rises while search margin falls, the cheerful case is the one that breaks.',
      ],
    },
    {
      heading: 'Industry: search is the toll, cloud is a third-place race, video is a third auction',
      paragraphs: [
        'Search advertising is a toll on intent. The query is the product, the auction sets the price, and distribution is the moat people forget: the default on the phone, the browser, and the desktop. Apple’s distribution deal and Android are industry structure, not footnotes. A change in the default is a change in the volume of queries, which is a change in the toll. YouTube is a different auction, closer to social video and connected television, with a different cost of content. It should not be modeled as “more search.”',
        'Cloud is a third-place position in an oligopoly. It can be a real business and still earn a lower return than the leader for a long time, because scale in utilization and in the sales force compounds. AI capital expenditure cuts across all three. Some of it defends query quality and the ad auction. Some of it is a bid to make cloud the place models run. Some of it is experiment. The industry analysis fails if those three uses are one line called “AI investment.”',
        'Regulation is part of the industry. Remedies that touch distribution, the store, or the auction change the toll without changing the quality of the product. A sensitivity that moves only the multiple, and never the query volume or the take, has not modeled the industry the company is actually in.',
      ],
    },
    {
      heading: 'Three cases, three different industries',
      paragraphs: [
        'Write the low case as a search margin that gives something back, plus capital expenditure that stays high. Write the base case as a search toll that holds, a cloud business that grows without being asked to carry the valuation, and spend that is mostly defense. Write the high case as defense that works and a second machine that earns a visible margin. Do not let the high case be “the multiple goes up.”',
        'Free cash sits beside the cases so a higher accounting margin that is fully spent is visible as a worse owner-earnings outcome. The line you would need to see change, before the story changes, should be named: search margin, query volume, or the return on the new spend. Pick one as the hinge.',
      ],
    },
    {
      heading: 'Figure 1 is the cases, not a target',
      paragraphs: [
        'The bars are an illustrative index for a low, base, and high case, with capital expenditure and free cash left on the same picture. They are not a price target and not today’s market. The useful comparison is high versus free cash. If the cheerful case does not throw off cash, it is a story about spending.',
        'The figure is inside the note so the cases stay attached to the industry pages above. A sensitivity torn out of the document and pasted into a headline is how “base case” becomes a fake fact. Leave the bars in their page.',
      ],
      figure: true,
    },
    {
      heading: 'No target price',
      paragraphs: [
        'The work is to keep the search margin, the spend, and the residual cash in separate lines. The story changes when the hinge line changes, not when the stock does. A remedy that cuts distribution is a volume event. A cloud price war is a margin event. An AI build that never shows a return is a cash event. They are not one multiple.',
        'This note does not attach a target. The range is the deliverable, and the industry reason for each end of the range has to be readable without the spreadsheet.',
      ],
    },
  ],
  'v-fcf': [
    {
      heading: 'Volume and the toll are different numbers',
      paragraphs: [
        'Visa is a volume and take-rate business. Free cash follows if incentives and client costs do not eat the toll. A narrative multiple that ignores the take rate is a story about a logo. Volume up and take rate down is a different company from volume up and take rate flat. Incentives, client wins, and regulation all show up in that second number.',
        'Two years in which incentives and rules compress the take rate is the falsifier, even if payment volume still prints a pleasant headline. The note reads volume and the toll separately before it talks about cash.',
      ],
    },
    {
      heading: 'Industry: a four-party rail, with the toll under political review',
      paragraphs: [
        'Visa and Mastercard run four-party networks. The cardholder’s bank issues. The merchant’s bank acquires. The network sits in the middle, moves the message, and takes a small toll on the volume. American Express is a different industry structure: it issues the credit and keeps a fatter merchant discount. PayPal and account-to-account schemes are different rails again. A peer table that puts all of them on one take-rate line has already mixed three businesses.',
        'The volume grows with nominal spending, with the shift from cash, and with cross-border travel and e-commerce. Those are real tailwinds and they are not the same thing as pricing power. The take rate is what is left after client incentives. Large issuers and large merchants negotiate. A win that adds volume and gives back incentives can leave free cash flat. That is the central industry fact, and it is boring, which is why notes skip it.',
        'Regulation is a structural competitor. Interchange caps, in the United States on debit and in Europe more broadly, show that the toll is a political object. The network’s own take is not interchange, but remedies and routing rules can still push volume onto cheaper paths or force incentives up. Account-to-account payment in some countries is the industry experiment that tries to go around the rail. It has taken share in specific use cases. It has not retired the global card network. The note should say which of those sentences the evidence supports, and not treat a local app as the end of the toll.',
      ],
    },
    {
      heading: 'Free cash is the toll after incentives',
      paragraphs: [
        'Start from payments volume. Then the service fee and the incentives that offset it. Then operating expense, which should grow slower than volume if the network economics are real. Capital expenditure is modest relative to a bank or a cloud company. That modesty is a feature of the industry. A sudden need for heavy reinvestment would be a change in the industry, not a footnote.',
        'Cross-border yield is the mix shift that flatters the average take. A domestic debit boom and a cross-border boom are different companies. Say which one produced the quarter. Currency moves the reported number without changing the rail. Pull it out before declaring a trend in the toll.',
      ],
    },
    {
      heading: 'Figure 1 is a free-cash path, not a forecast',
      paragraphs: [
        'The bars are a worked example of free cash over several years. They are not a forecast you should trade and not the company’s guidance. The path is drawn as a grind, not a spike, because that is what a toll looks like when volume compounds and the take holds.',
        'If you redraw this with a falling take rate, the path flattens even while volume rises. That redraw is the actual analysis. This figure is the control case: cash that follows volume because the toll was left alone. The prose is what tells you whether the control case still applies.',
      ],
      figure: true,
    },
    {
      heading: 'What compresses the take',
      paragraphs: [
        'The falsifier is two years of incentives and rules compressing the net take, not one quarter of mix. A routing mandate, a large merchant concession, or a structural shift of a use case onto a cheaper rail would count. Volume growth by itself does not rebut that evidence. It can hide it.',
        'The note does not name a multiple. It asks you to underwrite the toll. The industry can remain a duopoly of networks and the price of the shares can still assume a take rate the politics will not leave in place.',
      ],
    },
  ],
  'unh-margin': [
    {
      heading: 'The premium dollar is a business only if the cost ratio holds',
      paragraphs: [
        'UnitedHealth is not cheap or expensive because a multiple moved. The medical cost ratio decides whether the premium dollar is still a business. A low price on a rising cost ratio can be a value trap wearing a healthcare label. The trend that matters is a step-up that stays up, not one noisy quarter.',
        'Utilization, the pricing of the premium, and the mix of members all feed that ratio. If the ratio steps up and the company cannot reprice, the earnings power used in any valuation is the wrong one. This note is about that repricing test.',
      ],
    },
    {
      heading: 'Industry: managed care prices a year’s medical trend in advance',
      paragraphs: [
        'United States managed care is a concentrated industry. UnitedHealth, Elevance, CVS/Aetna, The Cigna Group, and Humana cover most commercial and government lives that sit in a risk-bearing plan. Employers, Medicare, and Medicaid are different customers with different rules. Medicare Advantage is a bid against a government benchmark. Commercial risk is a bid against an employer’s willingness to pay. Medicaid is a state contract. Mixing the three medical cost ratios into one number is how the industry gets misread.',
        'The product is a promise to pay for care, priced before the care arrives. The medical cost ratio is claims over premium. The industry earns a spread if it priced the trend correctly and if utilization comes in near the forecast. After a period of suppressed utilization, a catch-up year is an industry event, not a one-company scandal. Outpatient procedures, physician visits, and pharmacy each have their own trend. A ratio that steps up because of one of those, and then gets repriced at the next renewal, is the ordinary machinery. A ratio that steps up and cannot be repriced, because of politics or competition, is a broken spread.',
        'Optum is adjacent but not the same industry. Care delivery, pharmacy benefit management, and analytics sell services to the system, including to rival insurers. That mix can stabilize earnings and can also hide a worsening insurance spread inside a conglomerate margin. Regulation of pharmacy benefit managers and of Medicare Advantage rates is part of the industry structure. A valuation that treats the services margin as if it were the insurance spread is using the wrong profit pool.',
      ],
    },
    {
      heading: 'What UnitedHealth has to show',
      paragraphs: [
        'Separate the insurance medical cost ratio from the services margin. Inside insurance, separate Medicare Advantage, commercial, and Medicaid if the disclosure allows it. A blended ratio that “only” moved eighty basis points can be a crisis in one book and nothing in the others. Pricing actions for the next plan year are the evidence of repricing. They lag the utilization by design. A note written the week of the print that ignores the lag will call a normal cycle a permanent impairment, or the reverse.',
        'Membership growth that comes from buying a worse book is not growth in earnings power. The cost ratio of the acquired lives is the fact. Capital deployed into clinics and into the benefit manager has to earn a return of its own. Do not let that investment narrative excuse an insurance spread that no longer clears.',
      ],
    },
    {
      heading: 'Figure 1 is a cost-ratio path',
      paragraphs: [
        'The bars are a worked medical cost ratio over several years, not the last reported quarter and not a forecast. A gentle rise is drawn so the page has something to argue with. The level is illustrative. The question is whether a step-up gives back after repricing.',
        'Read the figure with the renewal calendar in mind. A higher bar in one year is not the falsifier. A higher bar that is still there after the company has had a pricing season is the falsifier. The chart cannot show the pricing season. The industry page above is what tells you how long you have to wait before the bar means something.',
      ],
      figure: true,
    },
    {
      heading: 'The falsifier is a ratio that does not give back',
      paragraphs: [
        'If the medical cost ratio steps up and the company cannot reprice, the earnings power in any valuation model is stale. Politics that cap Medicare Advantage rates while utilization stays high are the industry version of that sentence. One noisy quarter, a flu season, or a reserve that swings are not the sentence.',
        'There is no buy or sell at the end. The premium dollar is either still a business or it is not. Settle that before anyone talks about the multiple.',
      ],
    },
  ],
  'mega-peers': [
    {
      heading: 'A peer table is useless until it says why the multiples differ',
      paragraphs: [
        'Apple, Microsoft, Alphabet, Amazon, and Nvidia are not one industry that happens to be large. A table of their earnings multiples is only useful if it says why the numbers differ. Growth, margin, and how cyclical the profit is are the usual reasons. Averaging five logos into one “mega-cap” multiple hides the dispersion that was the reason to build the table.',
        'Some of these businesses are priced closer to a toll road. One of them is still priced as a cycle in compute. If the profit engines are not comparable, the peer set is the thing that fails, not the arithmetic. Name the name that does not belong before you talk about a premium or a discount.',
      ],
    },
    {
      heading: 'Industry map: five profit pools wearing one index label',
      paragraphs: [
        'Apple’s pool is a premium device plus a toll on the installed base. Microsoft’s is a software renewal plus a cloud oligopoly seat, with an open question about how much AI spend the renewal can absorb. Alphabet’s is a toll on search intent, a video auction, and a third-place cloud. Amazon’s is a logistics retail business, a cloud leader, and a retail-media toll. Nvidia’s is a merchant accelerator cycle sitting on a constrained manufacturing stack. These are five industries. The index committee put them in one sleeve because they are big, not because a customer of one is a customer of the others.',
        'Multiples gap for industrial reasons. A network or a software renewal with modest reinvestment supports a higher cash multiple than a business that must rebuild its plant every generation. A cycle that is currently scarce supports a higher earnings multiple than a cycle the market believes is about to glut, and the reverse when the glut arrives. Comparing Nvidia’s multiple to Apple’s, without saying “scarce merchant silicon versus installed-base toll,” is not a comparable-company analysis. It is a sort of the column.',
        'The peer set fails when you need it for a relative value and the industries have diverged. If four of the five are toll roads having an ordinary year and one is a compute cycle having a down year, the average multiple is a number with no customer attached. Throw the name out. Replace it with a company in the same profit pool, even if that company is smaller and less famous.',
      ],
    },
    {
      heading: 'What drives each gap',
      paragraphs: [
        'For each name, write one sentence of the form: the multiple is higher or lower because the profit is more or less durable, and the reinvestment is lighter or heavier. Apple against Microsoft is a debate about installed-base services versus cloud-plus-seats. Microsoft against Amazon is a debate about software margin versus retail drag on a cloud. Alphabet against both is a debate about search durability and the AI spend. Nvidia against all four is a debate about whether this year’s scarcity premium belongs in a ten-year multiple at all.',
        'Do not “solve” the gap with a growth adjustment you cannot explain in the industry. A PEG ratio that makes them look equal has usually divided a cyclical peak by a cyclical growth rate. Say so if that is what the spreadsheet did.',
      ],
    },
    {
      heading: 'Figure 1 is a placeholder multiple, not the tape',
      paragraphs: [
        'The bars are placeholder earnings multiples so the layout of a comps page can be read. They are not today’s market. The spread is drawn wide on purpose. If your real table has a narrower spread, the industries may have been priced as one sleeve, which is itself a finding, not a reason to trust the sleeve.',
        'The figure does not rank the names as buys. A lower bar is not cheaper until the industry page says the profit pool is the same. Leave the ranking off the chart. Put the reason for each gap in the paragraph above it.',
      ],
      figure: true,
    },
    {
      heading: 'What throws a name out of the set',
      paragraphs: [
        'Throw out the name whose profit is a different kind of thing. A merchant hardware cycle does not belong in a toll-road set once the scarcity premium is the whole argument. A retailer does not belong in a software set once retail, rather than cloud, is driving the incremental profit. The falsifier of the peer set is that divergence, followed by a table that still pretends they are one company.',
        'The finished note names the driver of each gap and the fact that would throw a name out. It does not produce a basket rating. Five industries do not average into one idea.',
      ],
    },
  ],
  'nvda-avgo': [
    {
      heading: 'The similarity expires after the capex headline',
      paragraphs: [
        'Nvidia and Broadcom both sit on AI spending, and that is where the similarity starts to expire. One is a merchant GPU cycle. The other designs custom silicon, sells networking, and carries a broader infrastructure and software book. Pasting one earnings paragraph onto the other is the mistake. A single capex headline can lift both stories in the same week and still be a different earnings path twelve months later.',
        'Customers, lead times, and what is actually scarce are not the same list. The falsifier of the pair trade, or of the pair comp, is treating that headline as if it were one business.',
      ],
    },
    {
      heading: 'Industry: merchant parts versus custom parts',
      paragraphs: [
        'The merchant GPU is a catalog product sold to many buyers, with a software stack that makes the catalog sticky. Scarcity shows up as lead times and as gross margin. The cycle turns when the catalog can be had and the margin gives back. Custom silicon is a design service plus a part built for one buyer’s workload. Broadcom’s ASIC franchise is that business: the customer pays for a chip that will not be on a competitor’s shelf. The scarcity is engineering capacity and the manufacturing slot, not a public price list. A custom program can be fully booked while the merchant market is already cutting price, and the reverse.',
        'Networking is a third industry that Broadcom is in and that Nvidia has entered. Switching and connectivity are sold into the same data centers, but the replacement cycle and the competitive set are not the GPU’s. Software and the VMware franchise are a fourth industry, a renewal book, which has no analog in a merchant chip cycle. Putting a renewal book and a GPU cycle on one growth chart, and calling the gap “AI exposure,” deletes the industry that makes the cash flows different.',
        'The buyers overlap and are not identical. Hyperscalers buy merchant systems and also commission custom parts, sometimes from the same budget. A pause in one budget line is not a pause in the other. The comp only holds in the week everyone is raising capital expenditure. It fails in the year the buyers decide which layer they want to own.',
      ],
    },
    {
      heading: 'What the comp is allowed to say',
      paragraphs: [
        'It is allowed to say both companies sell into the same data-center build. It is allowed to say the build can slow. It is not allowed to say they have the same incremental margin, the same customer concentration, or the same residual value if the build slows. Write those three differences as rows, not as adjectives.',
        'A growth gap that favors the merchant can be the scarcity premium. A growth gap that favors the custom-and-software mix can be durability. Neither gap is a ranking until you say which industry you are trying to own. If you cannot say, you do not have a comp. You have two stories that happened to rise together.',
      ],
    },
    {
      heading: 'Figure 1 contrasts a growth index',
      paragraphs: [
        'The bars are an illustration of the gap, not a forecast and not a recommendation. Nvidia, Broadcom, a generic peer, and a soft-versus-hard split are there so the eye cannot collapse them into one AI bar. The levels are made up. The separation is the point.',
        'Redraw the figure with margins, not growth, and the ranking can flip. That is why this page is not the last page. A comps note that ends on the growth chart has done the easy half of the industry work.',
      ],
      figure: true,
    },
    {
      heading: 'The note ends when the businesses are separated',
      paragraphs: [
        'It does not end with a preferred share. The kill-condition for using them as peers is a year in which one book is a renewal and the other is a glut, after which the old “AI pair” is a habit. Lead times, gross margin, and whether the customer can dual-source the part are the facts that would show the split.',
        'Research stops at the separation. Which ticker someone should hold is a portfolio decision this page is not making.',
      ],
    },
  ],
  banks: [
    {
      heading: 'A shared industry is not a shared credit book',
      paragraphs: [
        'JPMorgan, Bank of America, and Wells Fargo share an industry and not a loan book. A peer page that shows only a price-earnings ratio has refused the two numbers that matter: the return on equity, and what it costs in credit to produce it. One name can carry a cleaner card and consumer book while another is still digesting a different cycle.',
        'Averaging them after the credit costs diverge is how a peer set goes stale. The falsifier is that divergence, followed by a table that still pretends they are one bank.',
      ],
    },
    {
      heading: 'Industry: national deposit franchises with different side bets',
      paragraphs: [
        'Money-center banking in the United States is a spread business constrained by capital rules. Deposits are the raw material. The firms that gather sticky retail and commercial deposits fund loans and securities at a cost competitors with wholesale funding cannot match. Interest rates are the weather. Deposit beta is the competition. When cash pays something, the franchise has to decide how much of the rate to pass through. That decision, made differently at each firm, is why net interest margins stop being comparable even inside one industry.',
        'The side bets are the reason the peer set breaks. A large card book has a fast loss curve and a fee stream. A markets business has episodic revenue that should not be capitalized like spread income. A mortgage servicing book, a wealth franchise, and a commercial real-estate book each bring a different cycle. Wells Fargo’s constraint has included a regulatory asset cap and the long digestion of a retail scandal. Bank of America’s deposit base and consumer book are the story, with markets secondary. JPMorgan runs the full set of side bets at a scale the others do not. Citigroup is in the industry and often does not belong in the tight peer set, because its franchise is more international and more wholesale.',
        'Capital is the industry’s governor. Stress-test buffers decide how much of the return can be paid out. Two banks with the same return on equity and different payout constraints are not the same stock, even when the credit books rhyme. A comps page that stops at earnings has ignored the governor.',
      ],
    },
    {
      heading: 'The rows the table actually needs',
      paragraphs: [
        'Return on tangible equity. Net interest margin and deposit beta. Charge-offs, split at least into consumer and wholesale. The capital ratio that binds. Payout. Then, in a sentence each, the side bet that makes this name different. If the table cannot hold those rows, do not publish the price-earnings comparison. It will be read as a ranking, and it is not one.',
        'A credit divergence is the moment to shrink the set. If one firm’s card losses are rising and another’s commercial book is quiet, they are in the same weather and not in the same storm. Keep them on the page only with that sentence attached. Drop the average.',
      ],
    },
    {
      heading: 'Figure 1 is a worked return spread',
      paragraphs: [
        'The bars are an illustrative return on equity for JPMorgan, Bank of America, Wells Fargo, Citigroup, and a super-regional, so the set and its edge are visible. They are not this quarter’s reported returns. The spread is the teaching point. A tight cluster would mean the industry is being priced off one factor. A wide cluster means the side bets are already in the numbers.',
        'Do not convert the tallest bar into a buy. The tall bar may be a markets year, or a credit year that has not arrived. The figure is the opening of the comps page, not the conclusion. The conclusion is the row that explains the bar.',
      ],
      figure: true,
    },
    {
      heading: 'When the peer set is a habit',
      paragraphs: [
        'The set goes stale when credit costs diverge and the table still has one column called “money-center P/E.” It also goes stale when one firm’s regulatory constraint, rather than its franchise, is the reason the return is depressed. Say which of those is happening, or say you cannot tell yet.',
        'No name is recommended. The industry earns a spread and pays for credit under a capital rule. The comp is only as good as those three rows.',
      ],
    },
  ],
  payments: [
    {
      heading: 'Same rail, not the same toll',
      paragraphs: [
        'Visa and Mastercard are both networks, which is why they are peers, and incentives plus mix are why they are not the same toll. American Express carries the credit and keeps a different merchant discount. PayPal is not the same rail. A comps page has to keep those distinctions in the rows or it is a logo page.',
        'Volume can rise at both networks while the net take rate does not. Client incentives and regulation show up there. The falsifier is a rule or a pricing concession that hits one rail much harder, after which the old peer multiple is a habit.',
      ],
    },
    {
      heading: 'Industry: two networks, one closed loop, and a wallet',
      paragraphs: [
        'The four-party industry has two at-scale networks. Merchants and issuers want both, because routing and bargaining require a second bid. That dual-sourcing is why Visa and Mastercard can be peers for a long time: neither can become the only rail without a political response, and neither is about to disappear. Their differences are mix and incentives. Cross-border yield, debit versus credit, and the particular large clients who are being paid to stay are enough to make the net takes diverge by a little every year. A little, compounded, is the whole comps argument.',
        'American Express is a closed loop. It earns a merchant discount because it brings the cardholder, and it takes credit risk the networks do not take. In a recession the credit shows up. In a boom the discount looks like a better toll. Neither reading makes it a third Visa. PayPal and other wallets sit on top of rails, or beside them, and take a fee for checkout and for a stored balance. Their volume is not card volume. Their take is not a network assessment. Putting them in the peer set without a row that says “different rail” is how the multiple gets laundered.',
        'Regulation hits the industry as a system and then hits the firms unevenly. A debit routing rule can matter more to the network with more debit. A cross-border tax or a local scheme can matter more to the network with more travel yield. The comp stays valid only while those shocks are shared. The moment they are not, the page has to split.',
      ],
    },
    {
      heading: 'The rows that decide if they are still peers',
      paragraphs: [
        'Volume growth. Net take after incentives. Cross-border mix. Client-incentive growth versus volume growth. Those four, for Visa and for Mastercard, are the peer table. American Express adds a credit-loss row and a merchant-discount row, and then sits to the side. PayPal adds a take-rate row on a different denominator, and then sits further to the side. If the first four rows still rhyme, the two networks are peers. If incentives at one of them are eating the take, they are peers in name only.',
        'Do not settle the page with a multiple. The multiple is what you are trying to explain. A higher multiple on a lower net take is a claim about durability or about mix. Write the claim. If you cannot, the table is unfinished.',
      ],
    },
    {
      heading: 'Figure 1 is a worked net-take comparison',
      paragraphs: [
        'The bars are an illustrative net take for Visa, Mastercard, American Express, PayPal, and a residual “other.” They are not a live fee schedule. The gap between the two networks is drawn small. The gap between the networks and the other models is drawn large. That is the industry, reduced to one picture.',
        'A reader who concludes “own the tallest bar” has misread the axis. American Express can post a fatter yield because it is in a different business, with credit attached. The figure’s job is to stop that misreading. The prose tells you which gaps are structural.',
      ],
      figure: true,
    },
    {
      heading: 'What ends the peer relationship',
      paragraphs: [
        'A rule or a concession that hits one network’s debit, or one network’s cross-border book, much harder than the other’s, ends the lazy comp. So does an incentive war that only one of them is paying. Until then they are peers with a mix difference, and the mix difference is the work.',
        'The note does not pick a winner. Structural differences are the deliverable. A preferred ticker is not.',
      ],
    },
  ],
  'buffett-news': [
    {
      heading: 'A short list, and then a blank',
      paragraphs: [
        'Berkshire’s December 1, 2026 release establishes a short list and no more. Warren Buffett, Chairman Emeritus, died that day at 96. The company said the death was peaceful. Howard Buffett spoke as Chairman. Greg Abel is Chief Executive Officer. The next annual meeting is where they will honor him. The September 2026 retirement as Chairman was already part of the public record the son pointed back to.',
        'What the release does not establish has to stay blank. There is no cause, no place, and no order about the equity book, the repurchase policy, or a dividend. A chart that treats death, age, and the chief executive as known, and cause and the book as unknown, is only a way to see that split. It is not a forecast of the stock.',
      ],
    },
    {
      heading: 'Industry context so the news has somewhere to land',
      paragraphs: [
        'The news is about a person. The company is a set of industries, and the note is incomplete if it never names them. Property-and-casualty insurance produces float. The combined ratio and the cost of catastrophes are the industry cycle, and they do not reset because a chairman died. BNSF is a western railroad whose volumes follow freight, not the equity desk. The energy businesses are regulated utilities whose allowed returns are set by commissions. Manufacturing and retail subsidiaries were already run by their own managers.',
        'The equity portfolio and the cash pile are capital allocation sitting on top of those industries. They are the part of the firm a news cycle will talk about first, because the holdings are famous. They are also the part the release did not instruct. Apple, as a holding, is an investment. It is not an operating segment, and a move in that stock on this news is not a change in Berkshire’s railroad or its float. Keeping the holding and the operating industry in separate sentences is the whole discipline of the page.',
        'Succession risk is an industry fact for any controlled conglomerate, and it had already been addressed in public before this release: the chief executive was in place, and the chairmanship had changed in September 2026. The remaining question is not “who walks in tomorrow.” It is whether capital return and the autonomy of the operating companies stay on the published path. That question is answered by later filings, not by the tone of the obituary.',
      ],
    },
    {
      heading: 'Known, unknown, and the tape',
      paragraphs: [
        'Known: the death, the age, the description “peaceful,” the chairman, the chief executive, the plan to honor him at the annual meeting, the prior retirement. Unknown: cause, location, any instruction to sell or keep the book, any change to buybacks, any special dividend. A paragraph that mixes these lists is doing the news cycle’s work for it.',
        'The tape can gap, rally, or do nothing. None of those outcomes updates the unknown list. A research page that changes its mind because the stock moved has confused price with a filing. Wait for the 10-Q, the annual letter, and any subsequent release that actually speaks about capital.',
      ],
    },
    {
      heading: 'Figure 1 is the split between known and unknown',
      paragraphs: [
        'The bars score the release, not the company. Death, age, and the identity of the chief executive sit at the top because the document established them. Cause and the equity book sit near the floor because the document did not. The scale is pedagogical. It is not a probability and not a price.',
        'If a later document fills a blank, redraw the bar. Until then the short bars are the point of the figure. A news note that cannot bear to leave a bar short will invent a cause or a portfolio trade. This page would rather look unfinished than look certain.',
      ],
      figure: true,
    },
    {
      heading: 'Two kill-conditions for the next note',
      paragraphs: [
        'A real change in capital return — a dividend, a new repurchase rule, a stated plan for the book — retires “nothing changes.” Operating earnings and float that were already independent of a daily signature retire “the franchise died with him.” Both kill-conditions are observable. Neither is observable from the December 1 release alone, which is why this note stops.',
        'No buy and no sell. The industries still have to be read from the filings. The release established a death and a succession that was largely already in place. It did not establish a new company.',
      ],
    },
  ],
  'fed-path': [
    {
      heading: 'A path is a scenario, not a fact already delivered',
      paragraphs: [
        'The soft-landing story and the path of the policy rate are being argued as if the next several cuts were already a fact. They are a scenario. Inflation that does not cool, or a labor market that does not loosen, is what makes “cuts are permanent” look wrong. The market can price a path for a long time before the committee delivers it, and it can price the opposite the month the data refuse.',
        'A high case and a low case belong on the same figure as the path people are debating. Otherwise the note smuggles one scenario in as the baseline. Nothing in the path is a position.',
      ],
    },
    {
      heading: 'Industry: the policy rate is the price of a system, not a stock',
      paragraphs: [
        'The Federal Reserve sets an administered rate that anchors the short end. The rest of the system reprices around it: Treasury bills, the mortgage rate, bank deposit costs, the discount rate inside every cash-flow model, and the dollar cost of hedging. Calling this “the Fed trade” as if it were one equity sector hides the transmission. Banks feel it in deposit beta and in net interest income. Housing feels it in the mortgage rate and in transaction volume, with a lag. Long-duration equities feel it in the discount rate, immediately, and in their fundamentals only if their customers also slow down.',
        'Inflation is not one industry either. Goods can be in surplus while shelter and services are still tight. The labor market is the input to services inflation. A soft landing is a claim that unemployment can rise a little, vacancies can fall, and services inflation can cool without a recession that hits credit. That claim has been true in some cycles and false in others. The note should say which data would make this cycle the false one: a reacceleration in services prices, or a labor market that loosens so fast that credit, not inflation, becomes the story.',
        'The committee’s own dots and the futures path are two different objects. One is a survey of officials. The other is a market price with a risk premium in it. Treating the futures path as a promise is the error this page is written to catch. Cuts that are “priced” can be unpriced without anyone having been incompetent. The scenario changed.',
      ],
    },
    {
      heading: 'What would make the permanent-cut story wrong',
      paragraphs: [
        'Write the conditions in advance. Inflation, specifically the services and shelter pieces, stops cooling. Or the labor market re-tightens after a brief loosening. Or credit stress arrives first and the path becomes a response to breakage rather than a glide. Each of those is a different industry outcome: a longer restriction, a second wind of demand, or a credit cycle. They do not belong under one headline called “the Fed.”',
        'Name the assets that are silently underwriting the glide. A bank note that needs the cuts to save deposit costs, a housing note that needs the mortgage rate, and a long-duration growth note that needs the discount rate are three notes. If this news page is being used to justify all three, say so. The path is not a universal solvent.',
      ],
    },
    {
      heading: 'Figure 1 is the argument, not a vote',
      paragraphs: [
        'The bars sketch a path from now through a year ahead, with a high case and a low case on the same axis. They are not a committee vote and not a trade. The labels exist so a single downward line cannot impersonate a fact. The high bar is there to be uncomfortable.',
        'If the data refuse the landing, the figure is already wrong and should be redrawn. That is a success of the page, not a failure. A chart that cannot be falsified by next month’s inflation print was never an analysis.',
      ],
      figure: true,
    },
    {
      heading: 'The honest sentence',
      paragraphs: [
        'The market is pricing a path. The path has not been delivered. The falsifier is the data that refuse the landing, and those data are public, on a calendar. Until they arrive, “cuts are permanent” is a scenario wearing the costume of a fact.',
        'This page takes no position in rates, in banks, or in duration. It separates the administered rate, the transmission, and the scenario. That is the research. The trade is someone else’s page.',
      ],
    },
  ],
  'ai-capex': [
    {
      heading: 'Spending is not a return',
      paragraphs: [
        'AI capital spending is not a return. Chips, power, cloud capacity, and applications are different places the dollar can stop. The only question that survives a headline is who still earns a return after the systems are installed. A build that continues while utilization and pricing both fall is the hangover. Scarcity language can outlive the scarcity.',
        'This is a cycle note about other people’s capital expenditure. It does not pick the supplier, the utility, or the application. It asks which of them would still look acceptable if the return stays thin.',
      ],
    },
    {
      heading: 'Industry: a stack, and only some layers keep the dollar',
      paragraphs: [
        'The stack runs from the foundry and the memory makers, through the merchant accelerator and the custom ASIC, through networking, into the powered shell of a data center, up into the cloud that rents the cluster, and finally into the application that charges a user. Each layer has its own competitive structure. Leading-edge manufacturing is a near-monopoly with a multi-year capacity plan. High-bandwidth memory is an oligopoly that can glut. Merchant accelerators are a scarcity story until custom parts and a second source arrive. Power is a local utility problem: interconnection queues, gas turbines, nuclear uprates, and the price of a watt are the constraint once the chips exist. Data-center landlords earn a rent on the shell and the power contract. The cloud earns a spread on utilization. The application earns a spread on whether anyone pays for the feature.',
        'A dollar of hyperscaler capital expenditure is not a dollar of revenue for every layer. It is a dollar that enters the stack and is competed for. When four buyers are racing, every layer looks like it has pricing power. When the buyers pause, the layer with a take-or-pay contract keeps the dollar and the layer with a spot price gives it back. The industry analysis is the assignment of who holds the contract. “AI exposure” is not an assignment.',
        'The return that matters is the buyer’s, not the supplier’s margin. If the cloud cannot charge for inference at a price that covers power, depreciation, and the accelerator, the next year’s orders shrink even while this year’s supplier margin still looks magnificent. Utilization and price at the top of the stack are the leading indicators. Supplier commentary is the lagging one. A hangover note that only quotes the chip company’s backlog has looked at the wrong end.',
      ],
    },
    {
      heading: 'Who could still earn it',
      paragraphs: [
        'A layer earns the return if it was scarce for a structural reason and the contract lasts longer than the hype. Power with a permitted interconnection can be that layer. A foundry slot on a leading process can be that layer. A landlord who pre-leased the shell at a fixed power price can be that layer. A merchant chip at a scarcity premium is the layer most exposed to mean reversion, precisely because the premium is large and the customers are few and sophisticated. An application that does not retain users is not a layer. It is a cost.',
        'Write the test before the preference. Utilization of the clusters, the price per token or per seat, and the renewal of the capacity contracts. If all three hold, the build is being earned. If spend holds and the three do not, the industry is in the part of the cycle where headlines still say investment and the return has already left.',
      ],
    },
    {
      heading: 'Figure 1 puts a thin return next to a thick spend',
      paragraphs: [
        'The bars split an illustrative spend index across chips, power, cloud, and applications, and leave a thin return bar beside them. They are not a market forecast. The gap is the point. A note that draws only the spend, and calls it the opportunity, has cropped out the only bar that matters.',
        'The return bar is thin on purpose, as a worked example of a hangover, not as a claim that every layer’s return is thin today. Move the bar up only when utilization and price say so. Until then the figure is a warning against reading the tall chip bar as an owner’s return.',
      ],
      figure: true,
    },
    {
      heading: 'What this note refuses to pick',
      paragraphs: [
        'It does not pick a ticker in chips, utilities, real estate, or software. The stack is the subject. The falsifier of the scarcity story is a build that continues while utilization and pricing fall. The falsifier of the hangover story is a set of contracts, at a named layer, that keep earning after the headlines cool.',
        'Other people’s capital expenditure is not your cash flow until a layer’s return is identified. This page identifies the test. It stops before the recommendation.',
      ],
    },
  ],
  'oil-shock': [
    {
      heading: 'A one-day move is not a supply curve',
      paragraphs: [
        'Geopolitics can spike a barrel and still leave spare capacity and inventories able to fade the move within two weeks. The research question is what you would need to see next, not what the headline felt like on the morning it printed. A lasting supply shock removes barrels the market cannot replace. A spike borrows barrels from inventory and from fear, and then gives them back.',
        'Price targets do not decide which of those you are looking at. Two weeks of inventories, spare capacity, and the physical ability to ship do.',
      ],
    },
    {
      heading: 'Industry: spare capacity, shale, stocks, and the chokepoint',
      paragraphs: [
        'The crude market is a physical system with a financial skin. Spare capacity is concentrated, above all in Saudi Arabia and the rest of the Gulf producers who can open a valve without drilling a well. If that spare is real and usable, a disruption elsewhere is a spike. If that spare is already running, or cannot be shipped through the relevant waterway, the disruption is a shortage. OPEC+ policy is the decision about whether the spare is offered. It is not itself a barrel.',
        'United States shale is the medium-term response, not the two-week response. Rigs, completion crews, and decline rates mean new barrels arrive on a lag of months. A headline that “shale will replace it” can be true for the next two quarters and useless for the next two weeks. Inventories are the two-week shock absorber: commercial stocks in the OECD, the strategic reserve where a government is willing to release it, and the stocks on the water. A spike that coincides with high stocks and available spare is the industry telling you the barrel is scared, not scarce.',
        'Chokepoints are the part of the industry a map actually explains. A strait, a pipeline, or a refinery row can bottleneck barrels that exist. Refined products are a second market. A crude spike with refineries running hard is different from a product spike caused by a refinery outage while crude is ample. Freight rates tell you whether the barrel can move. A note that quotes only the front-month future has not looked at the industry. It has looked at the skin.',
      ],
    },
    {
      heading: 'The two-week checklist',
      paragraphs: [
        'Write it down on day one. Where is the outage, and how many barrels. Is spare capacity in the same hemisphere and on the same side of the chokepoint. Are commercial stocks above or below the five-year range. Is a government release on the table. Are freight rates confirming that ships cannot pass. What would week two have to show — a give-back in the flat price, a build in stocks, spare that was actually offered — to call this a spike.',
        'If week two shows the opposite, the lasting-supply story has earned another look: spare that was not there, stocks that drew, a route that stayed closed. The checklist is the note. Updating it is the work. A stronger adjective in the headline is not an update.',
      ],
    },
    {
      heading: 'Figure 1 fades unless the physical market confirms',
      paragraphs: [
        'The bars fade from the first day through the second week, with spare capacity and stocks drawn beside the price path. They are a worked example of a spike that does not become a shortage. They are not a forecast of this week’s barrel and not a trading level.',
        'If the real week does not fade, throw the figure out and keep the checklist. The chart is the null hypothesis: fear first, physical confirmation second. The industry page says what confirmation looks like. A chart that only spikes, with no spare and no stocks, is a poster for the headline.',
      ],
      figure: true,
    },
    {
      heading: 'The desk can describe the shock',
      paragraphs: [
        'It cannot tell you to own the barrel. A two-week reading of spare capacity, inventories, and the route is the whole assignment. A lasting shock is a physical fact. A spike is a headline that inventories were able to absorb. The note’s job is to say which test is failing or passing, in plain language, on a stated day.',
        'No price target. The curve will move while you are still counting barrels. Count the barrels.',
      ],
    },
  ],
};
