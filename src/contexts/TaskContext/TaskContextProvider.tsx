import { useEffect, useState } from "react";

import { TaskContext } from "./TaskContext";
import { initialTaskState } from "./initialTaskState";

import type { TaskStateModel } from "../../models/TaskStateModel";

interface TaskProviderProps {
  children: React.ReactNode;
}

export function TaskContextProvider({ children }: TaskProviderProps) {
  const [state, setState] = useState<TaskStateModel>(initialTaskState);

  useEffect(() => {}, [state]);

  return (
    <TaskContext.Provider value={{ state, setState }}>
      {children}
    </TaskContext.Provider>
  );
}
