export const track = (event: string, payload?: any) => {
  // replace with real analytics provider
  console.log('[ANALYTICS]', event, payload ?? {});
};