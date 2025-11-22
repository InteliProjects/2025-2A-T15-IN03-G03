# Análise das Colunas para Modelo Preditivo

## Colunas Selecionadas

As seguintes colunas foram identificadas para serem utilizadas na criação do modelo preditivo:

### Geral

- **Horario**: O turno em que os alunos estudão (manha, tarde, noite)
- **Edad**: Idade
- **STEM**: Abreviação para quatro áreas de estudo: Science, Technology, Engineering and Mathematics
- **Nombre_Programa_Academico**: Nome do curso

### Avaliações Parciais

- **Parcial_1**: Primeira avaliação parcial
- **Parcial_2**: Segunda avaliação parcial

### Projetos

- **Proyecto_Parte1**: Primeira parte do projeto
- **Proyecto_Parte2**: Segunda parte do projeto

### Atividades Complementares

- **Talleres**: Notas dos workshops/oficinas
- **Quices**: Notas gerais dos quizzes

### Quizzes Individuais (Quiz 1-7)

- **Fecha_Quiz1**: Data do Quiz 1
- **Quiz1**: Nota do Quiz 1
- **TiempoQ1**: Tempo gasto no Quiz 1
- **Fecha_Quiz2**: Data do Quiz 2
- **Quiz2**: Nota do Quiz 2
- **TiempoQ2**: Tempo gasto no Quiz 2
- **Fecha_Quiz3**: Data do Quiz 3
- **Quiz3**: Nota do Quiz 3
- **TiempoQ3**: Tempo gasto no Quiz 3
- **Fecha_Quiz4**: Data do Quiz 4
- **Quiz4**: Nota do Quiz 4
- **TiempoQ4**: Tempo gasto no Quiz 4
- **Fecha_Quiz5**: Data do Quiz 5
- **Quiz5**: Nota do Quiz 5
- **TiempoQ5**: Tempo gasto no Quiz 5
- **Fecha_Quiz6**: Data do Quiz 6
- **Quiz6**: Nota do Quiz 6
- **TiempoQ6**: Tempo gasto no Quiz 6
- **Fecha_Quiz7**: Data do Quiz 7
- **Quiz7**: Nota do Quiz 7
- **TiempoQ7**: Tempo gasto no Quiz 7

### Quiz Adicional e Métricas de Desempenho

- **Quiz8**: Nota do Quiz 8
- **CalcNotaQuiz**: Nota calculada dos quizzes
- **MejoraNotaQuices**: Indicador de melhoria nas notas dos quizzes
- **Cuánto mejora?**: Quantificação da melhoria

### Variáveis Alvo

- **Calificación_Oficial**: Nota oficial final
- **Aprobo**: Indicador binário de aprovação (variável target)

## Observações

- **Total de colunas**: 35 colunas
- **Tipos de dados**: Incluem notas numéricas, datas, tempos de execução e indicadores binários
- **Variável target**: `Aprobo` - indica se o estudante foi aprovado ou não
- **Features temporais**: Datas dos quizzes e tempos de execução podem fornecer insights sobre padrões de estudo
- **Features de desempenho**: Combinação de avaliações formais (parciais, projetos) e informais (quizzes, talleres)