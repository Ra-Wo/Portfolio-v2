import { defineField, defineType } from "sanity";
import { TablePreview } from "../components/TablePreview";

export const tableType = defineType({
  name: "table",
  title: "Table",
  type: "object",
  fields: [
    defineField({
      name: "caption",
      title: "Caption (optional)",
      type: "string",
    }),
    defineField({
      name: "hasHeaderRow",
      title: "First row is header",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "rows",
      title: "Rows",
      type: "array",
      description:
        "Wrap text in backticks like `DB_PORT` to render inline code inside cells.",
      of: [
        {
          type: "object",
          name: "row",
          title: "Row",
          fields: [
            {
              name: "cells",
              title: "Cells",
              type: "array",
              of: [{ type: "string" }],
            },
          ],
          preview: {
            select: {
              cells: "cells",
            },
            prepare({ cells }) {
              return {
                title: Array.isArray(cells)
                  ? cells.join("  |  ")
                  : "Empty row",
              };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      rows: "rows",
      hasHeaderRow: "hasHeaderRow",
      caption: "caption",
    },
  },
  components: {
    preview: TablePreview,
  },
});
