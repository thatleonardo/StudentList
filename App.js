// Atividade 2 · Lista de alunos
// Complete só os trechos marcados com TAREFA. O resto já está pronto.
import { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, Button, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { boletim, listarAlunos } from "./api";

// Pronto: o App mostra uma das duas telas, conforme haja ou não um aluno escolhido.
export default function App() {
  const [alunoEscolhido, setAlunoEscolhido] = useState(null);

  return (
    <View style={styles.tela}>
      {alunoEscolhido ? (
        <TelaBoletim aluno={alunoEscolhido} onVoltar={() => setAlunoEscolhido(null)} />
      ) : (
        <TelaLista onEscolher={setAlunoEscolhido} />
      )}
      <StatusBar style="auto" />
    </View>
  );
}

// ---------------------------------------------------------------------------
// Tela 1 · Lista de alunos
// ---------------------------------------------------------------------------
function TelaLista({ onEscolher }) {
  const [alunos, setAlunos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  // TAREFA 1 · Buscar os alunos quando a tela abrir
  //   Dentro de carregar():
  //     - chame "await listarAlunos()" e guarde o resultado com setAlunos(...)
  //     - se der erro (catch), guarde a mensagem com setErro(e.message)
  //     - no fim (finally), avise que terminou com setCarregando(false)
  useEffect(() => {
    async function carregar() {
      try {
        const lista = await listarAlunos();
        setAlunos(lista);
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  if (carregando) return <ActivityIndicator size="large" style={styles.centro} />;
  if (erro) return <Text style={styles.erro}>{erro}</Text>;

  return (
    <View style={styles.conteudo}>
      <Text style={styles.titulo}>Alunos</Text>

      {/* TAREFA 2 · Mostrar a lista
          Troque o <Text> abaixo por uma <FlatList> com:
            data={alunos}
            keyExtractor={(item) => String(item.id)}
            renderItem: um <Pressable style={styles.cartao}> que, ao ser tocado, chama onEscolher(item),
                        com o nome (style={styles.nome}) e a matrícula (style={styles.detalhe}) */}
      <FlatList
        data={alunos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable style={styles.cartao} onPress={() => onEscolher(item)}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.detalhe}>Matrícula: {item.matricula}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

// ---------------------------------------------------------------------------
// Tela 2 · Boletim do aluno escolhido
// ---------------------------------------------------------------------------
function TelaBoletim({ aluno, onVoltar }) {
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState(null);

  // TAREFA 3 · Buscar o boletim do aluno quando a tela abrir
  //   Igual à Tarefa 1, mas com "await boletim(aluno.id)", guardando com setDados(...)
  useEffect(() => {
    async function carregar() {
      try {
        const resposta = await boletim(aluno.id);
        setDados(resposta);
      } catch (e) {
        setErro(e.message);
      }
    }
    carregar();
  }, [aluno.id]);

  return (
    <View style={styles.conteudo}>
      <Button title="Voltar" onPress={onVoltar} />
      <Text style={styles.titulo}>{aluno.nome}</Text>
      <Text style={styles.detalhe}>{aluno.curso}</Text>

      {erro && <Text style={styles.erro}>{erro}</Text>}
      {!dados && !erro && <ActivityIndicator size="large" style={styles.centro} />}

      {/* TAREFA 3 (continuação) · Mostrar as notas
          Quando "dados" chegar, mostre uma <FlatList> com data={dados.lancamentos}.
          Cada item tem: disciplina, media, frequencia e situacao. Use um <View style={styles.cartao}>
          com a disciplina (styles.nome), "Média ... · Frequência ...%" (styles.detalhe)
          e a situação (styles.situacao). */}
      {dados && (
        <FlatList
          data={dados.lancamentos}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.cartao}>
              <Text style={styles.nome}>{item.disciplina}</Text>
              <Text style={styles.detalhe}>
                Média {item.media} · Frequência {item.frequencia}%
              </Text>
              <Text style={[styles.situacao, { color: corDaSituacao(item.situacao) }]}>
                {item.situacao}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

// TAREFA 4 · Uma cor para cada situação
//   Devolva verde para "APROVADO", laranja para "RECUPERACAO" e vermelho para as duas reprovações.
//   Depois, use na situação: style={[styles.situacao, { color: corDaSituacao(item.situacao) }]}
function corDaSituacao(situacao) {
  if (situacao === "APROVADO") return "#2E7D32";
  if (situacao === "RECUPERACAO") return "#EF6C00";
  if (situacao === "REPROVADO" || situacao === "REPROVADO_POR_FALTA") return "#C62828";
  return "#333333";
}

// Pronto: os estilos.
const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F4F6F8", paddingTop: 56 },
  conteudo: { flex: 1, paddingHorizontal: 16 },
  centro: { marginTop: 32 },
  titulo: { fontSize: 26, fontWeight: "bold", marginVertical: 12 },
  cartao: { backgroundColor: "#FFFFFF", padding: 14, borderRadius: 10, marginBottom: 10 },
  nome: { fontSize: 17, fontWeight: "600" },
  detalhe: { fontSize: 14, color: "#555555", marginTop: 2 },
  situacao: { fontSize: 14, fontWeight: "bold", marginTop: 6 },
  erro: { color: "#C5221F", fontSize: 16, margin: 16 },
});
