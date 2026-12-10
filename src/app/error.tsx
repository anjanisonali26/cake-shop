"use client";

import { ErrorState } from "@commons-ui/molecules/ErrorState";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return <ErrorState onRetry={retry} />;
}
