# UI_FLOW.md

## Objetivo deste Documento

Definir:

- telas do sistema
- estados visuais possíveis
- transições entre telas
- feedbacks obrigatórios ao usuário

Este documento evita UI improvisada durante a implementação.

---

## Princípios de UI

1. Clareza > estética
2. O usuário sempre sabe:
    - onde está
    - o que está acontecendo
    - o que pode fazer
3. Nenhuma informação redundante
4. Feedback visual imediato para toda ação

---

## Telas do Sistema

O MVP possui **quatro estados visuais principais**.

---

## 1. Tela Inicial (Entrada)

### Elementos

- Título do jogo
- Campo de texto:
    - "Digite seu nome"
- Botão:
    - "Entrar"

### Regras Visuais

- Botão só habilita se:
    - nome não estiver vazio
- Erro exibido abaixo do input se:
    - nome já estiver em uso
    - erro de conexão

### Transição

- Ao sucesso → Tela de Espera

---

## 2. Tela de Espera (Matchmaking)

### Elementos

- Texto:
    - "Aguardando adversário..."
- Indicador visual de carregamento
- Botão opcional:
    - "Cancelar" (volta para tela inicial)

### Regras Visuais

- Nenhuma interação com o jogo
- Não exibir tabuleiro
- Feedback claro de que o sistema está ativo

### Transição

- Ao `match:found` → Tela de Jogo

---

## 3. Tela de Jogo

### Layout Geral

Dividir em três áreas:

#### Cabeçalho

- Nome do jogador local
- Nome do adversário
- Indicador de turno:
    - destaque visual claro (cor, ícone ou texto)

---

#### Área Central (Tabuleiro)

##### Tabuleiro Principal

- Grade 3×3
- Cada célula contém um tabuleiro menor

##### Tabuleiros Menores

- Cada tabuleiro menor:
    - grade 3×3
    - células clicáveis apenas se:
        - for a vez do jogador
        - tabuleiro estiver ativo
        - célula estiver vazia

##### Regras Visuais Importantes

- Tabuleiro forçado:
    - deve ser destacado visualmente
- Tabuleiros inativos:
    - visualmente desabilitados
- Jogadas inválidas:
    - não devem ter efeito visual

---

#### Rodapé (Ações)

- Texto de status:
    - "Sua vez"
    - "Vez do adversário"
- Link ou botão discreto:
    - "Apoiar o projeto" (PIX)

---

## 4. Tela de Fim de Jogo (Overlay)

### Elementos

- Overlay sobre o tabuleiro
- Texto:
    - "Você venceu"
    - "Você perdeu"
    - ou "Partida encerrada"
- Botões:
    - "Revanche"
    - "Procurar outro adversário"

### Regras

- O tabuleiro fica bloqueado
- Nenhuma jogada é aceita
- Apenas ações de pós-jogo

---

## Estados Visuais Importantes

### Loading

- Exibido:
    - ao conectar
    - ao aguardar adversário
- Nunca bloquear sem feedback

---

### Erro

- Exibir mensagens simples:
    - "Erro de conexão"
    - "Nome já em uso"
- Nunca usar erro técnico cru

---

## Feedback de Jogada

- Jogada válida:
    - célula atualiza imediatamente após `game:state`
- Jogada inválida:
    - nenhum efeito visual
    - opcional: pequeno feedback textual

---

## Acessibilidade (mínimo aceitável)

- Texto legível
- Contraste básico
- Clique claro nas células

---

## Fora de Escopo

Este fluxo não contempla:

- animações complexas
- temas
- sons
- chat
- espectador
- mobile first (mas não deve quebrar)

---

## Regra Final

Se uma tela, estado ou interação:

- não estiver descrita aqui
- não estiver nos documentos anteriores

Ela **não existe no MVP**.
