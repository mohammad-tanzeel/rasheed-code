export default function payloadToCacheKey(payload: Record<string, any>, prefix: string) {
  const sortedPayload = Object.keys(payload)
    .sort((a, b) => a.localeCompare(b))
    .reduce<Record<string, any>>((acc, key) => {
      acc[key as string] = payload[key as string];
      return acc;
    }, {});

  return `${prefix}-${JSON.stringify(sortedPayload)}`;
}
