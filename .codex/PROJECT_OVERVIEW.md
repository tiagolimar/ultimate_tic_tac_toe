# Jogo da Velha 2.0 — Project Overview

## Visão Geral

Este projeto consiste em um jogo online multiplayer em tempo real, inspirado no conceito de _Ultimate Tic-Tac-Toe_, porém com regras simplificadas para partidas mais rápidas e acessíveis.

O objetivo principal do projeto é:

- praticar comunicação em tempo real (WebSockets ou equivalente),
- estruturar regras de jogo bem definidas,
- construir um MVP funcional, simples e estável,
- permitir doações voluntárias via PIX.

Não há sistema de login, cadastro, ranking, histórico ou persistência de dados.

---

## Escopo do MVP

### O que o projeto É

- Jogo online para **2 jogadores**
- Multiplayer em tempo real
- Partidas rápidas
- Entrada sem conta (apenas nome de usuário)
- Interface simples e direta
- Foco em regras claras e sincronização correta do estado do jogo

### O que o projeto NÃO É

- Não é um jogo single-player
- Não possui IA
- Não possui sistema de ranking ou elo
- Não possui chat
- Não possui autenticação
- Não salva partidas
- Não possui anúncios
- Não processa pagamentos (apenas exibe dados de PIX)

---

## Fluxo Geral do Usuário

1. Usuário acessa o site
2. Insere um nome de usuário
    - O nome deve ser único entre os usuários conectados no momento
3. Usuário entra em uma fila de espera
4. Quando dois usuários estão disponíveis:
    - uma sala é criada automaticamente
    - ambos entram no jogo
5. A partida acontece em tempo real
6. Ao final da partida:
    - usuário pode escolher entre revanche ou procurar outro adversário

---

## Conceito do Jogo

### Estrutura do Tabuleiro

- Um tabuleiro principal 3×3
- Cada célula do tabuleiro principal contém um tabuleiro menor 3×3
- Cada tabuleiro menor segue as regras tradicionais do jogo da velha

---

## Regras do Jogo

1. O primeiro jogador pode iniciar jogando:
    - em qualquer tabuleiro menor
    - em qualquer casa desse tabuleiro
2. O segundo jogador é obrigado a jogar:
    - no tabuleiro menor correspondente à posição escolhida pelo jogador anterior
3. Caso o tabuleiro forçado:
    - já esteja completo **ou**
    - já tenha sido ganho
      então o jogador pode jogar em qualquer outro tabuleiro menor disponível
4. Jogadas inválidas nunca devem ser aceitas
5. Apenas o jogador da vez pode jogar

---

## Condição de Vitória

- A partida termina imediatamente quando um jogador vence **qualquer tabuleiro menor**.
- Não há verificação de vitória no tabuleiro principal no MVP.

---

## Estado do Jogo (Conceito)

O estado do jogo deve conter, no mínimo:

- jogadores (nomes e identificadores)
- jogador da vez
- estado de cada tabuleiro menor
- histórico mínimo das jogadas (opcional)
- status da partida (em andamento, finalizada)

O cliente **nunca** é responsável por validar regras.
Toda validação deve ocorrer na lógica central do jogo.

---

## Comunicação em Tempo Real

- A comunicação entre jogadores deve ocorrer em tempo real
- Toda jogada deve ser:
    - enviada ao servidor
    - validada
    - distribuída aos clientes
- O estado do jogo deve permanecer sincronizado entre os jogadores

---

## Desconexões

- Se um jogador desconectar durante a partida:
    - a partida é encerrada
    - o outro jogador é informado
- Não há tentativa de reconexão no MVP

---

## Monetização (Doações)

- O projeto exibe:
    - uma chave PIX **ou**
    - um QR Code PIX estático
- Não há verificação de pagamento
- Não há backend financeiro
- Doações são voluntárias e externas ao fluxo do jogo

---

## Objetivo Técnico

Este projeto serve como:

- estudo de aplicações realtime
- exercício de separação clara entre regras de negócio e interface
- base para futuras evoluções (ranking, partidas privadas, regras avançadas)

Qualquer funcionalidade fora deste escopo deve ser considerada **fora do MVP**.
