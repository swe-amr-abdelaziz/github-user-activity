import { Actor, Repo } from '@domain/entities/shared';
import { EventPayload } from '@domain/entities/events';

export interface GitHubEvent {
  id: string;
  type: string;
  actor: Actor;
  repo: Repo;
  payload: EventPayload;
  public: boolean;
  created_at: string;
}
