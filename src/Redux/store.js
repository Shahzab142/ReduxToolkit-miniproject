import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../App/counterSlice";

export const store = configureStore({
    reducer: {
        counter: counterReducer,
    },
});