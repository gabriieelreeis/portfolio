// A schema.org node of the page's JSON-LD graph.
export type SchemaNode = Record<string, unknown>;

export interface PageMeta {
  title: string;
  description: string;
  // Path without the language prefix, e.g. "/trabalhos/mei-facil".
  path: string;
  // Share image of the page: public/og/<locale>/<image>.jpg
  image: string;
  type: 'website' | 'article';
  schema: readonly SchemaNode[];
}
