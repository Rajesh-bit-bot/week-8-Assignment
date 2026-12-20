import { useState } from "react";
import AuthForm from "./components/AuthForm";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { token, login, register } = useAuth();
  const [mode, setMode] = useState("login");

  if (token) return <Dashboard />;

  return (
    <main className="auth-page">
      <div className="auth-decoration"><div className="orb orb-one"></div><div className="orb orb-two"></div><div className="decoration-copy"><p className="eyebrow">LESS CHAOS. MORE CLARITY.</p><h2>Small steps.<br />Big progress.</h2><p>Plan your work, focus on what matters, and celebrate every completed task.</p></div></div>
      <div className="auth-side"><AuthForm mode={mode} onSubmit={mode === "login" ? login : register} onSwitch={() => setMode(mode === "login" ? "register" : "login")} /></div>
    </main>
  );
}
