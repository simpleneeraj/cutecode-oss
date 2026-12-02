export type PostgrestError = {
  message: string;
  details: string;
  hint: string;
  code: string;
};

export type PostgrestResponse<Result> =
  { data: Result; error: null } | { data: null; error: PostgrestError };

type SchemaOf<Database> = Database extends { public: infer Schema }
  ? Schema
  : never;

type TablesOf<Database> =
  SchemaOf<Database> extends { Tables: infer Tables } ? Tables : never;

type TableParts<Table> = Table extends {
  Row: infer Row;
  Insert: infer Insert;
  Update: infer Update;
}
  ? { row: Row; insert: Insert; update: Update }
  : never;

export type FilterBuilder<Row, Result> = PromiseLike<
  PostgrestResponse<Result>
> & {
  eq<Column extends keyof Row>(
    column: Column,
    value: Row[Column],
  ): FilterBuilder<Row, Result>;
  lt<Column extends keyof Row>(
    column: Column,
    value: Row[Column],
  ): FilterBuilder<Row, Result>;
  gt<Column extends keyof Row>(
    column: Column,
    value: Row[Column],
  ): FilterBuilder<Row, Result>;
};

export type QueryBuilder<Table> = {
  select(
    columns?: string,
  ): FilterBuilder<TableParts<Table>["row"], TableParts<Table>["row"][]>;
  insert(
    values: TableParts<Table>["insert"],
  ): FilterBuilder<TableParts<Table>["row"], null>;
  update(
    values: TableParts<Table>["update"],
  ): FilterBuilder<TableParts<Table>["row"], null>;
  delete(): FilterBuilder<TableParts<Table>["row"], null>;
};

export type PostgresChangesFilter = {
  event: string;
  schema: string;
  table?: string;
  filter?: string;
};

export type RealtimeChannel = {
  on(
    type: "postgres_changes",
    filter: PostgresChangesFilter,
    callback: (payload: unknown) => void,
  ): RealtimeChannel;
  subscribe(): RealtimeChannel;
};

export type SupabaseClient<Database> = {
  from<Name extends keyof TablesOf<Database>>(
    table: Name,
  ): QueryBuilder<TablesOf<Database>[Name]>;
  channel(name: string): RealtimeChannel;
  removeChannel(channel: RealtimeChannel): Promise<unknown>;
};

export declare function createClient<Database>(
  supabaseUrl: string,
  supabaseKey: string,
): SupabaseClient<Database>;
