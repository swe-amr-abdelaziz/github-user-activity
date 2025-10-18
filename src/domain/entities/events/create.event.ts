export class CreateEventPayload {
  constructor(
    public ref: string,
    public ref_type: string,
    public master_branch: string,
    public description: string | null,
  ) {}
}
