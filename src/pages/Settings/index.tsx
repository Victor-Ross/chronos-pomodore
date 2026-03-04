import { SaveIcon } from "lucide-react";
import { useEffect, useRef } from "react";

import { MainTemplate } from "../../templates/MainTemplate";

import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";

import { showMessage } from "../../adapters/showMessage";

import { Heading } from "../../components/Heading";
import { Container } from "../../components/Container";
import { DefaultInput } from "../../components/DefaultInput";
import { DefaultButton } from "../../components/DefaultButton";
import { TaskActionTypes } from "../../contexts/TaskContext/taskActions";

export function SettingsPage() {
  const { state, dispatch } = useTaskContext();

  const workTimeInputRef = useRef<HTMLInputElement>(null);
  const shortBreakTimeInputRef = useRef<HTMLInputElement>(null);
  const longBreakTimeInputRef = useRef<HTMLInputElement>(null);

  function handleSaveSettings(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    showMessage.dismiss();

    const workTime = Number(workTimeInputRef.current?.value);
    const shortBreakTime = Number(shortBreakTimeInputRef.current?.value);
    const longBreakTime = Number(longBreakTimeInputRef.current?.value);

    if (isNaN(workTime)) {
      showMessage.error("Por favor use apenas números para o tempo de foco.");
      return;
    }

    if (isNaN(shortBreakTime)) {
      showMessage.error("Por favor use apenas números para o descanso curto.");
      return;
    }

    if (isNaN(longBreakTime)) {
      showMessage.error("Por favor use apenas números para o descanso longo.");
      return;
    }

    if (workTime < 1 || workTime > 99) {
      showMessage.error("Foco deve estar entre 1 e 99 minutos.");
      return;
    }

    if (shortBreakTime < 1 || shortBreakTime > 30) {
      showMessage.error("Desanso curto deve estar entre 1 e 15 minutos.");
      return;
    }

    if (longBreakTime < 1 || longBreakTime > 60) {
      showMessage.error("Desanso longo deve estar entre 1 e 30 minutos.");
      return;
    }

    dispatch({
      type: TaskActionTypes.CHANGE_SETTINGS,
      payload: {
        workTime,
        shortBreakTime,
        longBreakTime,
      },
    });

    showMessage.success("Configurações salvas com sucesso.");
  }

  useEffect(() => {
    document.title = "Configurações - Chronos Pomodoro";
  }, []);

  return (
    <MainTemplate>
      <Container>
        <Heading>Configurações</Heading>
        <Container>
          <p style={{ textAlign: "center" }}>
            Modifique as configurações para tempo de foco, descanso curto e
            descanso longo
          </p>
        </Container>
        <form className="form" onSubmit={handleSaveSettings}>
          <div className="formRow">
            <DefaultInput
              id="workTime"
              labelText="Foco"
              ref={workTimeInputRef}
              defaultValue={state.config.workTime}
              type="number"
            />
          </div>
          <div className="formRow">
            <DefaultInput
              id="shortBreakTime"
              labelText="Descanso curto"
              ref={shortBreakTimeInputRef}
              defaultValue={state.config.shortBreakTime}
              type="number"
            />
          </div>
          <div className="formRow">
            <DefaultInput
              id="longBreakTime"
              labelText="Descanso longo"
              ref={longBreakTimeInputRef}
              defaultValue={state.config.longBreakTime}
              type="number"
            />
          </div>

          <div className="formRow">
            <DefaultButton
              icon={<SaveIcon />}
              aria-label="Salvar mudanças nas configurações."
              title="Salvar mudanças nas configurações."
            />
          </div>
        </form>
      </Container>
    </MainTemplate>
  );
}
