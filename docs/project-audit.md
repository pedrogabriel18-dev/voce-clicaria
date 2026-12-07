# Auditoria Geral do Projeto — Você Clicaria?

**Data da Auditoria:** Dezembro de 2026 / Versão 1.0.0 LTS  
**Projeto:** Você Clicaria? (Simulador Pericial de Fraudes Digitais & Investigação Cibernética)  
**Ambiente:** Mesa OS 2.4 LTS / Web Standalone (React 18 + TypeScript + Vite + Tailwind CSS)  
**Repositório de Produção:** [https://joguevoceclicaria.vercel.app/](https://joguevoceclicaria.vercel.app/)  

---

## 1. Identificação Geral do Projeto

| Atributo | Descrição Detalhada |
| :--- | :--- |
| **Nome Oficial** | *Você Clicaria?* |
| **Gênero** | Simulador de Investigação Forense Digital / Detetive de Interface (OSINT / Forense Computacional Fictícia) |
| **Proposta Central** | Desenvolver o pensamento crítico e a literacia de segurança digital em usuários da internet através da análise prática e investigativa de golpes contemporâneos (phishing, smishing, clonagem de e-commerce, boletos adulterados, roubo de identidade e deepfakes). |
| **Arquitetura de Execução** | Aplicação Single Page Application (SPA) Client-Side pura. Execução 100% no navegador do usuário, com persistência em `localStorage` e geração de áudio procedural via Web Audio API. |
| **Backends / Nuvem** | **Nenhum.** Não possui servidores de banco de dados, telemetria, cookies rastreadores ou integrações com APIs de IA em runtime. |
| **Universo Ficcional** | Cidade de **Verídia**, Estado de **Cascádia**, federação fictícia. Sistema operacional simulado: **Mesa OS 2.4 LTS**. Todos os domínios simulados utilizam o TLD reservado `.example` (RFC 2606 / RFC 6761). |
| **Créditos Reais** | Desenvolvido por **Pedro Gabriel** (Caicó, Rio Grande do Norte, Brasil — Estudante da EETIJA / Maratona Tech). |

---

## 2. Recursos Confirmados vs. Recursos Não Verificados

### 2.1. Recursos 100% Confirmados no Código e em Runtime

1. **Tutorial Prático Interativo (`tutorialCase.ts`)**:
   - Caso guiado introdutório ("Caso 00: O Primeiro Passo").
   - Conduz o jogador pelo recebimento do e-mail suspeito, inspeção de headers, busca no Whois, análise de evidências e submissão do laudo pericial.
   - Fornece feedback instrucional passo a passo e pode ser revisitado ou ignorado a qualquer momento.

2. **Campanha Completa de 12 Casos de Investigação (`case01.ts` até `case12.ts`)**:
   - **8 Casos Fraudulentos**: Casos 01, 02, 03, 04, 07, 08, 10, 11 (abrangendo phishing bancário, suporte falso, anúncio fraudulento de vaga de emprego, boleto falso de condomínio, clonagem de rede social com IA e rifa clandestina).
   - **2 Casos Legítimos**: Casos 05 (comunicação legítima de atualização de termos) e 09 (notificação real de portabilidade de chave PIX).
   - **2 Casos Inconclusivos**: Casos 06 (e-mail promocional com dados inconsistentes e falha de remetente sem evidência cabal de fraude) e 12 (comunicação de compliance com canais truncados exigindo cautela).
   - Sistema de pontuação pericial (`verdict`, precisão de evidências anexadas, cálculo de bônus por tempo e deduções por penalidade de pistas/erros).

3. **Suite Completa de Ferramentas Forenses do Mesa OS**:
   - **Navegador Seguro (`BrowserApp.tsx`)**: Simulador web com abas, favoritos, barra de endereços, certificados TLS simulados e renderização de dezenas de páginas `.example`.
   - **Cliente de Correio Eletrônico (`EmailApp.tsx`)**: Visualização de caixa de entrada, corpo da mensagem e cabeçalhos técnicos completos (`Received:`, `SPF`, `DKIM`, `DMARC`, `Authentication-Results`).
   - **Mensageiro Simulado (`ChatApp.tsx`)**: Histórico de mensagens instantâneas entre o perito e os denunciantes/vítimas, com envio de anexos suspeitos.
   - **Smartphone Pericial (`PhoneApp.tsx`)**: Dispositivo móvel com SMS, histórico de chamadas, galeria de capturas de tela e aplicativo simulado de mensagens *ZapVerídia*.
   - **Terminal Forense CLI (`TerminalApp.tsx`)**: Interface de linha de comando com comandos periciais reais (`whois`, `dig`, `dnslookup`, `headers`, `hash`, `scan`, `help`, `history`, `clear`).
   - **Analisador de Cabeçalhos e Metadados (`HeaderAnalyzerApp.tsx`)**: Ferramenta gráfica para dissecação visual de rotas SMTP e assinaturas criptográficas.
   - **Laboratório de Arquivos e Hex Viewer (`FileViewerApp.tsx`)**: Inspeção de arquivos anexos, cálculo de hashes SHA-256 e visualização de strings/metadados brutos.
   - **Bancada de Evidências e Laudo Pericial (`InvestigationWorkbench.tsx`)**: Interface para categorização de evidências, descarte de falsos positivos e formulação do laudo pericial final.

4. **Ecossistema Digital Reativo e Redes Fictícias**:
   - **Verídia Post (`NewsApp.tsx`)**: Portal de notícias com artigos jornalísticos que reagem à conclusão de cada caso investigado.
   - **Fórum Digital (`ForumApp.tsx`)**: Threads de discussão comunitária que refletem a percepção pública dos cidadãos de Verídia.
   - **Rede Social Telefil (`SocialApp.tsx`)**: Feed social com publicações de cidadãos, influenciadores e empresas locais.
   - **Estúdio de Criação (`StudioApp.tsx`)**: Plataforma onde o protagonista publica alertas educativos de segurança digital e vídeos forenses.

5. **Gerenciador de Janelas do Mesa OS 2.4 LTS (`WindowManager.tsx`)**:
   - Suporte completo a múltiplas janelas flutuantes com foco dinâmico (z-index), arrasto por cabeçalho, minimização, maximização e fechamento.
   - Barra de tarefas inferior (Dock/Taskbar) com relógio do sistema, indicador de conexões fictícias, atalhos rápidos e controle de volume.

6. **Acessibilidade Completa e Opções Visuais (`SettingsApp.tsx`)**:
   - Redução de Movimento (`prefers-reduced-motion`).
   - Alto Contraste (modo visual de alto contraste para WCAG AA).
   - Escala de Interface e Escala de Texto configuráveis (100%, 115%, 125%).
   - Ajuste de Gama e Brilho dinâmico.
   - Modo de Leitura Forense (aumento de contraste de texto e desativação de fontes estilizadas/serifadas).
   - Destacar Pistas Visuais (realce opcional para usuários com baixa visão ou dificuldades cognitivas).

7. **Persistência de Dados e Migração Segura (`useGameStore.ts` & `saveMigration.ts`)**:
   - Schema versionado (v3.0.0 LTS) com validação de integridade.
   - Exportação e importação manual de save via arquivo `.json`.
   - Recuperação automática em caso de dados corrompidos sem travamento do cliente.
   - Limpeza total de dados com confirmação prévia explícita.

### 2.2. Recursos Ausentes ou Falsas Premissas Descartadas

- **Servidores Externos / Multi-player**: Inexistente por design. O jogo é estritamente local e individual.
- **Chamadas de Rede Reais**: Inexistente. Todo o tráfego do navegador fictício e das ferramentas CLI é resolvido localmente via tabelas estáticas de dados em memória.
- **Microtransações, Compras ou Anúncios**: Ausente. Jogo de acesso livre e educativo.

---

## 3. Inconsistências Documentais Identificadas e Resolvidas

| Item | Documentação Antiga / Inconsistência | Realidade Técnica do Código | Resolução Implementada |
| :--- | :--- | :--- | :--- |
| **Identidade do Protagonista** | Um rascunho anterior de documentação indicava "Rafael Costa" como o perito principal. | O perito protagonista padrão é **Alex Menezes** (`@alex.m`). Rafael Costa é um NPC (contato e colega de trabalho no chat). O jogador possui total liberdade para alterar nome, avatar e codinome no perfil. | `README.md` e documentações técnicas atualizadas com a designação correta de Alex Menezes e o papel de Rafael Costa como NPC. |
| **URL Quebrada no Navegador** | O arquivo `BrowserApp.tsx` continha um bookmark apontando para `https://ateliecaico.example`. | O arquivo de rotas `worldData.ts` registrava a página da loja de artesanato como `https://veridiacrafts.example`. O clique gerava uma página 404/em branco no navegador simulado. | Corrigido em `BrowserApp.tsx` e `src/i18n/worldEn.ts` para apontar corretamente para `https://veridiacrafts.example`. |
| **Nome do Pacote npm** | `package.json` continha `"name": "react-example"` e descrição genérica de template Vite. | Aplicação de porte completo em produção no domínio `joguevoceclicaria.vercel.app`. | Atualizado para `"name": "voce-clicaria"`, versão `"1.0.0"` e descrição completa do simulador. |
| **Aviso de Depreciação no Vite** | `vite.config.ts` utilizava `__dirname`, emitindo alerta de incompatibilidade com o futuro `configLoader: 'native'`. | Vite 6 recomenda `import.meta.dirname` para módulos ES nativos. | Atualizado `vite.config.ts` com detecção de `import.meta.dirname` e fallback seguro, eliminando 100% dos avisos de build. |

---

## 4. Apontamentos Técnicos e de Código

### 4.1. Arquitetura de Estado e Reatividade
- **Zustand (`useGameStore.ts`)**:
  - Armazena o estado global da sessão: caso ativo, histórico de janelas, inventário de evidências, perfil do jogador, status das conquistas e configurações de acessibilidade.
  - O middleware `persist` com serialização personalizada salva o progresso sob a chave `voce_clicaria_save_v3`.
  - O arquivo `saveMigration.ts` garante retrocompatibilidade e sana inconsistências de versões antigas sem perda de dados para jogadores que retornam.

### 4.2. Motor de Áudio Procedural (`soundEngine.ts`)
- Utiliza a **Web Audio API** nativa do navegador para sintetizar bipes de teclado, cliques mecânicos de mouse, notificações de chat e tons de alerta.
- Não depende de arquivos externos de áudio pesados, reduzindo drasticamente o tempo de carregamento da aplicação e prevenindo erros de carregamento assíncrono (404 ou CORS).

### 4.3. Isolamento Estrito de Rede e Segurança
- O jogo cumpre o princípio de *Privacy-by-Design*:
  - Zero chamadas a endpoints externos.
  - Zero uso de `eval()` ou injeção insegura de HTML (`dangerouslySetInnerHTML` não é utilizado com dados de entrada do usuário).
  - Todos os links no navegador simulado são manipulados internamente pelo estado do componente `BrowserApp.tsx`, impedindo a navegação acidental para fora da aplicação.

---

## 5. Apontamentos de UX e Acessibilidade

1. **Navegabilidade por Teclado**:
   - Atalhos implementados para controle rápido da bancada pericial e janelas do Mesa OS.
   - Foco visual indicado por anéis de foco (`focus:ring-2 focus:ring-emerald-500`) em elementos interativos.
2. **Modo Leitura e Contraste**:
   - Modos acessíveis ativáveis diretamente nas configurações do sistema ou através do painel de acessibilidade rápida no cabeçalho do Mesa OS.
   - Textos de e-mails, fóruns e notícias são renderizados com contraste superior a 7:1 no modo alto contraste.
3. **Redimensionamento e Organização de Janelas**:
   - Janelas podem ser organizadas automaticamente ("organizar em grade") ou maximizadas para visualização focada em telas menores.

---

## 6. Riscos e Recomendações Prioritárias

1. **Manutenção da Cobertura de Testes Automatizados**:
   - Atualmente, 12 suítes de teste cobrem o motor pericial, a progressão de casos, o ecossistema reativo e a migração de saves. Qualquer adição futura de casos (ex: Caso 13) deve obrigatoriamente incluir casos de teste em `src/engine/__tests__/`.
2. **Reserva de Domínios Fictícios**:
   - Toda e qualquer nova URL adicionada a notícias, e-mails ou mensagens deve seguir rigorosamente a RFC 2606 (`.example`, `.test`, `.invalid` ou `.localhost`) para garantir conformidade jurídica e técnica contra a apropriação indevida de domínios reais.
3. **Preservação do Princípio Zero-Backend**:
   - O projeto se destaca pela sua conformidade natural com a LGPD e o Marco Legal dos Jogos justamente pela ausência de coleta de dados. Recomenda-se veementemente manter esta arquitetura livre de servidores, autenticações de terceiros ou ferramentas invasivas de rastreamento de audiência.
