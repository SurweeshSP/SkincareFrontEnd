// Simple AI mock orchestrator that returns suggestions after "thinking"
export const thinkSuggestion = async (context: any) => {
  // Simulate variable thinking time
  const delay = 700 + Math.floor(Math.random() * 700);
  await new Promise((r) => setTimeout(r, delay));
  return {
    id: `s_${Date.now()}`,
    title: 'Try a 6-minute breathing exercise',
    confidence: 0.86,
    reason: 'Recent shorter sleep and elevated focus drift',
  };
};