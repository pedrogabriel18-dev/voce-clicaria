# Checklist Operacional de Conformidade Legal e Regulatória
**Projeto:** Você Clicaria? (Mesa OS)  
**Versão:** 1.0.0  
**Uso:** Guia de verificação técnica e jurídica para cada ciclo de lançamento (*release*), empacotamento ou atualização pública do jogo.

---

## 1. Privacidade e Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)

| Item de Verificação | Critério Técnico | Status | Observações |
| :--- | :--- | :---: | :--- |
| **1.1. Ausência de Backend/Telemetria** | Não existem chamadas a Google Analytics, Meta Pixel, PostHog, Mixpanel ou servidores remotos proprietários. | [x] | Confirmado por varredura de rede e pacotes. |
| **1.2. Fontes e Recursos Locais** | Nenhuma requisição a CDNs externas em tempo de execução (Google Fonts, cdnjs, etc.). | [x] | Fontes empacotadas via `@fontsource/*` no bundle estático. |
| **1.3. Armazenamento Restrito ao Cliente** | Todo progresso, notas e configurações salvos em `localStorage` e `IndexedDB` locais. | [x] | Chaves: `voce-clicaria-save-v1` e `voce_clicaria_media_v1`. |
| **1.4. Controle de Exclusão (Art. 18 LGPD)** | Botão funcional para "Redefinir Tudo" / "Limpar Dados" nas opções do jogo. | [x] | Limpa chaves locais e reinicializa a aplicação. |
| **1.5. Portabilidade de Dados (Art. 18 LGPD)** | Botão funcional para exportar save completo em arquivo `.json`. | [x] | Permite download de arquivo estruturado pelo jogador. |
| **1.6. Política de Privacidade Acessível** | Link ou modal visível e navegável antes do início de qualquer investigação. | [x] | Integrado ao Menu Principal, Configurações e Créditos. |

---

## 2. Marco Civil da Internet (Lei nº 12.965/2014)

| Item de Verificação | Critério Técnico | Status | Observações |
| :--- | :--- | :---: | :--- |
| **2.1. Criptografia em Trânsito** | HTTPS obrigatório com certificado TLS ativo no domínio público. | [x] | Provido por padrão na distribuição Vercel Edge. |
| **2.2. Separação de Registros** | O desenvolvedor não coleta nem mantém registros de acesso a aplicações. | [x] | Registros de borda limitam-se à infraestrutura Vercel. |
| **2.3. Transparência de Links Externos** | Links para GitHub/redes do criador usam `rel="noopener noreferrer"` e abrem em nova aba. | [x] | Protege contra vazamento de cabeçalho `Referer` e manipulação de aba. |

---

## 3. Marco Legal dos Jogos Eletrônicos (Lei nº 14.852/2024)

| Item de Verificação | Critério Técnico | Status | Observações |
| :--- | :--- | :---: | :--- |
| **3.1. Ausência de Mecânicas de Azar** | Inexistência de caixas de recompensa (*loot boxes*), sorteios ou apostas. | [x] | Campanha 100% linear baseada em raciocínio investigativo. |
| **3.2. Ausência de Microtransações** | Sem moedas virtuais compráveis, passes de batalha ou bloqueios pagos de casos. | [x] | Todos os 12 casos + tutorial são totalmente gratuitos. |
| **3.3. Proteção Infantojuvenil** | Inexistência de chat aberto ou mensagens diretas entre usuários desconhecidos. | [x] | Todo mensageiro e rede social do jogo operam com NPCs fictícios com roteiro fixo. |
| **3.4. Transparência Financeira (Pix)** | Canal de apoio Pix claramente identificado como doação voluntária sem contrapartida. | [x] | Explicado no jogo e nos Termos de Uso. |

---

## 4. Classificação Indicativa (Portaria MJSP nº 502/2021)

| Item de Verificação | Critério Técnico | Status | Observações |
| :--- | :--- | :---: | :--- |
| **4.1. Enquadramento Temático** | Avaliados os eixos de violência (nula), drogas (nula), sexo (nulo), crimes (simulados) e angústia (leve). | [x] | Conforme Guia Prático de Classificação Indicativa de Jogos. |
| **4.2. Selo de Autoatribuição Recomendada** | Exibição clara no Menu Principal e Configurações: "10 Anos (Autoatribuição Recomendada)". | [x] | Descritores: *Atos Criminosos Virtuais (Simulação de Golpes)* e *Angústia Leve*. |
| **4.3. Informações a Pais e Educadores** | Disponibilização de explicações sobre o teor pedagógico do jogo. | [x] | Seção explicativa incluída nos avisos legais e menu do jogo. |

---

## 5. Propriedade Intelectual, Marcas e Universo Ficcional (Leis 9.609/98 e 9.610/98)

| Item de Verificação | Critério Técnico | Status | Observações |
| :--- | :--- | :---: | :--- |
| **5.1. Domínios Reservados RFC 2606** | Todos os links do navegador virtual usam TLD `.example`. | [x] | Impossibilidade técnica de direcionar o jogador a sites reais. |
| **5.2. Marcas Paródicas e Originais** | Nomes e logotipos (*ZapVer*, *Telefil*, *Pulso*, *FeiraJá*, etc.) são criações autorais distintas. | [x] | Amparado pelo Art. 47 da Lei nº 9.610/1998 (Direito de Paródia). |
| **5.3. Cidade Fictícia de Verídia** | A ambientação narrativa mantém consistência exclusiva com a cidade fictícia de Verídia. | [x] | Nenhum caso utiliza órgãos reais de Caicó/RN ou municípios verídicos. |
| **5.4. Preservação dos Créditos Reais** | O desenvolvedor mantém seus dados pessoais, formação e município natal real (Caicó, RN) nos créditos. | [x] | Distinção nítida entre o criador humano real e a narrativa do jogo. |

---

## 6. Procedimento de Validação Pré-Deploy

Antes de autorizar o merge para a branch `main` e acionar o deploy na Vercel:
1. Executar `npm run lint` ou `npx tsc --noEmit` para garantir integridade estática de tipos.
2. Executar `npm test` para certificar que nenhum teste de regressão foi violado.
3. Executar `npm run build` para garantir que o bundle estático é gerado sem erros e com todos os assets inclusos localmente.
4. Inspecionar a aba *Network* no DevTools do navegador em janela anônima para confirmar **zero conexões externas a domínios de terceiros**.
