/**
 * How unlocked masters write.
 * Alone: nobody reads a peer. Pipeline: later groups may read earlier notes.
 * Same group still cannot see each other. Locked masters stay empty.
 */

export type DeskMode = 'isolated' | 'handoff';

export const DESK_MODES: {
  id: DeskMode;
  title: string;
  hint: string;
}[] = [
  {
    id: 'isolated',
    title: 'Write alone',
    hint: 'Each master writes alone. Notes are stacked after.',
  },
  {
    id: 'handoff',
    title: 'Pass notes along',
    hint: 'Later masters may read earlier notes. Same group stays silent.',
  },
];

export function parseDeskMode(raw: string | null | undefined): DeskMode {
  return raw === 'handoff' ? 'handoff' : 'isolated';
}

export function deskModeLabel(mode: DeskMode): string {
  return mode === 'handoff' ? 'Pass notes along' : 'Write alone';
}
