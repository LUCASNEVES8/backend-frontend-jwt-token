import { useState } from "react";
import api from "../services/api";

export default function Adm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange({ target }) {
    const { name, value } = target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // limpa mensagens ao digitar
    setError("");
    setSuccess("");
  }

  function validate() {
    if (!form.email || !form.password) {
      return "Preencha todos os campos";
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return "Email inválido";
    }

    if (form.password.length < 4) {
      return "A senha deve ter pelo menos 4 caracteres";
    }

    return null;
  }

  async function handleRegister(e) {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      return setError(validationError);
    }

    try {
      setLoading(true);

      await api.post("/register", form);

      setSuccess("Usuário cadastrado com sucesso!");
      setForm({ email: "", password: "" });

    } catch (err) {
      setError("Erro ao cadastrar usuário");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="adm-container">
      <div className="adm-box">
        <h2 className="adm-title">Cadastro de Usuário</h2>

        <form onSubmit={handleRegister} noValidate>
          
          {/* Feedback */}
          {error && <p className="error-text">{error}</p>}
          {success && <p className="success-text">{success}</p>}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            aria-label="Email"
            className={error ? "input-error" : ""}
          />

          {/* Senha */}
          <input
            type="password"
            name="password"
            placeholder="Senha"
            value={form.password}
            onChange={handleChange}
            aria-label="Senha"
            className={error ? "input-error" : ""}
          />

          {/* Botão */}
          <button
            className={`adm-btn ${loading ? "loading" : ""}`}
            disabled={loading}
          >
            {loading ? "Cadastrando..." : "Cadastrar"}
          </button>

        </form>
      </div>
    </div>
  );
}