import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/userSlices";
import postReducer from "./slices/postSlice";
export const store = configureStore({
  reducer: {
    users: userReducer,
    users: userReducer,
    posts: postReducer,
  },
});
