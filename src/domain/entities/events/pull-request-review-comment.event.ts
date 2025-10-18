import { Comment, PullRequest } from '@domain/entities/core';

export class PullRequestReviewCommentEventPayload {
  constructor(
    public action: string,
    public pull_request: Pick<PullRequest, 'number' | 'title' | 'html_url'>,
    public comment: Pick<Comment, 'id' | 'body' | 'user' | 'path'>,
  ) {}
}
