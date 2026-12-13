
import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import Login from "./Login";

export default function App() {
  const [sessao, setSessao] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function iniciar() {
      const { data } = await supabase.auth.getSession();
      setSessao(data.session);
      setCarregando(false);
    }

    iniciar();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_evento, novaSessao) => {
        setSessao(novaSessao);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    async function carregarPerfil() {
      if (!sessao?.user) {
        setPerfil(null);
        return;
      }

      const { data, error } = await supabase
        .from("perfis_usuarios")
        .select("nome, cargo, perfil, ativo")
        .eq("id", sessao.user.id)
        .single();

      if (error || !data || !data.ativo) {
        await supabase.auth.signOut();
        setPerfil(null);
        return;
      }

      setPerfil(data);
    }

    carregarPerfil();
  }, [sessao]);

  async function sair() {
    await supabase.auth.signOut();
  }

  if (carregando) {
    return <div className="carregando">Carregando DDH...</div>;
  }

  if (!sessao) {
    return <Login />;
  }

  if (!perfil) {
    return <div className="carregando">Verificando acesso...</div>;
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>DDH</h1>
        <p>Gestão de Sondagem</p>
        <hr />
        <nav>
          <span>Dashboard</span>
          <span>Boletins</span>
          <span>Equipes</span>
          <span>Projetos</span>
          <span>Sondas</span>
          {perfil.perfil !== "campo" && <span>Colaboradores</span>}
          {perfil.perfil === "administrador" && <span>Usuários</span>}
        </nav>
        <div className="usuario">
          <strong>{perfil.nome}</strong>
          <small>{perfil.perfil}</small>
          <button onClick={sair}>Sair</button>
        </div>
      </aside>

      <main className="conteudo">
        <h2>Bem-vindo ao DDH</h2>
        <p>Sistema de Gestão e Controle de Sondagem.</p>
        <div className="painel">
          <h3>Painel principal</h3>
          <p>O acesso foi realizado com sucesso.</p>
          <p>Os módulos operacionais serão implementados nas próximas etapas.</p>
        </div>
      </main>
    </div>
  );
}
