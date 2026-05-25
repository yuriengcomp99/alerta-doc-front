export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function parseApiError(response: Response): Promise<ApiError> {
  let message = response.statusText || "Erro na requisição";
  let code: string | undefined;

  try {
    const data = (await response.json()) as {
      error?: { message?: string; code?: string };
    };
    if (data.error?.message) message = data.error.message;
    code = data.error?.code;
  } catch {
    // body vazio ou não-JSON
  }

  return new ApiError(message, response.status, code);
}
