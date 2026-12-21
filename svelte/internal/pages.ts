/** Page numbers to show. `null` marks a gap of two or more hidden pages. */
export function pages(
  current: number,
  count: number,
  siblings: number,
  boundary: number,
): (number | null)[] {
  // Keep the number of items constant, so buttons do not move while paging.
  const span = siblings * 2;
  const start = Math.max(Math.min(current - siblings, count - boundary - span - 1), boundary + 2);
  const end = Math.min(Math.max(current + siblings, boundary + span + 2), count - boundary - 1);

  const shown = Array.from({ length: Math.max(count, 0) }, (_, index) => index + 1).filter(
    (page) => page <= boundary || page > count - boundary || (page >= start && page <= end),
  );

  return shown.flatMap((page, index) => {
    const skipped = index > 0 ? page - shown[index - 1] - 1 : page - 1;
    if (skipped === 0) return [page];
    // A gap of one page takes the same space as the page itself.
    return skipped === 1 ? [page - 1, page] : [null, page];
  });
}
