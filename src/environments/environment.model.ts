export interface Environment {
  readonly production: boolean;
  readonly api: {
    readonly baseUrl: string;
    readonly prefix: string;
  };
}
