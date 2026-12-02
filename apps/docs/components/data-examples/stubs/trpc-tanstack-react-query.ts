import type { ReactNode } from "react";

import type {
  QueryClient,
  QueryKey,
  UseMutationOptions,
  UseQueryOptions,
} from "./tanstack-react-query";
import type {
  MutationProcedure,
  QueryProcedure,
  RouterRecord,
} from "./trpc-server";

type QueryOptionsExtra<Output> = Omit<
  UseQueryOptions<Output>,
  "queryKey" | "queryFn"
>;

type MutationOptionsExtra<Output, Input, Snapshot> = Omit<
  UseMutationOptions<Output, Input, Snapshot>,
  "mutationFn"
>;

type DecoratedQuery<Input, Output> = {
  queryOptions(
    input: Input,
    options?: QueryOptionsExtra<Output>,
  ): UseQueryOptions<Output>;
  queryKey(input?: Input): QueryKey;
  queryFilter(input?: Input): { queryKey: QueryKey };
};

type DecoratedMutation<Input, Output> = {
  mutationOptions<Snapshot = unknown>(
    options?: MutationOptionsExtra<Output, Input, Snapshot>,
  ): UseMutationOptions<Output, Input, Snapshot>;
};

type DecoratedProcedure<Entry> =
  Entry extends QueryProcedure<infer Input, infer Output>
    ? DecoratedQuery<Input, Output>
    : DecoratedMutationOrRouter<Entry>;

type DecoratedMutationOrRouter<Entry> =
  Entry extends MutationProcedure<infer Input, infer Output>
    ? DecoratedMutation<Input, Output>
    : DecoratedRouter<Entry>;

type DecoratedRouter<Router> = {
  [Key in keyof Router]: DecoratedProcedure<Router[Key]>;
};

type TRPCProviderProps = {
  children: ReactNode;
  queryClient: QueryClient;
  trpcClient: unknown;
};

export declare function createTRPCContext<Router extends RouterRecord>(): {
  TRPCProvider: (props: TRPCProviderProps) => ReactNode;
  useTRPC: () => DecoratedRouter<Router>;
};
