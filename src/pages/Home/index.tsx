import { MainForm } from "../../components/MainForm";
import { Container } from "../../components/Container";
import { CountDown } from "../../components/CountDown";
import { MainTemplate } from "../../templates/MainTemplate";

export function HomePage() {
  return (
    <MainTemplate>
      <Container>
        <CountDown />
      </Container>

      <Container>
        <MainForm />
      </Container>
    </MainTemplate>
  );
}
