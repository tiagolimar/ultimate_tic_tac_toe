# REALTIME_MESSAGE_FLOW.md

## Objetivo deste Documento

Definir com precisão:

- eventos de comunicação em tempo real
- direção das mensagens (cliente → servidor / servidor → cliente)
- payload mínimo de cada evento
- responsabilidades de cada lado

Este documento elimina ambiguidades sobre sincronização e autoridade.

---

## Princípio Fundamental

- O **servidor é a única autoridade**
- O cliente:
    - solicita ações
    - renderiza estado
- O servidor:
    - valida regras
    - atualiza estado
    - distribui estado

Nenhum cliente confia em outro cliente.

---

## Conexão

### Evento: `connect`

**Cliente → Servidor**

Disparado quando o cliente entra no site e informa o nome de usuário.

Payload:

- `username: string`

Responsabilidade do servidor:

- verificar se o nome está disponível
- aceitar ou rejeitar a conexão

---

### Evento: `connect:accepted`

**Servidor → Cliente**

Payload:

- `playerId`
- `username`

Indica que o usuário está conectado e identificado.

---

### Evento: `connect:rejected`

**Servidor → Cliente**

Payload:

- `reason: string`

Exemplo:

- nome já em uso

---

## Matchmaking

### Evento: `queue:enter`

**Servidor (interno)**

- Usuário entra automaticamente na fila após conexão aceita

Não é exposto ao cliente.

---

### Evento: `match:found`

**Servidor → Cliente**

Enviado para **ambos os jogadores** quando uma sala é formada.

Payload:

- `roomId`
- `players` (id, name, symbol)
- `initialState` (estado completo do jogo)

Após este evento:

- a UI muda para a tela de jogo
- o cliente passa a ouvir eventos da partida

---

## Estado do Jogo

### Evento: `game:state`

**Servidor → Cliente**

Evento mais importante do sistema.

Payload:

- `gameState` (estado completo e atualizado)

Regras:

- enviado:
    - no início da partida
    - após toda jogada válida
    - após desconexão
- o cliente **substitui completamente** o estado local

---

## Jogadas

### Evento: `game:move`

**Cliente → Servidor**

Disparado quando o jogador tenta realizar uma jogada.

Payload:

- `roomId`
- `boardIndex` (0–8)
- `cellIndex` (0–8)

Regras:

- o cliente não assume que a jogada será aceita
- apenas solicita

---

### Evento: `game:move:rejected`

**Servidor → Cliente (opcional)**

Payload:

- `reason: string`

Uso:

- feedback visual
- debug
- pode ser omitido no MVP se preferir silêncio

---

## Fim de Jogo

### Evento: `game:finished`

**Servidor → Cliente**

Payload:

- `winner` (playerId ou null)
- `finalState`

Disparado quando a condição de vitória é atingida.

---

## Pós-Jogo

### Evento: `game:rematch:request`

**Cliente → Servidor**

Payload:

- `roomId`

Indica que o jogador deseja revanche.

---

### Evento: `game:rematch:accepted`

**Servidor → Cliente**

Payload:

- `newGameState`

Disparado quando **ambos** solicitam revanche.

---

### Evento: `queue:restart`

**Cliente → Servidor**

Payload:

- nenhum

Usuário abandona a sala e volta para a fila de matchmaking.

---

## Desconexões

### Evento: `disconnect`

**Servidor (interno)**

Detectado automaticamente.

Responsabilidade do servidor:

- encerrar a partida
- limpar sala
- liberar nomes de usuário

---

### Evento: `game:opponent:left`

**Servidor → Cliente**

Payload:

- `reason: string`

Exemplo:

- adversário desconectou

Após este evento:

- cliente retorna para tela inicial ou fila

---

## Resumo dos Eventos

### Cliente → Servidor

- `connect`
- `game:move`
- `game:rematch:request`
- `queue:restart`

### Servidor → Cliente

- `connect:accepted`
- `connect:rejected`
- `match:found`
- `game:state`
- `game:finished`
- `game:opponent:left`
- `game:move:rejected` (opcional)

---

## Regras de Ouro

- Cliente nunca calcula vitória
- Cliente nunca decide validade
- Cliente sempre renderiza o último `game:state`
- O estado enviado pelo servidor substitui qualquer estado local

---

## Fora de Escopo

Este fluxo não contempla:

- chat
- reconexão
- espectador
- múltiplas partidas simultâneas por jogador
- persistência de estado

Qualquer expansão deve preservar este fluxo base.
