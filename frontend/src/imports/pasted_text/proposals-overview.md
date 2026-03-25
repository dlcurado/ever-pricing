1. Estrutura geral da tela
Cabeçalho da página (topo)
Título: Propostas
Subtítulo pequeno: “Visão geral de todas as propostas comerciais”
À direita:
Botão primário: + Nova proposta
(Opcional) Ícone de ajuda (tooltip com explicação do que é uma proposta)
2. Barra de filtros e busca (logo abaixo do título)
Um “filtro inteligente” horizontal, para o admin encontrar rápido qualquer proposta.

Campo de busca (full-text):
Placeholder: “Buscar por cliente, código da proposta, executivo…”
Filtros principais (como chips ou selects):
Status: [Rascunho, Em aprovação, Aprovada, Reprovada, Cancelada, Perdida]
Tipo: [BID, Proposta direta]
Cliente: dropdown com autocomplete
Executivo responsável: dropdown com autocomplete
Botão secundário: Filtros avançados
Abre um painel lateral ou um dropdown com:
Período (Data criação, Data envio para cliente, Validade)
Origem (Outbound, Inbound, Indicação etc.)
Margem mínima (slider ou campo numérico)
Percentual de desconto aplicado
Código de faturamento (ex: 17.05)
Link pequeno à direita: Salvar filtro como visão
Permite salvar combinações de filtros como “Visão Camil – BID 2026”, etc.
3. Ações em massa (logo acima da tabela)
Checkbox geral (selecionar todas da página)
Quando houver itens selecionados, aparecem:
Botão: Exportar selecionadas (XLSX)
Botão: Duplicar proposta (se fizer sentido no seu fluxo)
Botão: Alterar status (para pequenas correções em lote, ex.: marcar várias como “Perdida”)
4. Tabela de propostas (corpo principal)
Tabela responsiva, com as colunas pensadas para dar contexto de negócio (cliente, valor, margem) + contexto financeiro (prazo, desconto, impacto).

Colunas sugeridas:

Checkbox de seleção
Código da proposta
Ex.: CAMIL_2026_90DDL_V1
Link que leva para a tela de detalhes/edição
Cliente
Ex.: CAMIL
Sub-linha pequena: “Origem: Outbound | Prestador atual: SPOT”
Tipo / Concorrência
“BID” ou “Proposta sem concorrência”
Sub-linha: “Edital: 02/12/2025 | Envio: 12/12/2025”
Executivo responsável
Ex.: Johnnathan Jardim
Prazo de pagamento (DDL)
Ex.: “90 dias”
Desconto comercial total (R$)
Ex.: “R$ 2.500.000,00”
Tooltip mostrando composição:
Desconto sobre suporte ao projeto: R$ 924.999,23
Subsídio rescisão parceiro atual: R$ 2.500.000,00
Encargos/Impostos sobre desconto
Investimento 12 meses (R$)
Ex.: “R$ 88.003.482,74”
Pode mostrar ícone de comparação se houver “versão anterior”
Investimento 24 meses (R$)
Margem Bruta 12 meses (%)
Ex.: “6,9%” (em cor: verde se dentro do target, amarelo se perto do mínimo, vermelho se abaixo)
EBITDA 12 meses (%)
Ex.: “4,4%”
Impacto vs versão anterior
Ex.: “Preço reduziu R$ 34.626,76” (setinha para baixo, cor verde se redução de preço pro cliente)
Ou: “Margem diminuiu 1,2 p.p.” (cor laranja/vermelho)
Status
Badge colorido: Rascunho / Em aprovação / Aprovada / Enviada ao cliente / Perdida
Última atualização
Ex.: “19/03/2026 – 14:37”
Ações rápidas (coluna de ícones)
Ver / Editar
Duplicar
Gerar PDF / Exportar
Menu “…” para mais ações
5. Linha detalhada (expandir a proposta na lista)
Ao clicar na linha ou num ícone “>”, abre um “accordion” logo abaixo, que mostra um resumo financeiro sem sair da lista:

Aba “Resumo financeiro”:
Cards com:
Receita bruta 12M, 24M
Custo do serviço 12M
Margem Bruta (R$ e %)
EBITDA (R$ e %)
Pequeno gráfico de barras: investimento por ano (12M / 24M / 36M / 48M / 60M)
Aba “Condições”:
Tipo de contrato: SMP / TEMP etc.
Tempo de contrato (Meses): 24
Código de faturamento: 17.05 – Fornecimento de mão-de-obra
Prazo de pagamento, taxa financeira, encargo financeiro (DDL)
Aba “Observações”:
Texto livre do comercial (ex.: “Cliente pediu convênio médico GNDI 200 SP, com PCMSO não incluso…”)
6. Rodapé (paginações e totals)
Paginação padrão:
“Mostrando 1–20 de 135 propostas”
Seleção de quantos itens por página (20, 50, 100)
Totais na visão filtrada (em um mini resumo no rodapé ou topo direito da tabela):
Soma Investimento 12M (todas as propostas filtradas)
Média Margem Bruta 12M
Quantidade por status (ex.: 5 Em aprovação, 2 Aprovadas, 1 Perdida)