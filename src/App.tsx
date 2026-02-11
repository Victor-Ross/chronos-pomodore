import "./styles/theme.css";
import "./styles/global.css";

import { TaskContextProvider } from "./contexts/TaskContext/TaskContextProvider.tsx";

import { HomePage } from "./pages/Home";

export function App() {
  return (
    <TaskContextProvider>
      <HomePage />
    </TaskContextProvider>
  );
}
