// src/pages/AuthPage.jsx
import Login from "../components/Auth/Login";
import Register from "../components/Auth/Register";

export default function AuthPage() {
  return (
    <div>
      <h1>Authentication</h1>
      <Login />
      <Register />
    </div>
  );
}
