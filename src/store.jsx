import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './features/counter';

const store = configureStore({
    reducer:{
        Counter: counterReducer
    }

})

export default store