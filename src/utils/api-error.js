class ApiError extends Error {
  constructor(
    statuCode,
    message = "Something went wrong",
    error = [],
    stack = "",
  ) {
    super(message);
    this.statuCode = statuCode;
    this.data = null;
    this.message = message;
    this.success = false;
    this.error = error;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };
