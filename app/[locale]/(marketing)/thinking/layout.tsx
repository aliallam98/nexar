import type { ReactNode } from "react";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

export default function ThinkingLayout({
  children,
  sheet,
}: {
  children: ReactNode;
  // "sheet" is the @sheet parallel route slot (app/thinking/@sheet/*).
  // It's null on a normal visit and renders the intercepted modal when
  // navigation came from a <Link> on the grid page.
  sheet: ReactNode;
}) {
  return (
    <div
      className={`thinking-root`}
    >
      {children}
      {sheet}
    </div>
  );
}
