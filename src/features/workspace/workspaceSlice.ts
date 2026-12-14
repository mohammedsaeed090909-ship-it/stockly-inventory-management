import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface WorkspaceState {
  activeWorkspaceId: string | null;
}

const initialState: WorkspaceState = {
  activeWorkspaceId: null,
};

const workspaceSlice = createSlice({
  name: 'workspace',
  initialState,
  reducers: {
    setActiveWorkspace: (state, action: PayloadAction<string>) => {
      state.activeWorkspaceId = action.payload;
    },
    clearActiveWorkspace: (state) => {
      state.activeWorkspaceId = null;
    },
  },
});

export const { setActiveWorkspace, clearActiveWorkspace } = workspaceSlice.actions;

export default workspaceSlice.reducer;
