export class Release {
  constructor(
    public id: number,
    public tag_name: string,
    public name: string,
    public draft: boolean,
    public prerelease: boolean,
    public html_url: string,
    public published_at: string,
    public created_at: string,
  ) {}
}
