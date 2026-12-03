# Dagda Capital — prévia da entrada e dos temas (anotação 111)

Base: app oficial atual (`financas/main`, commit `da0c0f9`, versão 1.4.3.1), com a anotação 111 por cima. O código-fonte está na branch `previa-entrada-temas` do repositório `financas`. O site oficial não é atualizado por esta publicação.

## O que testar

- **Primeiro acesso:** esfera original, "Boas-vindas", "Entrar com Google Drive", "Restaurar meu Dagda" com "Com a senha do seu backup.", "Criar acesso novo", "Instalar aplicativo" no rodapé e a assinatura em uma linha.
- **Entrada de todo dia** (crie um acesso e recarregue a página): esfera com a saudação e o apelido, frase, quatro atalhos (Lançar, Saldo do mês, Importar extrato, Guardar) e a faixa "Acessar".
- **Confirme que é você:** a folha abre só ao tocar em Acessar ou num atalho. Com biometria ativada, ela é pedida nesse toque; sem biometria, abre o PIN ou a senha. O atalho só abre a ação depois da validação, e Cancelar não abre nada.
- **Cores:** em Mais › Perfil, o bloco "Aparência" junta Tema e Cores; Cores escolhe Padrão, Violeta, Sereno ou Caldeirão (os três tons da esfera: violeta, azul profundo e petróleo), separada de Claro/Escuro/Automático. Só na prévia, o link também escolhe: `?paleta=violeta&tema=escuro` (ou `claro`) e `?movimento=normal` (esfera sempre em movimento) ou `reduzido`.

## Limites

Biometria real, Google Drive real e aparelhos físicos (Apple e Android) não foram testados. Os testes automáticos simulam o Google e usam só dados fictícios. Os prefixos de armazenamento da prévia continuam os mesmos (`dagda-previa-79-81:` e `dagda-previa-demo-79-81:`). A prévia não tem instalação nem service worker. Detalhes em [VALIDACAO.md](VALIDACAO.md).
