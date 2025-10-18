import { Comment, Issue } from '@domain/entities/core';

export class IssueCommentEventPayload {
  constructor(
    public action: string,
    public issue: Pick<Issue, 'number' | 'title' | 'html_url'>,
    public comment: Pick<Comment, 'id' | 'body' | 'user' | 'created_at'>
  ) {}
}
