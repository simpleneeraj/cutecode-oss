export type StandardPathSegment = {
  readonly key: PropertyKey;
};

export type StandardIssue = {
  readonly message: string;
  readonly path?: ReadonlyArray<PropertyKey | StandardPathSegment> | undefined;
};

export type StandardSuccess<Output> = {
  readonly value: Output;
  readonly issues?: undefined;
};

export type StandardFailure = {
  readonly issues: ReadonlyArray<StandardIssue>;
};

export type StandardResult<Output> = StandardSuccess<Output> | StandardFailure;

export type StandardTypes<Input, Output> = {
  readonly input: Input;
  readonly output: Output;
};

export type StandardProps<Input, Output> = {
  readonly version: 1;
  readonly vendor: string;
  readonly validate: (value: unknown) => StandardResult<Output> | Promise<StandardResult<Output>>;
  readonly types?: StandardTypes<Input, Output> | undefined;
};

export type StandardSchemaV1<Input = unknown, Output = Input> = {
  readonly "~standard": StandardProps<Input, Output>;
};

export type InferInput<Schema extends StandardSchemaV1> = NonNullable<Schema["~standard"]["types"]>["input"];

export type InferOutput<Schema extends StandardSchemaV1> = NonNullable<Schema["~standard"]["types"]>["output"];
