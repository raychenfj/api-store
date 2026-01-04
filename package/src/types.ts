export type Key = string | symbol;
export type Fn = (params: unknown) => unknown;

export interface APIState {
  res: Record<Key, unknown>;
  count: Record<Key, number>;
  loading: Record<Key, boolean>;
  loaded: Record<Key, boolean>;
  errors: Record<Key, Error | null>;
}

export interface APIBasePayload {
  key: Key;
}

export interface FetchAPIPayload<P = unknown, F extends Fn = Fn>
  extends APIBasePayload {
  fn: F;
  params: P;
}

export interface APISuccessPayload<T = unknown> extends APIBasePayload {
  res: T;
}

export interface APISFailurePayload extends APIBasePayload {
  error: Error;
}

export interface RootState {
  api: APIState;
}
