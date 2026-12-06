# Política de Privacidade / Privacy Policy
**Projeto:** Você Clicaria? (Mesa OS)  
**Versão:** 1.0.0  
**Data da Última Atualização:** 06 de Dezembro de 2026  
**Endereço de Acesso:** [https://joguevoceclicaria.vercel.app/](https://joguevoceclicaria.vercel.app/)  
**Contato:** Contato acessível via repositório público ou canais oficiais listados nos créditos do jogo.

---

## 1. Visão Geral e Compromisso de Privacidade por Design (*Privacy by Design*)

O jogo **"Você Clicaria?"** foi concebido e arquitetado sob o princípio da **privacidade por padrão e por concepção** (*privacy by default and by design*). 

Diferente de serviços convencionais baseados em nuvem:
1. **Não possuímos servidores de banco de dados ou backend que recebam seus dados pessoais.**
2. **Não coletamos, não vendemos e não compartilhamos quaisquer dados pessoais de nossos jogadores com terceiros ou anunciantes.**
3. **Não utilizamos cookies de rastreamento, pixels publicitários ou scripts de telemetria/analytics.**
4. **Todo o seu progresso, customização de avatar e anotações investigativas residem estritamente dentro da memória local do seu próprio navegador.**

Esta política foi elaborada com observância estrita à **Lei Geral de Proteção de Dados Pessoais (LGPD — Lei Federal nº 13.709/2018)**, ao **Marco Civil da Internet (Lei Federal nº 12.965/2014)** e ao **Marco Legal dos Jogos Eletrônicos (Lei Federal nº 14.852/2024)**.

---

## 2. Dados Tratados e Onde Ficam Armazenados

O jogo armazena apenas dados estritamente operacionais no dispositivo do jogador, distribuídos nas seguintes tecnologias de armazenamento do cliente:

### 2.1. Armazenamento Local (`localStorage`)
- **Chave de armazenamento:** `voce-clicaria-save-v1`.
- **Finalidade:** Permitir que o jogador retome a investigação de onde parou ao fechar e reabrir o navegador.
- **Conteúdo dos dados:**
  - *Identificação fictícia/perfil:* Nome de exibição (`displayName`) e identificador (`handle`) inseridos opcionalmente pelo jogador.
  - *Estado do jogo:* Casos desbloqueados, evidências catalogadas, relatórios periciais emitidos e pontuação.
  - *Anotações do jogador:* Textos digitados no bloco de notas da bancada pericial.
  - *Preferências de sistema:* Nível de volume de som, idioma escolhido (Português/Inglês), tamanho de fonte e opções de contraste/acessibilidade.

### 2.2. Armazenamento de Arquivos Locais (`IndexedDB`)
- **Chave de banco:** `voce_clicaria_media_v1`.
- **Finalidade:** Armazenar imagens locais carregadas opcionalmente pelo jogador para personalização da experiência estética.
- **Conteúdo dos dados:**
  - Imagem de avatar pessoal carregada pelo usuário (`player_avatar`).
  - Imagem de papel de parede de fundo carregada pelo usuário (`custom_wallpaper`).
- **Natureza:** Essas imagens **nunca** são transmitidas via internet para qualquer servidor. Permanecem encapsuladas no sandbox de segurança do navegador local.

---

## 3. Ausência de Tratamento Remoto e Transferência de Dados

- **Sem cadastro ou login:** O jogo não requer endereço de e-mail, telefone, CPF, senha ou autenticação por redes sociais.
- **Sem comunicação externa em tempo de execução:** A aplicação funciona como um aplicativo autocontido (*Single Page Application*). Todas as fontes tipográficas, imagens, efeitos sonoros e cenários investigativos são servidos estritamente pelo pacote estático do jogo ou gerados localmente.
- **Sem cookies:** Não inserimos cookies de sessão nem cookies de perfilamento.

---

## 4. Infraestrutura de Hospedagem e Registros Técnicos de Rede (Marco Civil da Internet)

O jogo estático é distribuído pela plataforma de hospedagem em nuvem **Vercel Inc.**.

- Nos termos do **Art. 15 da Lei nº 12.965/2014 (Marco Civil da Internet)**, os provedores de aplicações de internet e de redes de entrega de conteúdo (CDN) mantêm registros técnicos temporários de conexão (endereço IP, porta lógica, data, hora e cabeçalhos HTTP da requisição).
- Tais registros são coletados e protegidos diretamente pela infraestrutura da Vercel para fins de segurança de rede, mitigação de ataques cibernéticos (ex: DDoS) e entrega eficiente de pacotes estáticos.
- O desenvolvedor independente de "Você Clicaria?" não extrai, não armazena e não processa registros individualizados de endereço IP associados aos usuários do jogo.

---

## 5. Direitos do Titular de Dados (Art. 18 da LGPD)

Em respeito à autonomia e aos direitos do usuário previstos na LGPD:
1. **Acesso e Confirmação da Existência de Tratamento:** Você pode inspecionar exatamente quais dados estão gravados abrindo o painel do navegador (`F12` → `Application` / `Armazenamento` → `Local Storage`).
2. **Portabilidade dos Dados:** O jogo oferece a funcionalidade nativa **"Exportar Save"** no menu de configurações, permitindo que você baixe seu arquivo completo de progresso em formato legível `.json`.
3. **Eliminação e Exclusão Total dos Dados:** Você tem total controle para apagar todos os dados a qualquer momento:
   - Clicando no botão **"Redefinir Tudo"** ou **"Excluir Dados"** dentro das Configurações do jogo.
   - Ou limpando os cookies e dados de navegação do site diretamente nas configurações do seu navegador de internet.

---

## 6. Proteção de Crianças e Adolescentes (Estatuto da Criança e do Adolescente e Lei nº 14.852/2024)

- O jogo não possui recursos de chat aberto ou comunicação entre usuários reais, eliminando o risco de exposição a assédio ou contatos não solicitados no ambiente do jogo.
- Não existem sistemas de compra integrada, apostas ou monetização manipulativa voltados ao público infantojuvenil.
- O conteúdo educativo sobre golpes cibernéticos visa capacitar o jogador para a navegação segura e preventiva no mundo digital.

---

## 7. Contato e Canal de Comunicação

Para dúvidas, sugestões ou solicitações relativas a esta Política de Privacidade ou ao projeto, os jogadores podem entrar em contato por meio do repositório público do projeto ou pelos canais informados nos créditos oficiais do jogo.

---
---

# English Summary / Privacy Summary

**Você Clicaria?** is an offline-capable, local-first detective simulator that respects player privacy by design:
- **Zero remote telemetry or analytics:** We do not track you, sell your information, or send your data to external servers.
- **Client-side only storage:** Your name, handle, case progression, case notes, and custom avatar are stored purely in your browser's `localStorage` and `IndexedDB`.
- **Complete player control:** You can export your save file (`.json`) or delete all stored data at any time via the game settings or by clearing your browser cache.
- **Hosting logs:** The static site is served through Vercel CDN, which logs standard network routing connection records (IP, timestamp) for technical security and DDoS prevention in compliance with Brazilian Internet Civil Framework (Marco Civil da Internet, Law 12.965/2014).
