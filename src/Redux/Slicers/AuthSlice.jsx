import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { counterSlice } from "./CounterSlice";

export const login = createAsyncThunk(
  "auth/login",
  async ({ username, password }, { getState, rejectWithValue }) => {
    try {
      const states = getState();
      const response = await fetch("api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        return rejectWithValue("Invalid credentials");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialUser = {
  firstName: "Alireza",
  lastName: null,
  isAuth: false,
  token: null,
  error: null,
  loading: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState: initialUser,
  reducers: {
    logout: () => initialUser,
  },

  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.isAuth = true;
        state.firstName = action.payload.firstName;
        state.lastName = action.payload.lastName;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(counterSlice.actions.incrementByAmount, (state, action) => {
        state.firstName = `${state.firstName} ${action.payload.amount}`;
      });
  },
});

export const { logout } = authSlice.actions;
