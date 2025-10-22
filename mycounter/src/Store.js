import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./CounterSlice"

export var store = configureStore({
    reducer : {
        counter : counterReducer
    }
})