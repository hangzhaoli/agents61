'use client';

import { useEffect, useState } from 'react';
import { BarChart3, FileText, Newspaper, Scale, X } from 'lucide-react';

type Point = { label: string; value: number };

type Demo = {
  id: string;
  title: string;
  caption: string;
  prompt: string;
  /** Persona who signs the finished note */
  author: string;
  unit: string;
  paragraphs: string[];
  figure: string;
  points: Point[];
};

type DemoLane = {
  id: string;
  label: string;
  demos: Demo[];
};

const LANES: DemoLane[] = [
  {
    id: 'research',
    label: 'Research',
    demos: [
      {
        id: 'aapl-compounder',
        title: 'AAPL — ten-year compounder',
        author: '沃伦·巴菲特',
        unit: 'Owner earnings index',
        caption: 'Owner earnings vs buybacks',
        prompt:
          'Research AAPL as a ten-year compounder. Separate product cash flow from buybacks. Write what would falsify the hold. Research only — no buy or sell.',
        paragraphs: [
          'Apple is being underwritten here as a ten-year compounder, not as a gadget cycle. The installed base throws off services cash, and the device refresh keeps that base from decaying. A single holiday quarter does not decide the hold.',
          'The split that matters is product cash versus the buyback. Buybacks raise earnings per share after the business has already earned the cash. If services growth and the base stop funding returns of capital, the per-share number can still look tidy while the engine is weaker. That is the difference between a compounder and a financial-engineering story.',
          'What would falsify the hold is not one miss against a whisper number. It is two years in which gross margin and services growth both roll over, and the only support left for earnings is a smaller share count. Until that shows up in the filings, the note stays a research of the engine, not a rating.',
        ],
        figure: 'Figure 1. Illustrative owner-earnings bridge',
        points: [
          { label: '2021', value: 92 },
          { label: '2022', value: 99 },
          { label: '2023', value: 97 },
          { label: '2024', value: 108 },
          { label: '2025', value: 112 },
        ],
      },
      {
        id: 'msft-invert',
        title: 'Invert MSFT before the cheer',
        author: '查理·芒格',
        unit: 'Cloud growth, %',
        caption: 'What would break the cloud story',
        prompt:
          'Invert MSFT. What is priced as permanent in cloud and Copilot, and what would falsify it? Kill-conditions only. Research only.',
        paragraphs: [
          'The consensus treats Microsoft’s cloud growth and Copilot attach as if they were permanent. Inversion starts by asking what would make that pair look like a cycle rather than a new utility. Cheering the slide deck is not the work.',
          'Commercial bookings, the capex required to serve them, and whether attach shows up as dollars or as a demo are three different facts. A year in which bookings slow, capex stays elevated, and attach remains a narrative is the shape of a broken assumption. The franchise can still be excellent and the price can still be wrong.',
          'This note does not name a level at which the shares are cheap. It names the kill-condition: growth and attach have to be earned in the reported numbers together. If only one of them is real, the permanent story is the part that fails.',
        ],
        figure: 'Figure 1. Illustrative cloud growth path',
        points: [
          { label: 'FY22', value: 22 },
          { label: 'FY23', value: 18 },
          { label: 'FY24', value: 24 },
          { label: 'FY25', value: 19 },
          { label: 'FY26', value: 15 },
        ],
      },
      {
        id: 'brk-release',
        title: 'BRK.B after the Buffett release',
        author: '沃伦·巴菲特',
        unit: 'Earnings mix, index',
        caption: 'Facts versus the tape',
        prompt:
          'Research BRK.B after Berkshire’s December 1, 2026 announcement that Warren Buffett died at 96. Restate only the release. Mark cause and portfolio changes unknown. Two kill-conditions. No buy or sell.',
        paragraphs: [
          'Berkshire Hathaway said on December 1, 2026 that Warren Buffett, Chairman Emeritus, died peacefully at 96. The release identifies Howard Buffett as Chairman of the board and Greg Abel as Chief Executive Officer, and it recalls the September 2026 retirement as Chairman. That is the record.',
          'The same release does not give a cause of death, a place, or any instruction about the equity portfolio, the repurchase policy, or a special dividend. Filling those blanks from a headline is not research. Insurance float, the railroad, energy, and the cash pile still have to be read from the latest 10-K and 10-Q. An obituary does not rewrite them.',
          'Two lazy stories need a falsifier before anyone talks about BRK.B. “Nothing changes” fails if capital return or operating autonomy actually shifts. “The franchise breaks” fails if operating earnings and float were already running without a daily signature. This note stops at those questions. It is not a buy or a sell.',
        ],
        figure: 'Figure 1. Illustrative operating-earnings mix',
        points: [
          { label: 'Ins.', value: 28 },
          { label: 'Rail', value: 12 },
          { label: 'Energy', value: 9 },
          { label: 'Other', value: 18 },
          { label: 'Invest', value: 22 },
        ],
      },
      {
        id: 'cost-quality',
        title: 'COST — membership quality',
        author: '查理·芒格',
        unit: 'Renewal rate, %',
        caption: 'Renewal versus merchandise',
        prompt:
          'Research COST as a membership compounder. What would falsify renewal and traffic? Research only, no rating.',
        paragraphs: [
          'Costco is a membership business that happens to sell merchandise. The renewal rate and the traffic that supports it are the asset. Merchandise margin is the supporting act. A desk that opens with the price-earnings ratio has not started.',
          'Renewal can stay high while a single region or a single category looks noisy. The compounder question is whether members still find the fee obvious. When renewal and traffic fade together for more than a year, the fee is no longer being earned, and the multiple is a story about a club that is getting less sticky.',
          'The figure is a worked path for that renewal question, not a quote of the last reported rate. The note refuses a rating. It asks you to watch the fee, the traffic, and the warehouses, in that order.',
        ],
        figure: 'Figure 1. Illustrative renewal rate',
        points: [
          { label: '2021', value: 91 },
          { label: '2022', value: 92 },
          { label: '2023', value: 92 },
          { label: '2024', value: 93 },
          { label: '2025', value: 92 },
        ],
      },
    ],
  },
  {
    id: 'earnings',
    label: 'Earnings',
    demos: [
      {
        id: 'meta-print',
        title: 'META earnings split',
        author: '菲利普·费雪',
        unit: 'Segment index',
        caption: 'Ads versus Reality Labs',
        prompt:
          'Analyze META earnings: ads versus Reality Labs, margins, and what the print does not prove. No invented quarters. Research only.',
        paragraphs: [
          'A Meta earnings note that says only “they beat” has not read the company. Family of Apps produces the cash. Reality Labs is the spend that has to be explained. Buybacks can lift per-share figures without proving that the bet is working.',
          'The useful print separates advertising demand, the cost of serving it, and the loss line on Reality Labs. A shrinking loss is ambiguous. It can mean the product is finding users, or it can mean the company simply spent less. Those are opposite conclusions, and the note has to say which evidence would decide.',
          'What this quarter does not prove is a decade of hardware profit. What would advance the thesis is a loss line that shrinks because engagement and revenue show up, not because the budget was cut. No target price follows from that distinction.',
        ],
        figure: 'Figure 1. Illustrative segment contrast',
        points: [
          { label: 'Ads', value: 38 },
          { label: 'Other', value: 4 },
          { label: 'RL', value: 16 },
          { label: 'Opex', value: 22 },
          { label: 'FCF', value: 18 },
        ],
      },
      {
        id: 'nvda-print',
        title: 'NVDA — scarcity or cycle',
        author: '斯坦利·德鲁肯米勒',
        unit: 'Data-center index',
        caption: 'Data-center print versus capex',
        prompt:
          'Read an NVDA earnings print as scarcity versus cycle. What would the data-center line have to do to break the story? Research only.',
        paragraphs: [
          'Nvidia’s data-center line is the whole argument, and one strong quarter does not make it a decade. Scarcity and a cycle can print the same gross margin for a while. The question is whether the customers buying the systems can earn a return after they install them.',
          'Supply catching up is not a moral failure of the business. It is how a merchant chip cycle ends. Orders slipping while the scarcity premium in gross margin gives back is the falsifier. A desk that only repeats the capex headline has not separated the supplier from the buyer’s return on capital.',
          'The bars are a worked path of that mix, not the company’s latest segment table. The note stops at the kill-condition. It does not tell you to own or to sell the shares.',
        ],
        figure: 'Figure 1. Illustrative data-center mix',
        points: [
          { label: '2022', value: 15 },
          { label: '2023', value: 32 },
          { label: '2024', value: 58 },
          { label: '2025', value: 72 },
          { label: '2026', value: 64 },
        ],
      },
      {
        id: 'jpm-nii',
        title: 'JPM — net interest',
        author: '沃伦·巴菲特',
        unit: 'Income mix, index',
        caption: 'NII versus credit cost',
        prompt:
          'Earnings read for JPM: net interest versus credit cost. What would make this a credit story instead of a rate story? Research only.',
        paragraphs: [
          'JPMorgan’s quarter is two stories that should not be averaged into “the bank beat.” Net interest income is a rate and deposit story. Credit cost is a loan-book story. A headline that mixes them hides which one actually moved.',
          'Fees can cushion either story for a quarter. They do not change the test. If charge-offs rise while deposit costs stay high, the print has become a credit story wearing a rate costume. If credit stays dull and the net interest margin is the only swing factor, say that plainly.',
          'The figure lines those pieces up so the reader can see the split. It is a teaching layout, not this quarter’s 10-Q. Nothing here is a rating on the stock.',
        ],
        figure: 'Figure 1. Illustrative NII versus credit cost',
        points: [
          { label: 'NII', value: 22 },
          { label: 'Fees', value: 12 },
          { label: 'Credit', value: 6 },
          { label: 'Costs', value: 14 },
          { label: 'Earn', value: 16 },
        ],
      },
      {
        id: 'amzn-split',
        title: 'AMZN — retail versus AWS',
        author: '彼得·林奇',
        unit: 'Profit mix, index',
        caption: 'Which engine paid for the quarter',
        prompt:
          'Split AMZN earnings between retail and AWS. Which engine actually carried the quarter, and what would falsify AWS as the profit pool? Research only.',
        paragraphs: [
          'Amazon’s retail operation and Amazon Web Services do not deserve one sentence. Retail can look busy while AWS is the profit pool that pays for the company. Ads are a third engine and should be named, not folded into “other.”',
          'The quarter is carried by whichever of those engines produced the incremental profit, not by the one with the loudest revenue. Capex belongs on the same page, because a profit pool that must be rebuilt every year is a different underwriting from a profit pool that throws off cash.',
          'The falsifier for “AWS is the business” is simple: AWS growth and AWS margin compress together. Until that happens, a note that only talks about packages and delivery has missed the owner earnings. This is still not a buy line.',
        ],
        figure: 'Figure 1. Illustrative profit mix',
        points: [
          { label: 'Retail', value: 8 },
          { label: 'AWS', value: 26 },
          { label: 'Ads', value: 11 },
          { label: 'Other', value: 4 },
          { label: 'Capex', value: 19 },
        ],
      },
    ],
  },
  {
    id: 'valuation',
    label: 'Valuation',
    demos: [
      {
        id: 'msft-dcf',
        title: 'MSFT DCF skeleton',
        author: '赛斯·卡拉曼',
        unit: 'Value index vs WACC',
        caption: 'WACC and terminal as assumptions',
        prompt:
          'Build a transparent DCF skeleton for MSFT. List growth, margin, WACC, and terminal as assumptions. Show a range. No single fair-value buy line.',
        paragraphs: [
          'A discounted-cash-flow page for Microsoft is a list of assumptions, not a discovered price. Revenue growth, margin, reinvestment, the cost of capital, and the terminal growth rate each have to be written down as choices. Hiding them inside one “fair value” is how a model pretends to be a fact.',
          'The figure shows how the value index moves when only the discount rate changes. That sensitivity is the point. A lower rate produces a higher number without the business having improved. Readers who want a single buy-below price will not get one here.',
          'The model breaks if capex stays high and growth does not arrive to use it. Say that before anyone treats the base case as destiny. The range is the product. The rating is not.',
        ],
        figure: 'Figure 1. Illustrative value versus WACC',
        points: [
          { label: '7%', value: 42 },
          { label: '8%', value: 36 },
          { label: '9%', value: 31 },
          { label: '10%', value: 27 },
          { label: '11%', value: 23 },
        ],
      },
      {
        id: 'googl-sens',
        title: 'GOOGL sensitivity',
        author: '赛斯·卡拉曼',
        unit: 'Case index',
        caption: 'Search margin versus capex',
        prompt:
          'Valuation skeleton for GOOGL: search margin versus AI capex. Sensitivity only. No target price.',
        paragraphs: [
          'Alphabet’s valuation fight is whether AI spending defends the search cash machine or tries to become a second one. Those are different uses of capital, and a single multiple cannot tell them apart.',
          'The low, base, and high cases in the figure are margin stories. Capex and free cash sit beside them so the reader can see that a higher margin case which spends the cash is not automatically the better case. If capex rises while search margin falls, the high case is the one that breaks.',
          'No target price is attached. The work is to keep the search margin, the spend, and the residual cash in separate lines, and to say which line you would need to see change before the story changes.',
        ],
        figure: 'Figure 1. Illustrative margin cases',
        points: [
          { label: 'Low', value: 24 },
          { label: 'Base', value: 31 },
          { label: 'High', value: 37 },
          { label: 'Capex', value: 18 },
          { label: 'FCF', value: 22 },
        ],
      },
      {
        id: 'v-fcf',
        title: 'V — cash, not a story',
        author: '沃伦·巴菲特',
        unit: 'Free cash index',
        caption: 'Free cash versus volume',
        prompt:
          'Value V from free cash and payment volume, not from a narrative multiple. Show what would compress the take rate. Research only.',
        paragraphs: [
          'Visa is a volume and take-rate business. Free cash follows if incentives and client costs do not eat the toll. A narrative multiple that ignores the take rate is a story about a logo, not about owner earnings.',
          'Volume up and take rate down is a different company from volume up and take rate flat. Incentives, client wins, and regulation all show up in that second number. Two years in which incentives and rules compress the take rate is the falsifier, even if payment volume still prints a pleasant headline.',
          'The path in the figure is the worked free-cash example for that question. It is not a forecast you should trade. The note asks you to read volume and the toll separately.',
        ],
        figure: 'Figure 1. Illustrative free-cash path',
        points: [
          { label: '2021', value: 14 },
          { label: '2022', value: 16 },
          { label: '2023', value: 18 },
          { label: '2024', value: 19 },
          { label: '2025', value: 21 },
        ],
      },
      {
        id: 'unh-margin',
        title: 'UNH — medical cost',
        author: '沃伦·巴菲特',
        unit: 'Medical cost ratio, %',
        caption: 'Margin versus cost trend',
        prompt:
          'Valuation questions for UNH: medical cost trend versus margin. What would falsify a stable cost ratio? No rating.',
        paragraphs: [
          'UnitedHealth is not cheap or expensive because a multiple moved. The medical cost ratio decides whether the premium dollar is still a business. A low price on a rising cost ratio can be a value trap wearing a healthcare label.',
          'The trend that matters is a step-up that stays up, not one noisy quarter. Utilization, pricing of the premium, and the mix of members all feed that ratio. If the ratio steps up and the company cannot reprice, the earnings power used in any valuation is the wrong one.',
          'The bars are a worked cost-ratio path, not the last reported quarter. The falsifier is the ratio that rises and does not give back. There is no buy or sell at the end of that sentence.',
        ],
        figure: 'Figure 1. Illustrative cost ratio',
        points: [
          { label: '2021', value: 82 },
          { label: '2022', value: 82 },
          { label: '2023', value: 83 },
          { label: '2024', value: 85 },
          { label: '2025', value: 86 },
        ],
      },
    ],
  },
  {
    id: 'comps',
    label: 'Comps',
    demos: [
      {
        id: 'mega-peers',
        title: 'Mega-cap peer table',
        author: '彼得·林奇',
        unit: 'Earnings multiple',
        caption: 'AAPL MSFT GOOGL AMZN NVDA',
        prompt:
          'Comparable company analysis: AAPL versus MSFT, GOOGL, AMZN, and NVDA. Peer table, what drives the multiple gap, and what would falsify the peer set. No buy rating.',
        paragraphs: [
          'A peer table for Apple, Microsoft, Alphabet, Amazon, and Nvidia is only useful if it says why the multiples differ. Growth, margin, and how cyclical the profit is are the usual reasons. Averaging five logos into one “mega-cap” multiple hides the dispersion that was the reason to build the table.',
          'Some of these businesses are being priced closer to a toll road. One of them is still priced as a cycle in compute. If the profit engines are not actually comparable, the peer set is the thing that fails, not the arithmetic. Say which name does not belong before you talk about a premium or a discount.',
          'The multiples in the figure are placeholders so the layout of a comps page can be read. They are not today’s market. The finished note still has to name the driver of each gap and the fact that would throw a name out of the set. It does not rank them as buys.',
        ],
        figure: 'Figure 1. Illustrative earnings multiple',
        points: [
          { label: 'AAPL', value: 28 },
          { label: 'MSFT', value: 32 },
          { label: 'GOOGL', value: 22 },
          { label: 'AMZN', value: 34 },
          { label: 'NVDA', value: 40 },
        ],
      },
      {
        id: 'nvda-avgo',
        title: 'NVDA versus AVGO',
        author: '斯坦利·德鲁肯米勒',
        unit: 'Growth index',
        caption: 'Custom silicon versus the GPU print',
        prompt:
          'Comps: NVDA versus AVGO. What is the same AI-capex exposure, and what is a different business? Research only.',
        paragraphs: [
          'Nvidia and Broadcom both sit on AI spending, and that is where the similarity starts to expire. One is a merchant GPU cycle. The other mixes custom silicon, networking, and a broader software and infrastructure book. Pasting one earnings paragraph onto the other is the mistake.',
          'A single capex headline can lift both stories in the same week and still be a different earnings path twelve months later. The falsifier is treating that headline as if it were one business. Customers, lead times, and what is actually scarce are not the same list.',
          'The figure contrasts a worked growth index. It is an illustration of the gap, not a forecast. The comps note ends when the businesses have been separated. It does not end with a preferred share.',
        ],
        figure: 'Figure 1. Illustrative growth contrast',
        points: [
          { label: 'NVDA', value: 46 },
          { label: 'AVGO', value: 24 },
          { label: 'Peers', value: 18 },
          { label: 'Soft', value: 12 },
          { label: 'Hard', value: 30 },
        ],
      },
      {
        id: 'banks',
        title: 'Money-center banks',
        author: '赛斯·卡拉曼',
        unit: 'Return on equity, %',
        caption: 'JPM BAC WFC',
        prompt:
          'Comps for JPM, BAC, and WFC: returns, credit, and what would make the peer set wrong. Research only.',
        paragraphs: [
          'JPMorgan, Bank of America, and Wells Fargo share an industry and not a credit book. A peer page that shows only a price-earnings ratio has refused the two numbers that matter: the return on equity, and what it costs in credit to produce it.',
          'One name can carry a cleaner card and consumer book while another is still digesting a different cycle. Averaging them after the credit costs diverge is how a peer set goes stale. The falsifier is that divergence, followed by a table that still pretends they are one bank.',
          'The returns in the figure are a worked example of that spread, with two further money-center names beside them so the set is visible. They are not this quarter’s reported ROE. No name is recommended.',
        ],
        figure: 'Figure 1. Illustrative return on equity',
        points: [
          { label: 'JPM', value: 17 },
          { label: 'BAC', value: 12 },
          { label: 'WFC', value: 11 },
          { label: 'C', value: 8 },
          { label: 'USB', value: 13 },
        ],
      },
      {
        id: 'payments',
        title: 'V versus MA',
        author: '沃伦·巴菲特',
        unit: 'Net take index',
        caption: 'Volume, incentives, take rate',
        prompt:
          'Comps: V versus MA. Volume, incentives, and take rate. What would make them stop being peers? Research only.',
        paragraphs: [
          'Visa and Mastercard are both networks, which is why they are peers, and incentives plus mix are why they are not the same toll. American Express is a different model again, because it carries credit. PayPal is not the same rail. A comps page has to keep those distinctions in the rows.',
          'Volume can rise at both networks while the net take rate does not. Client incentives and regulation show up there. The falsifier is a rule or a pricing concession that hits one rail much harder, after which the old peer multiple is a habit rather than an argument.',
          'The figure is a worked take-rate comparison, not a live fee schedule. The note asks which differences are structural. It does not pick a winner.',
        ],
        figure: 'Figure 1. Illustrative net take',
        points: [
          { label: 'V', value: 20 },
          { label: 'MA', value: 22 },
          { label: 'AXP', value: 14 },
          { label: 'PYPL', value: 9 },
          { label: 'Other', value: 6 },
        ],
      },
    ],
  },
  {
    id: 'news',
    label: 'News',
    demos: [
      {
        id: 'buffett-news',
        title: 'Buffett release, plain language',
        author: '查理·芒格',
        unit: 'Known vs unknown',
        caption: 'What December 1 established',
        prompt:
          'News chat: Berkshire said on December 1, 2026 that Warren Buffett died at 96. What did the release establish, and what stays unknown? No buy or sell.',
        paragraphs: [
          'Berkshire’s December 1, 2026 release establishes a short list and no more. Warren Buffett, Chairman Emeritus, died that day at 96. The company said the death was peaceful. Howard Buffett spoke as Chairman. Greg Abel is Chief Executive Officer. The next annual meeting is where they will honor him. His son pointed back to the September 2026 retirement as Chairman.',
          'What the release does not establish has to stay blank. There is no cause, no place, and no order about the equity book or a dividend. A chart that treats “death,” “age,” and “who is CEO” as known, and “cause” and “the book” as unknown, is only a way to see that split. It is not a forecast of the stock.',
          'The tape can do whatever it does on the day. The research page does not follow it. Two kill-conditions still govern the next note: a real change in capital return would retire “nothing changes,” and operating earnings that were already independent of a daily signature would retire “the franchise died with him.”',
        ],
        figure: 'Figure 1. What the release does and does not say',
        points: [
          { label: 'Death', value: 10 },
          { label: 'Age', value: 10 },
          { label: 'CEO', value: 10 },
          { label: 'Cause', value: 2 },
          { label: 'Book', value: 2 },
        ],
      },
      {
        id: 'fed-path',
        title: 'Fed path versus soft landing',
        author: '瑞·达利欧',
        unit: 'Policy rate, %',
        caption: 'Cuts priced as permanent',
        prompt:
          'News chat: Fed path versus the soft-landing narrative. What would make “cuts are permanent” look wrong? Research only.',
        paragraphs: [
          'The soft-landing story and the path of the policy rate are being argued as if the next several cuts were already a fact. They are a scenario. Inflation that does not cool, or a labor market that does not loosen, is what makes “cuts are permanent” look wrong.',
          'A high case and a low case belong on the same figure as the path people are debating. Otherwise the note smuggles one scenario in as the baseline. The labels on the figure are that argument, not a prediction you should trade, and not a committee vote.',
          'Nothing in the path is a position. The falsifier is the data that refuses the landing. Until that data arrives, the honest sentence is that the market is pricing a path, not that the path has been delivered.',
        ],
        figure: 'Figure 1. Illustrative path the market argues about',
        points: [
          { label: 'Now', value: 4.5 },
          { label: '+6m', value: 4.0 },
          { label: '+12m', value: 3.5 },
          { label: 'High', value: 4.8 },
          { label: 'Low', value: 3.0 },
        ],
      },
      {
        id: 'ai-capex',
        title: 'AI capex — who earns the return',
        author: '霍华德·马克斯',
        unit: 'Spend index',
        caption: 'Spend versus ROIC',
        prompt:
          'News chat: AI capex hangover. Who still earns a return on power and systems, and what would break the scarcity story? Research only.',
        paragraphs: [
          'AI capital spending is not a return. Chips, power, cloud capacity, and applications are different places the dollar can stop. The only question that survives a headline is who still earns a return after the systems are installed.',
          'A build that continues while utilization and pricing both fall is the hangover. Scarcity language can outlive the scarcity. The figure lines up a worked split of that spend against a thin return bar, so the gap is visible instead of being waved through as “investment.”',
          'This is a cycle note about other people’s capex. It does not pick the supplier, the utility, or the application. It asks which of them would still look acceptable if the return bar stays where the illustration puts it.',
        ],
        figure: 'Figure 1. Illustrative spend versus return',
        points: [
          { label: 'Chips', value: 40 },
          { label: 'Power', value: 18 },
          { label: 'Cloud', value: 24 },
          { label: 'Apps', value: 12 },
          { label: 'ROIC', value: 9 },
        ],
      },
      {
        id: 'oil-shock',
        title: 'Oil shock — spike or supply',
        author: '斯坦利·德鲁肯米勒',
        unit: 'Shock index',
        caption: 'Headline versus a lasting barrel',
        prompt:
          'News chat: an oil and geopolitics headline. Is it a lasting supply shock or a spike? What would you need to see in two weeks? Research only.',
        paragraphs: [
          'A one-day move in oil is not a supply curve. Geopolitics can spike a barrel and still leave spare capacity and inventories able to fade the move within two weeks. The research question is what you would need to see next, not what the headline felt like on the morning it printed.',
          'The worked path in the figure fades from the first day through the second week, with spare capacity and stocks beside it. If the barrel gives the move back and spare capacity was never tight, the lasting-supply story was the headline, not the barrel.',
          'Two weeks of inventories and spare capacity decide the note. Price targets do not. The desk can describe the shock. It cannot tell you to own the barrel.',
        ],
        figure: 'Figure 1. Illustrative shock versus fade',
        points: [
          { label: 'Day1', value: 18 },
          { label: 'Wk1', value: 14 },
          { label: 'Wk2', value: 9 },
          { label: 'Spare', value: 6 },
          { label: 'Stock', value: 11 },
        ],
      },
    ],
  },
];

function MiniChart({ points, tall, unit }: { points: Point[]; tall?: boolean; unit?: string }) {
  const max = Math.max(...points.map((p) => p.value), 1);
  const peak = points.reduce((a, b) => (b.value > a.value ? b : a));
  const h = tall ? 210 : 92;
  const w = tall ? 560 : 320;
  const padL = tall ? 44 : 16;
  const padR = 12;
  const gap = tall ? 14 : 8;
  const barW = (w - padL - padR - gap * (points.length - 1)) / points.length;
  return (
    <svg viewBox={`0 0 ${w} ${h + 28}`} className="home-demo-chart" role="img" aria-label={unit || 'Sample chart'}>
      {tall && unit ? (
        <text x="14" y="14" fontSize="11" fill="#64748b">
          {unit}
        </text>
      ) : null}
      {points.map((p, i) => {
        const bh = Math.max(4, (p.value / max) * (h - 36));
        const x = padL + i * (barW + gap);
        const y = h - bh;
        const isPeak = p.label === peak.label && p.value === peak.value;
        return (
          <g key={p.label}>
            <rect x={x} y={y} width={barW} height={bh} rx="2" fill="#0f172a" />
            {tall ? (
              <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="11" fill="#334155">
                {p.value}
              </text>
            ) : null}
            {tall && isPeak ? (
              <text x={x + barW / 2} y={y - 20} textAnchor="middle" fontSize="11" fill="#b45309">
                Peak
              </text>
            ) : null}
            <text x={x + barW / 2} y={h + 16} textAnchor="middle" fontSize="11" fill="#64748b">
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function HomeFinanceDemos({ onTry }: { onTry: (prompt: string) => void }) {
  const [laneId, setLaneId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const lane = LANES.find((l) => l.id === laneId) ?? null;
  const open = lane?.demos.find((d) => d.id === openId) ?? null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="home-demo">
      <div className="home-demo-lanes" role="group" aria-label="Finance demos">
        {LANES.map((item) => {
          const on = item.id === laneId;
          const Icon = item.id === 'news' ? Newspaper : item.id === 'comps' ? Scale : item.id === 'valuation' ? BarChart3 : FileText;
          return (
            <button
              key={item.id}
              type="button"
              className={`home-demo-lane ${on ? 'home-demo-lane-on' : ''}`}
              aria-pressed={on}
              onClick={() => {
                setOpenId(null);
                setLaneId(on ? null : item.id);
              }}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              {item.label}
            </button>
          );
        })}
      </div>

      {lane ? (
        <div className="home-demo-showcase">
          <div className="home-demo-showcase-head">
            <span>Showcase</span>
            <button type="button" className="home-demo-x" aria-label="Close showcase" onClick={() => setLaneId(null)}>
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
          <div className="home-demo-row">
            {lane.demos.map((demo) => (
              <button key={demo.id} type="button" className="home-demo-card" onClick={() => setOpenId(demo.id)}>
                <span className="home-demo-sheet">
                  <span className="home-demo-sheet-title">{demo.title}</span>
                  <MiniChart points={demo.points} />
                </span>
                <span className="home-demo-card-label">{demo.title}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {open ? (
        <div className="home-demo-modal" role="dialog" aria-modal="true" aria-label={open.title}>
          <button type="button" className="home-demo-backdrop" aria-label="Close report" onClick={() => setOpenId(null)} />
          <div className="home-demo-report">
            <div className="home-demo-report-bar">
              <h2>{open.title}</h2>
              <div className="home-demo-report-actions">
                <button
                  type="button"
                  className="home-demo-try"
                  onClick={() => {
                    onTry(open.prompt);
                    setOpenId(null);
                  }}
                >
                  Try the same style
                </button>
                <button type="button" className="home-demo-x" aria-label="Close report" onClick={() => setOpenId(null)}>
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
            </div>
            <div className="home-demo-report-body">
              {open.paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
              <p>The bars below are the worked example inside this note (see Figure 1). They are not a live print from a filing.</p>
              <MiniChart points={open.points} tall unit={open.unit} />
              <p className="home-demo-caption">
                {open.figure}. {open.caption}.
              </p>
              <p className="home-demo-sign">—— {open.author} 人格代理</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
