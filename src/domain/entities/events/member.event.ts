import { SimpleUser } from '@domain/entities/shared';

export class MemberEventPayload {
  constructor(
    public action: string,
    public member: SimpleUser,
  ) {}
}
