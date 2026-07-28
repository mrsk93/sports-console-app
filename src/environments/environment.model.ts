export interface Environment {
  readonly production: boolean;
  readonly useMockApi: boolean;
  readonly api: {
    readonly baseUrl: string;
    readonly prefix: string;
  };
}
