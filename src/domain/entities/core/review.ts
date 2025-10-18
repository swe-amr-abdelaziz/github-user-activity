import { SimpleUser } from '@domain/entities/shared';

export class Review {
  constructor(
    public id: number,
    public user: SimpleUser,
    public body: string,
    public state: string,
  ) {}
}
