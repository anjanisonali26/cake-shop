"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * Fetches the whole product page once the customer shows interest, so the card
 * photo can morph straight into it. Doing this for every card at once would run
 * into the API's rate limit.
 */
export function ProductLink({ href, ...props }: React.ComponentProps<typeof Link>) {
  const [interested, setInterested] = useState(false);
  const show = () => setInterested(true);
  return <Link {...props} href={href} prefetch={interested ? true : null} onPointerEnter={show} onFocus={show} />;
}
