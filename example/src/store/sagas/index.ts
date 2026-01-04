import { all } from "redux-saga/effects";
import { watchAPISagas } from "api-store";

export default function* rootSaga() {
  yield all([watchAPISagas()]);
}
