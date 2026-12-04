import type { AgentTaskId } from '@/lib/agent-tasks';

export type DeskSkill = {
  id: string;
  task: AgentTaskId;
  name: string;
  job: string;
  template: string;
};

/** Ten jobs. Each card fills the ask with blanks. Send assigns that task. */
export const DESK_SKILLS: DeskSkill[] = [
  {
    id: 'comps',
    task: 'comps',
    name: 'Comps',
    job: 'Peer table. You name the company and who is allowed to sit next to it.',
    template: `Task: comps

Company:
Peers:
What has to stay in the same business:
Who does not belong in the set:`,
  },
  {
    id: 'dcf',
    task: 'dcf',
    name: 'DCF',
    job: 'Cash-flow skeleton. You mark which lines are facts and which are assumptions.',
    template: `Task: dcf

Company:
Years to lay out:
What you are willing to assume:
What you refuse to assume:`,
  },
  {
    id: 'earnings',
    task: 'earnings',
    name: 'Earnings',
    job: 'The print. You say which line matters and what it does not prove.',
    template: `Task: earnings

Company:
Which line in the print:
What you think it proves:
What it still does not prove:`,
  },
  {
    id: 'ma',
    task: 'ma-sellside',
    name: 'M&A',
    job: 'Process and buyers. You name the asset and who would actually pay.',
    template: `Task: ma-sellside

Asset or company:
Who could pay:
What a buyer has to believe:
What would stop a process:`,
  },
  {
    id: 'household',
    task: 'personal-finance',
    name: 'Household',
    job: 'Cash, debt, and time. No ticker required. You fill the constraint.',
    template: `Task: personal-finance

Household constraint:
Debt or mortgage:
Cash you cannot lose:
Horizon:`,
  },
  {
    id: 'invert',
    task: 'invert',
    name: 'Invert',
    job: 'Kill the story first. You write the fact that would make the page wrong.',
    template: `Task: invert

Name:
The story in one line:
The fact that would kill it:
Where that fact would show up:`,
  },
  {
    id: 'headline',
    task: 'headline',
    name: 'Headline',
    job: 'News versus what you can underwrite. Paste the claim.',
    template: `Task: headline

Headline or claim:
What would have to be true:
What is not in a filing yet:
What would make this a bad page:`,
  },
  {
    id: 'sizing',
    task: 'sizing',
    name: 'Sizing',
    job: 'A stated sum. You say what that money can and cannot do.',
    template: `Task: sizing

Amount:
What you want it to do:
What it must not be used for:
What has to be true before size:`,
  },
  {
    id: 'ten-year',
    task: 'ten-year',
    name: 'Ten-year',
    job: 'A long hold. You name what must stay true for years.',
    template: `Task: ten-year

Name:
What it sells:
What must stay true:
What ends the hold:`,
  },
  {
    id: 'filing',
    task: 'filing-gap',
    name: 'Filing',
    job: 'Documents. You separate what is on file from what is still closed.',
    template: `Task: filing-gap

Name:
Document you already have:
Document you do not have:
The line that would change the page:`,
  },
];

export function skillById(id: string | null | undefined): DeskSkill | null {
  return DESK_SKILLS.find((skill) => skill.id === id) ?? null;
}
