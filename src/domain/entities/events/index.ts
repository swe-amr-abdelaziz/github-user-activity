// Import all event payloads
import { CommitCommentEventPayload } from './commit-comment.event';
import { CreateEventPayload } from './create.event';
import { DeleteEventPayload } from './delete.event';
import { ForkEventPayload } from './fork.event';
import { GollumEventPayload } from './gollum.event';
import { IssueCommentEventPayload } from './issue-comment.event';
import { IssuesEventPayload } from './issues.event';
import { MemberEventPayload } from './member.event';
import { PublicEventPayload } from './public.event';
import { PullRequestEventPayload } from './pull-request.event';
import { PullRequestReviewCommentEventPayload } from './pull-request-review-comment.event';
import { PullRequestReviewEventPayload } from './pull-request-review.event';
import { PushEventPayload } from './push.event';
import { ReleaseEventPayload } from './release.event';
import { WatchEventPayload } from './watch.event';

// Export all event payloads
export { CommitCommentEventPayload } from './commit-comment.event';
export { CreateEventPayload } from './create.event';
export { DeleteEventPayload } from './delete.event';
export { ForkEventPayload } from './fork.event';
export { GollumEventPayload } from './gollum.event';
export { IssueCommentEventPayload } from './issue-comment.event';
export { IssuesEventPayload } from './issues.event';
export { MemberEventPayload } from './member.event';
export { PublicEventPayload } from './public.event';
export { PullRequestEventPayload } from './pull-request.event';
export { PullRequestReviewCommentEventPayload } from './pull-request-review-comment.event';
export { PullRequestReviewEventPayload } from './pull-request-review.event';
export { PushEventPayload } from './push.event';
export { ReleaseEventPayload } from './release.event';
export { WatchEventPayload } from './watch.event';

export type EventPayload =
  | CreateEventPayload
  | DeleteEventPayload
  | ForkEventPayload
  | IssuesEventPayload
  | IssueCommentEventPayload
  | PullRequestEventPayload
  | PullRequestReviewEventPayload
  | PullRequestReviewCommentEventPayload
  | PushEventPayload
  | WatchEventPayload
  | ReleaseEventPayload
  | MemberEventPayload
  | PublicEventPayload
  | GollumEventPayload
  | CommitCommentEventPayload;
