# Roteiro de coleta de feedback da demonstração

Este guia orienta a avaliação da demonstração pública do Fitness Lab (versão 0.3.0) com base na [issue #2](https://github.com/cristianworth/fitness-lab/issues/2) e no [roteiro de revisão de até cinco minutos](public-demo.md#roteiro-de-revisão--até-cinco-minutos).

O objetivo é registrar impressões reais de uso com exemplos fictícios, sem inventar defeitos, sem adicionar funcionalidades automáticas e sem expor dados pessoais.

## Regras de condução e privacidade

- **Apenas dados fictícios:** execute todo o roteiro no modo demonstração (`?mode=demo` ou via **Experimentar demonstração**), sem importar backups pessoais nem inserir dados reais de saúde ou identificação.
- **Distinção de contexto:** não apresente um teste técnico ou verificação de QA como opinião de visitante ou experiência real durante um treino. Se houver uso real em treino posteriormente, registre-o em separado e preserve a privacidade.
- **Propostas condicionais:** pedidos ou comentários sobre **PWA/offline**, **cancelamento**, **exclusões** e **edição de histórico** permanecem propostas condicionais; não viram escopo automático a partir do retorno coletado.
- **Limites da coleta:** a coleta é combinada por Cristian. Este roteiro não autoriza contatar terceiros, prescrever exercícios ou dietas, nem publicar dados pessoais.

## Fluxo de teste da demonstração (até 5 minutos)

1. **Entrada em modo demo (30 s):**
   - Acesse a [entrada principal](https://cristianworth.github.io/fitness-lab/) e escolha **Experimentar demonstração** (ou abra diretamente `?mode=demo`).
   - Confira se o aviso de dados fictícios está visível e se o painel abre com a alimentação de **17/10/2026** e as três sugestões opcionais.
2. **Treino fictício (90 s):**
   - Escolha **Experimentar um treino**, abra uma rotina e clique em **Iniciar treino**.
   - Preencha repetições e carga de uma série e salve o rascunho.
   - Recarregue a página, volte para **Treinos**, retome a sessão, confirme os valores preservados, conclua a série e finalize o treino (séries restantes podem ficar não feitas).
3. **Evolução (45 s):**
   - Abra **Evolução**, confira o treino recém-finalizado e selecione **Supino reto com barra**.
   - Observe os registros de maior carga e volume no histórico fictício (incluindo platôs), lembrando que o gráfico reflete apenas o desempenho registrado.
4. **Alimentação (60 s):**
   - No diário em **17/10/2026**, registre um alimento com quantidade e refeição, confira os totais e edite o consumo em seguida.
   - Verifique se nutrientes desconhecidos seguem identificados como desconhecidos (sem equivaler a zero).
5. **Exportação e restauração (60 s):**
   - Em **Seus dados**, exporte o backup JSON da demonstração.
   - Abra **Restaurar exemplos**, cancele uma vez para confirmar que as alterações continuam lá e, se desejar, confirme para voltar ao conjunto inicial.
   - Use **Voltar ao modo pessoal** para conferir que o banco pessoal permanece isolado.

## Perguntas objetivas de usabilidade

Registre as respostas de forma direta após concluir o fluxo acima:

1. **Ambiente do teste:** qual navegador, sistema operacional e viewport (desktop ou celular) foram usados?
2. **Tipo de sessão:** a avaliação foi um teste técnico/revisão guiada ou uma experiência real de visitante?
3. **Compreensão da entrada e do modo demo:** ficou claro desde o início que os dados são fictícios e isolados do modo pessoal?
4. **Dúvidas concretas de uso:** em qual tela ou ação houve hesitação, dúvida de rótulo ou necessidade de tentar mais de uma vez (treino, evolução, alimentação ou backup)?
5. **Limitações observadas:** alguma limitação esperada do projeto (como ausência de edição de histórico finalizado, exclusões, cancelamento ou uso offline/PWA) gerou atrito relevante durante o percurso?
6. **Priorização:** com base apenas no que foi observado nesta sessão, qual ajuste ou esclarecimento deveria ter maior prioridade em futuras correções?

## Critérios de conclusão da issue #2

A coleta prevista na issue #2 é considerada concluída quando:

- O roteiro de até cinco minutos foi percorrido integralmente com registros fictícios, sem backups pessoais ou dados pessoais.
- As dúvidas de compreensão/uso, o navegador/viewport e as limitações observadas foram registrados com clareza e priorizados a partir do observado.
- Eventuais menções a PWA/offline, cancelamento, exclusões ou edição de histórico foram mantidas apenas como propostas condicionais, sem virar escopo automático.
- O registro respeita os limites combinados por Cristian, sem contato não autorizado com terceiros, sem prescrição de exercícios/dietas e sem publicação de dados pessoais.
