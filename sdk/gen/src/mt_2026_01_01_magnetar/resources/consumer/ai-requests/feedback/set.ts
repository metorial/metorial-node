import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type ConsumerAiRequestsFeedbackSetOutput = {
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

export let mapConsumerAiRequestsFeedbackSetOutput =
  /* @__PURE__ */ mapObject<ConsumerAiRequestsFeedbackSetOutput>(
    ['has_content', ['feedback', 0, 8], 'created_at'],
    1
  );

export type ConsumerAiRequestsFeedbackSetBody = {
  reason:
    'incorrect' | 'ignored_instructions' | 'incomplete' | 'too_slow' | 'other';
  note?: string | null | undefined;
};

export let mapConsumerAiRequestsFeedbackSetBody =
  /* @__PURE__ */ createMapper<ConsumerAiRequestsFeedbackSetBody>(0);
