import { SimpleUser } from '@domain/entities/shared';

export class PullRequest {
  constructor(
    public id: number,
    public number: number,
    public title: string,
    public user: SimpleUser,
    public state: string,
    public html_url: string,
    public merged: boolean,
    public created_at: string,
  ) {}
}
