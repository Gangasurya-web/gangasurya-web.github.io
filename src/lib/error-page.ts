export function renderErrorPage(error: unknown): string {
  const message = error instanceof Error ? error.message : 'Something went wrong';
  return `<!DOCTYPE html>
<html>
  <head><title>Error</title></head>
  <body>
    <h1>500 - Server Error</h1>
    <p>${message}</p>
  </body>
</html>`;
}