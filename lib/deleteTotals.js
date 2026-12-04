// Splits a delete attempt into what really went and what stayed behind.
// sizes: Map id -> { bytes, measured }
export const splitDeleted = (queue, failedIds, sizes) => {
  const failedSet = new Set(failedIds);
  const deleted = queue.filter((id) => !failedSet.has(id));
  const failed = queue.filter((id) => failedSet.has(id));
  const total = (ids) => ids.reduce((acc, id) => acc + (sizes.get(id)?.bytes ?? 0), 0);
  return {
    deleted, failed,
    bytes: total(deleted),
    known: deleted.filter((id) => sizes.get(id)?.measured).length,
    failedBytes: total(failed),
  };
};
