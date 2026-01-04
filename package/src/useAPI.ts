import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increaseCount, decreaseCount, fetchAPI } from "./apiSlice";
import { Fn, RootState, Key } from "./types";

export interface UseAPIReturnType<R = unknown, P = unknown> {
  res: R;
  loading: boolean;
  loaded: boolean;
  error: Error | null;
  invoke: (params?: P) => void;
}

export interface UseAPIOptions<F extends Fn = Fn> {
  key?: Key;
  fn: F;
}

export function useAPI<R = unknown, P = unknown, F extends Fn = Fn>(
  options: UseAPIOptions<F>
): UseAPIReturnType<R, P> {
  const key = React.useRef<Key>(options.key || Symbol()).current;
  const { fn } = options;
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(increaseCount({ key }));
    return () => {
      dispatch(decreaseCount({ key }));
    };
  }, [key, dispatch]);

  const invoke = React.useCallback(
    (params?: P) => {
      dispatch(fetchAPI({ key, fn, params }));
    },
    [dispatch, key, fn]
  );

  const loading = useSelector(
    (state: RootState) => state.api.loading[key] || false
  );
  const loaded = useSelector(
    (state: RootState) => state.api.loaded[key] || false
  );
  const error = useSelector(
    (state: RootState) => state.api.errors[key] || null
  );
  const res = useSelector((state: RootState) => state.api.res[key]) as R;

  return {
    invoke,
    loading,
    loaded,
    error,
    res,
  };
}
