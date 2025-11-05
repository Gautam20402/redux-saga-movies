import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import movieReducer from "./Slice/movieSlice";
import movieSaga from "./Sagas/movieSaga";
import detailsReducer from "./Slice/detailsSlice";
import detailsSaga from "./Sagas/detailsSaga";
import { all } from "redux-saga/effects";

function* rootSaga() {
  yield all([movieSaga(), detailsSaga()]);
}

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    movies: movieReducer,
    details: detailsReducer,
  },
  middleware: (getDefault) =>
    getDefault({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;
