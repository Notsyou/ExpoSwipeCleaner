// Reminder wording that quotes the last saved library summary. Pure, so it can be tested.
const fmt = (b) => (b >= 1024 ** 3 ? `${(b / 1024 ** 3).toFixed(1)} GB` : `${Math.round(b / 1024 ** 2)} MB`);

const BODIES = {
  gentle:   (size) => `Last check: ${size} could be cleared. Got a minute to swipe?`,
  progress: (size) => `Pick up your review: ${size} was still recoverable last time.`,
  storage:  (size) => `Old screenshots and duplicates held ${size} at last check.`,
};

// null when there isn't enough data to quote a figure
export const numbersBody = (phrasingId, summary, minAnalysed) => {
  if (!summary || !BODIES[phrasingId]) return null;
  const enough = Math.max(summary.analysedPhotos, Math.round(summary.photos * summary.sizesMeasuredRatio)) >= minAnalysed;
  if (!enough || !(summary.recoverableBytes >= 1024 ** 2)) return null;
  const size = (summary.sizesMeasuredRatio < 0.9 ? '~' : '') + fmt(summary.recoverableBytes);
  return BODIES[phrasingId](size);
};
