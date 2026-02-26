import "./styles/theme.css";
import "./styles/global.css";

import { TaskContextProvider } from "./contexts/TaskContext/TaskContextProvider.tsx";

import { MessagesContainer } from "./components/MessagesContainer/index.tsx";

import { MainRouter } from "./routers/MainRouter/index.tsx";

export function App() {
  return (
    <TaskContextProvider>
      <MessagesContainer>
        <MainRouter />
      </MessagesContainer>
    </TaskContextProvider>
  );
}
