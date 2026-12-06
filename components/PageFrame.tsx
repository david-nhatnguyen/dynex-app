import Script from "next/script";
import type { PageDocument, PageScript } from "@/lib/markup";
import { runsAsJavaScript } from "@/lib/markup";

function safeInline(code: string) {
  return code.replace(/</g, "\\u003c");
}

function DataScript({ script }: { script: PageScript }) {
  if (script.src) {
    return <script id={script.id} type={script.type} src={script.src} />;
  }
  const html = script.code ? safeInline(script.code) : undefined;
  return <script id={script.id} type={script.type} dangerouslySetInnerHTML={html ? { __html: html } : undefined} />;
}

/** Inline clone JS via plain script tag — next/script appendChild throws on large hubs TRANSLATIONS. */
function InlineJs({ script }: { script: PageScript }) {
  return (
    <script
      id={script.id}
      type={script.type || "text/javascript"}
      dangerouslySetInnerHTML={{ __html: safeInline(script.code || "") }}
    />
  );
}

export function PageFrame({ doc }: { doc: PageDocument }) {
  return (
    <>
      <main>
        <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: doc.styles }} />
        <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: doc.body }} />
      </main>
      {doc.scripts.map((script) =>
        runsAsJavaScript(script.type) ? (
          script.src ? (
            <Script key={script.id} id={script.id} src={script.src} type={script.type} strategy="afterInteractive" />
          ) : (
            <InlineJs key={script.id} script={script} />
          )
        ) : (
          <DataScript key={script.id} script={script} />
        ),
      )}
    </>
  );
}
