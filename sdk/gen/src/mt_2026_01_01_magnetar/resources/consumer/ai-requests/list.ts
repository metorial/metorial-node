import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerAiRequestsListOutput = {
  object: 'list';
  items: {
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
    } | null;
    createdAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConsumerAiRequestsListOutput =
  /* @__PURE__ */ createMapper<ConsumerAiRequestsListOutput>(
    [7, [1, ['has_content', ['feedback', 0, 8], 'created_at']]],
    1
  );

export type ConsumerAiRequestsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapConsumerAiRequestsListQuery =
  /* @__PURE__ */ createMapper<ConsumerAiRequestsListQuery>(0);
