import { SimpleUser } from '@domain/entities/shared';

export class Issue {
  constructor(
    public id: number,
    public number: number,
    public title: string,
    public user: SimpleUser,
    public state: string,
    public html_url: string,
    public created_at: string,
  ) {}
}
