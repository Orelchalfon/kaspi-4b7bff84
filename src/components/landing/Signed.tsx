import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Keeps a signed amount ("+9", "+10") in one left-to-right run inside RTL Hebrew text.
 *
 * The "+" is a weak bidi character: without an LTR isolate around the whole value it binds to
 * the surrounding RTL context and renders after the digits ("9+"). `<bdi dir="ltr">` isolates the
 * sign and number together; tabular figures keep columns of amounts aligned.
 */
export function Signed({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={cn("tabular-nums", className)}>
      {children}
    </bdi>
  );
}
