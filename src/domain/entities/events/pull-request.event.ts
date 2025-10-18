import { PullRequest } from '@domain/entities/core';

export class PullRequestEventPayload {
  constructor(
    public action: string,
    public number: number,
    public pull_request: PullRequest,
  ) {}
}
