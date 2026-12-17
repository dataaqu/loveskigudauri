"use client";

/**
 * A script that runs while the HTML is being parsed, before first paint. React never runs
 * scripts it creates in the browser and warns about them, so there it is rendered inert.
 */
export function InlineScript({ code }: { code: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
