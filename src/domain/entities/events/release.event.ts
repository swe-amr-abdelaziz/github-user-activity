import { Release } from '@domain/entities/core';

export class ReleaseEventPayload {
  constructor(
    public action: string,
    public release: Release,
  ) {}
}
