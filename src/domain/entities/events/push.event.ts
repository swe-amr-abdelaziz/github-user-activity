import { Commit } from '@domain/entities/core';

export class PushEventPayload {
  constructor(
    public repository_id: number,
    public push_id: number,
    public size: number,
    public ref: string,
    public head: string,
    public before: string,
    public commits?: Commit[],
  ) {}
}
