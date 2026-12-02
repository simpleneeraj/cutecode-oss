export type QueryKey = readonly unknown[];

export type QueryFunctionContext = {
  queryKey: QueryKey;
  signal: AbortSignal;
};

export type PlaceholderData<Data> =
  Data | ((previous: Data | undefined) => Data | undefined);

export type UseQueryOptions<Data> = {
  queryKey: QueryKey;
  queryFn?: (context: QueryFunctionContext) => Promise<Data>;
  placeholderData?: PlaceholderData<NoInfer<Data>>;
  enabled?: boolean;
};

export type UseQueryResult<Data> = {
  data: Data | undefined;
  error: Error | null;
  isPending: boolean;
  isFetching: boolean;
  isPlaceholderData: boolean;
};

export type UseMutationOptions<Data, Variables, Snapshot> = {
  mutationFn?: (variables: Variables) => Promise<Data>;
  onMutate?: (variables: Variables) => Promise<Snapshot> | Snapshot;
  onError?: (
    error: Error,
    variables: Variables,
    snapshot: Snapshot | undefined,
  ) => unknown;
  onSuccess?: (
    data: Data,
    variables: Variables,
    snapshot: Snapshot | undefined,
  ) => unknown;
  onSettled?: (
    data: Data | undefined,
    error: Error | null,
    variables: Variables,
    snapshot: Snapshot | undefined,
  ) => unknown;
};

export type UseMutationResult<Data, Variables> = {
  mutate: (variables: Variables) => void;
  mutateAsync: (variables: Variables) => Promise<Data>;
  isPending: boolean;
};

export type QueryFilters = {
  queryKey?: QueryKey;
};

export type QueryClient = {
  invalidateQueries(filters?: QueryFilters): Promise<void>;
  cancelQueries(filters?: QueryFilters): Promise<void>;
  getQueryData<Data>(queryKey: QueryKey): Data | undefined;
  setQueryData<Data>(
    queryKey: QueryKey,
    updater:
      Data | undefined | ((current: Data | undefined) => Data | undefined),
  ): Data | undefined;
};

export declare function keepPreviousData<Data>(
  previous: Data | undefined,
): Data | undefined;

export declare function useQuery<Data>(
  options: UseQueryOptions<Data>,
): UseQueryResult<Data>;

export declare function useMutation<Data, Variables, Snapshot = unknown>(
  options: UseMutationOptions<Data, Variables, Snapshot>,
): UseMutationResult<Data, Variables>;

export declare function useQueryClient(): QueryClient;
