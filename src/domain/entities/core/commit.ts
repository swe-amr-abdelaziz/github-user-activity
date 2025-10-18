export class Commit {
  constructor(
    public sha: string,
    public message: string,
    public author: { name: string; email: string },
  ) {}
}
