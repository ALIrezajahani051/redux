import { configureStore } from "@reduxjs/toolkit";
import { counterSlice } from "./Slicers/CounterSlice";
import { authSlice } from "./Slicers/AuthSlice";
import { loadingSlice } from "./Slicers/LoadingSlice";

export default configureStore({
  reducer: {
    counter: counterSlice.reducer,
    auth: authSlice.reducer,
    loading: loadingSlice.reducer,
  },
});
