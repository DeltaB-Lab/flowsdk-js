export class FeedFlowError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FeedFlowError';
  }
}

export class AuthenticationError extends FeedFlowError {
  constructor(message: string) {
    super(message);
    this.name = 'AuthenticationError';
  }
}

export class RateLimitError extends FeedFlowError {
  constructor(message: string) {
    super(message);
    this.name = 'RateLimitError';
  }
}

export class ValidationError extends FeedFlowError {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends FeedFlowError {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}