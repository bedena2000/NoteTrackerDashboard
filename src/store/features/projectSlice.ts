import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

type ProjectsState = Project[];

const initialState: ProjectsState = [];

export const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    addProject(
      state: ProjectsState,
      action: PayloadAction<{ name: string; description: string }>,
    ) {
      const { name, description } = action.payload;

      const newProject: Project = {
        id: Date.now().toString(),
        name,
        description,
        createdAt: new Date().toISOString(),
      };

      state.push(newProject);
    },
  },
});

export const { addProject } = projectSlice.actions;
export default projectSlice.reducer;
