import { type SchemaTypeDefinition } from "sanity";
import { projectType } from "./project";
import { tableType } from "./table";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectType, tableType],
};
