import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  selectedUserId: number | null;
  hasAccess: boolean;
}

const initialState: UiState = {
  selectedUserId: null,
  hasAccess: false,
};

const uiSlice = createSlice({
  name: 'ui',

  initialState,

  reducers: {
    setSelectedUser(
      state,
      action: PayloadAction<number>
    ) {
      state.selectedUserId = action.payload;
    },

    toggleAccess(state) {
      state.hasAccess = !state.hasAccess;
    },
  },
});

export const {
  setSelectedUser,
  toggleAccess,
} = uiSlice.actions;

export default uiSlice.reducer;