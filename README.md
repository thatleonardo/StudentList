# Atividade 2 - Lista de alunos com API

App em React Native (Expo) com duas telas que busca os dados da API do Sistema Acadêmico.

- **Alunos:** lista com nome e matrícula. Tocar num aluno abre o boletim.
- **Boletim:** nome e curso do aluno e, para cada disciplina, a média, a frequência e a situação (verde para aprovado, laranja para recuperação e vermelho para reprovado).

## Como rodar

```bash
npm install
npx expo start
```

Depois é só ler o QR code com o Expo Go no celular.

## Arquivos

- `App.js`: as duas telas e os estilos.
- `api.js`: as funções que conversam com a API (`listarAlunos` e `boletim`), entregue pronto pelo professor.
