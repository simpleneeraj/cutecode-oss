export type ClientLoaderFunctionArgs = {
  request: Request;
  params: Record<string, string | undefined>;
};

export type Navigation = {
  state: "idle" | "loading" | "submitting";
};

export type Revalidator = {
  revalidate: () => Promise<void>;
  state: "idle" | "loading";
};

export type NavigateOptions = {
  replace?: boolean;
  preventScrollReset?: boolean;
};

export type SetURLSearchParams = (
  nextInit: Record<string, string>,
  navigateOptions?: NavigateOptions,
) => void;

export declare function useLoaderData<
  Loader extends (...args: never[]) => unknown,
>(): Awaited<ReturnType<Loader>>;

export declare function useNavigation(): Navigation;

export declare function useRevalidator(): Revalidator;

export declare function useSearchParams(): [
  URLSearchParams,
  SetURLSearchParams,
];
