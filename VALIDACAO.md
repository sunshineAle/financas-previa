# Validação da prévia da entrada e dos temas (anotação 111)

Base oficial: Dagda Capital 1.4.3.1, `financas/main` em `da0c0f9384d36d0a7e900b2649336761a526bca4`. Fonte desta compilação: branch `previa-entrada-temas`, commit `67b98a2`. O site oficial não foi publicado nem alterado.

- Build da prévia concluído.
- Testes unitários de instalação e backup Google: 23 passaram.
- Navegador (Chromium, 390 × 844): `acesso-90-95` e `lista-backups-94` passaram, sem erros de JavaScript.
- `previa-smoke` (vínculo em A revisar) e `backup-recuperacao-segura` (título "Novo acesso") falham também no código oficial sem estas mudanças. São falhas antigas dos testes, fora da anotação 111.
- QA (Dian Cécht):
  - Nenhum caminho abre o app ou um atalho antes da validação.
  - Cancelar e Esc não abrem nada e invalidam uma biometria em andamento.
  - PIN errado e a espera por tentativas continuam funcionando.
  - "Esqueci a senha" e "Restaurar backup" funcionam a partir da folha.
  - O código de recuperação pendente fecha a folha e mantém o atalho escolhido.
  - O foco entra na folha e volta ao botão de origem.
  - A assinatura fica em uma linha em 320 e 360 px.
  - O contraste AA passa nas quatro paletas, em claro e escuro.
- Não testado: biometria real, Google real, aparelhos físicos e leitor de tela.

## Aparência unificada (04/12/2026)
- Perfil › Aparência: um bloco só. Claro / Escuro / Auto no canto do título; cores (Padrão, Violeta, Caldeirão, Sereno) em cartões logo abaixo, com marca no escolhido. Sem os rótulos Tema e Cores.
