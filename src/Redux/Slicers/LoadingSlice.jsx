import { createSlice } from "@reduxjs/toolkit";

export const loadingSlice = createSlice({
  name: "loading",
  initialState: false,


  
  extraReducers: (builder) => {
    builder
      .addMatcher(
        (action) => action.type.endsWith("/pending"),
        () => true
      )
      .addMatcher(
        (action) => action.type.endsWith("/fulfilled"),
        () => false
      )

      .addMatcher(
        (action) => action.type.endsWith("/rejected"),
        () => false
      );
  },
});

