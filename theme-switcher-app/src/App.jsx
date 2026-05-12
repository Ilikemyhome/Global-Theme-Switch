import ThemeSwitcher from "./ThemeSwitcher";
import DiscoSwitch from "./DiscoSwitcher";
import "./App.css";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Hello Theme!</h1>
      <p>Toggle the switch to change themes</p>

      <ThemeSwitcher />

      <h2>Or go full rave mode</h2>
      <DiscoSwitch />
    </div>
  );
}
