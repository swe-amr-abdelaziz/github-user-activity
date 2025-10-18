import { Comment } from '@domain/entities/core';

export class CommitCommentEventPayload {
  constructor(
    public action: string,
    public comment: Pick<Comment, 'id' | 'body' | 'user' | 'commit_id' | 'html_url'>,
  ) {}
}
