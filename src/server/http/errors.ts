export type AppErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INVALID_TOKEN"
  | "TOKEN_EXPIRED"
  | "RATE_LIMITED"
  | "UPLOAD_ERROR"
  | "EXTERNAL_SERVICE_ERROR"
  | "INTERNAL_ERROR"
  | "EMAIL_ALREADY_EXISTS"
  | "ALREADY_HAS_WEDDING"
  | "LAST_ADMIN"
  | "GUEST_LIMIT_EXCEEDED"
  | "INVITATION_ALREADY_ACCEPTED";

export class AppError extends Error {
  readonly code: AppErrorCode;
  readonly status: number;
  readonly details?: Record<string, string>;

  constructor(
    code: AppErrorCode,
    message: string,
    status: number,
    details?: Record<string, string>,
  ) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.status = status;
    this.details = details;
  }
}
