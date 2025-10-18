import { Forkee } from '@domain/entities/core';

export class ForkEventPayload {
  constructor(public forkee: Forkee) {}
}
