import { Page } from '@domain/entities/core';

export class GollumEventPayload {
  constructor(public pages: Page[]) {}
}
