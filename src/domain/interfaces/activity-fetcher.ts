import { GitHubEvent } from '../entities/models/github-event.model';

export interface IActivityFetcher {
  fetchUserActivities(username: string): Promise<GitHubEvent[]>;
}
