import { useEffect, useReducer } from "react";

import { TaskContext } from "./TaskContext";
import { taskReducer } from "./taskReducer";
import { initialTaskState } from "./initialTaskState";

import { TimerWorkerManager } from "../../workers/TimerWorkerManager";

interface TaskProviderProps {
  children: React.ReactNode;
}

export function TaskContextProvider({ children }: TaskProviderProps) {
  const [state, dispatch] = useReducer(taskReducer, initialTaskState);

  const worker = TimerWorkerManager.getInstance();

  worker.onmessage((e) => {
    const countDownSeconds = e.data;

    console.log(countDownSeconds);

    if (countDownSeconds <= 0) {
      console.log("Worker completado.");
      worker.terminate();
    }
  });

  useEffect(() => {
    if (!state.activeTask) {
      console.log("Sem tarefa ativa, worker terminado.");
      worker.terminate();
    }

    worker.postMessage(state);
  }, [state, worker]);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
