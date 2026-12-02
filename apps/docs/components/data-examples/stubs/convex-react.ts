import type { FunctionReference } from "./convex-server";

export type OptimisticLocalStore = {
  getQuery<Args, Return>(
    query: FunctionReference<"query", Args, Return>,
    args: Args,
  ): Return | undefined;
  setQuery<Args, Return>(
    query: FunctionReference<"query", Args, Return>,
    args: Args,
    value: Return | undefined,
  ): void;
};

export type OptimisticUpdate<Args> = (
  localStore: OptimisticLocalStore,
  args: Args,
) => void;

export type ReactMutation<Args, Return> = {
  (args: Args): Promise<Return>;
  withOptimisticUpdate(
    optimisticUpdate: OptimisticUpdate<Args>,
  ): ReactMutation<Args, Return>;
};

export declare function useQuery<Args, Return>(
  query: FunctionReference<"query", Args, Return>,
  args: Args,
): Return | undefined;

export declare function useMutation<Args, Return>(
  mutation: FunctionReference<"mutation", Args, Return>,
): ReactMutation<Args, Return>;
