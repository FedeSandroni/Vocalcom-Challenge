export type ApiError = {
  message?: string;
  code?: number;
};

export type ApiResult<T> = {
  success?: boolean;
  data?: T;
  error?: ApiError;
};
