# Airmed — versão de teste (fonte)

Web app de teste do Airmed: remédios e rotinas com lembrete. Mora **temporariamente** neste repositório, numa pasta separada da prévia do Dagda Capital. Não mexe em nenhum arquivo da prévia.

- **Fonte:** `airmed-fonte/` (Vue 3 + Vite).
- **Compilado:** `airmed/` (é o que o GitHub Pages serve em `/financas-previa/airmed/`).
- **Dados:** só no navegador do aparelho (`localStorage`, chave `airmed-teste:v1`). Nada vai para servidor.
- **Nomes de remédio no código e nos testes são inventados.** Nunca colocar nome, dose ou horário real aqui.

## Rodar

```sh
cd airmed-fonte
npm ci
npm test          # motor de lembrete
npm run dev       # desenvolvimento
npm run build     # compila para ../airmed
```

## Como está organizado

| Pasta | O que tem |
|---|---|
| `src/nucleo/motor.js` | Motor de lembrete compartilhado (repetição, situação, semana, estoque, SOS) |
| `src/nucleo/dados.js` | Guarda os dados no aparelho; marcar, desfazer, adiar |
| `src/nucleo/avisos.js` | Relógio, notificação discreta e abertura do alarme |
| `src/nucleo/demo.js` | Dados fictícios |
| `src/telas/` | Hoje, Remédios, Rotinas, Ajustes, Entrada |
| `src/janelas/` | Janelas por cima: cadastros, detalhe, "+", alarme |

## Linha vermelha

O Airmed é organizador e lembrete. Nunca calcula, sugere nem bloqueia dose. SOS e janela só mostram o que a pessoa anotou.

## Limites desta versão

- O lembrete só toca com o app aberto no navegador. Alarme em tela cheia com o celular bloqueado: só na capa Android.
- Sem backup, sem Google Agenda, só o tema Ervas.
- Entrada, janela do "+" e Ajustes são provisórios (telas ainda não desenhadas).
