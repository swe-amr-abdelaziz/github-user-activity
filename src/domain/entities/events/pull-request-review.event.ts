import { PullRequest, Review } from '@domain/entities/core';

export class PullRequestReviewEventPayload {
  constructor(
    public action: string,
    public pull_request: Pick<PullRequest, 'number' | 'title' | 'html_url'>,
    public review: Review,
  ) {}
}
