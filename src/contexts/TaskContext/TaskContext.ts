import { createContext, type Dispatch } from "react";

import { initialTaskState } from "./initialTaskState";

import type { TaskStateModel } from "../../models/TaskStateModel";

import type { TaskActionModel } from "./taskActions";

type TaskContextProps = {
  state: TaskStateModel;
  dispatch: Dispatch<TaskActionModel>;
};

export const TaskContext = createContext<TaskContextProps>({
  state: initialTaskState,
  dispatch: () => {},
});
