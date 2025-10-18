import { Issue } from '@domain/entities/core';

export class IssuesEventPayload {
  constructor(
    public action: string,
    public issue: Issue,
  ) {}
}
