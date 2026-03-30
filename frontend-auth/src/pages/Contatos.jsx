import { useState } from "react";
import "../styles/contatos.css";

export default function Contatos() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    mensagem: "",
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

    setError("");
    setSuccess("");
  }

  function validate() {
    if (!form.nome || !form.email || !form.mensagem) {
      return "Preencha todos os campos";
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return "Email inválido";
    }

    if (form.mensagem.length < 5) {
      return "Mensagem muito curta";
    }

    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      return setError(validationError);
    }

    try {
      setLoading(true);

      // Simulação de envio (pode integrar API depois)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSuccess("Mensagem enviada com sucesso!");
      setForm({ nome: "", email: "", mensagem: "" });

    } catch {
      setError("Erro ao enviar mensagem");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="contato-container">
      <div className="contato-box">
        <h2 className="contato-title">Contato</h2>

        <form onSubmit={handleSubmit} noValidate>

          {/* Feedback */}
          {error && <p className="error-text">{error}</p>}
          {success && <p className="success-text">{success}</p>}

          {/* Nome */}
          <input
            type="text"
            name="nome"
            placeholder="Nome"
            value={form.nome}
            onChange={handleChange}
            aria-label="Nome"
            className={error ? "input-error" : ""}
          />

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

          {/* Mensagem */}
          <textarea
            name="mensagem"
            placeholder="Mensagem"
            value={form.mensagem}
            onChange={handleChange}
            aria-label="Mensagem"
            rows="4"
            className={error ? "input-error" : ""}
          />

          {/* Botão */}
          <button
            className={`contato-btn ${loading ? "loading" : ""}`}
            disabled={loading}
          >
            {loading ? "Enviando..." : "Enviar"}
          </button>

        </form>
      </div>
    </div>
  );
}