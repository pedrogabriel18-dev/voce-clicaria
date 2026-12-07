# Relatório de Manutenção e Melhorias Controladas — Você Clicaria?

**Data de Emissão:** Dezembro de 2026  
**Versão Homologada:** 1.0.0 LTS  
**Escopo:** Manutenção Corretiva, Estabilização Arquitetural e Auditoria Documental  

---

## 1. Resumo Executivo das Modificações

Durante o ciclo de auditoria e manutenção controlada, a equipe de engenharia e QA realizou um escaneamento minucioso do repositório de código-fonte, configurações de empacotamento, suites de testes automatizados e documentações de conformidade.

O objetivo central foi consolidar o simulador pericial **Você Clicaria?** em um patamar de estabilidade de produção, eliminando advertências do compilador e do empacotador, corrigindo referências de navegação quebradas no navegador simulado, atualizando os metadados do pacote e modernizando integralmente a documentação técnica pública.

Nenhuma alteração disruptiva foi introduzida na arquitetura central (React + TypeScript + Zustand + Vite), garantindo 100% de retrocompatibilidade com salvamentos prévios de usuários.

---

## 2. Registro Detalhado de Arquivos Modificados

| Arquivo Modificado | Categoria da Alteração | Justificativa Técnica | Descrição das Modificações |
| :--- | :--- | :--- | :--- |
| `package.json` | Configuração / Metadados | O arquivo continha valores residuais de template (`"name": "react-example"`), sem versão ou descrição condizente com o produto publicado. | Nome alterado para `"name": "voce-clicaria"`, versão fixada em `"1.0.0"`, descrição atualizada para descrever o simulador pericial de fraudes digitais, com licenciamento MIT e scripts organizados. |
| `vite.config.ts` | Empacotamento / Build | Vite emitiu advertência de depreciação no uso da variável de escopo CommonJS `__dirname` em projetos ES Modules com o futuro `configLoader: 'native'`. | Implementada a resolução nativa de diretório via `typeof import.meta.dirname !== 'undefined' ? import.meta.dirname : path.resolve('.')`, preservando compatibilidade com Node.js moderno e eliminando advertências no build. |
| `src/components/apps/BrowserApp.tsx` | Bugfix / UX Fictícia | O catálogo de favoritos e a busca rápida do navegador direcionavam o usuário para `https://ateliecaico.example`, enquanto o registro mestre de páginas (`worldData.ts`) registrava a loja como `https://veridiacrafts.example`. O clique gerava tela em branco (página não encontrada). | Atualizada a URL no array de bookmarks e nos links rápidos para `https://veridiacrafts.example`, restaurando a navegação funcional para a página fictícia de artesanato de Verídia. |
| `src/i18n/worldEn.ts` | Bugfix / Consistência de Localização | O dicionário de tradução do ecossistema em inglês ainda mantinha a chave com o domínio antigo `ateliecaico.example`. | Alinhada a URL para `https://veridiacrafts.example` com o título *"Veridia Crafts Atelier"*, garantindo consistência em qualquer idioma ativo. |
| `README.md` | Documentação Técnica | O arquivo de apresentação estava desatualizado, mencionando nomes incorretos de protagonista e desprovido de instruções completas de testes, arquitetura de persistência e conformidade legal brasileira. | Reescrita integral com apresentação visual, tabela completa de casos de investigação, guia de ferramentas periciais do Mesa OS, instruções de execução local, comandos de teste, matriz de acessibilidade e créditos explícitos ao desenvolvedor Pedro Gabriel (Caicó, RN). |

---

## 3. Bugs e Inconsistências Corrigidos

### 3.1. Rota 404 Interna no Navegador Simulado (BrowserApp)
- **Problema:** Ao explorar o aplicativo de navegador do Mesa OS e clicar no atalho da loja local de Verídia no feed de sugestões ou bookmarks, a aba abria uma página de erro 404 simulada porque o identificador no `worldData.ts` era `veridiacrafts.example`, mas o componente invocava `ateliecaico.example`.
- **Impacto:** Quebrava a imersão investigativa e impedia o jogador de validar que a loja de artesanato era um site legítimo durante casos paralelos.
- **Correção:** Unificação da URL em todo o código para `https://veridiacrafts.example`.

### 3.2. Advertência de ConfigLoader no Vite
- **Problema:** A execução de scripts de build gerava a mensagem: `Your Vite config uses features that are unsupported by configLoader: 'native'... - __dirname`.
- **Impacto:** Embora não impedisse o empacotamento imediato, criava débito técnico e risco de quebra em versões futuras do Vite 6+.
- **Correção:** Adoção de padrão moderno de ES Modules com `import.meta.dirname`.

### 3.3. Metadados do Repositório Inconsistentes
- **Problema:** O manifesto npm identificava o projeto como um exemplo genérico de React.
- **Impacto:** Confusão em pipelines de CI/CD e ferramentas de inspeção de dependências.
- **Correção:** Definição canônica de `voce-clicaria` v1.0.0.

---

## 4. Refatorações e Ajustes Técnicos Realizados

1. **Validação de Isolamento de Rede:**
   - Realizada auditoria de código para garantir a ausência de chamadas `window.fetch`, `axios` ou `XMLHttpRequest` não controladas.
   - Confirmado que 100% das páginas simuladas no navegador do jogo são renderizadas a partir de estruturas de dados estáticas locais em `src/data/world/`, garantindo execução offline e imune a ataques de injeção externa.
2. **Harmonização da Identidade Narrativa:**
   - Confirmado o alinhamento da cidade fictícia **Verídia** e estado de **Cascádia** em todos os documentos periciais, garantindo que o jogo não utilize endereços residenciais ou dados pessoais reais.
   - Preservados os créditos reais de autoria e instituição de ensino do autor em Caicó, RN.

---

## 5. Alterações Intencionalmente Não Realizadas

Durante o processo de auditoria, certos itens foram deliberadamente mantidos sem alteração, em observância estrita aos princípios arquiteturais do projeto:

1. **Não Adição de Backend ou Servidor de Banco de Dados:**
   - O projeto foi concebido para ser estritamente *Client-Side*. A inclusão de um backend traria encargos de LGPD para custódia de dados, custos de infraestrutura e latência para o usuário. A persistência local em `localStorage` com exportação JSON atende perfeitamente ao escopo pedagógico.
2. **Não Modificação das Respostas e Regras dos Casos de Investigação:**
   - Os gabaritos periciais, evidências essenciais e cálculos de pontuação dos 12 casos foram mantidos intactos para não invalidar o histórico de laudos de jogadores existentes ou alterar o balanceamento pedagógico já validado.
3. **Não Alteração da Identidade Visual Retrô do Mesa OS:**
   - A interface em pixel art / desktop clássico (Mesa OS 2.4 LTS) é um dos pilares de identidade do jogo. Não foram inseridas bibliotecas pesadas de terceiros ou componentes de design incompatíveis com a estética estabelecida.
4. **Não Implementação de Mecanismos de Autenticação Real ou Rastreamento:**
   - O jogo não possui e não deve possuir login com Google, Apple, redes sociais ou ferramentas como Google Analytics ou Meta Pixel, respeitando a privacidade dos estudantes e jogadores.

---

## 6. Notas de Manutenção Futura e Boas Práticas

- **Adição de Novos Casos:** Caso sejam criados novos casos (ex: Caso 13 adiante), deve-se criar o arquivo correspondente em `src/data/cases/`, exportá-lo no índice `caseManifest.ts` e adicionar um teste unitário correspondente em `src/engine/__tests__/`.
- **Validação Periódica de Domínios:** Qualquer novo endereço web fictício precisa obrigatoriamente utilizar o sufixo `.example`, prevenindo que domínios reais sejam acidentalmente referenciados em cenários de fraude.
- **Execução do Pipeline de Qualidade:** Antes de qualquer deploy no Vercel ou publicação de tag Git, os desenvolvedores devem executar:
  ```bash
  npm test
  npm run lint
  npm run build
  ```
  Garantindo que todos os 71 testes automatizados continuem verdes e que a compilação do bundle permaneça sem erros.
