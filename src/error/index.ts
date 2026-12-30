type HttpErrorOptions = ErrorOptions & { field?: string };

export class HttpError extends Error {
  field?: string;

  constructor(
    message: string,
    public statusCode: number,
    options?: HttpErrorOptions,
  ) {
    super(message, options);
    this.name = new.target.name;
    this.field = options?.field;
  }
}

export class BadRequestError extends HttpError {
  constructor(message: string) {
    super(message, 400);
  }
}

export class NotFoundError extends HttpError {
  constructor(message: string) {
    super(message, 404);
  }
}

export class ConflictError extends HttpError {
  constructor(message: string, options?: HttpErrorOptions) {
    super(message, 409, options);
  }
}
