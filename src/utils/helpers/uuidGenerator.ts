export function generateTempCustomUUID(): string {
  const randomPart = crypto.randomUUID(); // browser/node crypto API
  return `temp-${randomPart}`;
}
