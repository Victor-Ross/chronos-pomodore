import { createContext, type Dispatch } from "react";

import { initialTaskState } from "./initialTaskState";

import type { TaskStateModel } from "../../models/TaskStateModel";

type TaskContextProps = {
  state: TaskStateModel;
  setState: Dispatch<React.SetStateAction<TaskStateModel>>;
};

export const TaskContext = createContext<TaskContextProps>({
  state: initialTaskState,
  setState: () => {},
});
