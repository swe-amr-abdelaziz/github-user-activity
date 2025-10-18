import { SimpleUser } from '@domain/entities/shared';

export class Forkee {
  constructor(
    public id: number,
    public name: string,
    public full_name: string,
    public owner: SimpleUser,
    public html_url: string,
  ) {}
}
