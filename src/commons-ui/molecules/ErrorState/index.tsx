"use client";

import { CircleAlertIcon } from "lucide-react";

import { EmptyState } from "@commons-ui/molecules/EmptyState";
import { Button } from "@commons-ui/systems/button";

type ErrorStateProps = {
  title?: string;
  description?: string;
  /** Defaults to reloading the page */
  onRetry?: () => void;
};

export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this right now. Please try again in a moment.",
  onRetry = () => window.location.reload(),
}: ErrorStateProps) {
  return (
    <div role="alert">
      <EmptyState icon={<CircleAlertIcon className="size-6" />} title={title} description={description}>
        <Button variant="outline" className="cta px-6" onClick={onRetry}>
          Try again
        </Button>
      </EmptyState>
    </div>
  );
}
