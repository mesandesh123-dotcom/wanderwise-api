class ValidationError extends Error {
  constructor(errorOrMessage = [], maybeErrors = []) {
    const message =
      typeof errorOrMessage === "string"
        ? errorOrMessage
        : "validation failed ";
    const errors =
      typeof errorOrMessage === "string"
        ? Array.isArray(maybeErrors)
          ? maybeErrors
          : []
        : Array.isArray(errorOrMessage)
        ? errorOrMessage
        : [];

    super(message);
    this.name = "ValidationError";
    this.statusCode = 400;
    this.errors = errors;
  }
}

export default ValidationError;
