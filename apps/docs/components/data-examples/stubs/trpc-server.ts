export type QueryProcedure<Input, Output> = {
  query: (input: Input) => Output;
};

export type MutationProcedure<Input, Output> = {
  mutation: (input: Input) => Output;
};

export type RouterRecord = {
  [key: string]:
    | QueryProcedure<never, unknown>
    | MutationProcedure<never, unknown>
    | RouterRecord;
};

type ResolverOptions<Context, Input> = {
  input: Input;
  ctx: Context;
};

type Resolver<Context, Input, Output> = (
  options: ResolverOptions<Context, Input>,
) => Output | Promise<Output>;

type InputBuilder<Context, Input> = {
  query<Output>(
    resolver: Resolver<Context, Input, Output>,
  ): QueryProcedure<Input, Output>;
  mutation<Output>(
    resolver: Resolver<Context, Input, Output>,
  ): MutationProcedure<Input, Output>;
};

type ProcedureBuilder<Context> = {
  input<Input>(parser: (value: unknown) => Input): InputBuilder<Context, Input>;
};

type TRPCRoot<Context> = {
  router<Router extends RouterRecord>(record: Router): Router;
  procedure: ProcedureBuilder<Context>;
};

type TRPCBuilder<Context> = {
  create(): TRPCRoot<Context>;
};

export declare const initTRPC: {
  context<Context>(): TRPCBuilder<Context>;
  create(): TRPCRoot<object>;
};
