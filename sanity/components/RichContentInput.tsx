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

function parseMarkdownTablePaste(text: string) {
  const lines = text.split(/\r?\n/);
  const blocks: Array<Record<string, unknown>> = [];
  let i = 0;
  let foundTable = false;

  while (i < lines.length) {
    const line = lines[i];
    const nextLine = lines[i + 1];

    if (
      line &&
      nextLine &&
      line.includes("|") &&
      isMarkdownSeparatorRow(nextLine)
    ) {
      foundTable = true;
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

  return foundTable ? blocks : null;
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

export function RichContentInput(props: ArrayOfObjectsInputProps) {
  const schemaType = props.schemaType as ArraySchemaType<PortableTextBlock>;

  const handlePaste = useCallback<OnPasteFn>(
    (data) => {
      const clipboardData = data.event.clipboardData;
      if (!clipboardData) return undefined;

      const html = clipboardData.getData("text/html");
      if (html && /<table[\s>]/i.test(html)) {
        try {
          const blocks = htmlToBlocks(html, schemaType, {
            rules: [tableDeserializerRule],
          });
          if (blocks.length > 0) {
            return { insert: blocks as unknown as TypedObject[] };
          }
        } catch (err) {
          console.error("Failed to parse pasted HTML table:", err);
        }
      }

      const plainText = clipboardData.getData("text/plain");
      if (plainText && plainText.includes("|")) {
        const mdBlocks = parseMarkdownTablePaste(plainText);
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
