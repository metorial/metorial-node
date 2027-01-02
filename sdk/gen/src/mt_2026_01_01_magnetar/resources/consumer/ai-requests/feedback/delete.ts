import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerAiRequestsFeedbackDeleteOutput = {
  object: 'consumer.ai_request';
  id: string;
  app: 'claude_desktop' | 'claude_code' | 'codex' | null;
  model: string;
  hasContent: boolean;
  feedback: {
    object: 'consumer.ai_request.feedback';
    reason:
      | 'incorrect'
      | 'ignored_instructions'
      | 'incomplete'
      | 'too_slow'
      | 'other';
    createdAt: Date;
    updatedAt: Date;
    note: string | null;
  } | null;
  createdAt: Date;
  content: {
    prompt: { text: string; truncated: boolean };
    answer: { text: string; truncated: boolean };
  } | null;
};

export let mapConsumerAiRequestsFeedbackDeleteOutput =
  /* @__PURE__ */ mapObject<ConsumerAiRequestsFeedbackDeleteOutput>(
    ['has_content', ['feedback', 0, 8], 'created_at'],
    1
  );
