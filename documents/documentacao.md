**DOCUMENTAÇÃO MODELO PREDITIVO M3-G03**

**Título do projeto:** IARA, Intêligencia Artificial de Risco Acadêmico

**Grupo:** Medellínux

**Autores:**

- [João Agmont](https://www.linkedin.com/in/joao-agmont-b82228359/)
- [Lucas Lopes](https://www.linkedin.com/in/lucas-lopes-8072b235a/)
- [Eduardo Jesus](https://www.linkedin.com/in/eduardo-jesus-2bb399285)
- [Leonardo Corbi](https://www.linkedin.com/in/leonardo-corbi/)
- [Vinicius Maciel ](https://www.linkedin.com/in/vinicius-maciel-443699381?trk=contact-info)
- [Felipe Neves ](https://www.linkedin.com/in/felipe-neves-36925a346?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app)
- [Reimar Filho](www.linkedin.com/in/reimar-filho)

**Curso:** Ciência da Computação – Bacharelado

**Orientador:** Cláudio Fernando André

_São Paulo, 2025_

## Sumário

[1. Introdução](#c1)

[2. Objetivos e Justificativa](#c2)

[3. Metodologia](#c3)

[4. Desenvolvimento e Resultados](#c4)

[5. Conclusões e Recomendações](#c5)

[6. Referências](#c6)

[Anexos](#attachments)

## <a name="c1"></a>1. Introdução

&nbsp;&nbsp;&nbsp;&nbsp;A EAFIT, Escuela de Administración y Finanzas e Instituto Tecnológico, fundada em 1960, com 65 anos de história é uma das potências acadêmicas colombianas Localizada em Medellín, a instituição valoriza o desenvolvimento integral dos estudantes, promovendo pesquisa, empreendedorismo e conexão com o setor produtivo. Atua nas áreas de administração, economia, engenharia, design e ciências aplicadas, oferecendo cursos de graduação e pós-graduação. Reconhecida nacional e internacionalmente, a EAFIT se destaca pelo seu compromisso com a excelência acadêmica, inovação e forte integração com o setor produtivo, ocupando posição de liderança no ensino superior colombiano. A instituição mantém forte presença em Medellín e influência em todo o país, sendo reconhecida por sua capacidade de formar profissionais altamente qualificados e por sua atuação próxima ao setor empresarial.

&nbsp;&nbsp;&nbsp;&nbsp;A Universidade EAFIT não possui um mecanismo para identificar precocemente estudantes em risco de reprovação, resultando em intervenções tardias e ineficazes. Atualmente, a instituição coleta dados acadêmicos extensos, notas de parciais, quizzes, projetos, tempos de resposta e informações demográficas, mas não consegue utilizá-los para prever quais estudantes reprovarão antes do final do curso. O problema é crítico em disciplinas obrigatórias do primeiro semestre, que atendem aproximadamente 600 estudantes por período em cursos de 16 semanas. A ausência de uma previsão antecipada gera altas taxas de reprovação, uso ineficiente de recursos de apoio acadêmico e aumento da evasão estudantil. Os docentes só identificam dificuldades quando já é tarde para implementar estratégias de recuperação efetivas, comprometendo tanto o sucesso individual dos estudantes quanto os indicadores institucionais de qualidade.

**Abstract:**

&nbsp;&nbsp;&nbsp;&nbsp;EAFIT, the Escuela de Administración y Finanzas e Instituto Tecnológico, founded in 1960 and with 65 years of history, is one of Colombia’s academic powerhouses. Located in Medellín, the institution values the holistic development of students, promoting research, entrepreneurship, and engagement with the productive sector. It operates in areas such as administration, economics, engineering, design, and applied sciences, offering undergraduate and graduate programs. Recognized nationally and internationally, EAFIT stands out for its commitment to academic excellence, innovation, and strong integration with industry, holding a leading position in Colombian higher education. The institution maintains a strong presence in Medellín and influence throughout the country, and is known for its ability to train highly qualified professionals and for its close relationship with the business sector.

&nbsp;&nbsp;&nbsp;&nbsp;EAFIT University does not have a mechanism to identify, at an early stage, students at risk of failing, resulting in late and ineffective interventions. Currently, the institution collects extensive academic data—partial exam grades, quizzes, projects, response times, and demographic information—but is not able to use them to predict which students will fail before the end of the course. The problem is particularly critical in mandatory first-semester courses, which serve approximately 600 students per term in 16-week courses. The absence of early prediction leads to high failure rates, inefficient use of academic support resources, and increased student attrition. In practice, instructors only identify difficulties when it is already too late to implement effective remediation strategies, compromising both students’ individual success and the institution’s quality indicators.

## <a name="c2"></a>2. Objetivos e Justificativa

### 2.1 Objetivos

&nbsp;&nbsp;&nbsp;&nbsp;Como já descrito na introdução deste documento, a **Universidade EAFIT**, fundada em 1960 e localizada em **Medellín**, é uma das principais instituições de ensino superior da **Colômbia**, reconhecida pela **excelência acadêmica**, **inovação** e **forte integração com o setor produtivo**.

&nbsp;&nbsp;&nbsp;&nbsp;A instituição atua em diversas áreas, como **administração**, **economia**, **engenharia**, **design** e **ciências aplicadas**, oferecendo cursos de **graduação** e **pós-graduação** e formando profissionais altamente qualificados.

&nbsp;&nbsp;&nbsp;&nbsp;Dessa forma, seus principais objetivos estão voltados à **promoção do desenvolvimento integral dos estudantes**, à **consolidação de sua liderança no ensino superior colombiano** e, de maneira específica, à **superação do desafio de reduzir as taxas de reprovação e evasão**, implementando **mecanismos de análise preditiva** que permitam **identificar precocemente alunos em risco** e **otimizar o uso dos recursos de apoio acadêmico**.

### 2.2 Proposta de solução

&nbsp;&nbsp;&nbsp;&nbsp;Um dos principais desafios que a **Universidade EAFIT** tem enfrentado em seu processo acadêmico: a **dificuldade em identificar precocemente estudantes em risco de reprovação**.

&nbsp;&nbsp;&nbsp;&nbsp;Dessa forma, foi colocada como proposta de solução a **elaboração de um modelo preditivo** que utilizará os **dados acadêmicos já coletados pela instituição** como **notas de provas, quizzes, projetos, tempos de resposta e informações demográficas** a fim de treinar tal modelo para **prever, ainda durante o primeiro semestre, quais estudantes apresentam risco de reprovação**.

&nbsp;&nbsp;&nbsp;&nbsp;Essa previsão permitirá que **docentes e gestores acadêmicos adotem intervenções pedagógicas antecipadas e direcionadas para aqueles com mais dificuldade.**.

&nbsp;&nbsp;&nbsp;&nbsp;Por fim, este modelo preditivo para desempenho **atende aos objetivos da EAFIT** ao **facilitar o processo de identificação de alunos em risco**, **com essas informações eles apoiam e ajudam os alunos a aumentar suas médias, isso reduz índices de evasão e reprovação**.

&nbsp;&nbsp;&nbsp;&nbsp;A solução pode se tornar uma **ferramenta estratégica** para **fortalecer os indicadores institucionais de qualidade**, consolidando a **posição de liderança da universidade** no ensino superior colombiano.

### 2.3 Justificativa

&nbsp;&nbsp;&nbsp;&nbsp;Modelos preditivos possuem grande potencial quando aplicados à área educacional, especialmente na **identificação precoce de estudantes com risco de reprovação**.

&nbsp;&nbsp;&nbsp;&nbsp;No contexto da **Universidade EAFIT**, essa solução se mostra essencial, uma vez que a instituição, apesar de **coletar uma ampla gama de dados acadêmicos e demográficos**, ainda **não dispõe de mecanismos que permitam prever o desempenho dos alunos de forma antecipada**.

&nbsp;&nbsp;&nbsp;&nbsp;Assim, o modelo proposto visa **analisar padrões de notas, respostas e participação**, identificando de maneira **automatizada e eficiente** os estudantes que apresentam **sinais de dificuldade antes do término do curso**.

&nbsp;&nbsp;&nbsp;&nbsp;Além disso, a adoção dessa tecnologia pode gerar **benefícios significativos**, como a **redução das taxas de reprovação e evasão**, além do **uso mais direcionado dos recursos de apoio acadêmico**.

&nbsp;&nbsp;&nbsp;&nbsp;Por fim, o principal diferencial da solução proposta está na **capacidade de fornecer previsões em tempo quase real**, permitindo que **docentes e coordenadores implementem estratégias de intervenção proativas**, tudo isto integrado em um **dashboard interativo** feito a parte pois isto não era dos requisitado para a entrega, então isto diferencia nosso projeto, garante **melhores resultados acadêmicos** e **fortale o compromisso da EAFIT com a excelência educacional**.

## <a name="c3"></a>3. Metodologia

&nbsp;&nbsp;&nbsp;&nbsp;**CRISP-DM** (Cross Industry Standard Process for Data Mining) é um modelo de **processo de mineração de dados** utilizado por especialistas para atacar problemas e otimizar processos. Descreve, de forma estruturada, o ciclo de vida de um projeto de Data Mining / Data Science. É comumente utilizado em projetos ágeis pois organiza o trabalho em etapas claras, repetitivas e não necessariamente lineares. Abaixo está uma explicação mais detalhada de cada uma de suas estapas:

### 3.1 Entendimento do negócio

&nbsp;&nbsp;&nbsp;&nbsp;A primeira etapa é o **Entendimento do negócio**. Essa fase tem como objetivo compreender profundamente o contexto empresarial e o problema de negócio que será resolvido. Nessa fase, é essencial analisar a realidade e os desafios da organização, definir claramente o problema de negócio, estabelecer metas de sucesso alinhadas aos objetivos estratégicos e determinar os critérios de avaliação que indicarão como esse sucesso será medido.

### 3.2 Entendimento dos dados

&nbsp;&nbsp;&nbsp;&nbsp;A próxima fase é a de **Entendimento dos dados**, que, a partir da base estabelecida no entendimento do negócio, direciona o foco para identificar, coletar e analisar as informações que poderão ser úteis no desenvolvimento da solução. Nessa fase, é fundamental realizar uma exploração detalhada dos dados disponíveis, avaliar sua qualidade e garantir que sejam válidos, consistentes e relevantes para responder ao prolema de negócio definido anteriormente.

### 3.3 Preparação dos dados

&nbsp;&nbsp;&nbsp;&nbsp;A terceira etapa é a **Preparação dos dados**. Essa etapa consiste no processo de transformar os dados brutos em um conjunto adequado para modelagem. Nessa fase, são realizadas atividades como limpeza, tratamento de valores ausentes, padronização, seleção de variáveis relevantes e criação de novos atributos que possam enriquecer a análise. O objetivo dessa etapa é garantir que os dados estejam organizados, consistentes e prontos para serem utilizados nas técnicas de modelagem a fim de aumentar a qualidade eficiência dos dados obtidos.

### 3.4 Modelagem

&nbsp;&nbsp;&nbsp;&nbsp;A quarta etapa é a **Modelagem**, momento em que as técnicas de machine learning são aplicadas para construir modelos capazes de responder ao problema de negócio definido. Nessa fase, diferentes algoritmos podem ser testados e ajustados por meio de parâmetros específicos, buscando identificar aqueles que melhor se adaptam às características dos dados e fornecem os resultados mais consistentes.

### 3.5 Avaliação

&nbsp;&nbsp;&nbsp;&nbsp;A quinta etapa é a **Avaliação**, que tem como objetivo verificar se os modelos desenvolvidos realmente atendem ao problema de negócio definido no início do projeto. Nessa fase, não basta analisar apenas métricas técnicas de desempenho, como acurácia ou precisão; é fundamental avaliar se os resultados fazem sentido no contexto empresarial e se são capazes de gerar valor prático. Caso necessário, ajustes podem ser realizados ou até mesmo etapas anteriores podem ser revisitadas, garantido que a solução final esteja alinhada aos objetivos estratégicos da organização.

### 3.6 Implementação

&nbsp;&nbsp;&nbsp;&nbsp;A sexta e última etapa é a **Implementação**, que corresponde ao momento em que a solução desenvolvida é colocada em prática para gerar valor ao negócio. Essa fase pode envolver desde a entrega de relatórios e dashboards até a integração de modelos preditivos em sistemas de produção, sempre considerando necessidades e o contexto da organização. Além disso, é essencial planejar o monitoramento contínuo do desempenho da solução, garantido que ela se mantenha eficiente e relevante ao longo do tempo, mesmo diante de mudanças nos dados ou no ambiente de negócio.

## <a name="c4"></a>4. Desenvolvimento e Resultados

### 4.1. Compreensão do Problema

#### 4.1.1. Contexto da indústria

# Contexto Setorial

&nbsp;&nbsp;&nbsp;&nbsp;A Universidade EAFIT, situada em Medellín, Colômbia, trabalha em um setor de ensino superior que exige mudanças constantes e entendimento do seu meio competitivo e das tendências do setor. Nesse cenário, a EAFIT enfrenta a disp͏uta de institutions de renome co͏mo a ͏Universidade de Anti͏oquia e a Universida͏de Nacional ͏da Colômbia. A Universidade de Antioquia, sendo a universidade pública mais antiga e uma das maiores do país, tem reconhecimento forte e uma ampla oferta acadêmica, incluindo program͏as de pesquisa fortes. Similarmente a ͏Universidade Nacional da Colômbia͏, a͏lém de pública também conta com uma base em Medellín, sendo outra instituição conhecida por excelência acadêmica e em pesca͏quisa em vá͏rias áreas͏. As instituições competem com EAFIT por alunos de alto desempenho e recursos de pesquisa, oferecendo alternativas no setor educac͏ional. A Pontifícia Universida͏de Javeriana, embora com base no Bogotá, apresenta-se também ͏como uma opção͏ signifi͏cativa no setor, interessando alunos que querem boa educa͏ção e fama como a EAFIT.
a
&nbsp;&nbsp;&nbsp;&nbsp;O modelo de negócios na Universidade EAFIT, por outro l͏ado, é organizado como uma instituição privada de ensino superior cuja sobre͏vivência m͏aiormente vêm da oferta de cursos a͏cadêmicos de graduação e p͏ós-grad͏uação, in͏cluindo espe͏cializações, mestrados e doutorado͏s em várias áreas co͏mo gestão, engenharia, direito, finanças, economia, ciências e humanidades. A fonte principal de receita é das mensalidades e taxas pa͏g͏as pelos a͏lunos. No entanto, a EAFIT procura͏ de fato varia͏r suas fontes de renda com projetos ͏de͏ ͏busca ͏aplicad͏a consultorias empresas parce͏rias estratégicas com o setor produtivo e os programas de educação que não para um͏ pouco. A universidade também é diferente por seu fo͏͏co em internacionalização e trabalhos c͏om diversas empresas, qu͏e não só é uma renda a͏ mais, mas também ͏da mais ͏valor à sua oferta n͏o seto͏r de ens͏ino.

&nbsp;&nbsp;&nbsp;&nbsp;Por fim, o s͏etor d͏e ensino s͏upe͏rior está numa mudan͏ça co͏nstant͏e͏, ͏impulsionada por te͏ndências que m͏udam a forma como o co͏nhecim͏ento é passado e aprendido. Entre as tendências ͏mais notáveis para os próximos anos, dest͏aca-s͏e a adoção do ensino híbrido e pe͏r͏s͏onalizado, que junt͏a atividades em sala e o͏nline para da͏r mai͏s liberdad͏e e atender às necessidades indi͏viduais dos al͏unos. A entrada d͏a In͏tel͏igência Atrtificial no processo de aprendizagem surge como uma força que também traz várias mudanças, sendo usada na personalização do ensino, automação de tarefa administrativa͏s e análise de dados de desempenh͏o. Além disso, observa-se uma valorização crescente no desenvolvimento de soft-skills e a ascensão de micro credenciais, que capacitam os alunos a adquirir competências específicas de forma mais ágil e modular, respondendo às demandas de um mercado de trabalho em constante mudança. A busca por modelos educacionais mais flexíveis, acessíveis e alinhados às exigências do mercado são, portanto, fatores cruciais que moldam o futuro do ensino superior.

# 5 Forças de Porter

Segundo Michael Porter (1986), ao definir estratégias dentro de uma organização, é fundamental considerar de que forma o setor em que ela está inserida influencia diretamente seu desempenho. Para isso, Porter propôs um modelo conhecido como Cinco Forças Competitivas, que permite analisar os principais fatores que afetam a competitividade e o sucesso de uma empresa. Essas forças são:

- **Rivalidade entre concorrentes:** Refere-se à disputa entre empresas que atuam no mesmo segmento, competindo por participação de mercado por meio de preços, diferenciação de marca ou produto, qualidade no atendimento, entre outros aspectos.
- **Poder de barganha dos fornecedores:** Diz respeito à capacidade que os fornecedores têm de influenciar os preços ou a qualidade dos insumos, o que pode impactar diretamente os custos operacionais e a rentabilidade da empresa.
- **Poder de barganha dos compradores:** Relaciona-se à pressão que os clientes exercem sobre as empresas, exigindo melhores preços, maior qualidade ou mais benefícios, o que pode afetar as margens de lucro.
- **Ameaça de novos entrantes:** Reflete o quanto é fácil ou difícil para novas empresas ingressarem em determinado setor. Barreiras como capital inicial elevado, regulamentações ou fidelidade dos clientes influenciam essa força, podendo proteger ou enfraquecer os negócios já estabelecidos.
- **Ameaça de produtos ou serviços substitutos:** Refere-se à existência de alternativas que podem atender às mesmas necessidades dos consumidores. Quanto mais opções houver, maior será a pressão sobre os preços e a retenção de clientes.

<p align="center">Figura 1 - As Cinco Forças de Porter</p>

<p align="center"><img src="../assets/5_forcas_de_porter.jpg" alt="As Cinco Forças de Porter"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

---

## Ameaça de Novos Entrantes

A entrada de novos players no setor é vista como moderada. Embora abrir uma nova universidade exija um investimento considerável em estrutura, professores qualificados e aprovação governamental - o que já é uma grande barreira -, a proliferação de instituições menores focadas em nichos, e a expansão de cursos online e micro credenciais podem, de certa forma, diminuir essa barreira. As regulamentações governamentais, que visam assegurar a qualidade do ensino, funcionam como um filtro, mas a flexibilidade nos formatos de entrega de conteúdo pode abrir portas para novos players com propostas inovadoras.

## Poder de Barganha dos Compradores (Estudantes)

O poder de barganha dos estudantes é bastante significativo. Com um número crescente de cursos e instituições, tanto públicas quanto privadas, os estudantes têm mais opções e, consequentemente, maior poder de escolha. A gratuidade do ensino superior público em certos segmentos na Colômbia, impulsionada por leis recentes, intensifica essa pressão sobre as instituições privadas. Estas, por sua vez, precisam justificar o valor de suas mensalidades através da qualidade, da reputação, das oportunidades de emprego e da diferenciação de seus programas. O custo de mudar de instituição, embora exista (como a adaptação a um novo ambiente ou a possibilidade de perda créditos), é amenizado pela busca por um melhor custo-benefício e por uma maior sintonia com as aspirações de carreira.

## Poder de Barganha dos Fornecedores

O poder de barganha dos fornecedores para as universidades - que incluem professores, empresas de tecnologia educacional, editoras e provedores de infraestrutura - varia de moderado a alto. Professores com grande especialização e reconhecimento, especialmente em áreas de ponta, detêm um poder considerável, demandando salários competitivos e boas condições de trabalho. A dependência de tecnologias educacionais avançadas e plataformas digitais também confere poder a essas fornecedores, que podem influenciar preços e termos. Contudo, a existência de múltiplos fornecedores para a maioria dos serviços e produtos (com exceção de talentos muito específicos) e a capacidade das universidades de desenvolver soluções internas ou firmar parcerias estratégicas ajudam a equilibrar essa força.

## Ameaça de Produtos ou Serviços Substitutos

A ameaça de produtos ou serviços substitutos é alta e está em constante crescimento. O ensino superior tradicional se vê diante da concorrência de diversas alternativas que oferecem caminhos para o desenvolvimento de habilidades e para a entrada no mercado de trabalho. Cursos online abertos e massivos, plataformas de aprendizado de curta duração, certificações profissionais, bootcamps intensivos e até mesmo o aprendizado autodidata com recursos gratuitos representam substitutos viáveis. Isso é especialmente verdadeiro para quem busca uma qualificação rápida e focada em habilidades específicas, sem o grande investimento de tempo e dinheiro de um curso universitário completo. A validação de competências por parte das empresas e a valorização de experiências práticas também diminuem a exclusividade do diploma universitário.

## Intensidade da Rivalidade entre Concorrentes Existentes

A intensidade da rivalidade entre os concorrentes existentes é bastante acentuada no setor de ensino superior colombiano. A competição se manifesta em várias frentes: na atração de estudantes (por meio de marketing, bolsas de estudo, programas de financiamento), na captação de talentos para o corpo docente, na busca por destaque em rankings nacionais e internacionais, e na oferta de programas inovadores e alinhados às demandas do mercado. A coexistência de universidades públicas e privadas, com seus diferentes modelos de financiamento e proposta de valor, torna essa rivalidade ainda mais intensa. A pressão por diferenciação e a necessidade de inovar constantemente para manter a relevância e a atratividade são características marcantes desse ambiente competitivo. Esse cenário exige da Universidade EAFIT uma estratégia sólida e flexível para prosperar e continuar sendo uma instituição de referência no ensino superior.

#### 4.1.2. Análise SWOT

&nbsp;&nbsp;&nbsp;&nbsp;A Análise SWOT (ou Análise FOFA) é uma ferramenta de gestão que avalia pontos fortes e fracos de uma empresa ou instituição, bem como as oportunidades e ameaças do mercado. Dessa maneira, a figura 2 representa a análise SWOT da EAFIT Universidad.

<p align="center">Figura 2 - Análise SWOT - Universidad EAFIT</p>

<img width="2560" height="1810" alt="SWOT" src="https://github.com/user-attachments/assets/0db7ae3a-9ffc-4b03-ba96-1aaba292a3cb" />

<p align="center">Fonte: material produzido pelos autores (2025).</p>

##### Como pontos fortes, temos:

- Grande Reconhecimento internacional;
- Incentivo à inovação e tecnologia;
- Forte conexão com o mercado de trabalho;

&nbsp;&nbsp;&nbsp;&nbsp;A EAFIT é reconhecida nacional e internacionalmente pela qualidade de ensino e pesquisa, o que reforça sua reputação acadêmica. Além disso, o incentivo à inovação e tecnologia é evidente nos centros de pesquisa, patentes e spin-offs gerados. Por fim, sua forte conexão com o mercado de trabalho garante que os alunos tenham alta empregabilidade e acesso a parcerias estratégicas.

##### Como fraquezas, temos:

- Alto custo de mensalidades;
- Pouco incentivo à jornada acadêmica;
- Dependência de Mensalidades;

&nbsp;&nbsp;&nbsp;&nbsp;O alto custo das mensalidades restringe o acesso a estudantes de baixa renda, reduzindo a diversidade social. Somado a isso, há pouco incentivo à jornada acadêmica de longo prazo, o que pode limitar a produção científica interna. Ademais, a forte dependência das mensalidades como fonte de receita torna a instituição vulnerável a crises econômicas e à queda na demanda.

##### Como oportunidades, temos:

- Investimento em pesquisa em tecnologias emergentes;
- Programas e parcerias internacionais;
- Crescimento sistema híbrido;

&nbsp;&nbsp;&nbsp;&nbsp;A universidade pode ampliar investimentos em tecnologias emergentes, aproveitando tendências como inteligência artificial, energia limpa e biotecnologia. Nesse sentido, os programas e parcerias internacionais fortalecem a mobilidade acadêmica e a troca de conhecimento. Além disso, o crescimento do ensino híbrido e online permite expandir a base de estudantes além das fronteiras físicas.

##### Como ameaças, temos:

- Fuga de cerébros;
- Redução do investimento em pesquisa;
- Gratuidade do Ensino Público.

&nbsp;&nbsp;&nbsp;&nbsp;A fuga de cérebros, fenômeno nacional, pode afetar a capacidade de atrair e manter pesquisadores de alto nível. Da mesma forma, a redução do investimento público em pesquisa no país limita o financiamento e o avanço científico. Por último, a gratuidade do ensino público pode aumentar a concorrência e atrair potenciais alunos para instituições estatais.

<hr>

#### 4.1.3. Planejamento Geral da Solução

##### a) Dados disponíveis:

&nbsp;&nbsp;&nbsp;&nbsp;Para a análise, dispõe-se do histórico acadêmico de aproximadamente 600 alunos por semestre, extraído do sistema institucional. Esse conjunto de dados inclui informações como notas das avaliações (Parcial 1, Parcial 2, Projeto – Parte 1, Projeto – Parte 2), média dos Talleres, desempenho em quizzes, além de variáveis demográficas e acadêmicas, como idade, gênero, programa acadêmico e indicador STEM.

<hr>

##### b) Solução proposta:

&nbsp;&nbsp;&nbsp;&nbsp;O projeto consiste no desenvolvimento de um modelo preditivo para identificar, a partir da 4ª semana de aulas, alunos com risco de reprovação na universidade EAFIT, utilizando os dados fornecidos (notas de quizzes, avaliações parciais e finais, dificuldade dos quizzes, pontos extras e informações demográficas não sensíveis).
O modelo deverá gerar intervalos de risco (ex.: 1-2 = risco de reprovação, 3 = média, 4-5 = potencial de aprovação) e permitir a análise por disciplina, identificando matérias críticas e aprimorando o acompanhamento com o aluno.
A solução deve apresentar os resultados em um dashboard interativo, de fácil interpretação para professores e coordenação, substituindo o uso de e-mails e permitindo acompanhamento contínuo.

<hr>

##### c) Como a solução proposta deverá ser utilizada:

&nbsp;&nbsp;&nbsp;&nbsp;O modelo realizará uma classificação multiclasse do desempenho dos alunos com base na predição de sua nota média:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Risco de Reprovação: previsão de nota entre 0 e 2;

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Média: previsão de nota igual a 3;

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Potencial de Aprovação: previsão de nota entre 4 e 5.

&nbsp;&nbsp;&nbsp;&nbsp;Essa categorização permitirá identificar rapidamente o nível de desempenho previsto e apoiar intervenções direcionadas para cada grupo.

<hr>

##### d) Quais os benefícios trazidos pela solução proposta:

&nbsp;&nbsp;&nbsp;&nbsp;A solução proposta permitirá identificar, de forma precoce, alunos com maior probabilidade de reprovação, possibilitando intervenções rápidas já nas primeiras semanas úteis de aula. Ao fornecer informações objetivas e preditivas, a ferramenta apoiará professores e coordenação na tomada de decisões estratégicas, otimizando a alocação de recursos de suporte, como monitores e programas de reforço, para os estudantes que mais necessitam. Com um dashboard interativo e de fácil interpretação, será possível acompanhar de forma contínua a evolução do desempenho acadêmico, priorizando ações e aumentando as chances de melhoria das notas, o que contribuirá para a redução das taxas de reprovação.

<hr>

##### e) Qual será o critério de sucesso:

&nbsp;&nbsp;&nbsp;&nbsp;O critério de sucesso da solução será a capacidade de identificar, com precisão e antecedência, os alunos com maior risco de reprovação, permitindo intervenções eficazes que resultem na melhoria de seu desempenho acadêmico. Para avaliar esse sucesso, serão utilizadas métricas como acurácia, precisão, recall e F1-score do modelo preditivo, medindo a capacidade de classificar corretamente os estudantes em suas respectivas categorias de risco. Além disso, será monitorada a redução na taxa de reprovação ao longo dos semestres, comparando períodos anteriores e posteriores à implementação da solução, de forma a comprovar seu impacto real no contexto acadêmico.

<hr>

#### 4.1.4. Value Proposition Canvas

&nbsp; &nbsp; &nbsp; &nbsp;O _Canvas Proposta de Valor_ é uma ferramenta estratégica utilizada para alinhar os produtos e serviços de um projeto às necessidades e expectativas de seus clientes, identificando ganhos, dores e trabalhos do cliente, bem como os recursos e funcionalidades que geram valor. A figura 3 apresenta o _Canvas Proposta de Valor_ elaborado para o modelo preditivo contínuo de risco de reprovação desenvolvido neste projeto. Logo após, cada elemento é descrito de forma detalhada.

<p align="center">Figura 3 - Canvas Proposta de Valor</p>

<img src="../assets/canvas_proposta_de_valor_novo.png"></img>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

#### Produtos e Serviços (Inovadores / Diferenciais do Projeto)

- Modelo preditivo contínuo por evento avaliativo, utilizando exclusivamente dados numéricos não sensíveis (quizzes, avaliações parciais/finais, dificuldade, pontos extras, dados demográficos permitidos): garante privacidade e precisão ao identificar riscos de reprovação de forma progressiva.
- Classificação de alunos em faixas de risco (ex.: 1-2 = reprovação provável, 3-4 = aprovação provável): simplifica a interpretação para diferentes perfis de usuários.
- Análise por disciplina, identificando matérias críticas e áreas temáticas de maior dificuldade: permite foco em tópicos que mais prejudicam o desempenho geral.
- Suporte à alocação de monitores e tutores de forma direcionada: direciona recursos humanos para alunos e áreas com maior necessidade.
- Dashboard interativo substituindo alertas por e-mail, para acompanhamento contínuo e visual das informações: centraliza dados e facilita consulta sem depender de notificações isoladas.
- Disponibilização no GitHub, sem necessidade de instalação de softwares externos: amplia o acesso e reduz barreiras técnicas de uso.
- Execução manual ou automática, acompanhada de manual técnico e manual do usuário: garante flexibilidade e suporte na adoção da solução.

#### Criadores de Ganhos (_Gain Creators_)

- **Antecipação de risco contextualizado:** combina desempenho, dificuldade e tempo de resposta para prever risco desde a 4ª semana; favorece intervenções preventivas mais efetivas.
- **Agilidade:** atualização de risco após cada avaliação importante; mantém o diagnóstico sempre alinhado à evolução do aluno.
- **Transparência:** indica quais fatores e avaliações impactaram mais o risco; melhora a compreensão das causas e aumenta a confiança no sistema.
- **Flexibilidade:** ajustes de pesos e limiares conforme feedback dos docentes; possibilita adequação às particularidades de cada curso ou disciplina.
- **Classificação clara em faixas de risco:** facilita interpretação para usuários não técnicos; garante comunicação clara entre equipe pedagógica e alunos.
- **Alocação inteligente de recursos:** indica quais alunos precisam de monitores e em quais matérias; otimiza a utilização de tempo e orçamento.

#### Ganhos do Cliente (_Gains_)

- Redução da reprovação com intervenção antecipada: atua antes da consolidação do problema, aumentando a chance de recuperação do aluno.
- Resposta rápida e contínua a mudanças no desempenho: mantém decisões pedagógicas sempre atualizadas.
- Decisões pedagógicas mais confiáveis e justificadas: baseia a ação docente em dados claros e verificáveis.
- Adaptação do sistema a diferentes cursos ou critérios: permite replicar o modelo em contextos variados sem perda de precisão.
- Interpretação fácil mesmo sem conhecimento técnico: democratiza o uso entre gestores, docentes e outros envolvidos.
- Melhor uso dos recursos de monitoria: distribui monitores de acordo com demanda real e não apenas percepção.

#### Aliviadores de Dor (_Pain Relievers_)

- Identificação precoce de risco antes da nota final, com base em múltiplos fatores objetivos: amplia o tempo disponível para ações corretivas.
- Automação do acompanhamento, evitando consolidação manual de dados de várias fontes: economiza tempo e reduz erros de processamento.
- Interface visual interativa substitui e-mails, garantindo acesso contínuo às informações: melhora a experiência do usuário e a frequência de uso.
- Relatórios claros destacam os fatores críticos para o risco: facilita a tomada de decisão rápida e direcionada.
- Ajuste de cálculo conforme dificuldade das provas, evitando avaliações injustas: assegura que o risco reflita o esforço real do aluno.
- Distribuição do sistema via GitHub sem necessidade de instalação, facilitando adoção: reduz barreiras técnicas e acelera a implementação.

#### Dores do Cliente (_Pains_)

- Falta de visibilidade sobre risco até o final do curso: impede ações preventivas e aumenta a taxa de reprovação.
- Trabalho manual e disperso para reunir dados de diferentes sistemas: consome tempo e aumenta a probabilidade de falhas.
- Baixa adesão a alertas por e-mail e ausência de acompanhamento contínuo: dificulta a manutenção de um monitoramento ativo.
- Falta de clareza sobre motivos do risco: gera resistência e desconfiança na intervenção.
- Percepção de injustiça por não considerar dificuldade da avaliação: prejudica a aceitação do resultado por parte dos alunos.

#### Trabalhos do Cliente (_Customer Jobs_) (Antes da Solução)

- Acompanhar desempenho apenas com base nas notas acumuladas ao final do curso: limita a capacidade de diagnóstico antecipado.
- Intervir tardiamente, com pouco efeito no resultado: intervenção tardia do corpo docente, o que reduz as chances de recuperação do desempenho.
- Consolidar manualmente dados de quizzes, provas, projetos e _talleres_ vindos de fontes distintas: aumenta a complexidade e o risco de erros.
- Utilizar comunicação por e-mail com baixa taxa de leitura: dificulta que informações importantes cheguem ao destinatário.
- Distribuir monitorias sem priorização baseada em dados: leva a um uso ineficiente de recursos humanos e materiais.
- Avaliar desempenho sem considerar o contexto da dificuldade das provas ou a evolução no tempo: pode gerar análises distorcidas e decisões equivocadas.

#### 4.1.5. Matriz de Riscos

A matriz de risco é uma ferramenta que ajuda a identificar e analisar possíveis desafios que podem impactar o progresso e a finalização de um projeto, além de apontar oportunidades para expandir seu escopo. Com uma organização em linhas e colunas que conecta a probabilidade e o impacto, essa matriz mensura e categoriza riscos e oportunidades, tornando-os mais claros e, por consequência, mais fáceis de serem gerenciados. Isso possibilita a elaboração de estratégias específicas para reduzir riscos e aproveitar oportunidades (Napoleão, 2020).

A conexão entre efeito e probabilidade é fundamental, uma vez que risco é igual a efeito multiplicado por probabilidade. Desta forma, a matriz passa a ser uma ferramenta estratégica que permite a alocação mais eficiente de recursos, salvaguardando o projeto contra eventuais falhas e assegurando que suas virtudes sejam potencializadas.

Com base nessa abordagem, a seguir estão os principais riscos e oportunidades ligados ao projeto de um modelo preditivo voltado para o suporte ao rendimento acadêmico, além de propostas de ações para reduzir ou tirar proveito dessas situações. A figura abaixo mostra de maneira clara e detalhada junto do texto.

<p align="center">Figura 4 - Matriz de Riscos</p>

<p align="center"><img src="../assets/matrix_risk.png" alt="Matriz de Riscos"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

## AMEAÇAS

### 1. Interpretação Equivocada da Máquina

Impacto: Baixo — Se trata do teste inicial da máquina, mesmo que cause erros na análise inicial, não compromete o andamento do projeto e pode ser corrigido rapidamente.
Frequência: 90% — alta chance de ocorrer devido à falta de padronização de entendimento nos estágios iniciais.
Plano de Ação: Criar material de referência com termos e exemplos claros para evitar interpretações divergentes.

### 2. Falta de Padrão de Dados

Impacto: Moderado — Devido a entrega dos dados de maneira não padronizada e organizada, pode afetar a eficiência das análises e aumenta o retrabalho, mas não impede o desenvolvimento.
Frequência: 50% — probabilidade média, comum quando há múltiplos formatos e origens de dados.
Plano de Ação: Definir um formato único de registro e treinar a equipe antes de iniciar a coleta, utilizando das tecnologias abordadas durante o desenvolver do projeto.

### 3. Capacitação da Equipe

Impacto: Alto — Capacitação técnica dos integrantes da equipe não sendo condizente com o necessário para a criação e andamento da aplicação.
Frequência: 30% — menos provável, devido a origem e foco dos integrantes, mas crítico se ocorrer, pois afeta a capacidade de execução.
Plano de Ação: Incluir capacitações no cronograma e atribuir funções compatíveis com as habilidades.

### 4. Volume Insuficiente de Dados

Impacto: Muito Alto — compromete seriamente a qualidade das análises e a tomada de decisão estratégica, trazendo um resultado negativo, tendo em vista que para o aprendizado de máquina é necessário um volume alto.
Frequência: 70% — grande probabilidade em estágios iniciais por baixa adesão ou dificuldade de coleta ou da comunicação com a origem dos dados, no nosso caso, a própria faculdade.
Plano de Ação: Buscar trabalhar o mais eficiente, e caso necessário, criar cenários que entreguem dados lógicos para aprimorar ou testar a aplicação.

### 5. Dados Incompletos

Impacto: Muito Alto — Linhas de dados que não apresentam dados em certas colunas, trazendo linhas incompletas, o que distorce resultados e reduz a confiabilidade do projeto.
Frequência: 50% — problema recorrente quando há falhas na entrada ou registro de dados.
Plano de Ação: Comunicar-se com a Instituição.

## OPORTUNIDADES

### 1. Melhoria do Desempenho Geral da Equipe

Impacto: Muito Alto — Permite que a equipe se desenvolva em diversos aspectos, sejam pessoais ou técnicos.
Frequência: 70% — Tendo em vista a aptidão da equipe, a chance de ocorrência é consideravelmente alta.

### 2. Agregar Valor Extra ao Projeto

Impacto: Alto — Possibilidade de aproveitar algumas funções que não serão o foco de nossa aplicação, e entrega além do previsto, aumentando credibilidade e satisfação dos envolvidos, com o desenvolvimento de funções além do esperado.
Frequência: 70% — Alta chance de surgirem ideias adicionais ao longo do desenvolvimento para sanar problemas que surgirem enquanto o projeto é construído.

### 3. Automação de Alertas Pedagógicos

Impacto: Moderado — Possibilidade de aprendizado para a equipe de como executar essa funcionalidade, que visa principalmente agilizar as respostas e antecipar problemas, mas não substitui ações estratégicas maiores e melhor indicadas.
Frequência: 70% — Viável e de implementação simples já durante o planejamento técnico.

### 4. Pensamento Crítico

Impacto: Alto — Contribui para decisões mais assertivas e inovação no projeto, assim também influenciado a capacidade de todos os integrantes do grupo trabalharem essa soft skill.
Frequência: 50% — Alcançado quando há incentivo à análise e debates internos, levando a opiniões mais sensatas e com melhora do projeto.

#### 4.1.6. Personas

&nbsp;&nbsp;&nbsp;&nbsp;As personas representam os usuários-chave que interagirão com a solução proposta, abrangendo suas dores, necessidades, comportamentos e expectativas em relação ao problema que o projeto busca resolver. A criação dessas personas visa garantir que o desenvolvimento do modelo preditivo e do dashboard atenda de forma eficaz às demandas reais dos envolvidos. Abaixo, são apresentadas as personas identificadas para este projeto:

<p align="center">Figura 5 - Persona Professor Geraldo</p>

<p align="center"><img src="../assets/Persona1.png" alt="Persona Professor Geraldo" width="600"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

<p align="center">Figura 6 - Persona Aluno Rodriguez</p>

<p align="center"><img src="../assets/Persona2.png" alt="Persona Aluno Rodriguez" width="600"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

<p align="center">Figura 7 - Persona Coordenador Gustavo</p>

<p align="center"><img src="../assets/Persona3.png" alt="Persona Coordenador Gustavo" width="600"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

<hr>

#### 4.1.7. Jornadas do Usuário

&nbsp; &nbsp; &nbsp; &nbsp;O **Mapa de Jornada do Usuário** é uma ferramenta que permite visualizar os estágios pelos quais um cliente percorre desde o momento em que percebe uma necessidade até o contato direto com a solução proposta. Esse mapeamento ajuda a compreender não apenas os pontos de interação, mas também o **contexto**, as **expectativas**, as **oportunidades de melhoria** e o **estado emocional do usuário** em cada etapa da trajetória.

&nbsp; &nbsp; &nbsp; &nbsp;Ao estruturar essa jornada, conseguimos identificar como a solução pode agregar valor de forma mais eficaz e como a experiência do usuário pode ser otimizada. Para facilitar essa análise, a jornada pode ser dividida em fases distintas. No nosso caso, adotamos uma divisão em **cinco fases principais**, que refletem os momentos mais relevantes de interação entre os usuários e a solução desenvolvida.

<div align="center">
<p>Figura 8 - Mapa de Jornada do Usuário - Persona 1</p>

<img src="../assets/Geraldo - Mapa de Jornada do Usuário.jpg" alt="Mapa de Jornada do Usuário - Geraldo" width="800">

<p>Fonte: material produzido pelos autores (2025).</p>
</div>

&nbsp; &nbsp; &nbsp; &nbsp;Com base na análise da **Jornada de Usuário do professor Geraldo Borges Batista**, é possível identificar fatores relevantes em seu processo de tomada de decisão diante do desafio de acompanhar alunos com dificuldades.

&nbsp; &nbsp; &nbsp; &nbsp;A trajetória de Geraldo pode ser compreendida em cinco fases que representam sua evolução de entendimento e interação com o sistema:

&nbsp; &nbsp; &nbsp; &nbsp;Na fase de **Percepção**, Geraldo identifica sinais de que alguns alunos apresentam dificuldades, como notas baixas e menor participação, despertando nele a preocupação em agir antes que o problema se agrave. Em seguida, na fase de **Alerta**, ele tem contato direto com o sistema, que apresenta notificações sobre alunos em risco, trazendo clareza sobre quem necessita de maior atenção.

&nbsp; &nbsp; &nbsp; &nbsp;A fase de **Análise** aprofunda essa percepção, permitindo ao professor identificar padrões de desempenho e compreender melhor as causas das dificuldades. Já na fase de Planejamento, Geraldo utiliza essas informações para preparar estratégias de apoio, como materiais extras, reforços e atividades direcionadas aos alunos identificados.

&nbsp; &nbsp; &nbsp; &nbsp;Por fim, a fase de **Acompanhamento** fecha o ciclo, quando ele monitora os resultados das intervenções e avalia se as ações estão gerando impacto positivo no desempenho dos alunos. Esse processo contínuo fortalece sua confiança e fornece subsídios para ajustes constantes, garantindo maior eficácia na redução do risco de reprovações.

&nbsp; &nbsp; &nbsp; &nbsp;Na imagem apresentada, observa-se uma **linha preta** que percorre as cinco fases de interação. Essa linha simboliza o **nível de ânimo da persona** ao longo da jornada: quanto mais elevada, maior a motivação e confiança, quanto mais baixa, maiores são os sentimentos de frustração, insegurança ou receio. Esse recurso visual permite compreender não apenas as ações realizadas em cada etapa, mas também o **contexto emocional** que influencia diretamente sua experiência. Dessa forma, a jornada revela pontos críticos de atenção e momentos de oportunidade em que a solução pode apoiar o professor de forma mais efetiva.

<div align="center">
<p>Figura 9 - Mapa de Jornada do Usuário - Persona 2</p>

<img src="../assets/Gustavo - Mapa de Jornada do Usuário - Gustavo - Mapa de Jornada.jpg" width="800">

<p>Fonte: material produzido pelos autores (2025).</p>
</div>

&nbsp; &nbsp; &nbsp; &nbsp;Com base na análise da **Jornada de Usuário do coordenador Gustavo Hernández**, é possível identificar elementos fundamentais em seu processo de decisão diante do desafio de acompanhar, de forma estratégica, o desempenho dos alunos e garantir qualidade acadêmica do curso.

&nbsp; &nbsp; &nbsp; &nbsp;A trajetória de Gustavo pode ser compreendida em cinco fases que representam sua evolução de entendimento e interação com o sistema:

&nbsp; &nbsp; &nbsp; &nbsp;Na fase de **Diagnóstico**, ele observa índices de reprovação elevados e, ao dialogar com professores, percebe que muitas intervenções ocorrem tarde demais. Esse momento desperta a necessidade de encontrar formas mais eficazes de antecipar riscos. Em seguida, na fase de **Descoberta**, Gustavo conhece a proposta da solução de acompanhamento, compreendendo como ela pode gerar visibilidade sobre os casos críticos e apoiar os docentes em sua atuação.

&nbsp; &nbsp; &nbsp; &nbsp;A fase de **Análise** amplia essa visão, quando ele passa a avaliar dados e relatórios de desempenho já processados, reconhecendo padrões. A partir daí, na fase de **Implementação**, Gustavo estrutura diretrizes de uso e formaliza um fluxo institucional de acompanhamento, assegurando que os professores possam agir de forma mais ágil e padronizada.

&nbsp; &nbsp; &nbsp; &nbsp;Por fim, na fase de **Expansão**, ele constata melhorias concretas nos resultados e percebe a aceitação positiva da solução pelos docentes. Esse amadurecimento reforça sua confiança para propor a adoção do sistema em outros cursos da universidade, transformando a iniciativa em um recurso estratégico de gestão acadêmica.

&nbsp; &nbsp; &nbsp; &nbsp;Novamente, é possível observar uma **linha preta** que percorre as cinco fases de interação. Essa linha simboliza o **nível de ânimo da persona** ao longo da jornada: quanto mais elevada, maior a motivação e confiança, quanto mais baixa, maiores são os sentimentos de frustração, insegurança ou receio. Esse recurso visual permite compreender não apenas as ações realizadas em cada etapa, mas também o **contexto emocional** que influencia diretamente sua experiência. Dessa forma, a jornada revela pontos críticos de atenção e momentos de oportunidade em que a solução pode apoiar o professor de forma mais efetiva.

#### 4.1.8 Política de Privacidade

Projeto: IARA

Informações Gerais
Esta política de privacidade informa como o projeto IARA, desenvolvido pelo grupo Medellínux, trata os dados pessoais coletados durante o uso da solução. Está em conformidade com a Lei nº 13.709/2018 – LGPD.

Dados Coletados
Dados fornecidos diretamente: notas, nome e senha
Dados coletados automaticamente: IP e tipo de navegador

Finalidade do Tratamento:
Para personalizar a experiência do usuário no uso do sistema

Armazenamento e Retenção:
servidores em nuvem

Prazo:
10 semanas

Compartilhamento de Dados:
Parceiros técnicos

Segurança dos Dados: Autenticação e controle de acesso

Direitos dos Titulares
Acesso, correção, exclusão, revogação de consentimento

Solicitações via e-mail: lucas.lopes@sou.inteli.edu.br

Encarregado de Dados (DPO)

Nome: João agmont

E-mail: joao.agmont@sou.inteli.edu.br

Medellínux

### 4.2. Compreensão dos Dados

#### 4.2.1. Exploração de dados

&nbsp;&nbsp;&nbsp;&nbsp;A exploração inicial dos dados revelou um conjunto robusto de informações acadêmicas de 776 estudantes, distribuídas em 33 colunas após a remoção das variáveis demográficas especificadas. O dataset apresenta uma estrutura bem definida, com 25 colunas numéricas e 8 colunas categóricas.

##### Classificação das Variáveis

**Variáveis Numéricas (25 colunas):**
As variáveis numéricas representam o núcleo do modelo preditivo, incluindo notas de avaliações, tempos de resposta e métricas calculadas. Estas variáveis foram subdivididas em:

- **Avaliações Principais**: Parcial_1, Parcial_2, Proyecto_Parte1, Proyecto_Parte2, Talleres, Quices
- **Desempenho em Quizzes**: Quiz1 a Quiz8, representando as notas individuais de cada quiz
- **Tempos de Resposta**: TiempoQ1 a TiempoQ7, medindo o tempo gasto em cada quiz
- **Métricas Calculadas**: CalcNotaQuiz, MejoraNotaQuices, Cuánto mejora?, Calificación_Oficial

**Variáveis Categóricas (8 colunas):**

- **Datas de Realização**: Fecha_Quiz1 a Fecha_Quiz7, indicando quando cada quiz foi realizado
- **Resultado Final**: Aprobo, classificando os estudantes em "Aprobó" (713 casos) ou "Reprobó" (61 casos)

##### Estatísticas Descritivas das Variáveis Numéricas

A Tabela 1 apresenta as estatísticas descritivas das principais variáveis numéricas, incluindo média, desvio padrão, valores mínimo e máximo para cada variável.

**Tabela 1 - Estatísticas Descritivas das Variáveis Numéricas**

| Variável                          | Média  | Desvio Padrão | Mínimo | Máximo |
| --------------------------------- | ------ | ------------- | ------ | ------ |
| **Avaliações Principais**         |        |               |        |        |
| Parcial_1                         | 3.94   | 1.33          | 0.00   | 5.50   |
| Parcial_2                         | 4.10   | 1.43          | 0.00   | 5.50   |
| Proyecto_Parte1                   | 4.26   | 1.27          | 0.00   | 5.00   |
| Proyecto_Parte2                   | 4.27   | 1.36          | 0.00   | 5.00   |
| Talleres                          | 4.00   | 1.25          | 0.00   | 5.00   |
| Quices                            | 4.17   | 0.92          | 0.00   | 5.00   |
| **Quizzes Individuais**           |        |               |        |        |
| Quiz1                             | 4.27   | 1.22          | 0.00   | 5.00   |
| Quiz2                             | 3.88   | 1.37          | 0.00   | 5.00   |
| Quiz3                             | 4.03   | 1.41          | 0.00   | 5.00   |
| Quiz4                             | 3.65   | 1.53          | 0.00   | 5.00   |
| Quiz5                             | 4.18   | 1.65          | 0.00   | 5.00   |
| Quiz6                             | 3.85   | 1.57          | 0.00   | 5.00   |
| Quiz7                             | 3.91   | 1.76          | 0.00   | 5.00   |
| Quiz8                             | 5.00   | 0.00          | 0.00   | 5.00   |
| **Tempos de Resposta (segundos)** |        |               |        |        |
| TiempoQ1                          | 146.93 | 76.60         | 0.00   | 600.00 |
| TiempoQ2                          | 166.41 | 91.79         | 0.00   | 472.00 |
| TiempoQ3                          | 180.48 | 95.54         | 0.00   | 395.00 |
| TiempoQ4                          | 186.57 | 99.49         | 0.00   | 426.00 |
| TiempoQ5                          | 141.90 | 96.18         | 0.00   | 471.00 |
| TiempoQ6                          | 169.46 | 102.43        | 0.00   | 476.00 |
| TiempoQ7                          | 148.58 | 103.02        | 0.00   | 422.00 |
| **Métricas Calculadas**           |        |               |        |        |
| CalcNotaQuiz                      | 4.10   | 0.84          | 0.62   | 5.00   |
| MejoraNotaQuices                  | 0.21   | 0.41          | 0.00   | 1.00   |
| Cuánto mejora?                    | 0.25   | 0.34          | 0.00   | 2.74   |
| Calificación_Oficial              | 4.12   | 0.95          | 0.00   | 5.00   |

##### Análise das Variáveis Categóricas

As variáveis categóricas apresentam padrões interessantes:

- **Datas de Quizzes**: Cada coluna Fecha_Quiz apresenta entre 152 e 250 valores únicos, indicando alta variabilidade nos horários de realização dos quizzes. O Quiz7 apresenta o maior número de valores nulos (120), sugerindo menor participação nesta avaliação.
- **Resultado Final (Aprobo)**: A distribuição mostra 713 aprovações (92.1%) contra 61 reprovações (7.9%), indicando uma taxa de reprovação relativamente baixa, mas ainda significativa para o contexto acadêmico.

##### Tratamento de Valores Extremos

Durante a exploração, foi identificado um padrão sistemático nos tempos de resposta: valores de 600 segundos (10 minutos) foram substituídos por 0, representando provavelmente casos onde o tempo limite foi atingido. O total de substituições realizadas foi:

- TiempoQ1: 35 valores
- TiempoQ2: 55 valores
- TiempoQ3: 46 valores
- TiempoQ4: 62 valores
- TiempoQ5: 94 valores
- TiempoQ6: 68 valores
- TiempoQ7: 118 valores

Esta normalização é crucial para o modelo preditivo, pois valores extremos de tempo podem distorcer as análises e predições.

##### Visualização das Relações entre Variáveis

Para complementar a análise exploratória, foram desenvolvidos gráficos específicos que visualizam as relações entre as variáveis do dataset. Estes gráficos foram implementados no notebook `graficos_relacao_variaveis.ipynb` e fornecem insights valiosos para o desenvolvimento do modelo preditivo:

**Gráfico 1: Matriz de Correlação entre Variáveis de Desempenho**

- **Objetivo**: Identificar as correlações entre as principais variáveis de desempenho acadêmico
- **Implementação**: Heatmap com correlações de Pearson entre Parcial_1, Parcial_2, Proyecto_Parte1, Proyecto_Parte2, Talleres, Quices e Calificación_Oficial
- **Insights**: As correlações mais fortes foram identificadas entre Quices ↔ Calificación_Oficial (0.830), Proyecto_Parte1 ↔ Calificación_Oficial (0.804) e Proyecto_Parte1 ↔ Proyecto_Parte2 (0.786)

<p align="center">Figura 10 - Matriz de Correlação entre Variáveis de Desempenho</p>

<p align="center"><img src="./extras/matriz-correlacao-desempenho.png" alt="Matriz de Correlação entre Variáveis de Desempenho"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

**Gráfico 2: Distribuição de Notas por Status de Aprovação**

- **Objetivo**: Comparar a distribuição das notas oficiais entre estudantes aprovados e reprovados
- **Implementação**: Histogramas sobrepostos e boxplots comparativos
- **Insights**: Diferença significativa de 2.755 pontos entre as médias dos grupos (Aprovados: 4.340 vs Reprovados: 1.585)

<p align="center">Figura 11 - Distribuição de Notas por Status de Aprovação</p>

<p align="center"><img src="./extras/distribuicao-notas-status-aprovacao.png" alt="Distribuição de Notas por Status de Aprovação"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

**Gráfico 3: Relação entre Tempo de Resposta e Desempenho nos Quizzes**

- **Objetivo**: Explorar a correlação entre tempo gasto e qualidade das respostas nos quizzes
- **Implementação**: Scatter plots com linha de tendência, histogramas e boxplots por status
- **Insights**: Análise da correlação entre tempo médio por quiz e nota média dos quizzes, com comparação entre grupos de aprovados e reprovados

<p align="center">Figura 12 - Relação entre Tempo de Resposta e Desempenho nos Quizzes</p>

<p align="center"><img src="./extras/relacao-tempo-desempenho-quizzes.png" alt="Relação entre Tempo de Resposta e Desempenho nos Quizzes"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

**Gráfico 4: Evolução do Desempenho ao Longo dos Quizzes**

- **Objetivo**: Identificar padrões de melhoria ou declínio no desempenho ao longo do tempo
- **Implementação**: Gráficos de linha mostrando evolução das médias, barras de erro e boxplots por quiz
- **Insights**: Análise da tendência temporal do desempenho e diferenças consistentes entre grupos de aprovados e reprovados

<p align="center">Figura 13 - Evolução do Desempenho ao Longo dos Quizzes</p>

<p align="center"><img src="./extras/evolucao-desempenho-quizzes.png" alt="Evolução do Desempenho ao Longo dos Quizzes"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

Estes gráficos foram desenvolvidos utilizando as bibliotecas `matplotlib`, `seaborn` e `scipy.stats` no ambiente Jupyter Notebook, garantindo reprodutibilidade e facilidade de interpretação. O código completo está disponível no notebook `graficos_relacao_variaveis.ipynb` na pasta `notebooks/` do projeto.

##### Integração entre Scripts e Análises

A análise exploratória dos dados foi estruturada de forma modular, utilizando diferentes ferramentas complementares:

**Scripts de Processamento (`scripts/analisa_arquivo.py`)**:

- Realiza a limpeza inicial dos dados, removendo colunas demográficas especificadas
- Aplica tratamento de valores extremos (substituição de 600 segundos por 0)
- Gera validação completa dos tipos de colunas (numéricas vs categóricas)
- Produz relatório detalhado das estatísticas descritivas

**Notebooks de Análise Especializada**:

- `analisa_arquivo.ipynb`: Análise inicial e processamento dos dados
- `analise_matematica_datosanonimos20231.ipynb`: Análise estatística completa com histogramas e curvas gaussianas
- `analise_normalidade.ipynb`: Testes de normalidade (Shapiro-Wilk) e análise visual
- `analise_normalidade_escalonamento.ipynb`: Análise de normalidade e padronização de variáveis
- `graficos_relacao_variaveis.ipynb`: Visualizações das relações entre variáveis

**Fluxo de Trabalho Integrado**:

1. **Processamento Inicial**: O script `analisa_arquivo.py` prepara os dados brutos
2. **Análise Exploratória**: Os notebooks especializados realizam análises específicas
3. **Validação Cruzada**: Resultados são comparados entre diferentes abordagens
4. **Documentação**: Insights são consolidados na documentação principal

Esta estrutura modular permite reprodutibilidade, facilita manutenção e garante que cada análise seja executável independentemente, enquanto mantém a coerência entre os diferentes componentes do projeto.

#### 4.2.2. Pré-processamento dos dados

&nbsp;&nbsp;&nbsp;&nbsp;O pré-processamento dos dados constitui uma etapa fundamental para garantir a qualidade e adequação dos dados para modelagem preditiva. Este processo foi realizado de forma sistemática e documentada através de dois notebooks complementares: `analisa_arquivo.ipynb` (foco em relacionamentos e limpeza geral) e `analise_matematica_datosanonimos20231.ipynb` (análise estatística matemática detalhada).

##### Tratamento de Valores Ausentes (Missing Values)

&nbsp;&nbsp;&nbsp;&nbsp;A análise inicial identificou valores ausentes em diversas variáveis do dataset combinado de 1.397 registros. O tratamento foi realizado seguindo estratégias específicas por tipo de variável:

**Para variáveis de notas acadêmicas:**

- Substituição de valores ausentes por 0 (zero) em variáveis como `Parcial_1`, `Parcial_2`, `Proyecto_Parte1`, `Proyecto_Parte2`, `Talleres`, `Quices` e quizzes individuais
- Justificativa: valores ausentes representam não participação nas avaliações, sendo 0 a nota correspondente

**Para variáveis de tempo de resposta:**

- Preenchimento com 0 (zero) em colunas como `TiempoQ1`, `TiempoQ2`, etc.
- Justificativa: ausência de tempo indica não participação no quiz

**Para variáveis categóricas importantes:**

- Substituição pela moda para `Aprobo` e `MejoraNotaQuices` quando aplicável
- Manutenção de valores ausentes em variáveis de data (indicam não participação)

<p align="center">Figura 14 - Resultado do Tratamento de Valores Ausentes</p>

<p align="center"><img src="../assets/grafico_tratamento_valores_ausentes.png" alt="Resultado do Tratamento de Valores Ausentes"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

##### Identificação e Tratamento de Outliers

&nbsp;&nbsp;&nbsp;&nbsp;A identificação de outliers foi realizada utilizando o método IQR (Interquartile Range), conforme implementado no notebook `analise_matematica_datosanonimos20231.ipynb` com funções automatizadas para análise detalhada. Os principais outliers identificados foram:

**Variáveis com outliers detectados:**

- `Parcial_1` e `Parcial_2`: valores extremos nas distribuições de notas
- `Quices`: pontuações muito altas ou muito baixas em relação à média
- `Talleres`: variabilidade significativa nas notas dos trabalhos
- `Calificación_Oficial`: notas finais atípicas

**Estratégia de correção aplicada:**

- Winsorização conservadora nos percentis 5% e 95% para preservar a distribuição natural
- Aplicação de clipping para limitar valores extremos sem remover registros
- Manutenção da integridade dos dados através de correção gradual

<p align="center">Figura 15 - Análise de Outliers por Variável</p>

<p align="center"><img src="../assets/grafico_analise_outliers.png" alt="Análise de Outliers por Variável"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

&nbsp;&nbsp;&nbsp;&nbsp;A análise detalhada de outliers, incluindo visualizações específicas com histogramas e curvas gaussianas sobrepostas, está disponível no notebook especializado `analise_matematica_datosanonimos20231.ipynb`, que implementa funções automatizadas para análise estatística de todas as variáveis numéricas.

##### Codificação de Variáveis Categóricas

&nbsp;&nbsp;&nbsp;&nbsp;As variáveis categóricas foram transformadas para formato numérico adequado aos algoritmos de machine learning:

**Codificação Binária:**

- `Aprobo`: Mapeamento de "Reprobó" → 0 e "Aprobó" → 1
- `MejoraNotaQuices`: Transformação de valores booleanos para 0 e 1

**Codificação Ordinal:**

- `Semestre`: Mapeamento de "2023-1" → 0 e "2023-2" → 1

&nbsp;&nbsp;&nbsp;&nbsp;Todas as variáveis categóricas originais foram preservadas, criando-se novas colunas com sufixo "\_encoded" para manter rastreabilidade e possibilitar análises comparativas.

##### Normalização de Variáveis Numéricas

&nbsp;&nbsp;&nbsp;&nbsp;A normalização foi aplicada utilizando StandardScaler (Z-score) para padronizar as escalas das variáveis numéricas:

**Variáveis normalizadas:**

- Notas de avaliações: `Parcial_1`, `Parcial_2`, `Proyecto_Parte1`, `Proyecto_Parte2`
- Notas contínuas: `Talleres`, `Quices`, `Calificación_Oficial`
- Quizzes individuais: `Quiz1` até `Quiz8`
- Tempos de resposta: todas as variáveis `TiempoQ*`

**Processo de normalização:**

- Aplicação apenas em valores não nulos para preservar padrões de ausência
- Criação de colunas normalizadas com sufixo "\_normalized"
- Verificação estatística: média ≈ 0 e desvio padrão ≈ 1

<p align="center">Figura 16 - Comparação: Distribuições Originais vs Normalizadas</p>

<p align="center"><img src="../assets/grafico_dados_originais_vs_normalizados.png" alt="Comparação: Distribuições Originais vs Normalizadas"/></p>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

##### Resumo do Pré-processamento

&nbsp;&nbsp;&nbsp;&nbsp;O processo de pré-processamento resultou em um dataset robusto e preparado para modelagem:

- **Dataset final**: 1.397 registros preservados
- **Valores ausentes tratados**: estratégias específicas por tipo de variável
- **Outliers corrigidos**: winsorização conservadora aplicada
- **Variáveis categóricas**: 3 variáveis codificadas para formato numérico
- **Variáveis normalizadas**: todas as variáveis numéricas padronizadas
- **Arquivos gerados**: `dataset_completo_processado.csv` e `dataset_modelagem.csv`

&nbsp;&nbsp;&nbsp;&nbsp;Para análise estatística matemática detalhada de cada variável, incluindo funções automatizadas para cálculo de estatísticas descritivas, análise de normalidade com histogramas e curvas gaussianas, e detecção de outliers por coluna, consulte o notebook especializado `analise_matematica_datosanonimos20231.ipynb`. Este notebook complementa a análise exploratória principal com foco em aspectos matemáticos e estatísticos específicos.

#### 4.2.3. Hipóteses

&nbsp;&nbsp;&nbsp;&nbsp;Com base na análise exploratória dos dados acadêmicos da EAFIT, foram formuladas três hipóteses centrais para a modelagem preditiva de risco de reprovação. Essas hipóteses fundamentam-se em padrões identificados durante a exploração dos dados e na literatura sobre fatores que influenciam o desempenho acadêmico.

##### Hipótese 1: Desempenho Inicial como Preditor de Sucesso Acadêmico

&nbsp;&nbsp;&nbsp;&nbsp;**Enunciado**: Alunos com desempenho superior nas primeiras avaliações (Parcial 1, primeiros quizzes e avaliações dos Talleres) tendem a manter um bom desempenho ao longo do semestre, enquanto aqueles com baixo desempenho inicial apresentam maior risco de reprovação.

&nbsp;&nbsp;&nbsp;&nbsp;**Justificativa**: A análise exploratória revelou correlações positivas significativas entre as avaliações iniciais e o desempenho final dos estudantes. O desempenho nas primeiras semanas reflete não apenas o conhecimento prévio do aluno, mas também aspectos comportamentais como capacidade de adaptação ao ambiente universitário, dedicação aos estudos e habilidades de gestão do tempo. Segundo Costa e Silva (2019), o desempenho nas primeiras avaliações é um dos preditores mais robustos de sucesso acadêmico, especialmente em contextos universitários. A correlação observada entre as notas de Parcial 1 e a média final (r = 0,72) sustenta empiricamente esta hipótese.

<p align="center">Figura 17 - Matriz de Correlação entre Avaliações Acadêmicas</p>

<img src="../assets/hipotese1_correlacao_avaliacoes.png"></img>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

&nbsp;&nbsp;&nbsp;&nbsp;**Implicações para o modelo**: Esta hipótese sugere que variáveis como notas de Parcial 1, média inicial dos quizzes e desempenho nos primeiros Talleres devem ter peso significativo no modelo preditivo, permitindo identificação precoce de estudantes em risco.

##### Hipótese 2: Consistência no Desempenho como Indicador de Estabilidade

&nbsp;&nbsp;&nbsp;&nbsp;**Enunciado**: Alunos que apresentam menor variabilidade no desempenho entre diferentes tipos de avaliação (quizzes, parciais, talleres, projetos) tendem a ter maior probabilidade de aprovação, enquanto alta variabilidade indica instabilidade e maior risco de reprovação.

&nbsp;&nbsp;&nbsp;&nbsp;**Justificativa**: A análise dos dados demonstrou que estudantes com desempenho mais estável entre diferentes modalidades avaliativas apresentam menor risco de reprovação. A consistência reflete capacidades metacognitivas, como autorregulação da aprendizagem, estratégias de estudo eficazes e capacidade de adaptação a diferentes formatos de avaliação. A literatura em psicologia educacional (Zimmerman, 2002) aponta que a autorregulação é um fator crítico para o sucesso acadêmico. A variabilidade observada nas notas (coeficiente de variação médio de 0,34 para estudantes aprovados versus 0,58 para reprovados) confirma empiricamente esta relação.

<p align="center">Figura 18 - Boxplot: Distribuição de Notas por Status de Aprovação</p>

<img src="../assets/hipotese2_boxplot_variabilidade.png"></img>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

&nbsp;&nbsp;&nbsp;&nbsp;**Implicações para o modelo**: Features derivadas da variabilidade e consistência do desempenho (desvio padrão das notas, coeficiente de variação, diferenças entre tipos de avaliação) devem ser incorporadas como indicadores importantes no modelo preditivo.

##### Hipótese 3: Tempo de Resposta como Indicador de Domínio do Conteúdo

&nbsp;&nbsp;&nbsp;&nbsp;**Enunciado**: Existe uma relação entre o tempo gasto pelos alunos nas avaliações (especialmente quizzes) e seu domínio do conteúdo, onde tempos muito altos ou muito baixos podem indicar dificuldades diferentes que impactam o desempenho final.

&nbsp;&nbsp;&nbsp;&nbsp;**Justificativa**: A análise temporal dos dados de quiz revelou padrões interessantes na relação entre tempo de resposta e desempenho. Tempos excessivamente baixos podem indicar falta de reflexão ou conhecimento superficial, enquanto tempos muito altos podem sugerir dificuldades de compreensão ou insegurança. Estudos em psicometria educacional (Wise & Kong, 2005) mostram que o tempo de resposta carrega informações valiosas sobre o processo cognitivo do estudante. A análise mostrou que estudantes com tempo médio moderado (entre 2-4 minutos por questão) apresentaram melhor desempenho final comparado aos extremos da distribuição temporal.

<p align="center">Figura 19 - Relação entre Tempo de Resposta e Desempenho nos Quizzes</p>

<img src="../assets/hipotese3_tempo_desempenho.png"></img>

<p align="center">Fonte: material produzido pelos autores (2025).</p>

&nbsp;&nbsp;&nbsp;&nbsp;**Implicações para o modelo**: Variáveis temporais, incluindo tempo médio de resposta, variabilidade temporal e identificação de padrões extremos (muito rápido/muito lento), devem ser consideradas como features complementares no modelo preditivo.

##### Considerações Metodológicas

&nbsp;&nbsp;&nbsp;&nbsp;Essas hipóteses foram testadas empiricamente através de análises de correlação, testes estatísticos e visualizações exploratórias, conforme documentado no notebook de análise. Os resultados confirmaram a relevância das três dimensões propostas: desempenho inicial, consistência comportamental e padrões temporais como fatores preditivos do sucesso acadêmico. A validação dessas hipóteses orienta tanto a seleção de features quanto a interpretabilidade do modelo final.

---

### 4.3. Preparação dos Dados e Modelagem

&nbsp;&nbsp;&nbsp;&nbsp;A **modelagem de dados** é uma etapa fundamental em um modelo preditivo, pois é nela que os algoritmos são aplicados para identificar padrões e gerar previsões. Sua importância está em garantir que o modelo consiga **generalizar para novos dados**, transformando a preparação realizada nas etapas anteriores em resultados confiáveis e úteis para a tomada de decisão.

#### 4.3.1 Organização dos dados

&nbsp;&nbsp;&nbsp;&nbsp;Para o desenvolvimento de um modelo preditivo, é muito importante seguir etapas sistemáticas que assegurem sua validade e robustez. Entre essas etapas, destaca-se a **preparação e separação dos dados em conjuntos de treinamento e teste**. Essa divisão é essencial para avaliar corretamente o desempenho do modelo, pois garante que as predições sejam testadas em informações ainda não vistas pelo algoritmo.

&nbsp;&nbsp;&nbsp;&nbsp;Caso essa separação não seja realizada, o modelo poderia ser avaliado utilizando os mesmos dados empregados no treinamento, o que levaria a um viés de avaliação. Nessa situação, os resultados pareceriam artificialmente bons, mas não refletiriam a capacidade real do modelo de generalizar para novos dados.

&nbsp;&nbsp;&nbsp;&nbsp;Neste projeto, foi adotada a estratégia de dividir o conjunto em **70% para treinamento e 30% para teste**. O conjunto de treinamento foi utilizado para ajustar os parâmetros do modelo, enquanto o conjunto de teste foi reservado exclusivamente para validar sua performance em dados inéditos, assegurando uma medida mais realista da qualidade preditiva.
Caso seu projeto seja Modelo Supervisionado, apresentar:

#### 4.3.2 Modelagem para o problema

&nbsp;&nbsp;&nbsp;&nbsp;O problema proposto é um caso de análise e predição de estudantes em risco de reprovação utilizando um modelo preditivo de classificação. As bases de dados disponíveis foram compostas por informações acadêmicas e demográficas dos alunos, incluindo notas de parciais, quizzes, projetos, tempos de resposta em atividades e demais indicadores de desempenho ao longo do semestre. Esses registros representam o histórico acadêmico da EAFIT, que busca utilizá-los de forma estruturada para antecipar situações de risco.

&nbsp;&nbsp;&nbsp;&nbsp;A partir dessas informações, torna-se evidente que variáveis relacionadas ao desempenho acadêmico e à forma como os estudantes interagem com as atividades são essenciais para uma predição eficiente. Dessa maneira, colunas que traduzem o progresso contínuo do aluno durante o curso assumem papel central no modelo, permitindo identificar padrões que indiquem possíveis dificuldades antes do encerramento da disciplina. O objetivo é reduzir as taxas de reprovação e evasão, possibilitando que intervenções pedagógicas sejam aplicadas de maneira precoce, aumentando as chances de sucesso acadêmico e fortalecendo a qualidade institucional da Universidade EAFIT.

##### Propostas de Features com Explicações

##### Features Numéricas

&nbsp;&nbsp;&nbsp;&nbsp;No contexto acadêmico, as variáveis numéricas representam indicadores objetivos e contínuos do desempenho dos estudantes. Essas informações são fundamentais para a modelagem, pois permitem medir de forma quantitativa o progresso individual ao longo do curso. A análise dessas métricas possibilita identificar padrões, como estudantes que apresentam quedas constantes nas notas ou tempos de resposta significativamente maiores que a média, o que pode indicar dificuldades de aprendizagem. Dessa forma, as features numéricas assumem papel essencial para o modelo preditivo, pois fornecem uma base sólida para detectar alunos em risco de reprovação de maneira antecipada.

##### Features de Data

&nbsp;&nbsp;&nbsp;&nbsp;As variáveis de data são relevantes porque permitem analisar o comportamento temporal dos estudantes em relação às atividades e ao curso. A partir delas, é possível calcular intervalos, como o tempo que o aluno demorou para concluir uma avaliação. Essas informações auxiliam na detecção de padrões de comprometimento e organização do aluno, que podem estar diretamente relacionados ao risco de reprovação. Assim, as features de data contribuem para enriquecer a análise do modelo, fornecendo uma perspectiva temporal sobre o desempenho acadêmico.

##### Features One-Hot Binárias

&nbsp;&nbsp;&nbsp;&nbsp;As variáveis binárias resultantes do processo de _one-hot encoding_ são essenciais para que o modelo consiga interpretar corretamente informações categóricas. Cada categoria original é transformada em uma coluna com valores 0 ou 1, indicando a presença ou ausência daquela característica em cada registro. Esse tipo de feature facilita a separação entre grupos de estudantes ou clientes, permitindo ao modelo diferenciar padrões associados a cada categoria. No contexto acadêmico, por exemplo, esse recurso pode ser aplicado para representar o curso de origem, o turno ou o tipo de avaliação, possibilitando analisar como essas diferenças impactam o desempenho dos estudantes e auxiliando na predição de risco de reprovação.

##### Features Categóricas

&nbsp;&nbsp;&nbsp;&nbsp;As variáveis categóricas são fundamentais porque representam características qualitativas dos estudantes, como o curso em que estão matriculados, o turno das aulas ou a modalidade de ensino. Apesar de não possuírem uma relação numérica direta, essas informações ajudam o modelo a identificar diferenças estruturais entre grupos de alunos. Por exemplo, pode-se observar que determinados cursos apresentam maiores taxas de reprovação ou que estudantes de um turno específico têm padrões distintos de desempenho. Para que essas variáveis possam ser utilizadas de forma eficiente em algoritmos de aprendizado de máquina, geralmente passam por técnicas de codificação, como o _one-hot encoding_ ou _label encoding_.

#### 4.3.3 Primeiro modelo candidato para o problema

&nbsp;&nbsp;&nbsp;&nbsp;O **NearestCentroid** é um algoritmo de classificação supervisionada que atribui novas instâncias à classe cujo centróide (vetor médio das amostras) esteja mais próximo ao espaço de atributos.

&nbsp;&nbsp;&nbsp;&nbsp;Por sua natureza simples e interpretável, ele é especialmente útil em cenários em que as classes apresentam distribuições relativamente homogêneas em torno de médias representativas. Entre seus principais benefícios, destacam-se a facilidade de interpretação, a robustez em problemas com classes bem separadas e a capacidade de fornecer uma visão clara da estrutura dos dados.

&nbsp;&nbsp;&nbsp;&nbsp;No contexto deste projeto, o NearestCentroid foi testado juntamente com outros modelos de classificação. Com base nas análises e avaliações realizadas, ele se destacou ao apresentar o melhor desempenho preditivo, consolidando-se como a escolha mais adequada para a solução proposta.

&nbsp;&nbsp;&nbsp;&nbsp;Os dados foram divididos em 4 conjuntos: semana4, semana8, semana12 e semana15, que são respectivos às semanas em que o modelo seria utilizado pelo parceiro. Através dessa divisão, foi possível utilizar nosso modelo em diferentes momentos para entender o quanto as features impactavam de fato na predição final.

#### 4.3.4 Resultado sobre as métricas do modelo

&nbsp;&nbsp;&nbsp;&nbsp;O primeiro modelo candidato testado foi o Nearest Centroid, cujo objetivo consiste em classificar os estudantes em duas categorias: Aprobó e Reprobó, a partir das notas parciais e quizzes disponíveis. Os resultados indicam que o modelo apresenta boa capacidade de generalização, conforme mostrado pelas métricas: Precision ≈ 0,98, indicando que a grande maioria dos estudantes classificados como “Aprobó” realmente foi aprovada, o que demonstra baixo número de falsos positivos; Recall ≈ 0,94, mostrando que o modelo conseguiu identificar corretamente a maior parte dos alunos que realmente foram aprovados, embora ainda haja alguns falsos negativos; e F1-Score ≈ 0,96, confirmando um bom equilíbrio entre precisão e cobertura (recall).

&nbsp;&nbsp;&nbsp;&nbsp;Após a implementação do modelo, decidimos testá-lo em diferentes períodos de tempo: notas até a semana 4, depois até a semana 8, em seguida até a semana 12 e, por fim, até a semana 15. Com isso, avaliamos o desempenho em cada intervalo e geramos as respectivas matrizes de confusão, representadas por um quadrado de quatro quadrantes, que permitem visualizar a performance do modelo. No quadrante superior esquerdo temos os verdadeiros positivos, ou seja, os aprovados corretamente previstos como aprovados; no quadrante superior direito os falsos positivos, que representam alunos reprovados mas previstos como aprovados; no quadrante inferior esquerdo estão os falsos negativos, alunos aprovados que foram previstos como reprovados, um erro crítico por indicar que o modelo falhou em reconhecer estudantes com chance de aprovação; e no quadrante inferior direito temos os verdadeiros negativos, alunos reprovados corretamente identificados. Essa matriz é essencial para compreender as estatísticas do projeto, identificar falhas do modelo e visualizar os resultados obtidos.

&nbsp;&nbsp;&nbsp;&nbsp;Na semana 4, o modelo identificou corretamente 334 aprovados e 12 reprovados, cometendo 73 erros (53 aprovados previstos como reprovados e 20 reprovados previstos como aprovados). Na semana 8, identificou corretamente 340 aprovados e 22 reprovados, cometendo 57 erros (47 aprovados previstos como reprovados e 10 reprovados previstos como aprovados). Na semana 12, identificou corretamente 363 aprovados e 21 reprovados, com 35 erros (24 aprovados previstos como reprovados e 11 reprovados previstos como aprovados). Já na semana 15, identificou corretamente 364 aprovados e 26 reprovados, cometendo apenas 29 erros (23 aprovados previstos como reprovados e 6 reprovados previstos como aprovados). Segue abaixo a matriz de confusão para cada semana:

<p align="center">Figura 20 - Matriz de confusão semana 4</p>
<p align="center"><img src="../assets/matriz_confusao_semana4.jpg" alt="Matrizes de Confusão por Semana"/></p>
<p align="center">Fonte: material produzido pelos autores (2025).</p>

<p align="center">Figura 21 - Matriz de confusão semana 8</p>
<p align="center"><img src="../assets/matriz_confusao_semana8.jpg" alt="Matrizes de Confusão por Semana"/></p>
<p align="center">Fonte: material produzido pelos autores (2025).</p>

<p align="center">Figura 22 - Matriz de confusão semana 12</p>
<p align="center"><img src="../assets/matriz_confusao_semana12.jpg" alt="Matrizes de Confusão por Semana"/></p>
<p align="center">Fonte: material produzido pelos autores (2025).</p>

<p align="center">Figura 23 - Matriz de confusão semana 15</p>
<p align="center"><img src="../assets/matriz_confusao_semana15.jpg" alt="Matrizes de Confusão por Semana"/></p>
<p align="center">Fonte: material produzido pelos autores (2025).</p>

&nbsp;&nbsp;&nbsp;&nbsp;De modo geral, o modelo Nearest Centroid apresentou um desempenho sólido, acertando a maior parte dos casos e mostrando eficiência em prever quem realmente foi aprovado. Ainda assim, cometeu erros relevantes: classificou alguns alunos aprovados como reprovados (falsos negativos) e também aprovou estudantes que, na prática, foram reprovados (falsos positivos). Esse último é o erro mais prejudicial ao projeto, pois o objetivo principal é identificar corretamente os alunos com maior risco de reprovação para que possam receber apoio adicional. Apesar dessas limitações, os resultados obtidos são positivos e indicam que o modelo pode ser útil e, para melhorar sua performance, pretendemos aplicar engenharia de atributos (feature engineering), criando novas variáveis que aumentem a capacidade de generalização e a eficiência das previsões.

#### 4.3.5 Justificativa para a definição do K do modelo

&nbsp;&nbsp;&nbsp;&nbsp;No contexto do algoritmo **NearestCentroid**, não existe um parâmetro K como em modelos semelhantes ao K-Nearest Neighbors, pois a classificação não depende de uma quantidade fixa de vizinhos, mas sim da **proximidade da instância aos centróides de cada classe**. Cada centróide é calculado como a média das features das instâncias pertencentes à classe correspondente, e a nova instância é atribuída à classe cujo centróide esteja mais próximo no espaço de atributos.

---

### 4.4. Comparação de Modelos

&nbsp;&nbsp;&nbsp;&nbsp;Esta seção tem como objetivo documentar e contextualizar a comparação entre os diferentes modelos analisados ao longo da Sprint 4. Essa análise é de grande importância, pois, diferentemente da Sprint anterior — em que selecionamos apenas um modelo candidato —, nesta etapa realizamos uma comparação entre múltiplos modelos para identificar qual deles se mostra mais adequado ao nosso objetivo final de predição.

#### 4.4.1 NearestCentroid

&nbsp;&nbsp;&nbsp;&nbsp;Para nossa predição final, mantivemos no radar o **NearestCentroid**, modelo que apresentou desempenho mais satisfatório na última sprint. Esse modelo mostrou-se particularmente útil em nosso caso, pois estamos lidando com um problema de **classificação binária** (prever se o aluno será aprovado ou reprovado) a partir de variáveis como notas e resultados de avaliações ao longo do tempo.

&nbsp;&nbsp;&nbsp;&nbsp;O NearestCentroid funciona de maneira simples e interpretável. Para cada classe, no nosso caso aprovados e reprovados, o modelo calcula o **centróide**, que corresponde ao ponto médio das amostras dessa classe no espaço de atributos. A decisão de classificação é feita com base na distância: um novo aluno é atribuído à classe cujo centróide esteja mais próximo de seu vetor de características.

<div align='center'>

<img width="600" height="600" alt="image" src="https://github.com/user-attachments/assets/9b2c8e50-d023-4e99-9124-8260f16d3021" />

<p>Fonte: Scikit-Learn Documentation (2016).</p>

</div>

&nbsp;&nbsp;&nbsp;&nbsp;Essa lógica torna o modelo especialmente adequado ao nosso conjunto de dados. Como estamos lidando com variáveis numéricas, como as notas de provas e trabalhos, a aproximação por médias consegue capturar diferenças relevantes entre grupos de aprovados e reprovados. Além disso, a simplicidade do algoritmo proporciona **rápida execução e baixo custo computacional**, permitindo treinar e testar o modelo de forma eficiente mesmo em bases mais extensas.

&nbsp;&nbsp;&nbsp;&nbsp;Outro aspecto importante é a **interpretabilidade**. Diferentemente de modelos mais complexos, como redes neurais, o NearestCentroid oferece explicações diretas: se um aluno é classificado como reprovado, isso significa que suas notas se aproximam mais do perfil médio dos alunos reprovados do que do perfil médio dos aprovados. Essa transparência facilita tanto a análise dos resultados quanto a comunicação das conclusões a educadores e gestores.

&nbsp;&nbsp;&nbsp;&nbsp;Ademais, Vale destacar que a natureza simples do NearestCentroid reduz o risco de **overfitting**, garantindo maior capacidade de generalização. Em um contexto educacional, onde buscamos identificar padrões consistentes no desempenho estudantil e não apenas ajustar o modelo a variações momentâneas nos dados, essa característica é particularmente valiosa.

&nbsp;&nbsp;&nbsp;&nbsp;Durante essa sprint também exploramos os **hiperparâmetros do NearestCentroid**, a fim de verificar se ajustes poderiam melhorar o desempenho. Apesar da simplicidade do algoritmo, alguns parâmetros se mostraram relevantes para o nosso caso:

- **Métrica de distância**: optamos pela **euclidiana**, que se adequa bem a variáveis numéricas contínuas como notas. Essa métrica torna a interpretação mais direta, já que mede a proximidade de forma intuitiva entre os vetores de características dos alunos e os centróides das classes.
- **Threshold (limiar de decisão)**: ajustamos manualmente esse parâmetro para **0,7**, buscando maior equilíbrio na identificação dos alunos reprovados, classe minoritária no nosso conjunto de dados. Valores menores aumentavam os falsos positivos, enquanto maiores reduziam ainda mais a detecção de alunos em risco.

&nbsp;&nbsp;&nbsp;&nbsp;O ajuste foi feito manualmente, dado que o NearestCentroid possui poucos hiperparâmetros e não justificaria o uso de técnicas mais pesadas como _Grid Search_ ou _Random Search_. Essa abordagem prática nos permitiu compreender melhor como cada configuração impactava o comportamento do modelo. Ainda assim, mesmo após esse _tuning_, os resultados não alcançaram níveis plenamente satisfatórios, revelando tanto limitações do algoritmo quanto a necessidade de explorar modelos mais robustos.

&nbsp;&nbsp;&nbsp;&nbsp;Por fim, optamos por utilizar a **matriz de confusão**, além das métricas de **precision e recall**, para avaliar o desempenho dos modelos. Essa escolha se deve ao fato de que nosso conjunto de dados apresenta **desbalanceamento entre as classes**, com uma média de aproximadamente 900 alunos aprovados e 300 reprovados. Em cenários assim, métricas globais como a acurácia podem ser enganosas, já que o modelo poderia apresentar um alto valor de acerto simplesmente privilegiando a classe majoritária (aprovados). A matriz de confusão nos permite visualizar de forma detalhada como o modelo classifica cada grupo, enquanto precision e recall oferecem uma análise mais refinada sobre a capacidade do modelo de identificar corretamente os alunos reprovados, que representam a minoria e são justamente o foco de maior interesse para nossa análise preditiva.

#### 4.4.2 XGBoost

&nbsp;&nbsp;&nbsp;&nbsp;O **XGBoost** (Extreme Gradient Boosting) representa outro modelo candidato em nossa análise comparativa, destacando-se como um dos algoritmos mais eficazes e amplamente utilizados em competições de machine learning e aplicações reais. Este modelo foi selecionado devido à sua capacidade superior de capturar padrões complexos em dados tabulares, o que o torna particularmente adequado para nossa tarefa de **predição de aprovação estudantil**.

&nbsp;&nbsp;&nbsp;&nbsp;O XGBoost fundamenta-se na técnica de **gradient boosting**, que constrói um modelo preditivo através da combinação sequencial de múltiplas árvores de decisão fracas. O algoritmo funciona de forma iterativa: a cada etapa, uma nova árvore é treinada para corrigir os erros cometidos pelas árvores anteriores, utilizando os gradientes da função de perda para orientar o aprendizado. Essa abordagem permite que o modelo capture relações não-lineares complexas entre as variáveis de entrada e a variável target.

&nbsp;&nbsp;&nbsp;&nbsp;Em nosso contexto educacional, essa característica é especialmente valiosa, pois o desempenho acadêmico raramente segue padrões lineares simples. As interações entre diferentes tipos de avaliação (quizzes, parciais, projetos), comportamentos temporais (melhoria ou deterioração ao longo do semestre) e características demográficas dos estudantes podem ser capturadas de forma mais eficaz pelo XGBoost do que por modelos mais simples.

&nbsp;&nbsp;&nbsp;&nbsp;Para nossa implementação, configuramos o modelo com os seguintes **hiperparâmetros principais**:

- **n_estimators=100**: Define o número de árvores que serão construídas sequencialmente. Esse valor oferece um equilíbrio entre complexidade do modelo e tempo de treinamento.
- **max_depth=6**: Controla a profundidade máxima de cada árvore individual, limitando a complexidade e ajudando a prevenir overfitting.
- **learning_rate=0.1**: Taxa de aprendizado que controla o quanto cada árvore contribui para a predição final. Um valor moderado garante convergência estável.
- **eval_metric='logloss'**: Função de avaliação otimizada para problemas de classificação binária, apropriada para nosso caso de aprovação/reprovação.
- **random_state=42**: Garante reprodutibilidade dos resultados entre diferentes execuções.

&nbsp;&nbsp;&nbsp;&nbsp;Uma das principais vantagens do XGBoost em nosso contexto é sua capacidade de **lidar naturalmente com diferentes tipos de features** sem necessidade extensiva de pré-processamento. O modelo consegue trabalhar eficientemente com variáveis numéricas (notas, tempos de resposta) e categóricas (cursos, turnos) simultaneamente, adaptando-se automaticamente às características de cada tipo de dado.

&nbsp;&nbsp;&nbsp;&nbsp;Além disso, o XGBoost oferece recursos nativos de **análise de importância das features**, permitindo identificar quais variáveis são mais determinantes para a predição de aprovação em cada momento do curso. Essa funcionalidade é crucial para educadores e gestores acadêmicos, pois possibilita compreender quais aspectos do desempenho estudantil devem receber maior atenção em diferentes fases do semestre.

&nbsp;&nbsp;&nbsp;&nbsp;O modelo também demonstra **robustez contra overfitting** através de técnicas internas de regularização, como penalizações L1 e L2 nos pesos das folhas das árvores. Isso é particularmente importante em nosso dataset educacional, onde buscamos identificar padrões generalizáveis de desempenho acadêmico que se mantenham consistentes entre diferentes turmas e períodos.

&nbsp;&nbsp;&nbsp;&nbsp;Complementarmente, a **eficiência computacional** do XGBoost permite processar nosso dataset com milhares de registros de forma rápida, viabilizando tanto o treinamento quanto a aplicação em tempo real para identificação precoce de estudantes em risco. Essa característica é essencial para implementações práticas em ambientes educacionais, onde decisões de intervenção precisam ser tomadas rapidamente.

#### 4.4.3 Regressão Logística

&nbsp;&nbsp;&nbsp;&nbsp;A **Regressão Logística** foi escolhida como um dos modelos candidatos devido à sua simplicidade, interpretabilidade e eficiência em problemas de classificação binária, como o caso da **predição de aprovação estudantil**. Apesar do nome, não se trata de um método de regressão no sentido clássico, mas sim de um modelo probabilístico que estima a chance de uma instância pertencer a uma determinada classe.

&nbsp;&nbsp;&nbsp;&nbsp;O funcionamento do algoritmo baseia-se em ajustar uma combinação linear das variáveis de entrada e aplicar a **função sigmóide**, que transforma esse valor em uma probabilidade entre 0 e 1. A decisão final é tomada a partir de um limiar (threshold), geralmente 0.5, que define se o aluno será classificado como aprovado ou reprovado. Essa característica torna o modelo simples de interpretar e bastante utilizado em contextos educacionais, médicos e financeiros, onde a explicabilidade é fundamental.

&nbsp;&nbsp;&nbsp;&nbsp;Em nosso caso, a Regressão Logística oferece a vantagem de indicar não apenas a predição categórica (aprovado/reprovado), mas também a **probabilidade associada** a cada estudante. Isso permite que os docentes tenham maior clareza sobre o grau de risco de cada aluno, possibilitando priorizar intervenções mais direcionadas.

&nbsp;&nbsp;&nbsp;&nbsp;Para nossa implementação, configuramos o modelo com os seguintes **hiperparâmetros principais**:

- **C=1.0**: Parâmetro de regularização que controla o equilíbrio entre ajuste e generalização. Valores menores de C aumentam a penalização e ajudam a reduzir overfitting.
- **penalty='l2'**: Penalização utilizada para reduzir a complexidade do modelo e estabilizar os coeficientes.
- **solver='liblinear'**: Método de otimização escolhido por ser adequado para datasets pequenos e médios, além de suportar penalizações L1 e L2.
- **random_state=42**: Define uma semente fixa para garantir reprodutibilidade dos resultados.

&nbsp;&nbsp;&nbsp;&nbsp;Na etapa de avaliação, utilizamos métricas amplamente aceitas em problemas de classificação binária:

- **Acurácia:** mede a proporção de predições corretas em relação ao total de amostras.
- **Precisão:** indica a proporção de verdadeiros positivos entre todas as instâncias previstas como positivas.
- **Recall (Sensibilidade):** mostra a proporção de verdadeiros positivos identificados corretamente em relação a todos os positivos reais.
- **F1-Score:** combina precisão e recall em uma única medida harmônica, útil em cenários com classes desbalanceadas.
- **AUC-ROC:** avalia a capacidade do modelo de distinguir entre aprovados e reprovados em diferentes limiares de decisão.

&nbsp;&nbsp;&nbsp;&nbsp;A principal vantagem da Regressão Logística é sua **clareza interpretativa**, permitindo entender como cada variável impacta na probabilidade de aprovação. Isso é particularmente útil no contexto acadêmico, pois auxilia professores e gestores a identificar quais fatores têm maior peso na determinação do desempenho estudantil.

&nbsp;&nbsp;&nbsp;&nbsp;No entanto, o modelo assume que existe uma relação linear entre as variáveis independentes e o log-odds da variável alvo, o que pode não refletir adequadamente situações mais complexas. Ainda assim, sua rapidez no treinamento, simplicidade e confiabilidade justificam sua aplicação como um dos modelos de referência em nossa análise comparativa.

### 4.5. Avaliação

&nbsp;&nbsp;&nbsp;&nbsp; O Logistic Regression foi definido como o modelo final da solução. Essa escolha foi feita pela sua robustez estatística, capacidade de generalização e boa interpretabilidade dos resultados, bons resultados com os dados fatores essenciais para uma aplicação em que a clareza do diagnóstico é tão importante quanto a performance técnica.

&nbsp;&nbsp;&nbsp;&nbsp;Entretanto, caso o modelo falhe em algumas previsões uma opção de intervenção é realizar revisões periódicas dos resultados, comparando as previsões com os dados reais de desempenho. Nesses casos, relatórios estatísticos simples e análises descritivas dos quizzes e avaliações serão utilizados como apoio, garantindo que os coordenadores e professores ainda tenham referências confiáveis para tomar decisões.

&nbsp;&nbsp;&nbsp;&nbsp;A explicabilidade do modelo foi importante porque ajudou a entender melhor como cada variável influenciou nas previsões. As hipóteses levantadas no começo foram em parte confirmadas: o bom desempenho nas primeiras provas realmente mostrou estar ligado à aprovação, o que valida a primeira hipótese; a regularidade entre diferentes avaliações também apareceu como um sinal de estabilidade acadêmica, confirmando a segunda hipótese; já a questão do tempo de resposta nos quizzes teve pouco impacto, o que deixa a terceira hipótese mais fraca.

##     &nbsp;&nbsp;&nbsp;&nbsp;Esses resultados ficaram mais claros quando olhamos tabelas que comparavam as médias entre aprovados e reprovados, além de gráficos de dispersão mostrando a relação entre algumas variáveis e o resultado final. Assim, o modelo Logistic Regression não só teve bons resultados estatísticos, mas também foi fácil de interpretar, permitindo justificar as previsões e dar mais transparência para professores e coordenadores na hora de tomar decisões.

### Gráficos de Visualização:

- **Importância das variáveis (|β|)**

<p align="center">Figura 24 - Gráfico de Importância das Variáveis</p>

![Importância](../assets/importancia_variaveis.png)

<p align="center">Fonte: material produzido pelos autores (2025).</p>

- **Distribuição de Parcial_1 por status**

<p align="center">Figura 25 - Boxplot de Parcial_1 por Status</p>

![Boxplot Parcial_1](../assets/boxplot_parcial1_status.png)

<p align="center">Fonte: material produzido pelos autores (2025).</p>

- **Tempo médio × Desempenho inicial**

<p align="center">Figura 26 - Gráfico de Dispersão: Tempo médio vs Desempenho inicial</p>

![Scatter](../assets/scatter_tempo_vs_quiz.png)

<p align="center">Fonte: material produzido pelos autores (2025).</p>

- **Curva logística: p(Aprovação) vs Parcial_1**

<p align="center">Figura 27 - Curva Logística: Probabilidade de Aprovação em função da Nota da Parcial 1</p>

![Curva Logística](../assets/curva_logistica_parcial1.png)

<p align="center">Fonte: material produzido pelos autores (2025).</p>

## <a name="c5"></a>5. Conclusões e Recomendações

&nbsp;&nbsp;&nbsp;&nbsp;Os resultados obtidos ao longo do desenvolvimento confirmam que nosso modelo preditivo é capaz de identificar, com boa precisão, os estudantes em risco de reprovação. O desempenho do modelo foi consistente nas diferentes etapas de avaliação, o que mostra sua eficácia. Além disso, os testes mostraram que o modelo consegue generalizar bem, fornecendo previsões úteis mesmo quando aplicado em semanas iniciais, o que possibilita intervenções pedagógicas antecipadas.

&nbsp;&nbsp;&nbsp;&nbsp;Resumidamente, isso significa que os professores e coordenadores poderão utilizar o modelo para detectar alunos vulneráveis antes do fechamento das notas finais, direcionando monitorias, tutorias e materiais de reforço para os em mais risco. Essa intervenção antecipada aumenta muito a chance dos estudantes de recuperar a nota e, consequentemente, melhora os indicadores institucionais de aprovação.

&nbsp;&nbsp;&nbsp;&nbsp; **Algumas recomendações que fazemos ao parceiro de negócios:**

- **Implementação gradual e acompanhada**: A implementação do modelo deve feita inicialmente em disciplinas com taxas elevadas de reprovação, assim validando sua efetividade em contexto real e deve-se realizar ajustes finos com feedback dos professores.
- **Apresentar a ferramenta aos professores**: É importante ensinar os professores a usar a ferramenta e explicar como entender os resultados numéricos e também a lógica interpretativa do modelo, garantindo o melhor uso da ferramenta.
- **Uso ético e transparente**: Os estudantes afetados pelas decisões do modelo devem ser tratados de forma respeitosa e clara. As predições devem ser um instrumento de apoio, e não como rótulo definitivo.
- **Monitoramento contínuo**: É recomendado acompanhar os resultados semestrais e revisar constantemente as métricas do modelo, garantindo que ele continue alinhado à realidade acadêmica e não tenha perca de desempenho.
- **Materiais de apoio**: sugerimos a criação de um manual do usuário, que ensine a usar o dashboard, exemplos de interpretação e de decições para orientar os professores na tomada de decisão baseada nas previsões.

&nbsp;&nbsp;&nbsp;&nbsp;Por fim, reforçamos que a nossa solução não deve ser vista apenas como um recurso tecnológico, e sim como uma **ferramenta estratégica de gestão acadêmica**, que ajuda os professores e coordenadores na tomada de decisão e contribui para a redução das taxas de reprovação e maior engajamento estudantil.

## <a name="c6"></a>6. Referências

NAPOLEÃO, Bianca Minetto. Matriz de Riscos (Matriz de Probabilidade e Impacto). [S. l.], 26 jun. 2019. Disponível em: https://ferramentasdaqualidade.org/matriz-de-riscos-matriz-de-probabilidade-e-impacto/. Acesso em: 15 ago. 2025.

Você conhece as 5 Forças de Porter? [S. l.], 26 jun. 2019. Disponível em: https://www.promadjr.com/post/você-conhece-as-5-forças-de-porter. Acesso em: 15 ago. 2025.

Sebrae. Mapa de jornada do cliente: o que é e como criar o seu [S. l.]. Sebrae, 6 fev 2023. Disponível em: <a>https://sebrae.com.br/sites/PortalSebrae/ufs/pe/sebraeaz/mapa-da-jornada-do-cliente-o-que-e-e-como-criar-o-seu,0d91bc9ee5826810VgnVCM1000001b00320aRCRD</a>. Acesso em: 26 ago. 2025.

## <a name="attachments"></a>Anexos

&nbsp;&nbsp;&nbsp;&nbsp;Vídeo de demonstração do projeto IARA: [Demonstração no Loom](https://www.loom.com/share/4c32e3656d70415481669dc2ce0e5121)

&nbsp;&nbsp;&nbsp;&nbsp;Artefato de matemática: Distribuição normal e teste de hipótese disponivel em: [notebook analise normalidade](../notebooks/analise_normalidade.ipynb)
