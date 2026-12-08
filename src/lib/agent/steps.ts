/** SSE `agent_step` payloads for the multi-step run UI. */

export type AgentStepKind = 'think' | 'tool' | 'write' | 'status';

export type AgentStepStatus = 'running' | 'done' | 'error';

export type AgentStep = {
  id: string;
  kind: AgentStepKind;
  label: string;
  /** Tool / skill name when kind === 'tool' */
  tool?: string;
  status?: AgentStepStatus;
  detail?: string;
  at?: string;
};

export function agentStep(
  partial: Omit<AgentStep, 'at'> & { at?: string }
): AgentStep {
  return {
    ...partial,
    at: partial.at ?? new Date().toISOString(),
  };
}
