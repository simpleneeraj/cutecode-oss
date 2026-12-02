type FunctionKinds = {
  query: "query";
  mutation: "mutation";
  action: "action";
};

export type FunctionType = keyof FunctionKinds;

export type FunctionReference<Type extends FunctionType, Args, Return> = {
  type: Type;
  args: Args;
  returns: Return;
};

export declare function makeFunctionReference<
  Type extends FunctionType,
  Args,
  Return,
>(name: string): FunctionReference<Type, Args, Return>;
