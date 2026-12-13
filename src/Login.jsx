
import { useState } from "react";
import { supabase } from "./supabase";
import { Activity, LockKeyhole, Mail } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar(event) {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: senha
    });

    if (error) {
      setErro("E-mail ou senha inválidos. Verifique seus dados.");
    }

    setCarregando(false);
  }

  return (
    <main className="login-container">
      <form className="login-card" onSubmit={entrar}>
        <div className="login-logo">
          <Activity size={38} />
        </div>

        <h1>DDH</h1>
        <p>Gestão e Controle de Sondagem</p>

        <label htmlFor="email">E-mail</label>
        <div className="login-input">
          <Mail size={18} />
          <input
            id="email"
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <label htmlFor="senha">Senha</label>
        <div className="login-input">
          <LockKeyhole size={18} />
          <input
            id="senha"
            type="password"
            placeholder="Sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        {erro && <div className="login-erro">{erro}</div>}

        <button className="login-botao" disabled={carregando}>
          {carregando ? "Entrando..." : "Entrar no sistema"}
        </button>

        <small>Acesso exclusivo para usuários autorizados.</small>
      </form>
    </main>
  );
}
