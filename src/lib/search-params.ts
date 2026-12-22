type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** One URL parameter. Undefined when it's missing or empty. Use in Suspense. */
export async function readParam(searchParams: SearchParams, name: string) {
  const value = (await searchParams)[name];
  return (Array.isArray(value) ? value[0] : value) || undefined;
}
