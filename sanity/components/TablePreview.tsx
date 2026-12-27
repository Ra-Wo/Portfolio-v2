import type { PreviewProps } from "sanity";
import React from "react";

interface TableRow {
  _key?: string;
  cells?: string[];
}

interface TablePreviewProps extends PreviewProps {
  rows?: TableRow[];
  hasHeaderRow?: boolean;
  caption?: string;
}

function renderCellPreview(text: string): React.ReactNode {
  if (!text) return "";
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          style={{
            fontFamily: "monospace",
            fontSize: "0.85em",
            padding: "1px 4px",
            borderRadius: "4px",
            backgroundColor: "rgba(128, 128, 128, 0.2)",
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function TablePreview(props: TablePreviewProps) {
  const { rows = [], hasHeaderRow = true, caption } = props;

  if (!rows.length) {
    return (
      <div
        style={{
          padding: "12px 14px",
          fontSize: "13px",
          opacity: 0.7,
        }}
      >
        Empty table — click to add rows
      </div>
    );
  }

  const headerRow = hasHeaderRow ? rows[0] : null;
  const bodyRows = hasHeaderRow ? rows.slice(1) : rows;
  const colCount = rows.reduce(
    (max, r) => Math.max(max, r.cells?.length || 0),
    0
  );

  return (
    <div style={{ padding: "8px 4px", width: "100%", overflowX: "auto" }}>
      {caption && (
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            marginBottom: "6px",
            opacity: 0.85,
          }}
        >
          {caption}
        </div>
      )}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "12px",
          lineHeight: 1.4,
        }}
      >
        {headerRow && (
          <thead>
            <tr>
              {Array.from({ length: colCount }).map((_, idx) => (
                <th
                  key={idx}
                  style={{
                    textAlign: "left",
                    fontWeight: 600,
                    padding: "6px 8px",
                    border: "1px solid rgba(128, 128, 128, 0.3)",
                    backgroundColor: "rgba(128, 128, 128, 0.14)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {renderCellPreview(headerRow.cells?.[idx] ?? "")}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {bodyRows.map((row, rowIdx) => (
            <tr key={row._key || rowIdx}>
              {Array.from({ length: colCount }).map((_, cellIdx) => (
                <td
                  key={cellIdx}
                  style={{
                    padding: "5px 8px",
                    border: "1px solid rgba(128, 128, 128, 0.25)",
                    verticalAlign: "top",
                  }}
                >
                  {renderCellPreview(row.cells?.[cellIdx] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
