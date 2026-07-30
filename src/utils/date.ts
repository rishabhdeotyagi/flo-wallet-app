// src/utils/date.ts
export const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  const now  = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / 86400000);

  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7)  return `${days} days ago`;

  return date.toLocaleDateString('en-IN', {
    day:   'numeric',
    month: 'short',
    year:  'numeric',
  });
};

export const formatTime = (isoString: string): string => {
  return new Date(isoString).toLocaleTimeString('en-IN', {
    hour:   '2-digit',
    minute: '2-digit',
  });
};

export const groupByDate = <T extends { timestamp: string }>(
  items: T[]
): Record<string, T[]> => {
  return items.reduce((groups, item) => {
    const label = formatDate(item.timestamp);
    if (!groups[label]) groups[label] = [];
    groups[label].push(item);
    return groups;
  }, {} as Record<string, T[]>);
};