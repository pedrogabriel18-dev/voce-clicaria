# Relatório de Auditoria de Conformidade Legal, Privacidade e Transparência
**Projeto:** Você Clicaria? (Mesa OS)  
**URL Pública:** [https://joguevoceclicaria.vercel.app/](https://joguevoceclicaria.vercel.app/)  
**Data da Auditoria:** 06 de Dezembro de 2026  
**Auditor Responsável:** Engenheiro Sênior de Conformidade de Software & Especialista em Privacy by Design  

---

## 1. Sumário Executivo

A presente auditoria avaliou de forma integral a aplicação interativa **"Você Clicaria?"**, desenvolvida em React 19, TypeScript e Vite, hospedada como Single Page Application (SPA) na plataforma Vercel.

O objetivo foi verificar a aderência prática e técnica do projeto ao arcabouço normativo brasileiro, em especial:
1. **Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)**;
2. **Marco Civil da Internet (Lei nº 12.965/2014)** e seu Decreto Regulamentador (Decreto nº 8.771/2016);
3. **Marco Legal dos Jogos Eletrônicos (Lei nº 14.852/2024)**;
4. **Sistema de Classificação Indicativa (Portaria MJSP nº 502/2021 e Guia Prático para Jogos Eletrônicos)**;
5. **Código de Defesa do Consumidor (CDC — Lei nº 8.078/1990)**;
6. **Legislação de Software e Propriedade Intelectual (Leis nº 9.609/1998 e 9.610/1998)**.

### Conclusão Principal
O jogo adota arquitetura estritamente **local-first (client-side)**:
- Não possui backend proprietário, não possui banco de dados remoto, não exige autenticação, nem utiliza ferramentas de telemetria, cookies rastreadores ou analytics.
- Todo o progresso, personalização de perfil do jogador e notas investigativas são mantidos **exclusivamente no armazenamento local do navegador do próprio usuário** (`localStorage` e `IndexedDB`).
- Foi identificada e **corrigida** a presença de chamadas externas de pré-conexão ao Google Fonts no `index.html`. Com a remoção, todas as fontes (`@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`, `@fontsource/archivo`) são servidas a partir do próprio pacote estático compilado, garantindo **zero transmissão de dados de rede a terceiros durante a execução normal**.
- Foram implementadas interfaces dedicadas de transparência acessíveis diretamente no Menu Principal, na tela de Configurações e nos Créditos, além de controles claros de exclusão e exportação de dados pelo próprio jogador.

*Aviso Legal:* O presente relatório e a documentação associada refletem uma auditoria de engenharia de software e privacidade técnica. Não constituem parecer jurídico formal e não substituem a consulta a advogado regularmente inscrito na OAB.

---

## 2. Fontes Normativas Oficiais Consultadas

| Legislação / Ato | Ementa / Escopo | Artigos / Dispositivos Principais | Fonte Oficial |
| :--- | :--- | :--- | :--- |
| **Lei nº 13.709/2018 (LGPD)** | Dispõe sobre o tratamento de dados pessoais em meios físicos e digitais. | Arts. 6º (Princípios), 7º (Bases legais), 9º (Transparência), 14 (Crianças/Adolescentes), 18 (Direitos do Titular). | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) |
| **Lei nº 12.965/2014 (Marco Civil da Internet)** | Estabelece princípios, garantias, direitos e deveres para o uso da internet no Brasil. | Arts. 7º (Direitos e garantias), 10 e 11 (Proteção de registros e dados), 15 (Guarda de registros de acesso). | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm) |
| **Lei nº 14.852/2024 (Marco Legal dos Jogos)** | Cria o marco legal para a indústria de jogos eletrônicos no Brasil. | Art. 2º (Definição de jogo eletrônico), Art. 13 a 17 (Salvaguardas para crianças e adolescentes), Art. 18 (Canais de atendimento). | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14852.htm) |
| **Portaria MJSP nº 502/2021** | Regulamenta a Classificação Indicativa no Brasil. | Arts. 11 a 28 (Critérios, eixos temáticos e símbolos de autoclassificação). | [DOU / MJSP](https://www.in.gov.br/en/web/dou/-/portaria-mjsp-n-502-de-23-de-novembro-de-2021-361922379) |
| **Guia Prático da Classificação Indicativa (Jogos)** | Orientações práticas para desenvolvedores sobre análise de conteúdo e faixas etárias. | Eixos temáticos: Violência, Sexo/Nudez, Drogas, Angústia e Atos Criminosos. | [Gov.br / ClassInd](https://www.gov.br/mj/pt-br/assuntos/seus-direitos/classificacao-indicativa) |
| **Lei nº 8.078/1990 (CDC)** | Dispõe sobre a proteção do consumidor. | Arts. 6º (Direitos básicos), 30 e 31 (Oferta e transparência de preços/gratuidade). | [Planalto](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) |
| **Leis nº 9.609/1998 e 9.610/1998** | Proteção da propriedade intelectual de programa de computador e direitos autorais. | Proteção de código-fonte, paródia (Art. 47 da Lei 9.610) e licenças de software. | [Planalto](https://www.planalto.gov.br/ccivil_03/leis/l9609.htm) |

---

## 3. Mapeamento Técnico de Fluxo de Dados e Armazenamento

A inspeção do código-fonte e dos pacotes de dependências verificou os seguintes canais:

### 3.1. Armazenamento Local no Dispositivo do Jogador
1. **`localStorage` (`voce-clicaria-save-v1`)**:
   - Dados armazenados:
     - Nome e handle escolhidos pelo jogador no perfil local (`playerProfile.displayName`, `playerProfile.handle`);
     - Preferências de acessibilidade, volume de áudio, tema visual e idioma (`settings`);
     - Histórico de casos concluídos, relatórios de parecer emitidos e notas do caderno de investigação (`reports`, `caseNotebookNotes`);
     - Estado de investigações em andamento (janelas abertas, abas do navegador e evidências marcadas).
   - **Controle pelo Usuário:** O jogador pode acionar a qualquer momento a opção *"Redefinir Tudo"* nas configurações ou excluir os dados do site através das ferramentas do próprio navegador. Há também o recurso *"Exportar Save"*, que gera um arquivo `.json` transferível pelo próprio usuário.

2. **`IndexedDB` (`voce_clicaria_media_v1`)**:
   - Armazena exclusivamente:
     - Avatar personalizado gerado por upload de imagem local pelo jogador (`player_avatar`);
     - Papel de parede customizado caso o jogador decida carregar uma imagem própria (`custom_wallpaper`).
   - Não há sincronização ou envio dessa mídia para qualquer servidor.

### 3.2. Rede e Infraestrutura Externa
1. **Ausência de Backend Proprietário:**
   - O jogo não realiza requisições `fetch()`, `XMLHttpRequest` ou `WebSocket` para APIs do desenvolvedor.
2. **Provedor de Hospedagem (Vercel Inc.):**
   - A entrega dos arquivos estáticos HTML, CSS e JS compilados ocorre através da infraestrutura de CDN/Edge da Vercel (`https://joguevoceclicaria.vercel.app/`).
   - A Vercel coleta registros técnicos de conexão (endereço IP de origem, cabeçalhos HTTP, horário e método da requisição) estritamente necessários para roteamento, mitigação de ataques de negação de serviço (DDoS) e segurança da infraestrutura, agindo como provedora de hospedagem/aplicação conforme o Marco Civil da Internet. O desenvolvedor do jogo não tem acesso nem armazena esses logs individualizados.
3. **Google Fonts (Removido):**
   - Constatou-se que o arquivo `index.html` continha tags `<link rel="preconnect" href="https://fonts.googleapis.com">` e `<link href="...fonts.googleapis.com/css2..." rel="stylesheet">`.
   - Como o projeto já incorpora todas as fontes tipográficas necessárias via pacotes npm locais (`@fontsource/*` no `src/main.tsx`), essas tags externas foram **removidas**. Com isso, foi eliminada a transmissão involuntária do IP do jogador para servidores do Google.
4. **Links Externos Voluntários:**
   - Links para o GitHub e Instagram do desenvolvedor abrem em nova aba (`target="_blank" rel="noopener noreferrer"`), mediante clique explícito do usuário, sem rastreadores intermediários.
5. **Geração de QR Code Pix:**
   - O QR Code para apoio voluntário é renderizado localmente no cliente através da biblioteca `qrcode` em formato SVG/Canvas Data URL. Não há consulta a APIs bancárias ou gateways de pagamento.

---

## 4. Análise de Aplicabilidade Legal

### 4.1. LGPD (Lei nº 13.709/2018)
- **O desenvolvedor trata dados pessoais?**
  - O desenvolvedor **não coleta, não armazena e não tem acesso** a dados pessoais dos jogadores.
  - O perfil do jogador (nome, handle e avatar) reside exclusivamente na memória local do navegador do usuário.
  - A transparência exigida pelo Art. 9º é plenamente atendida com a publicação de Política de Privacidade clara no jogo, informando que os dados não deixam o aparelho e explicando o procedimento de limpeza do cache/localStorage.

### 4.2. Marco Civil da Internet (Lei nº 12.965/2014)
- Diferenciação clara entre o criador do jogo e a plataforma de hospedagem (Vercel): a guarda de registros de conexão (Art. 15) cabe ao provedor de infraestrutura nos limites técnicos de sua atuação.

### 4.3. Marco Legal dos Jogos Eletrônicos (Lei nº 14.852/2024)
- **Classificação:** O projeto qualifica-se como jogo eletrônico independente, de natureza lúdica e educativa.
- **Proteção da Criança e do Adolescente (Art. 13 e segs.):**
  - Inexistência de caixas de saque (*loot boxes*), apostas, sorteios ou compras dentro do aplicativo (*in-app purchases*).
  - Inexistência de salas de bate-papo abertas ou interação entre jogadores reais (dispensando mecanismos de moderação de conteúdo em tempo real entre terceiros).
  - Conteúdo direcionado ao desenvolvimento de senso crítico e proteção digital.

### 4.4. Classificação Indicativa (Ministério da Justiça e Segurança Pública)
- **Análise Temática:**
  - Violência: Inexistente.
  - Conteúdo Sexual: Inexistente.
  - Drogas: Inexistente.
  - Atos Criminosos / Fraude: O jogo simula golpes de phishing, clonagem de anúncios e cobranças indevidas para fins de identificação investigativa.
  - Tensão / Angústia: Leve (mensagens de urgência e suspense investigativo).
- **Enquadramento Recomendado:** **Livre** ou **Não recomendado para menores de 10 (dez) anos**, com os descritores *"Atos Criminosos Virtuais (Simulação de Golpes)"* e *"Angústia Leve"*.
- **Transparência:** O jogo declara claramente que a classificação exibida é uma **Autoatribuição Recomendada**, fundamentada no Guia Prático do Ministério da Justiça, orientando pais e responsáveis de forma transparente.

### 4.5. Código de Defesa do Consumidor (Lei nº 8.078/1990)
- O acesso a 100% da campanha (12 casos + tutorial) é totalmente **gratuito**.
- A funcionalidade de Apoio Voluntário via Pix é apresentada como doação facultativa de incentivo à produção independente, sem contrapartida de vantagens competitivas, bloqueios de conteúdo ou cobranças recorrentes.

### 4.6. Propriedade Intelectual e Universo Ficcional (Leis 9.609/98 e 9.610/98)
- Todos os domínios de internet dos casos utilizam a terminação padronizada reservada `.example` (RFC 2606 / RFC 6761).
- Todas as marcas simuladas (*ZapVer*, *CaixaPostal*, *NavegaBR*, *Pulso*, *Telefil*, *FeiraJá*) e a cidade cenográfica de **Verídia (Cascádia)** são criações originais paródicas e conceituais, sem confusão deliberada ou apropriação indevida de marcas registradas.

---

## 5. Medidas de Engenharia e Conteúdo Implementadas

1. **Remoção de Requisições Externas no `index.html`:**
   - Exclusão dos links de pré-conexão e folhas de estilo do Google Fonts CDN. O jogo passa a rodar de forma 100% autocontida.
2. **Criação de Seção Dedicada de Legal & Privacidade no Jogo:**
   - Adicionada aba **"Legal & Privacidade"** no modal de Configurações (`SettingsModal.tsx`).
   - Adicionado atalho rápido e acessível no rodapé do Menu Principal (`MainMenuScreen.tsx`) e na tela de Créditos (`CreditsScreen.tsx`).
   - Interface com visual monocromático noir-tech, alto contraste, suporte a navegação por teclado e sem popups invasivos.
3. **Disponibilização Bilingue (Português do Brasil e Inglês):**
   - Tradução completa dos textos de política, termos e avisos legais.
4. **Documentação Técnica no Repositório:**
   - `docs/legal-compliance-audit.md` (este relatório).
   - `docs/privacy-policy.md` (Política de Privacidade completa).
   - `docs/terms-of-use.md` (Termos de Uso do Software).
   - `docs/legal-disclaimer.md` (Aviso Legal e Isenção de Responsabilidade).
   - `docs/fictional-universe-notice.md` (Declaração do Universo Ficcional e Paródias).
   - `docs/compliance-review-checklist.md` (Checklist operacional de conformidade).

---

## 6. Riscos Remanescentes e Recomendações ao Desenvolvedor

1. **Revisão Jurídica Formal:** Recomenda-se a submissão desta documentação a profissional especializado em Direito Digital e Propriedade Intelectual antes de eventuais lançamentos comerciais em lojas de aplicativos fechadas (Steam, Google Play, Apple App Store).
2. **Submissão Formal ao Sistema de Classificação Indicativa (ClassInd):** Caso o desenvolvedor opte no futuro por distribuir o jogo em plataformas que exijam certificação formal ministerial, poderá protocolar o pedido no Sistema de Classificação Indicativa do Ministério da Justiça e Segurança Pública via Portal e-Gov (Portaria MJSP nº 502/2021). Para publicação autônoma na web, a autoatribuição com descritores claros atende às boas práticas de transparência.
3. **Chave Pix Pública:** A chave Pix exibida na seção de apoio voluntário deve manter-se como chave aleatória (*EVP*) ou canal exclusivo sem exposição desnecessária de dados civis além daqueles exibidos obrigatoriamente pelo arranjo Pix do Banco Central do Brasil.

---

## 7. Checklist Final de Validação Técnica

- [x] Verificado código-fonte contra telemetria, cookies ou chamadas de tracking (0 ocorrências).
- [x] Removidas chamadas remotas de fontes externas no `index.html` (100% local com `@fontsource/*`).
- [x] Armazenamento de dados do jogador restrito a `localStorage` e `IndexedDB` no dispositivo do usuário.
- [x] Mecanismo de redefinição e exclusão total de dados comprovadamente funcional.
- [x] Mecanismo de exportação de dados em `.json` funcional.
- [x] Ausência de microtransações, cobranças ocultas ou loot boxes.
- [x] Termos de Uso e Política de Privacidade acessíveis antes de iniciar o jogo.
- [x] Textos disponíveis em Português (Brasil) e Inglês.
- [x] Build de produção (`npm run build`), testes unitários (`npm test`) e checagem de tipos (`npm run lint`) aprovados sem erros.
