# GAME_STATE_MODEL.md

## Objetivo deste Documento

Definir de forma clara e inequívoca:

- como o estado do jogo é representado
- quais dados existem
- como uma jogada é validada
- como a vitória é detectada

Este documento **não contém código**, apenas modelo lógico.
Toda implementação deve respeitar este modelo.

---

## Conceito Central

O jogo possui:

- 1 partida
- 2 jogadores
- 9 tabuleiros menores
- 1 jogador ativo por vez

O estado do jogo deve ser **imutável por jogada**:
cada jogada gera um novo estado válido.

---

## Identificação dos Jogadores

Cada jogador possui:

- `id`: identificador interno (string ou number)
- `name`: nome escolhido pelo usuário
- `symbol`: `"X"` ou `"O"`

Exemplo conceitual:

- Jogador A → `"X"`
- Jogador B → `"O"`

---

## Estado Global da Partida

Campos obrigatórios do estado da partida:

- `players`: lista com exatamente 2 jogadores
- `currentTurn`: id do jogador da vez
- `status`: `"waiting" | "playing" | "finished"`
- `winner`: id do jogador vencedor ou `null`
- `forcedBoard`: índice do tabuleiro menor onde o próximo jogador deve jogar ou `null`

---

## Representação do Tabuleiro Principal

O tabuleiro principal é um array fixo de 9 posições.

Cada posição representa um **tabuleiro menor**.

Índices:

0 | 1 | 2
3 | 4 | 5
6 | 7 | 8

---

## Representação de um Tabuleiro Menor

Cada tabuleiro menor possui:

- `cells`: array de 9 posições
- `status`: `"open" | "won" | "draw"`
- `winner`: `"X" | "O" | null`

### Células do Tabuleiro Menor

- Cada célula pode ser:
    - `"X"`
    - `"O"`
    - `null` (vazia)

Exemplo conceitual:

["X", null, "O",
null, "X", null,
null, null, "O"]

---

## Estado Completo do Jogo (Resumo)

O estado do jogo deve conter:

- `boards`: array de 9 tabuleiros menores
- `currentTurn`
- `forcedBoard`
- `status`
- `winner`

Nenhuma informação fora disso é necessária para o MVP.

---

## Regras de Validação de Jogada

Uma jogada só é válida se **todas** as condições abaixo forem verdadeiras:

1. A partida está com `status === "playing"`
2. O jogador que tenta jogar é o `currentTurn`
3. O tabuleiro menor escolhido:
    - está com `status === "open"`
4. A célula escolhida:
    - está vazia (`null`)
5. Se `forcedBoard !== null`:
    - o jogador **deve** jogar nesse tabuleiro
    - exceto se ele não estiver `"open"`

Jogadas inválidas devem ser rejeitadas silenciosamente ou com erro explícito.

---

## Aplicação de uma Jogada

Ao aplicar uma jogada válida:

1. Marca a célula com o símbolo do jogador
2. Verifica se o tabuleiro menor foi vencido
3. Atualiza o `status` do tabuleiro menor
4. Define o próximo `forcedBoard`:
    - igual ao índice da célula escolhida
    - se esse tabuleiro estiver `"open"`
    - caso contrário, `forcedBoard = null`
5. Verifica condição de vitória da partida
6. Alterna `currentTurn`

---

## Detecção de Vitória do Tabuleiro Menor

Um tabuleiro menor é vencido se:

- qualquer linha, coluna ou diagonal contém
    - três símbolos iguais (`"X"` ou `"O"`)

Ao vencer:

- `status = "won"`
- `winner = símbolo do jogador`

---

## Condição de Vitória da Partida

A partida termina imediatamente quando:

- qualquer tabuleiro menor tem `status === "won"`

Ao finalizar:

- `status = "finished"`
- `winner = jogador correspondente ao símbolo vencedor`

---

## Empate

No MVP:

- **não há empate geral**
- se todos os tabuleiros menores fecharem sem vitória:
    - a partida pode ser considerada encerrada sem vencedor
    - ou simplesmente não ocorrer (decisão de implementação)

---

## Princípios Importantes

- O cliente **nunca valida regras**
- O estado do jogo é a única fonte da verdade
- Toda jogada inválida deve ser bloqueada
- O modelo deve permitir serialização simples (JSON)

---

## Fora de Escopo

Este modelo **não contempla**:

- histórico completo de jogadas
- replay
- estatísticas
- ranking
- persistência

Qualquer adição deve respeitar este modelo base.
