import { SimpleUser } from '@domain/entities/shared';

export class Comment {
  constructor(
    public id: number,
    public body: string,
    public user: SimpleUser,
    public commit_id: string,
    public html_url: string,
    public path: string,
    public created_at: string,
  ) {}
}
