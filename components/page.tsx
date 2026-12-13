import { ViewTransition, type ReactNode } from "react";

/** Every page sits in this, so navigating fades one out and lifts the next in. */
export function Page({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="main" className="mx-auto w-full max-w-5xl px-5 pt-16 pb-24 sm:px-8 sm:pt-24">
        {children}
      </main>
    </ViewTransition>
  );
}
