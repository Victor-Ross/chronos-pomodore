import { useRef, type FormEvent } from "react";
import { PlayCircleIcon, StopCircleIcon } from "lucide-react";

import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";

import { Cycles } from "../Cycles";
import { DefaultInput } from "../DefaultInput";
import { DefaultButton } from "../DefaultButton";

import type { TaskModel } from "../../models/TaskModel";

import { TaskActionTypes } from "../../contexts/TaskContext/taskActions";

import { getNextCycleType } from "../../utils/getNextCycleType";

export function MainForm() {
  const { state, dispatch } = useTaskContext();

  const taskNameInput = useRef<HTMLInputElement>(null);

  const nextCycleType = getNextCycleType(state.currentCycle);

  function handleCreateNewTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (taskNameInput.current === null) return;

    const taskName = taskNameInput.current.value.trim();

    if (!taskName) {
      alert("Digite o nome da tarefa");
      return;
    }

    const newTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      startDate: Date.now(),
      completeDate: null,
      interruptDate: null,
      duration: state.config[nextCycleType],
      type: nextCycleType,
    };

    dispatch({ type: TaskActionTypes.START_TASK, payload: newTask });
  }

  function handleInterruptTask() {
    dispatch({ type: TaskActionTypes.INTERRUPT_TASK });
  }

  return (
    <form className="form" onSubmit={handleCreateNewTask}>
      <div className="formRow">
        <DefaultInput
          id="input"
          type="text"
          labelText="task"
          placeholder="Digite algo"
          //@ts-expect-error problem with typing
          ref={taskNameInput}
          disabled={!!state.activeTask}
        />
      </div>

      {state.currentCycle > 0 && (
        <div className="formRow">
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
      )}

      <div className="formRow">
        <Cycles />
      </div>

      <div className="formRow">
        {!state.activeTask && (
          <DefaultButton
            aria-label="Iniciar nova tarefa"
            title="Iniciar nova tarefa"
            type="submit"
            icon={<PlayCircleIcon />}
            key="Este é o botão de submit"
          />
        )}

        {!!state.activeTask && (
          <DefaultButton
            aria-label="Interromper tarefa atual"
            title="Interromper tarefa atual"
            type="button"
            color="red"
            icon={<StopCircleIcon />}
            onClick={handleInterruptTask}
            key="Não enviar o form"
          />
        )}
      </div>
    </form>
  );
}
