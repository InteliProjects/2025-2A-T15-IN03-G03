# Inteli - Instituto de Tecnologia e Liderança

<p align="center">
<a href= "https://www.inteli.edu.br/"><img src="assets/inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
</p>

# Nome do projeto

## 2025.3 - Módulo 03: Modelo Preditivo - Turma 15 - EAFIT

# Nome do grupo

### MEDELLÍNUX

## Nome dos integrantes:

- <a href="https://www.linkedin.com/in/vinicius-maciel-443699381?trk=contact-info ">Vinícius Alves Maciel</a>
- <a href="https://www.linkedin.com/in/reimar-filho">Reimar Filho</a>
- <a href="https://www.linkedin.com/in/felipe-neves-36925a346?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app">Felipe Neves</a>
- <a href="https://www.linkedin.com/in/eduardo-jesus-2bb399285">Eduardo Jesus</a>
- <a href="https://www.linkedin.com/in/leonardo-corbi/">Leonardo Corbi</a>
- <a href="https://www.linkedin.com/in/joao-agmont-b82228359/">João Agmont</a>
- <a href="https://www.linkedin.com/in/lucas-lopes-8072b235a/">Lucas Lopes </a>

## Professores:

### Orientador(a)

- <a href="https://www.linkedin.com/in/profclaudioandre">Claudio Andre</a>

### Instrutores

- <a href="https://www.linkedin.com/in/renato-penha">Renato Penha</a>
- <a href="https://www.linkedin.com/in/gui-cestari">Guilherme Cestari</a>
- <a href="https://www.linkedin.com/in/fernando-pizzo-208b526a">Fernando Pizzo</a>
- <a href="https://www.linkedin.com/in/laizaribeiro">Laíza Ribeiro Silva </a>
- <a href="https://www.linkedin.com/in/bryan-kano">Bryan Kano</a>

## 📝 Descrição

A parceria entre <i>Inteli e Universidad EAFIT</i> tem como objetivo criar um modelo preditivo para antecipar o risco de reprovação de cada estudante. A solução estima continuamente a probabilidade de aprovação (Aprobo) usando dados de quizes, parciais, projetos e tempos de resposta, gerando alertas precoces, destacando fatores mais influentes e orientando ações de apoio. Com isso, os docentes podem intervir no momento certo, reduzir a reprovação e melhorar o desempenho acadêmico.

## 📹 Vídeo de Demonstração

<a href="https://www.loom.com/share/4c32e3656d70415481669dc2ce0e5121">Clique aqui para assistir à demonstração do projeto IARA</a>

## 📁 Estrutura de pastas

O projeto está organizado da seguinte forma:

```
2025-2A-T15-IN03-G03/
├── assets/                          # Recursos visuais e gráficos
│   ├──  inteli.png                  # Logo do Inteli
│   ├──  Logo_EAFIT.svg.png          # Logo da EAFIT
│   ├── grafico_*.png                # Gráficos de análise de dados
│   ├── matriz_confusao_*.jpg        # Matrizes de confusão dos modelos
│   ├── Persona*.png                 # Personas do projeto
│   └──  canvas_proposta_de_valor.png # Canvas de proposta de valor
│
├── dashboard/                       # Plataforma Web IARA
│   ├── backend/                     # API e Modelos ML
│   │   ├── api.py                   # API Flask principal
│   │   ├── train_and_save_models.py # Treinamento dos modelos
│   │   ├── logistic_regression_model.py # Modelo de regressão logística
│   │   └── models/                  # Modelos ML salvos (.joblib)
│   │
│   └── frontend/                    # Interface Web (Next.js)
│       ├── app/                     # Páginas e roteamento (App Router)
│       │   ├── (auth)/              # Grupo de autenticação
│       │   │   ├── login/           # Página de login
│       │   │   └── signup/          # Página de cadastro
│       │   ├── dashboard/           # Dashboard principal
│       │   │   ├── page.tsx         # Página principal do dashboard
│       │   │   └── users/           # Gerenciamento de usuários
│       │   └── api/                 # API Routes
│       │       ├── analyze/         # Endpoint de análise
│       │       └── auth/            # Endpoints de autenticação
│       ├── components/              # Componentes React reutilizáveis
│       ├── lib/                     # Utilitários e configurações
│       ├── prisma/                  # Schema do banco de dados
│       ├── next.config.ts           # Configuração do Next.js
│       └── package.json             # Dependências do frontend
│
├── documents/                       # Documentação do projeto
│   ├──  documentacao.md              # Documentação principal
│   └──  extras/                      # Análises e documentos extras
│
├── notebooks/                       # Análises e modelos em Jupyter
│   ├──  analise_exploratoria_e_pre-processamento.ipynb
│   ├──  analise_matematica_datosanonimos20231.ipynb
│   ├──  analise_normalidade.ipynb
│   ├──  graficos_relacao_variaveis.ipynb
│   ├── data/                        # Datasets utilizados
│   │   ├──  eafit-data-20231.xlsx    # Dataset principal da EAFIT
│   │   └──  *.csv                    # Dados processados
│   └── modelos/                     # Notebooks dos modelos ML
│       ├──  GaussianNB.ipynb         # Modelo Naive Bayes
│       ├──  LogisticRegression.ipynb # Regressão Logística
│       ├──  NearestCentroid.ipynb    # Centroide Mais Próximo
│       └──  XGBoost.ipynb            # Modelo XGBoost
│
├── Arquivos de Configuração
│   ├──  requirements.txt             # Dependências Python
│   ├──  package.json                 # Dependências Node.js (raiz)
│   ├──  commitlint.config.js         # Configuração de commits
│   └──  .gitignore                   # Arquivos ignorados pelo Git
│
├── Scripts de Execução (Windows)
│   ├──   start-iara-venv.bat         # Launcher com ambiente virtual (recomendado)
│   ├──   start-iara.bat              # Launcher completo
│   ├──   start-simple.bat            # Launcher simples
│   ├──   stop-iara.bat               # Parar todos os serviços
│   └──   test-venv.bat                # Testar ambiente virtual
│
└── README.md                        # Este arquivo
```

### Descrição dos Principais Diretórios:

- **`dashboard/`**: Plataforma web completa IARA com backend (API + ML) e frontend (Next.js)
- **`notebooks/`**: Análises exploratórias e desenvolvimento dos modelos de Machine Learning
- **`assets/`**: Gráficos, imagens e recursos visuais gerados durante a análise
- **`documents/`**: Documentação técnica e relatórios do projeto
- **Scripts `.bat`**: Automatização para execução fácil do sistema completo

## Guia Completo de Execução

Este guia fornece instruções detalhadas para configurar e executar todo o projeto IARA, desde o clone do repositório até a execução completa da plataforma.

### Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Python 3.8+** ([Download](https://www.python.org/downloads/))
- **Node.js 18+** ([Download](https://nodejs.org/))
- **Git** ([Download](https://git-scm.com/downloads))
- **pnpm** (execute: `npm install -g pnpm`)

### 1. Clone e Configuração Inicial

```bash
# 1. Clone o repositório
git clone https://github.com/Inteli-College/2025-2A-T15-IN03-G03.git
cd 2025-2A-T15-IN03-G03

# 2. Criar e ativar ambiente virtual Python
python -m venv .venv

# Windows:
.venv\Scripts\activate

# Linux/Mac:
source .venv/bin/activate

# 3. Instalar dependências Python
pip install -r requirements.txt

# 4. Instalar dependências Node.js (raiz)
npm install

# 5. Configurar frontend
cd dashboard/frontend
pnpm install
cd ../..
```

### 2. Configuração do Arquivo de Ambiente (.env)

**IMPORTANTE**: Antes de executar o sistema, configure o arquivo `.env` na pasta `dashboard/frontend` do projeto:

```bash
# 1. Copie o template de ambiente
cd dashboard/frontend

cp .env.example .env

# Ou crie manualmente o arquivo .env com o conteúdo abaixo:
```

**Template do arquivo `.env`:**

```env
# Neon (Database)
DATABASE_URL='postgresql://usuario:senha@host:porta/nome_do_banco?sslmode=require&channel_binding=require'

# Better Auth
BETTER_AUTH_SECRET=sua_chave_secreta_aqui_minimo_32_caracteres
BETTER_AUTH_URL=http://localhost:3000

# Backend URL
BACKEND_URL=http://localhost:8000
```

**Configuração das Variáveis:**

- **`DATABASE_URL`**: URL de conexão com o banco de dados PostgreSQL

  - Para desenvolvimento local, você pode usar SQLite substituindo por: `file:./dev.db`
  - Para produção, configure com suas credenciais do PostgreSQL/Neon

- **`BETTER_AUTH_SECRET`**: Chave secreta para autenticação (mínimo 32 caracteres)

  - Gere uma chave segura: `openssl rand -base64 32` (Linux/Mac)
  - Ou use um gerador online seguro

- **`BETTER_AUTH_URL`**: URL base da aplicação (padrão: `http://localhost:3000`)

- **`BACKEND_URL`**: URL da API backend (padrão: `http://localhost:8000`)

**⚠️ Atenção:**

- Nunca compartilhe o arquivo `.env` em repositórios públicos
- Mantenha suas chaves secretas seguras
- Para produção, use URLs e credenciais adequadas ao ambiente

### 3. Configuração dos Dados

**IMPORTANTE**: Os dados necessários devem ser colocados na pasta `notebooks/data/`:

```
notebooks/data/
├── eafit-data-20231.xlsx       # Dataset principal (OBRIGATÓRIO)
├── data_teste.csv              # Dados de teste
├── planilha1.csv               # Dados auxiliares
└── resumo_analise_estatistica.csv
```

**Como obter os dados:**

- O arquivo `eafit-data-20231.xlsx` deve ser fornecido pela Universidad EAFIT
- Se não tiver acesso, solicite aos professores ou use dados de exemplo

### 4. Configuração do Banco de Dados (Frontend)

```bash
# Navegar para o frontend
cd dashboard/frontend

# Gerar Prisma Client
pnpm prisma generate

# (Opcional) Configurar banco de dados
# Edite o arquivo .env.local com suas configurações de DB
# Por padrão, funciona sem banco configurado para desenvolvimento
```

### 5. Execução do Sistema

#### Opção A: Execução Automática (Windows) ⭐ **RECOMENDADO**

```bash
# Na raiz do projeto, execute:
start-iara.bat
```

Este script irá:

1. Verificar se o ambiente virtual está configurado
2. Treinar os modelos de Machine Learning
3. Iniciar a API do backend (porta 5000)
4. Iniciar o frontend (porta 3000)

#### Opção B: Execução Manual

**Terminal 1 - Backend (API + Modelos):**

```bash
# Ativar ambiente virtual
.venv\Scripts\activate    # Windows
# source .venv/bin/activate    # Linux/Mac

# Navegar para backend
cd dashboard/backend

# Treinar modelos (primeira execução ou após mudanças nos dados)
python train_and_save_models.py

# Iniciar API
python api.py
```

**Terminal 2 - Frontend:**

```bash
# Navegar para frontend
cd dashboard/frontend

# Iniciar servidor de desenvolvimento
pnpm run dev
```

### 6. Acessando a Plataforma

Após a execução, acesse:

- **Frontend (Interface Web):** [http://localhost:3000](http://localhost:3000)
- **Backend API:** [http://localhost:5000](http://localhost:5000)

#### Rotas Disponíveis

- **`/`** → Redirecionamento automático
- **`/login`** → Página de autenticação
- **`/signup`** → Cadastro de novos usuários
- **`/dashboard`** → Dashboard principal de análises
- **`/dashboard/users`** → Gerenciamento de usuários (admin)

### 7. Executando os Notebooks

O projeto inclui diferentes notebooks especializados para análise e modelagem. Cada um tem um propósito específico:

#### Notebooks de Análise Exploratória

**`analise_exploratoria_e_pre-processamento.ipynb`** - **Notebook Principal**

- **Objetivo**: Análise exploratória completa e pré-processamento dos dados
- **Conteúdo**:
  - Exploração de tipos de variáveis e análise descritiva
  - Visualização de relacionamentos entre variáveis
  - Pré-processamento: limpeza, tratamento de outliers e normalização
  - Levantamento e teste de hipóteses educacionais
- **Uso**: Execute primeiro para entender os dados e preparar para modelagem

**`analise_matematica_datosanonimos20231.ipynb`** - **Análise Estatística Especializada**

- **Objetivo**: Análise estatística matemática detalhada de cada variável
- **Conteúdo**:
  - Funções automatizadas para análise de variáveis numéricas
  - Histogramas com curvas gaussianas sobrepostas
  - Detecção de outliers com método IQR por coluna
  - Estatísticas completas: média, mediana, moda, desvio padrão, quartis
  - Tabela resumo consolidada de todas as estatísticas
- **Uso**: Complementa a análise principal com foco matemático/estatístico

**`analise_normalidade.ipynb`** - **Testes de Normalidade**

- **Objetivo**: Verificar se as variáveis seguem distribuição normal
- **Conteúdo**:
  - Testes estatísticos de normalidade (Shapiro-Wilk, Kolmogorov-Smirnov)
  - Hipóteses nula e alternativa para normalidade
  - Análise de p-values com nível de significância α = 0.05
  - Interpretação estatística dos resultados
- **Uso**: Execute para validar pressupostos estatísticos dos modelos

**`graficos_relacao_variaveis.ipynb`** - **Visualizações de Relacionamentos**

- **Objetivo**: Criar gráficos específicos para analisar relações entre variáveis
- **Conteúdo**:
  - Gráficos de correlação e dispersão
  - Visualizações de tendências e padrões
  - Análise visual de relacionamentos complexos
- **Uso**: Execute para gerar visualizações complementares à análise exploratória

#### Notebooks de Modelagem Machine Learning

**`modelos/LogisticRegression.ipynb`** - **Regressão Logística**

- **Objetivo**: Implementar e avaliar modelo de Regressão Logística
- **Conteúdo**:
  - Treinamento do modelo para diferentes semanas (4, 8, 12, 15)
  - Tunagem de hiperparâmetros
  - Validação cruzada e métricas de avaliação
  - Análise de performance e matrizes de confusão
- **Uso**: Modelo linear baseline para classificação de risco de reprovação

**`modelos/XGBoost.ipynb`** - **Gradient Boosting**

- **Objetivo**: Implementar modelo XGBoost para alta performance
- **Conteúdo**:
  - Configuração e treinamento do XGBoost
  - Otimização de hiperparâmetros
  - Análise de importância das features
  - Comparação com outros modelos
- **Uso**: Modelo ensemble avançado para máxima precisão

**`modelos/GaussianNB.ipynb`** - **Naive Bayes Gaussiano**

- **Objetivo**: Implementar classificador Naive Bayes
- **Conteúdo**:
  - Aplicação do teorema de Bayes
  - Assumindo distribuição gaussiana das features
  - Avaliação probabilística das predições
- **Uso**: Modelo probabilístico rápido e interpretável

**`modelos/NearestCentroid.ipynb`** - **Centroide Mais Próximo**

- **Objetivo**: Classificação baseada em distância ao centroide
- **Conteúdo**:
  - Cálculo de centroides para cada classe
  - Classificação por proximidade
  - Análise de separabilidade das classes
- **Uso**: Modelo geométrico simples e eficiente

#### Como Executar

**Google Colab (Recomendado para Análise):**

1. Acesse os notebooks na pasta `notebooks/` no GitHub
2. Clique em "Open in Colab"
3. Salve uma cópia no seu Google Drive
4. Execute as células sequencialmente
5. **Ordem recomendada**:
   - `analise_exploratoria_e_pre-processamento.ipynb`
   - `analise_matematica_datosanonimos20231.ipynb`
   - `analise_normalidade.ipynb`
   - `graficos_relacao_variaveis.ipynb`
   - Notebooks de modelos conforme necessário

**Jupyter Local (Para Desenvolvimento):**

```bash
# Ativar ambiente virtual
.venv\Scripts\activate

# Instalar Jupyter (se não instalado)
pip install jupyter

# Iniciar Jupyter
jupyter notebook

# Navegue até a pasta notebooks/ e abra os arquivos .ipynb
```

**Dados Necessários:**

- Certifique-se de que `notebooks/data/eafit-data-20231.xlsx` está disponível
- Os notebooks carregarão automaticamente os dados desta pasta

### 8. Parando os Serviços

#### Windows (Automático)

```bash
stop-iara.bat
```

#### Manual

- Use `Ctrl+C` nos terminais onde os serviços estão rodando
- Ou feche as janelas dos terminais

### 9. Testes e Verificações

#### Testar Ambiente Virtual

```bash
test-venv.bat  # Windows
```

#### Verificar Instalação

```bash
# Verificar Python e pacotes
python --version
pip list

# Verificar Node.js e pnpm
node --version
pnpm --version

# Testar API (após inicialização)
curl http://localhost:5000/api/health  # Linux/Mac
# ou acesse no navegador
```

### Troubleshooting Comum

**Erro: "Módulo não encontrado"**

```bash
# Reinstalar dependências Python
pip install -r requirements.txt --force-reinstall
```

**Erro: "Prisma Client não encontrado"**

```bash
cd dashboard/frontend
pnpm prisma generate
```

**Erro: "Porta já em uso"**

```bash
# Parar processos nas portas 3000 e 5000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -ti:3000 | xargs kill -9
```

**Dados não encontrados**

- Certifique-se de que os dados estão em `notebooks/data/`
- Verifique permissões de leitura do arquivo

### Fluxo de Desenvolvimento

1. **Análise de Dados** → Execute notebooks em `notebooks/`
2. **Desenvolvimento de Modelos** → Notebooks em `notebooks/modelos/`
3. **Treinamento** → `python train_and_save_models.py`
4. **API** → `python api.py`
5. **Interface** → `pnpm run dev` no frontend
6. **Teste** → Acesse http://localhost:3000

## Histórico de lançamentos

- 1.0.0 - 11/10/2024
  - Atualização da documentação
  - Escolha de modelo final
- 0.6.0 - 27/09/2024
  - Tunagem do NearestCentroid
  - Tunagem da random forest
  - Tunagem do xgboost
  - Tunagem da logistic regression
- 0.3.1 - 13/09/2024
  - Escolha das métricas para a avaliação
  - Modelagem com NearestCentroid
  - Modelagem com xgboost
  - Modelagem com logistic regression
  - Melhora na feature engineering
- 0.2.7 - 30/08/2024
  - Exploração dos dados
  - Análise descritiva para cada coluna
  - Criação de 3 gráficos para visualização das features
  - Elaboração de hipóteses sobre os dados
  - Tratamento de missing values
  - Identificação e correção de outliers
  - Codificação de variáveis categóricas
  - Normalização das variáveis numéricas
- 0.1.3 - 16/08/2024
  - Commit inicial do notebook
  - Análise inicial do problema e do negócio

## Licença/License

<a href="https://github.com/Inteli-College/2025-1B-T15-IN02-G02">I.A.R.A</a> © 2025 by <a href="https://github.com/Inteli-College/2025-1B-T15-IN02-G02">INTELI, Lucas Lopes, Felipe Neves, Eduardo Jesus, Leonardo Corbi, João Agmont, Reimar Coelho Ferreira Filho, Vinícius Alves Maciel</a> is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0 International</a><img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" style="max-width: 1em;max-height:1em;margin-left: .2em;"><img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" style="max-width: 1em;max-height:1em;margin-left: .2em;">
