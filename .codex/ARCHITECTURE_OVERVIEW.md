# ARCHITECTURE_OVERVIEW.md

## Objetivo deste Documento

Definir a arquitetura técnica do projeto:

- separação clara de responsabilidades
- tecnologias envolvidas
- limites entre frontend, backend e realtime
- decisões conscientes de simplicidade para o MVP

Este documento orienta a implementação e evita acoplamento indevido.

---

## Princípios Arquiteturais

1. Simplicidade acima de tudo
2. Estado centralizado no servidor
3. Cliente como camada de visualização
4. Nenhuma dependência desnecessária no MVP
5. Tudo deve funcionar em ambiente serverless-friendly

---

## Stack Tecnológica (MVP)

### Frontend

- **Next.js**
- React
- Renderização client-side para o jogo
- Estilos simples (CSS Modules, Tailwind ou equivalente)

### Backend / Realtime

- **WebSocket** (via Node.js)
- Servidor responsável por:
    - matchmaking
    - validação de jogadas
    - estado do jogo
    - broadcast de eventos

### Persistência

- **Nenhuma**
- Estado vive apenas em memória
- Ao reiniciar o servidor, tudo se perde (aceitável no MVP)

---

## Estrutura Geral da Aplicação

/app or /pages
├─ page.tsx → tela inicial (username)
├─ game/page.tsx → tela do jogo
└─ layout.tsx

/server
├─ websocket.ts → servidor realtime
├─ matchmaking.ts → fila e salas
├─ gameEngine.ts → regras e estado do jogo
└─ types.ts → tipos compartilhados

/shared
└─ gameTypes.ts → modelo do estado do jogo

Frontend e backend são **conceitualmente separados**, mesmo que estejam no mesmo repositório.

---

## Responsabilidades por Camada

### Frontend (Next.js)

Responsável apenas por:

- capturar ações do usuário
- enviar eventos ao servidor
- renderizar o estado recebido
- exibir feedback visual

O frontend **não**:

- valida jogadas
- calcula vitória
- mantém estado autoritativo

---

### Servidor Realtime

Responsável por:

- gerenciar conexões WebSocket
- garantir unicidade de usernames
- manter fila de matchmaking
- criar e destruir salas
- manter o estado do jogo em memória
- validar todas as jogadas
- emitir eventos de estado

O servidor é a **fonte única da verdade**.

---

## Gerenciamento de Estado

### Onde o estado vive

- Em memória no servidor
- Estrutura:
    - `Map<roomId, GameState>`
    - `Map<socketId, playerId>`
    - `Set<username>`

### Fluxo de estado

1. Cliente envia ação
2. Servidor valida
3. Servidor atualiza estado
4. Servidor emite `game:state`
5. Cliente renderiza

Nunca existe:

- merge de estado
- sync parcial
- cálculo concorrente

---

## Matchmaking

- Fila simples FIFO
- Quando dois jogadores estão disponíveis:
    - cria-se uma sala
    - gera `roomId`
    - associa jogadores
    - inicializa estado do jogo

Não existem:

- salas públicas
- escolha de adversário
- salas privadas

---

## Comunicação Realtime

- Conexão WebSocket única por cliente
- Eventos definidos em `REALTIME_MESSAGE_FLOW.md`
- Payloads pequenos
- Estado sempre enviado completo

---

## Desconexões

- Desconexão encerra a partida
- Sala é destruída
- Nome do usuário é liberado
- Oponente é notificado

Não há:

- reconexão
- retomada de estado

---

## Monetização (PIX)

- Totalmente desacoplada do jogo
- Implementada como:
    - componente visual
    - QR Code estático
    - chave PIX exibida
- Nenhuma comunicação com backend
- Nenhuma lógica condicional

---

## Escalabilidade (não-MVP)

Fora do escopo atual, mas possível:

- Redis para estado compartilhado
- Balanceamento de conexões
- Persistência de partidas
- Ranking

O MVP **não deve** antecipar essas soluções.

---

## Decisões Conscientes

- Não usar banco de dados
- Não usar autenticação
- Não usar API REST para o jogo
- Não usar estado no cliente
- Não usar reconexão

Essas decisões são intencionais para manter o projeto pequeno, claro e funcional.

---

## Regra Final

Se algo:

- não estiver neste documento
- não estiver nos documentos anteriores

Então **não faz parte do MVP**.
