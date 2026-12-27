import { htmlToBlocks, type DeserializerRule } from "@portabletext/block-tools";
import type { OnPasteFn } from "@portabletext/editor";
import {
  PortableTextInput,
  type ArrayOfObjectsInputProps,
  type ArraySchemaType,
  type PortableTextBlock,
  type PortableTextInputProps,
  type TypedObject,
} from "sanity";
import { useCallback } from "react";

function makeKey(): string {
  return Math.random().toString(36).slice(2, 10);
}

function extractCellText(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent || "";
  }
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return "";
  }
  const el = node as Element;
  const tag = el.tagName.toLowerCase();

  if (tag === "br") {
    return " ";
  }

  let inner = "";
  el.childNodes.forEach((child) => {
    inner += extractCellText(child);
  });

  if (tag === "code") {
    const trimmed = inner.trim();
    if (!trimmed) return "";
    // Avoid double-wrapping if text already has backticks
    if (trimmed.startsWith("`") && trimmed.endsWith("`")) {
      return ` ${trimmed} `;
    }
    return ` \`${trimmed}\` `;
  }

  return inner;
}

function normalizeCellText(el: Element): string {
  return extractCellText(el).replace(/\s+/g, " ").trim();
}

function htmlTableToBlock(tableEl: Element) {
  const allRows = Array.from(tableEl.querySelectorAll("tr")).filter(
    (tr) => tr.closest("table") === tableEl
  );

  if (allRows.length === 0) {
    return null;
  }

  const hasThead = tableEl.querySelector("thead tr") !== null;
  const firstRowHasTh =
    allRows[0].querySelectorAll("th").length > 0 &&
    allRows[0].querySelectorAll("td").length === 0;
  const hasHeaderRow = hasThead || firstRowHasTh;

  const captionEl = tableEl.querySelector(":scope > caption");
  const caption = captionEl?.textContent?.replace(/\s+/g, " ").trim();

  const rows = allRows
    .map((tr) => {
      const cells = Array.from(tr.querySelectorAll(":scope > th, :scope > td")).map(
        (cell) => normalizeCellText(cell)
      );
      return {
        _key: makeKey(),
        _type: "row",
        cells,
      };
    })
    .filter((row) => row.cells.length > 0);

  if (rows.length === 0) {
    return null;
  }

  return {
    _key: makeKey(),
    _type: "table",
    hasHeaderRow,
    ...(caption ? { caption } : {}),
    rows,
  };
}

function isMarkdownSeparatorRow(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|") && !trimmed.includes("-")) return false;
  const stripped = trimmed.replace(/^\||\|$/g, "");
  const cells = stripped.split("|");
  return (
    cells.length >= 2 &&
    cells.every((cell) => /^:?-{2,}:?$/.test(cell.trim()))
  );
}

function splitMarkdownRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\||\|$/g, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

const LANGUAGE_ALIASES: Record<string, string> = {
  js: "javascript",
  javascript: "javascript",
  ts: "typescript",
  typescript: "typescript",
  jsx: "jsx",
  tsx: "jsx",
  react: "jsx",
  sh: "bash",
  shell: "bash",
  bash: "bash",
  zsh: "bash",
  console: "bash",
  terminal: "bash",
  go: "go",
  golang: "go",
  py: "python",
  python: "python",
  html: "html",
  css: "css",
  json: "json",
  yml: "yaml",
  yaml: "yaml",
  sql: "sql",
  md: "markdown",
  markdown: "markdown",
  text: "text",
  txt: "text",
  plain: "text",
  plaintext: "text",
};

function normalizeLanguage(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const key = raw.trim().toLowerCase();
  return LANGUAGE_ALIASES[key] || undefined;
}

function detectPreLanguage(preEl: Element): string | undefined {
  // Check <code class="language-..."> or <pre class="language-...">
  const candidates = [
    preEl.querySelector("code")?.className || "",
    preEl.className || "",
    preEl.parentElement?.className || "",
  ];

  for (const cls of candidates) {
    const langMatch = cls.match(/(?:^|\s)(?:language|lang)-([a-z0-9]+)/i);
    if (langMatch) {
      const normalized = normalizeLanguage(langMatch[1]);
      if (normalized) return normalized;
    }
    const ghMatch = cls.match(/(?:^|\s)highlight-source-([a-z0-9]+)/i);
    if (ghMatch) {
      const normalized = normalizeLanguage(ghMatch[1]);
      if (normalized) return normalized;
    }
  }

  const dataLang =
    preEl.getAttribute("data-language") ||
    preEl.querySelector("code")?.getAttribute("data-language") ||
    preEl.parentElement?.getAttribute("data-language");
  return normalizeLanguage(dataLang);
}

function htmlPreToCodeBlock(preEl: Element) {
  const codeEl = preEl.querySelector("code");
  const raw = (codeEl ? codeEl.textContent : preEl.textContent) || "";
  const code = raw.replace(/\r\n/g, "\n").replace(/\n+$/, "");
  if (!code.trim()) {
    return null;
  }

  const language = detectPreLanguage(preEl);
  return {
    _key: makeKey(),
    _type: "codeBlock",
    ...(language ? { language } : {}),
    code,
  };
}

function parseMarkdownPaste(text: string) {
  const lines = text.split(/\r?\n/);
  const blocks: Array<Record<string, unknown>> = [];
  let i = 0;
  let foundSpecial = false;

  while (i < lines.length) {
    const line = lines[i];
    const fenceMatch = line.match(/^```([a-z0-9_-]*)\s*$/i);
    if (fenceMatch) {
      foundSpecial = true;
      const language = normalizeLanguage(fenceMatch[1]);
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1; // skip closing ```
      blocks.push({
        _key: makeKey(),
        _type: "codeBlock",
        ...(language ? { language } : {}),
        code: codeLines.join("\n"),
      });
      continue;
    }

    const nextLine = lines[i + 1];
    if (
      line &&
      nextLine &&
      line.includes("|") &&
      isMarkdownSeparatorRow(nextLine)
    ) {
      foundSpecial = true;
      const headerCells = splitMarkdownRow(line);
      const rows = [
        {
          _key: makeKey(),
          _type: "row",
          cells: headerCells,
        },
      ];

      i += 2;
      while (i < lines.length && lines[i].trim().includes("|")) {
        const rowCells = splitMarkdownRow(lines[i]);
        if (rowCells.length > 0) {
          rows.push({
            _key: makeKey(),
            _type: "row",
            cells: rowCells,
          });
        }
        i += 1;
      }

      blocks.push({
        _key: makeKey(),
        _type: "table",
        hasHeaderRow: true,
        rows,
      });
      continue;
    }

    const trimmed = line.trim();
    if (trimmed) {
      blocks.push({
        _key: makeKey(),
        _type: "block",
        style: "normal",
        markDefs: [],
        children: [
          {
            _key: makeKey(),
            _type: "span",
            marks: [],
            text: line,
          },
        ],
      });
    }
    i += 1;
  }

  return foundSpecial ? blocks : null;
}

const tableDeserializerRule: DeserializerRule = {
  deserialize(el, _next, createBlock) {
    if (
      el.nodeType === Node.ELEMENT_NODE &&
      (el as Element).tagName.toLowerCase() === "table"
    ) {
      const tableBlock = htmlTableToBlock(el as Element);
      if (tableBlock) {
        return createBlock(tableBlock);
      }
    }
    return undefined;
  },
};

const preDeserializerRule: DeserializerRule = {
  deserialize(el, _next, createBlock) {
    if (
      el.nodeType === Node.ELEMENT_NODE &&
      (el as Element).tagName.toLowerCase() === "pre"
    ) {
      const codeBlock = htmlPreToCodeBlock(el as Element);
      if (codeBlock) {
        return createBlock(codeBlock);
      }
    }
    return undefined;
  },
};

export function RichContentInput(props: ArrayOfObjectsInputProps) {
  const schemaType = props.schemaType as ArraySchemaType<PortableTextBlock>;

  const handlePaste = useCallback<OnPasteFn>(
    (data) => {
      const clipboardData = data.event.clipboardData;
      if (!clipboardData) return undefined;

      const html = clipboardData.getData("text/html");
      if (html && /<(table|pre)[\s>]/i.test(html)) {
        try {
          const blocks = htmlToBlocks(html, schemaType, {
            rules: [tableDeserializerRule, preDeserializerRule],
          });
          if (blocks.length > 0) {
            return { insert: blocks as unknown as TypedObject[] };
          }
        } catch (err) {
          console.error("Failed to parse pasted HTML content:", err);
        }
      }

      const plainText = clipboardData.getData("text/plain");
      if (plainText && (plainText.includes("|") || plainText.includes("```"))) {
        const mdBlocks = parseMarkdownPaste(plainText);
        if (mdBlocks && mdBlocks.length > 0) {
          return { insert: mdBlocks as unknown as TypedObject[] };
        }
      }

      return undefined;
    },
    [schemaType]
  );

  return (
    <PortableTextInput
      {...(props as unknown as PortableTextInputProps)}
      onPaste={handlePaste}
    />
  );
}
