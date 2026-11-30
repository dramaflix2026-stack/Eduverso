export function classifyCandidate({id, width, height, format, digest, previousDigests, pendingIds, matchingIds}) {
  if (!pendingIds.has(id)) return "outside_queue";
  if (format !== "WEBP" || width !== 1024 || height !== 1024) return "invalid_format_or_dimensions";
  if (previousDigests.has(digest)) return "unchanged_or_duplicate";
  if (matchingIds.length > 1) return "duplicate_across_candidates";
  return "awaiting_anatomical_review";
}
