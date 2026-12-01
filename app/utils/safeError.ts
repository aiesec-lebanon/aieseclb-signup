import axios from "axios";

type SafeErrorDetails = {
  status?: number;
  code?: string;
  reason?: string;
  message: string;
};

// Never log a whole axios error: it holds personal data and bearer tokens.
export function describeError(err: unknown): SafeErrorDetails {
  if (axios.isAxiosError<{ error?: { status?: unknown } }>(err)) {
    const reason = err.response?.data?.error?.status;

    return {
      status: err.response?.status,
      code: err.code,
      reason: typeof reason === "string" ? reason : undefined,
      message: err.message,
    };
  }

  return { message: err instanceof Error ? err.message : "Unknown error" };
}
