import { PortableText } from "@portabletext/react";
import type { ReactNode } from "react";
import ProjectImage from "./project-image";
import { PortableTextBlock } from "@/lib/sanity";

function renderTableCell(text: string): ReactNode {
  if (!text) return null;
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.875em] px-1.5 py-0.5 rounded-md bg-muted border border-foreground/10 text-foreground whitespace-nowrap"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const components: any = {
  types: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    image: ({ value }: any) => {
      return (
        <figure className="my-8">
          <div className="aspect-video relative rounded-2xl overflow-hidden border border-foreground/10 bg-muted">
            <ProjectImage
              image={value}
              alt={value.alt || "Content image"}
              title="Content image"
              className="w-full h-full"
              objectFit="contain"
            />
          </div>
          {value.caption && (
            <figcaption className="text-center font-mono text-xs text-muted-foreground mt-3">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    codeBlock: ({ value }: any) => (
      <div className="my-6 rounded-2xl overflow-hidden border border-foreground/10 bg-card shadow-xs">
        {value.language && (
          <div className="px-4 py-2 border-b border-foreground/10 bg-muted/60 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {value.language}
          </div>
        )}
        <pre className="p-4 sm:p-5 overflow-x-auto bg-background/70 text-foreground">
          <code
            className={`language-${value.language || "text"} font-mono text-xs sm:text-[13px] leading-[1.4]`}
          >
            {value.code}
          </code>
        </pre>
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    table: ({ value }: any) => {
      const rows: Array<{ _key?: string; cells?: string[] }> = Array.isArray(
        value?.rows
      )
        ? value.rows
        : [];
      if (rows.length === 0) return null;

      const hasHeaderRow = value?.hasHeaderRow !== false;
      const headerRow = hasHeaderRow ? rows[0] : null;
      const bodyRows = hasHeaderRow ? rows.slice(1) : rows;
      const colCount = rows.reduce(
        (max, row) => Math.max(max, row.cells?.length || 0),
        0
      );

      return (
        <figure className="my-6">
          <div className="overflow-x-auto rounded-2xl border border-foreground/10 bg-card shadow-xs">
            <table className="w-full border-collapse text-left text-sm">
              {headerRow && (
                <thead className="bg-muted/60 border-b border-foreground/10">
                  <tr>
                    {Array.from({ length: colCount }).map((_, idx) => (
                      <th
                        key={idx}
                        className="px-4 py-3 font-semibold text-foreground whitespace-nowrap"
                      >
                        {renderTableCell(headerRow.cells?.[idx] ?? "")}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody className="divide-y divide-foreground/10">
                {bodyRows.map((row, rowIdx) => (
                  <tr
                    key={row._key || rowIdx}
                    className="transition-colors hover:bg-muted/40"
                  >
                    {Array.from({ length: colCount }).map((_, cellIdx) => (
                      <td
                        key={cellIdx}
                        className="px-4 py-3 text-muted-foreground align-top leading-relaxed"
                      >
                        {renderTableCell(row.cells?.[cellIdx] ?? "")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {value?.caption && (
            <figcaption className="text-center font-mono text-xs text-muted-foreground mt-2.5">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h1: ({ children }: any) => (
      <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-10 mb-4 leading-tight">
        {children}
      </h1>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h2: ({ children }: any) => (
      <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-10 mb-4 pb-2 border-b border-foreground/10 leading-snug">
        {children}
      </h2>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h3: ({ children }: any) => (
      <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-8 mb-3 leading-snug">
        {children}
      </h3>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h4: ({ children }: any) => (
      <h4 className="font-heading text-lg font-semibold text-foreground mt-6 mb-2">
        {children}
      </h4>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    normal: ({ children }: any) => (
      <p className="text-base sm:text-[17px] text-muted-foreground leading-[1.75] mb-5">
        {children}
      </p>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    blockquote: ({ children }: any) => (
      <blockquote className="my-6 pl-5 pr-4 py-3 rounded-r-2xl border-l-4 border-[#4285F4] bg-card text-foreground/90 italic leading-relaxed">
        {children}
      </blockquote>
    ),
  },
  list: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    bullet: ({ children }: any) => (
      <ul className="list-disc pl-6 text-muted-foreground mb-5 space-y-2 marker:text-[#4285F4]">
        {children}
      </ul>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    number: ({ children }: any) => (
      <ol className="list-decimal pl-6 text-muted-foreground mb-5 space-y-2 marker:font-mono marker:text-foreground/70">
        {children}
      </ol>
    ),
  },
  listItem: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    bullet: ({ children }: any) => (
      <li className="text-base sm:text-[17px] leading-[1.7] text-muted-foreground pl-1">
        {children}
      </li>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    number: ({ children }: any) => (
      <li className="text-base sm:text-[17px] leading-[1.7] text-muted-foreground pl-1">
        {children}
      </li>
    ),
  },
  marks: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    strong: ({ children }: any) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    em: ({ children }: any) => (
      <em className="italic text-foreground/90">{children}</em>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    code: ({ children }: any) => (
      <code className="font-mono text-[0.875em] px-1.5 py-0.5 rounded-md bg-muted border border-foreground/10 text-foreground">
        {children}
      </code>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    link: ({ value, children }: any) => (
      <a
        href={value?.href || "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#1A56DB] dark:text-[#8AB4F8] underline decoration-[#4285F4]/40 underline-offset-4 hover:decoration-[#4285F4] transition-colors duration-150"
      >
        {children}
      </a>
    ),
  },
};

interface RichTextProps {
  value: PortableTextBlock[];
  className?: string;
}

export default function RichText({ value, className = "" }: RichTextProps) {
  return (
    <div className={`max-w-none text-foreground ${className}`}>
      <PortableText value={value} components={components} />
    </div>
  );
}
