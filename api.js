// api.js · PRONTO. Você não precisa alterar este arquivo.
//
// Conversa com a API do Sistema Acadêmico, publicada na internet. Na primeira chamada, ele cria
// uma conta só para o seu app e entra nela; toda conta nova já vem com 4 alunos e as notas deles.
//
// Use só estas duas funções, sempre com await:
//   const alunos = await listarAlunos();
//       -> [{ id, nome, matricula, email, curso }, ...]
//   const dados = await boletim(aluno.id);
//       -> { aluno: {...}, lancamentos: [{ id, disciplina, media, frequencia, situacao }, ...],
//            media_geral, resumo }
// Se a API não responder, as funções lançam um erro (use try/catch).

const BASE = "https://www.machinarius.com.br/aulas/api-academico";

let token = null;
let entrando = null;

async function entrar() {
  const email = `app${Date.now()}${Math.floor(Math.random() * 1e6)}@aula.com`;
  const senha = "senha123";
  const json = { "Content-Type": "application/json" };
  await fetch(`${BASE}/register`, {
    method: "POST", headers: json,
    body: JSON.stringify({ nome: "App da turma", email, senha }),
  });
  const r = await fetch(`${BASE}/login`, {
    method: "POST", headers: json,
    body: JSON.stringify({ username: email, password: senha }),
  });
  if (!r.ok) throw new Error("Não foi possível entrar na API.");
  token = (await r.json()).token;
}

async function pedir(caminho) {
  if (!token) {
    entrando = entrando || entrar();
    try { await entrando; } finally { entrando = null; }
  }
  let r = await fetch(`${BASE}${caminho}`, { headers: { Authorization: `Bearer ${token}` } });
  if (r.status === 401) {
    // A API reinicia de vez em quando e esquece as contas: entra de novo e repete o pedido.
    token = null;
    await entrar();
    r = await fetch(`${BASE}${caminho}`, { headers: { Authorization: `Bearer ${token}` } });
  }
  if (!r.ok) throw new Error(`A API respondeu ${r.status} em ${caminho}.`);
  return r.json();
}

export function listarAlunos() {
  return pedir("/alunos");
}

export function boletim(alunoId) {
  return pedir(`/alunos/${alunoId}/boletim`);
}
