import type { AgentTaskId } from '@/lib/agent-tasks';
import { MASTERS } from '@/lib/masters';

export type DeskSkill = {
  id: string;
  task: AgentTaskId;
  name: string;
  job: string;
  template: string;
  /** Open life question answered by one chosen master. */
  life?: boolean;
};

/** Each card fills the ask with a sentence a person would actually say. Send assigns that task. */
export const DESK_SKILLS: DeskSkill[] = [
  {
    id: 'comps',
    task: 'comps',
    name: 'Comps',
    job: 'Peer table. You name the company and who is allowed to sit next to it.',
    template: `Compare [company] with [the peers you allow]. Keep it to the same business: [what has to match]. Leave out [who does not belong].`,
  },
  {
    id: 'dcf',
    task: 'dcf',
    name: 'DCF',
    job: 'Cash-flow skeleton. You mark which lines are facts and which are assumptions.',
    template: `Do a DCF for [company] over [how many] years. I am willing to assume [what]. I refuse to assume [what].`,
  },
  {
    id: 'earnings',
    task: 'earnings',
    name: 'Earnings',
    job: 'The print. You say which line matters and what it does not prove.',
    template: `Read the earnings for [company]. The line I care about is [which line]. I think it shows [what]. It still does not prove [what].`,
  },
  {
    id: 'ma',
    task: 'ma-sellside',
    name: 'M&A',
    job: 'Process and buyers. You name the asset and who would actually pay.',
    template: `If we sold [company or asset], who would actually pay? A buyer has to believe [what]. The sale stops if [what].`,
  },
  {
    id: 'household',
    task: 'personal-finance',
    name: 'Household',
    job: 'Cash, debt, and time. No ticker required. You fill the constraint.',
    template: `This is a household, not a stock. What is tight is [the constraint]. We owe [the mortgage or other debt]. Cash we cannot lose is [amount]. We are planning for [how long].`,
  },
  {
    id: 'invert',
    task: 'invert',
    name: 'Invert',
    job: 'Kill the story first. You write the fact that would make the page wrong.',
    template: `Invert [name]. The story is [one sentence]. The fact that would kill it is [fact], and it would show up in [where].`,
  },
  {
    id: 'headline',
    task: 'headline',
    name: 'Headline',
    job: 'News versus what you can underwrite. Paste the claim.',
    template: `The headline says [paste the claim]. For that to be real, [what has to be true]. A filing does not show [what] yet. This is a bad page if [what].`,
  },
  {
    id: 'sizing',
    task: 'sizing',
    name: 'Sizing',
    job: 'A stated sum. You say what that money can and cannot do.',
    template: `I have [amount]. How much can that money actually do? I want it to [what]. It must not go to [what]. Before any size, [what has to be true].`,
  },
  {
    id: 'ten-year',
    task: 'ten-year',
    name: 'Ten-year',
    job: 'A long hold. You name what must stay true for years.',
    template: `Would I keep [name] as a ten-year hold? It sells [what]. That stays true only if [what]. I am out if [what].`,
  },
  {
    id: 'filing',
    task: 'filing-gap',
    name: 'Filing',
    job: 'Documents. You separate what is on file from what is still closed.',
    template: `For [name], the filing I have is [document]. The filing I do not have is [document]. The line that would change my mind is [what].`,
  },
  {
    id: 'philosophy',
    task: 'philosophy',
    name: 'Life philosophy',
    life: true,
    job: 'How a life is lived, in one master’s public voice.',
    template: `Tell me how a life is lived: what you keep coming back to, what you leave alone, and what a person is for.`,
  },
  {
    id: 'habits',
    task: 'habits',
    name: 'Life habits',
    life: true,
    job: 'Habits that are on the record, not a made-up day.',
    template: `Tell me the habits that are actually known, and how those habits are the work. Leave out any day that was never described.`,
  },
  {
    id: 'values',
    task: 'values',
    name: 'Values',
    life: true,
    job: 'The values that made them who they are.',
    template: `Tell me the values that made you who you are: what you would not give up, and what holding that cost.`,
  },
];

export function isLifeTask(task: string | null | undefined): boolean {
  return task === 'philosophy' || task === 'habits' || task === 'values';
}

export function masterSlugFromText(message: string): string | null {
  const line = message.match(/^Master:\s*(.+)$/im);
  if (!line) return null;
  const raw = line[1].trim();
  const lower = raw.toLowerCase();
  const bySlug = MASTERS.find((master) => master.slug === lower);
  if (bySlug) return bySlug.slug;
  const byName = MASTERS.find(
    (master) => master.nameEn.toLowerCase() === lower || master.nameCn === raw
  );
  return byName?.slug ?? null;
}

export function withMasterLine(template: string, slug: string): string {
  if (/^Master:\s*.+$/im.test(template)) {
    return template.replace(/^Master:\s*.+$/im, `Master: ${slug}`);
  }
  return `Master: ${slug}\n${template}`;
}

export function skillById(id: string | null | undefined): DeskSkill | null {
  return DESK_SKILLS.find((skill) => skill.id === id) ?? null;
}
