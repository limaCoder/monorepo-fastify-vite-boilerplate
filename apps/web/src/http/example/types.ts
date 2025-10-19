type GetExampleRequest = {
  params: {
    page: number;
    limit: number;
  };
  signal: AbortSignal;
};

type GetExampleResponse = {
  message: string;
};

export type { GetExampleRequest, GetExampleResponse };
