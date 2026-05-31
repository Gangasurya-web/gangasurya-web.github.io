let lastError: unknown = null;

export function captureError(err: unknown) {
  lastError = err;
}

export function consumeLastCapturedError() {
  const err = lastError;
  lastError = null;
  return err;
}