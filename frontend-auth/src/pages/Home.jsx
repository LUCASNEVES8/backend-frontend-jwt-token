import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

export default function Home() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleChange({ target }) {
    const { name, value } = target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  }

  function validate() {
    if (!form.email || !form.password) {
      return "Preencha todos os campos";
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return "Email inválido";
    }

    return null;
  }

  async function handleLogin(e) {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      return setError(validationError);
    }

    try {
      setLoading(true);

      const res = await api.post("/login", form);

      // salvar token
      localStorage.setItem("token", res.data.token);

      navigate("/adm");
    } catch (err) {
      setError("Email ou senha inválidos");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <div className="login-box glass">
        <h2 className="login-title">Login</h2>

        <form onSubmit={handleLogin} noValidate>

          {/* erro */}
          {error && <p className="error-text">{error}</p>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            aria-label="Email"
            className={error ? "input-error" : ""}
          />

          <input
            type="password"
            name="password"
            placeholder="Senha"
            value={form.password}
            onChange={handleChange}
            aria-label="Senha"
            className={error ? "input-error" : ""}
          />

          <button
            type="submit"
            className={`login-btn ${loading ? "loading" : ""}`}
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

        </form>
      </div>
    </div>
  );
}