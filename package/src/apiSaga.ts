import { call, put, takeEvery, select } from "redux-saga/effects";
import { PayloadAction } from "@reduxjs/toolkit";
import { APIState, FetchAPIPayload } from "./types";
import {
  fetchAPI,
  fetchAPIStart,
  fetchAPIFailure,
  fetchAPISuccess,
} from "./apiSlice";
import { RootState } from "./types";

function* fetchAPISaga(action: PayloadAction<FetchAPIPayload>) {
  const { key, fn, params } = action.payload;
  try {
    const apiState: APIState = yield select((state: RootState) => state.api);

    if (apiState.loading[key]) {
      return;
    }
    yield put(fetchAPIStart({ key }));

    const res: unknown = yield call(fn, params);

    yield put(fetchAPISuccess({ key, res }));
  } catch (error) {
    console.error(error);
    if (error instanceof Error) {
      yield put(fetchAPIFailure({ key, error }));
    }
  }
}

export function* watchAPISagas() {
  yield takeEvery(fetchAPI.type, fetchAPISaga);
}
