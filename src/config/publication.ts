/** Deployment/indexing remains owner-gated; this phase never changes this switch. */
export const indexingAuthorized = false;
export type PublicationEntry = {
  path: string;
  implemented: boolean;
  published: boolean;
  indexable: boolean;
  contentApproved: boolean;
};
export function indexablePaths(entries: readonly PublicationEntry[], enabled: boolean) {
  return enabled
    ? entries
        .filter(
          (entry) =>
            entry.implemented && entry.published && entry.indexable && entry.contentApproved,
        )
        .map((entry) => entry.path)
    : [];
}
