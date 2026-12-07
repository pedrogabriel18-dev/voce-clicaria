# Você Clicaria? — Investigação Digital & Simulação Forense

[![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Testes-71%20passando-brightgreen?logo=vitest&logoColor=white)](https://vitest.dev/)
[![ClassInd](https://img.shields.io/badge/ClassInd-10%20Anos%20(Autoatribui%C3%A7%C3%A3o)-orange.svg)](#classificação-indicativa-e-conformidade-legal)

**Você Clicaria?** é um jogo independente e simulador interativo de investigação forense digital projetado para navegadores desktop modernos. O jogador assume o papel do analista e técnico de suporte independente **Alex Menezes** (com opção de personalização de identidade pelo próprio usuário), operando a estação de trabalho virtual **Mesa Digital (Mesa OS 2.4 LTS)** na metrópole cenográfica de **Verídia** (Estado de Cascádia).

O objetivo principal é exercitar o raciocínio investigativo, a análise crítica e a higiene cibernética diante de mensagens instantâneas suspeitas, cobranças abusivas, e-mails de phishing, anúncios enganosos, golpes de marketplace e impersonações sociais, distinguindo com precisão técnica o que é **Fraude**, o que é **Legítimo** e o que é genuinamente **Inconclusivo** — sem cair no abismo da paranoia ou do alarme falso.

---

## Índice

1. [Visão Geral e Pilares da Experiência](#visão-geral-e-pilares-da-experiência)
2. [Estrutura da Campanha e Modos de Jogo](#estrutura-da-campanha-e-modos-de-jogo)
3. [Ecossistema Digital Simulado (Mesa OS)](#ecossistema-digital-simulado-mesa-os)
4. [Ferramentas de Investigação Forense](#ferramentas-de-investigação-forense)
5. [Acessibilidade, Áudio e Personalização](#acessibilidade-áudio-e-personalização)
6. [Arquitetura de Software e Estrutura de Pastas](#arquitetura-de-software-e-estrutura-de-pastas)
7. [Tecnologias Utilizadas](#tecnologias-utilizadas)
8. [Instalação e Execução Local](#instalação-e-execução-local)
9. [Scripts Disponíveis](#scripts-disponíveis)
10. [Testes Automatizados](#testes-automatizados)
11. [Publicação e Deploy na Vercel](#publicação-e-deploy-na-vercel)
12. [Privacidade por Design e Armazenamento Local](#privacidade-por-design-e-armazenamento-local)
13. [Classificação Indicativa e Conformidade Legal](#classificação-indicativa-e-conformidade-legal)
14. [Créditos do Desenvolvedor](#créditos-do-desenvolvedor)
15. [English Overview / Summary](#english-overview--summary)

---

## Visão Geral e Pilares da Experiência

- **Ceticismo Metódico vs. Paranoia:** Ter uma interface bonita e um cadeado HTTPS não garante que um site seja legítimo; da mesma forma, um comerciante pequeno com layout simples e desconto legítimo não é necessariamente um fraudador.
- **Ambiente 100% Autocontido e Seguro:** Todos os endereços de internet simulados utilizam o TLD reservado internacional `.example` (conforme as RFCs 2606 e 6761 da IETF). Não há tráfego para a internet pública, nem possibilidade de cliques em links maliciosos reais.
- **Cenário Urbano Original (Verídia):** A metrópole ficcional de Verídia (Cascádia) serve como pano de fundo para todas as organizações, comércios locais, empresas de entrega e conflitos cívicos, garantindo total consistência narrativa.
- **Interface Tátil e Noir-Tech:** Abertura cinematográfica interativa na bancada, luminária de tungstênio funcional, caneca de cerâmica, bilhetes adesivos com dicas, chuva noturna na janela em paralaxe 2.5D e sistema sonoro procedural via Web Audio API.

---

## Estrutura da Campanha e Modos de Jogo

### 1. Treino Prático Guiado (Tutorial)
- **Caso:** *Treino Prático · Cupom da Padaria* (`case-tutorial-padaria`)
- **Objetivo:** Introdução prática aos conceitos fundamentais: inspecionar links no ZapVer, consultar o domínio oficial no NavegaBR e cruzar contradições no Caderno de Investigação antes de emitir o primeiro parecer.

### 2. Campanha de Casos (12 Casos Investigativos)
A campanha completa apresenta uma distribuição calibrada de desfechos para evitar que o jogador presuma que tudo é golpe:

| Caso | Identificador | Título do Caso | Categoria Temática | Veredito Esperado |
| :---: | :--- | :--- | :--- | :---: |
| **01** | `case-01-oferta-imperdivel` | **Oferta Imperdível** | Falso E-commerce / Fone Bluetooth | **Fraude** |
| **02** | `case-02-entrega-pendente` | **Entrega Pendente** | Phishing Postal / Taxa de Alfândega | **Fraude** |
| **03** | `case-03-perfil-perfeito` | **O Perfil Perfeito** | Impersonação Social / Clube VIP | **Fraude** |
| **04** | `case-04-vaga-dos-sonhos` | **Vaga dos Sonhos** | Falso Recrutamento / Taxa de Exame | **Fraude** |
| **05** | `case-05-compra-confirmada` | **Compra Confirmada** | Notificação Autêntica de Faturamento | **Legítimo** |
| **06** | `case-06-arquivo-inconclusivo` | **Chamado Silencioso** | Chamada Anônima / Provas Insuficientes | **Inconclusivo** |
| **07** | `case-07-o-favor-do-administrador` | **O Favor do Administrador** | Engenharia Social / Suporte Falso | **Fraude** |
| **08** | `case-08-garantia-de-calcada` | **Garantia de Calçada** | Falso Intermediador de Marketplace | **Fraude** |
| **09** | `case-09-alerta-da-madrugada` | **Alerta da Madrugada** | Alerta Bancário Autêntico | **Legítimo** |
| **10** | `case-10-o-recorte-viral` | **O Recorte Viral** | Desinformação / Vídeo Descontextualizado | **Fraude** |
| **11** | `case-11-versoes-cruzadas` | **Versões Cruzadas** | Extorsão de Direitos Autorais / Fonte Livre | **Fraude** |
| **12** | `case-12-sinal-cruzado` | **Sinal Cruzado** | Conflito Escolar / Dados Contraditórios | **Inconclusivo** |

### 3. Modo Livre (Free Roam)
Permite ao jogador explorar a bancada e a internet simulada do Mesa OS livremente, sem a pressão de um caso ativo. Inclui criação de publicações no Pulso, lançamento e gerenciamento de canal de vídeos no Telefil/TelaFio e navegação em fóruns.

### 4. Arquivo de Casos & Conquistas (Case Hub)
Menu dedicado para revisitar casos já concluídos, verificar medalhas de mérito investigativo (ranks de C até S) e acompanhar as 14 conquistas desbloqueadas.

---

## Ecossistema Digital Simulado (Mesa OS)

A bancada virtual conta com um conjunto completo de aplicações simuladas interconectadas:

1. **ZapVer (`mesa.messages.app`):** Aplicativo de mensagens instantâneas com conversas de contatos, correntes encaminhadas, anexos e links suspeitos.
2. **CaixaPostal (`mesa.email.app`):** Cliente de e-mail corporativo e pessoal com suporte à inspeção de cabeçalhos técnicos completos (SPF, DKIM, Reply-To, Return-Path).
3. **NavegaBR (`mesa.browser.app`):** Navegador web com abas, histórico, barra de endereços funcional e integração ao mecanismo de busca local **AchaTudo** (`achatudo.example`). Inclui os portais *Folha da Rede*, *FeiraJá*, *Fórum Hardware Livre*, *Veridia Crafts* e a página do criador *Pedro Gabriel*.
4. **Pulso (`mesa.pulse.app`):** Rede social de microblogging em tempo real com assuntos do momento, reposts, curtidas e reações dinâmicas da população de Verídia aos casos resolvidos pelo jogador.
5. **Telefil / TelaFio (`mesa.videos.app`):** Plataforma de vídeos sob demanda com reprodutor com timeline, transcrições sincronizadas, canais temáticos (tecnologia, segurança, cultura maker, vlogs) e área de gerenciamento do canal próprio do protagonista.
6. **FeiraJá (`feiraja.example`):** Marketplace simulado de produtos de informática e papelaria com reputação de vendedores, histórico de vendas e avisos de segurança.
7. **Fórum Bancada Aberta (`forumbancada.example`):** Comunidade técnica de hardware, diagnósticos e alertas comunitários sobre golpes.
8. **Relance (`mesa.relance.app`):** Rede de compartilhamento efêmero de histórias visuais (stories/snaps) com respostas rápidas.
9. **Registros / ConsultaLocal (`mesa.records.app`):** Base de dados local com notas fiscais (NF-e), extratos bancários simulados e histórico de pedidos.
10. **Arquivos Locais (`mesa.files.app`):** Gerenciador de arquivos da estação para leitura de editais em PDF simulado, contratos e licenças de software.
11. **Bloco de Notas (`mesa.notes.app`):** Bloco de anotações livres com persistência automática de texto para apoiar o raciocínio do jogador.
12. **Estúdio do Criador (`mesa.creator.app`):** Estúdio para redigir e publicar checagens no Pulso e episódios de vídeo no Telefil após a conclusão dos casos.
13. **Celular Simulado (Smartphone):** Aparelho móvel persistente acessível pela tecla `P` ou clique na bancada, com central de notificações, contatos, tarefas contextuais, mensagens SMS e discador.

---

## Ferramentas de Investigação Forense

Na lateral direita da bancada de trabalho, o jogador tem acesso às ferramentas especializadas:

1. **Inspetor de Domínio:** Consulta a data de registro do domínio (whois simulado), empresa registradora, tipo de certificado SSL (validação de domínio simples vs. validação organizacional) e histórico de hospedagem.
2. **Inspetor de Identidade:** Cruza CNPJs, nomes de beneficiários Pix, endereços e contas de redes sociais contra a base oficial cadastrada.
3. **Comparador Cruzado:** Permite parear duas evidências já inspecionadas pelo jogador para checar compatibilidade ou contradição direta, revelando novos ângulos de análise.
4. **Caderno de Investigação:** Reúne o resumo da solicitação, lista de objetivos primários e secundários em tempo real, dicas progressivas em três níveis e bloco de notas vinculado ao caso.
5. **Painel de Parecer Forense:** Interface formal onde o jogador seleciona seu veredito (Fraude, Legítimo ou Inconclusivo), anexa até três evidências-chave como prova e sintetiza o motivo central do parecer.

---

## Acessibilidade, Áudio e Personalização

- **Controle de Movimento:** Opção de desativar efeitos de paralaxe e transições amplas (`reducedMotion`).
- **Alto Contraste:** Modo de alto contraste com reforço de bordas, sublinhados em links inspecionáveis e destaque visual.
- **Tipografia e Escala:** Ajuste independente da escala da interface (90% a 115%) e escala de texto para leitura (95% a 125%), além de modo de legibilidade aprimorado com aumento do entrelinhamento.
- **Legendas Granulares:** Legendas customizáveis em três tamanhos (pequeno, médio, grande) com fundo de alto contraste opcional.
- **Mixer de Áudio:** Controle individualizado de volume Master, Efeitos Sonoros (UI), Som Ambiente (chuva noturna), Música/Vinhetas, Áudio de Vídeos e Vozes Melódicas sintetizadas de diálogos.
- **Personalização de Desktop:** Seleção de papéis de parede em pixel art, upload de imagem própria de papel de parede (salva localmente no IndexedDB), ajuste de opacidade da sobreposição escura, estilos de dock (barra inteira ou flutuante) e tamanho dos ícones.

---

## Arquitetura de Software e Estrutura de Pastas

O projeto adota uma arquitetura estritamente **Local-First (Client-Side)** em React 19 com Zustand para gerenciamento de estado e Tailwind CSS v4 para estilização com tokens consistentes.

```text
voce-clicaria/
├── docs/                               # Documentação técnica e regulatória
│   ├── compliance-review-checklist.md  # Checklist de conformidade para releases
│   ├── fictional-universe-notice.md    # Declaração do universo ficcional e paródias
│   ├── legal-compliance-audit.md       # Relatório de auditoria de conformidade (LGPD/Marco Civil)
│   ├── legal-disclaimer.md             # Aviso legal e isenção de responsabilidade
│   ├── maintenance-report.md           # Relatório de manutenções e correções técnicas
│   ├── privacy-policy.md               # Política de privacidade oficial
│   ├── project-audit.md                # Auditoria estruturada do projeto
│   ├── terms-of-use.md                 # Termos de uso do software
│   ├── testing-report.md               # Relatório de execução de testes e build
│   └── world-bible.md                  # Bíblia de ambientação da cidade de Verídia
├── public/                             # Recursos estáticos servidos na raiz (favicon, robots)
├── src/
│   ├── art/                            # Renderizadores procedurais em pixel art e retratos
│   ├── assets/                         # Fontes e imagens empacotadas localmente
│   ├── audio/                          # Motor de som procedural Web Audio API (soundEngine.ts)
│   ├── components/
│   │   ├── apps/                       # Aplicações do Mesa OS (Browser, Email, Pulso, Telefil...)
│   │   ├── desktop/                    # Concha do sistema operacional e barra de tarefas
│   │   ├── developer/                  # Painel de perfil profissional do desenvolvedor
│   │   ├── modals/                     # Modais de decisão e configurações
│   │   ├── notebook/                   # Caderno de investigação forense
│   │   ├── phone/                      # Sistema e apps do celular simulado
│   │   ├── scene/                      # Cena 2.5D do escritório noturno e bancada
│   │   ├── screens/                    # Telas principais (Menu, Hub, Bancada, Relatório, Créditos)
│   │   ├── tools/                      # Ferramentas forenses (Domínio, Identidade, Cruzamento)
│   │   └── ui/                         # Janelas do SO, badges, retratos e toasts
│   ├── data/
│   │   ├── cases/                      # Definições completas dos Casos 01 a 12
│   │   ├── world/                      # Notícias, vídeos, postagens e eventos reativos
│   │   ├── achievements.ts             # Definição e avaliador das 14 conquistas
│   │   ├── developer.ts                # Dados verídicos e chave Pix de apoio ao desenvolvedor
│   │   ├── tutorialCase.ts             # Definição do caso de treino prático da padaria
│   │   └── wallpapers.ts               # Catálogo de papéis de parede padrão do sistema
│   ├── engine/                         # Motores de regras de negócio desacoplados
│   │   ├── __tests__/                  # 12 suítes de testes automatizados com Vitest
│   │   ├── caseEngine.ts               # Avaliador de pontuação, vereditos e ferramentas
│   │   ├── eventScheduler.ts           # Agendador de eventos reativos do mundo vivo
│   │   ├── notebookEngine.ts           # Avaliador de status de objetivos e progresso
│   │   ├── phoneContacts.ts            # Agregador dinâmico de agenda do celular
│   │   ├── phoneTasks.ts               # Rastreador de tarefas ativas do celular
│   │   ├── reactiveWorldEngine.ts      # Motor de evolução reativa da internet ficcional
│   │   ├── videoPlayback.ts            # Motor de reprodução e legendagem de vídeos
│   │   └── windowManager.ts            # Gerenciador de geometria e snap de janelas
│   ├── i18n/                           # Dicionários e hook de internacionalização (PT-BR e EN)
│   ├── persistence/                    # Camada de persistência (localStorage e IndexedDB)
│   ├── store/                          # Store global Zustand (useGameStore.ts)
│   ├── types/                          # Contratos de tipos estritos TypeScript (game.ts)
│   ├── utils/                          # Utilitários de renderização de QR Code Pix
│   ├── App.tsx                         # Roteamento de telas e listeners globais
│   ├── index.css                       # Configuração de temas Tailwind v4 e fontes
│   └── main.tsx                        # Ponto de entrada React com fontes embutidas
├── index.html                          # Entrypoint HTML otimizado sem dependências externas de CDN
├── metadata.json                       # Metadados oficiais do projeto
├── package.json                        # Gerenciamento de dependências e scripts npm
├── tsconfig.json                       # Configuração estrita do compilador TypeScript
├── vercel.json                         # Roteamento SPA para produção na Vercel
└── vite.config.ts                      # Configuração do Vite com Tailwind v4 e cópia de assets
```

---

## Tecnologias Utilizadas

- **Linguagem Principal:** TypeScript 5.8+ (tipagem estrita sem uso de `any` frouxo).
- **Biblioteca de Interface:** React 19 (`react` e `react-dom`).
- **Ferramenta de Build & Dev Server:** Vite 8+ com `@vitejs/plugin-react`.
- **Framework de Estilos:** Tailwind CSS v4 com `@tailwindcss/vite`.
- **Gerenciamento de Estado:** Zustand 5 com persistência customizada e versionada.
- **Animações e Transições:** Motion (`motion/react`).
- **Ícones do Sistema:** Lucide React (`lucide-react`).
- **Áudio Procedural:** Web Audio API nativa (sem dependências externas de arquivos pesados).
- **Tipografia Embutida Localmente:** `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`, `@fontsource/archivo`, `@fontsource/inter`, `@fontsource/jetbrains-mono`.
- **Persistência de Imagens:** IndexedDB via API nativa do navegador para armazenamento local de fotos de avatar e papéis de parede.
- **QR Code Local:** `qrcode` para geração puramente local de SVG/Canvas para o Pix voluntário.
- **Suíte de Testes:** Vitest 5+ com cobertura completa de regras de negócios.

---

## Instalação e Execução Local

### Pré-requisitos
- **Node.js:** Versão 18.x, 20.x ou superior recomendada.
- **Gerenciador de Pacotes:** `npm` (v9 ou superior), `yarn`, `pnpm` ou `bun`.

### Passo a Passo

```bash
# 1. Clonar o repositório
git clone https://github.com/pedrogabriel18-dev/voce-clicaria.git
cd voce-clicaria

# 2. Instalar as dependências
npm install

# 3. Iniciar o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

---

## Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento local na porta 3000 (`--host=0.0.0.0`). |
| `npm run build` | Compila o projeto com verificação e gera a pasta otimizada `dist/`. |
| `npm run preview` | Executa um servidor local para inspecionar o pacote compilado de produção. |
| `npm run lint` | Executa a verificação estática de tipos TypeScript via `tsc --noEmit`. |
| `npm test` | Executa a suíte de testes unitários e de integração com o Vitest. |
| `npm run clean` | Remove os diretórios compilados temporários `dist/` e artefatos de build. |

---

## Testes Automatizados

O projeto mantém **12 suítes de testes automatizados com 71 testes aprovados**, garantindo a estabilidade de regras de pontuação, progressão, tutorial, migração de saves e janelas:

```bash
npm test
```

### Cobertura de Testes
1. `caseEngine.test.ts`: Validação de busca de domínios, identidades, contradições cruzadas e cálculo de nota (S/A/B/C).
2. `expansion.test.ts`: Validação da consistência dos 12 casos da campanha, dados estruturados e semelhanças.
3. `tutorialSystem.test.ts`: Fluxo guiado do caso de treino, validação de etapas e transição para o Caso 01.
4. `notebookSystem.test.ts`: Avaliação em tempo real dos objetivos primários e secundários do caderno.
5. `phoneSystem.test.ts`: Persistência de estado do celular, mensagens lidas e notificações descartadas.
6. `phoneCaseIntegration.test.ts`: Integração contextual entre notificações do celular e evidências do caso.
7. `reactiveWorld.test.ts`: Disparo de eventos reativos no Pulso e notícias após conclusão de casos.
8. `ecosystem.test.ts`: Comportamento do marketplace FeiraJá, fórum e feeds sociais.
9. `studioAndIdentity.test.ts`: Criação de canal no Telefil, publicação de vídeos e perfil customizado do jogador.
10. `windowManager.test.ts`: Geometria de janelas, limites do desktop e alinhamento (*snap*).
11. `videoPlayback.test.ts`: Sincronização de legendas, reprodução e cálculo de minutagem de vídeos.
12. `phase3dRegression.test.ts`: Testes de regressão cobrindo persistência, salvamento e recuperação de dados.

---

## Publicação e Deploy na Vercel

O projeto está otimizado para deploy imediato como **Single Page Application (SPA)** na Vercel.

1. Conecte o repositório do GitHub ao painel da Vercel.
2. A Vercel detectará automaticamente o preset **Vite**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
3. O arquivo `vercel.json` na raiz garante o roteamento seguro de todas as URLs para `/index.html`:
   ```json
   {
     "rewrites": [
       {
         "source": "/(.*)",
         "destination": "/index.html"
       }
     ]
   }
   ```
4. Não há necessidade de configurar variáveis de ambiente externas ou chaves secretas de backend para a execução normal do jogo.

---

## Privacidade por Design e Armazenamento Local

- **Zero Coleta Remota de Dados:** O jogo não possui backend proprietário, banco de dados em nuvem, contas de usuário ou scripts de telemetria/analytics (sem Google Analytics, sem Meta Pixel, sem rastreadores).
- **Armazenamento no Dispositivo:** Todo o histórico de investigações, relatórios de parecer emitidos, avatar customizado e notas são gravados estritamente na memória local do navegador do jogador (`localStorage` sob a chave `voce-clicaria-save-v1` e `IndexedDB` sob o banco `voce_clicaria_media_v1`).
- **Autonomia Total (Art. 18 da LGPD):**
  - **Exportação (Portabilidade):** O jogador pode baixar seu progresso a qualquer momento através do botão *Exportar Save (.JSON)* no menu de configurações.
  - **Importação:** Permite restaurar o progresso em qualquer computador ou navegador via *Importar Save (.JSON)*.
  - **Eliminação Total:** A opção *Redefinir Tudo e Apagar Dados Locais* exclui permanentemente todas as informações do navegador.

---

## Classificação Indicativa e Conformidade Legal

- **Classificação Indicativa (Autoatribuição Recomendada):** **10 Anos (Não recomendado para menores de dez anos)**.
  - *Descritores de Conteúdo:* **Atos Criminosos Virtuais (Simulação Didática de Golpes)** e **Angústia Leve**.
  - *Fundamentação:* Portaria MJSP nº 502/2021 e Guia Prático de Classificação Indicativa de Jogos Eletrônicos do Ministério da Justiça e Segurança Pública. O jogo não contém violência física, nudez, conotação sexual ou drogas.
- **Marco Legal dos Jogos Eletrônicos (Lei Federal nº 14.852/2024):** O aplicativo é 100% gratuito, sem compras dentro do aplicativo (*in-app purchases*), sem caixas de saque (*loot boxes*), apostas ou mecânicas de azar. Não há salas de bate-papo abertas entre jogadores reais.
- **Apoio Voluntário via Pix:** O canal de contribuição via Pix constitui ato espontâneo de doação civil de fomento à produção artística e técnica independente, desvinculado de qualquer vantagem competitiva no jogo ou venda comercial.
- **Direito de Paródia (Lei nº 9.610/1998, Art. 47):** As marcas e plataformas simuladas (*ZapVer*, *Telefil*, *Pulso*, *FeiraJá*) constituem pastiches conceituais e paródias artísticas, sem vínculo, endosso ou afiliação a empresas reais.
- **Documentação de Conformidade:** Consulte os relatórios completos na pasta `/docs`:
  - `docs/legal-compliance-audit.md` (Auditoria Completa de Conformidade)
  - `docs/privacy-policy.md` (Política de Privacidade)
  - `docs/terms-of-use.md` (Termos de Uso)
  - `docs/legal-disclaimer.md` (Aviso Legal e Isenção)
  - `docs/fictional-universe-notice.md` (Declaração do Universo Ficcional)
  - `docs/compliance-review-checklist.md` (Checklist Operacional)

---

## Créditos do Desenvolvedor

- **Criador e Desenvolvedor:** **Pedro Gabriel**
- **Local de Origem:** Caicó, Rio Grande do Norte — Brasil
- **Formação:** Estudante concluinte do Curso Técnico em Manutenção e Suporte em Informática na **EETIJA** (Caicó, RN, 2024–2026), com cursos complementares no **IFRN Caicó** e **Fundação Bradesco**.
- **Reconhecimento:** Finalista com menção honrosa na **Maratona Tech 2026**.
- **GitHub:** [@pedrogabriel18-dev](https://github.com/pedrogabriel18-dev)
- **Instagram Profissional:** [@pedrogabriel_dev](https://www.instagram.com/pedrogabriel_dev/)
- **Instagram Pessoal:** [@_pedrog18](https://www.instagram.com/_pedrog18/)
- **E-mail de Contato:** `contato.pedrogabriel18@gmail.com`
- **Apoio Voluntário via Pix (Chave Aleatória):** `1f63832f-e51f-422d-a1d7-af81b040dfdc`

---

## English Overview / Summary

**Você Clicaria?** (*Would You Click?*) is an indie digital forensic investigation simulator built with React 19, TypeScript, and Vite. Players step into the shoes of independent technician **Alex Menezes** on the fictional desktop workstation **Mesa OS 2.4 LTS** in the city of **Veridia** (Cascadia).

### Key Features
- **12 Campaign Cases + Guided Tutorial:** Carefully balanced across Fraud, Legitimate, and Inconclusive verdicts.
- **Forensic Toolkit:** Technical domain inspections (SSL, registrar age), identity cross-referencing, email header analysis (SPF, DKIM, Reply-To), and an evidence contradiction comparator.
- **Simulated Living Ecosystem:** Fully functional offline web applications including ZapVer (instant messaging), CaixaPostal (email), NavegaBR with local search engine AchaTudo (`*.example`), Pulso (microblogging), Telefil (video platform), FeiraJá (marketplace), and an interactive smartphone.
- **Content Creation:** Complete cases to publish investigative breakdowns on Pulso and produce personal analysis videos on Telefil.
- **100% Local-First & Privacy by Design:** Zero tracking, zero external telemetry, zero backend requirements. Save progress is stored locally in `localStorage` and `IndexedDB` with full export/import/erase controls complying with Brazil's General Data Protection Law (LGPD).
- **Automated Test Coverage:** 71 passing tests across 12 test suites verifying case engines, state migrations, and UI logic.
- **Developer:** Created by Pedro Gabriel from Caicó, Rio Grande do Norte, Brazil.
