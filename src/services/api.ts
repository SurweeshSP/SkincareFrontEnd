// Mock API layer for demo purposes
export const fetchNodes = async () => {
  // simulate delay
  await new Promise((r) => setTimeout(r, 280));
  return [
    { id: 'a', title: 'Sleep Score', score: 82, timeLabel: '7h 12m' },
    { id: 'b', title: 'Morning Rhythm', score: 71, timeLabel: 'AM' },
    { id: 'c', title: 'Focus Index', score: 64, timeLabel: 'Now' },
    { id: 'd', title: 'Recovery', score: 90, timeLabel: '24h' },
  ];
};

export const fetchInsights = async () => {
  await new Promise((r) => setTimeout(r, 360));
  return [
    { id: 'i1', title: 'You slept 20m longer than usual', detail: 'Consistent wake time maintained' },
    { id: 'i2', title: 'Evening calm improved', detail: 'Breathed for 10 minutes' },
  ];
};

export const fetchHistory = async () => {
  await new Promise((r) => setTimeout(r, 250));
  return [
    { id: 'h1', title: 'Sleep', value: '7h 12m', date: '2025-12-24' },
    { id: 'h2', title: 'Focus', value: '64', date: '2025-12-23' },
  ];
};