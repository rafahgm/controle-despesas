# App Web de Controle de Despesas

## 1. Visao Geral

Este documento descreve os requisitos funcionais, requisitos nao funcionais, estrutura inicial do banco de dados e etapas de desenvolvimento para um app web MVC de controle de despesas pessoais.

O app sera desenvolvido com:

- Nuxt
- @nuxt/ui
- nuxt-charts
- Drizzle ORM
- SQLite em desenvolvimento
- PostgreSQL em producao

O objetivo principal e permitir o cadastro de contas, cartoes, movimentacoes, despesas recorrentes, parcelamentos e previsoes financeiras mes a mes.

## 2. Objetivos Do Produto

- Centralizar o controle financeiro pessoal em uma unica aplicacao.
- Registrar entradas, saidas, despesas no cartao, despesas parceladas e recorrencias.
- Permitir previsao de gastos futuros por mes.
- Exibir resumos mensais claros para apoiar decisoes financeiras.
- Separar movimentacoes bancarias, faturas de cartao e compromissos futuros.
- Ter uma base tecnica simples para desenvolvimento local e preparada para producao.

## 3. Requisitos Funcionais

### 3.1 Contas Bancarias

RF01 - O usuario deve poder cadastrar contas bancarias.

Campos sugeridos:

- Nome da conta
- Banco
- Tipo da conta: corrente, poupanca, investimento, carteira, outro
- Saldo inicial
- Moeda
- Status: ativa ou inativa

RF02 - O usuario deve poder editar contas bancarias cadastradas.

RF03 - O usuario deve poder inativar contas bancarias sem apagar o historico.

RF04 - O app deve exibir o saldo atual de cada conta.

RF05 - O saldo atual deve considerar:

- Saldo inicial
- Entradas registradas
- Saidas registradas
- Movimentacoes automaticas ja efetivadas

### 3.2 Movimentacoes Avulsas

RF06 - O usuario deve poder registrar movimentacoes de entrada.

Exemplos:

- Salario
- Reembolso
- Rendimentos
- Venda de item
- Transferencia recebida

RF07 - O usuario deve poder registrar movimentacoes de saida.

Exemplos:

- Pix enviado
- Boleto pago
- Saque
- Compra no debito
- Transferencia enviada

RF08 - Toda movimentacao deve estar vinculada a uma conta bancaria.

RF09 - Toda movimentacao deve permitir classificacao por categoria.

RF10 - O usuario deve poder informar:

- Descricao
- Valor
- Tipo: entrada ou saida
- Data da movimentacao
- Conta bancaria
- Categoria
- Observacoes opcionais

RF11 - O usuario deve poder editar e excluir movimentacoes avulsas.

RF12 - O app deve recalcular saldos e resumos quando uma movimentacao for alterada ou removida.

### 3.3 Movimentacoes Automaticas

RF13 - O usuario deve poder cadastrar movimentacoes automaticas recorrentes.

Exemplos:

- Debito automatico de conta de luz
- Salario mensal
- Rendimento mensal de investimento
- Assinatura debitada diretamente da conta

RF14 - A movimentacao automatica deve permitir:

- Descricao
- Tipo: entrada ou saida
- Valor
- Conta bancaria
- Categoria
- Dia previsto de ocorrencia
- Frequencia: mensal, semanal, quinzenal, anual
- Data inicial
- Data final opcional
- Status: ativa ou inativa

RF15 - O app deve gerar previsoes futuras com base nas movimentacoes automaticas ativas.

RF16 - O app deve permitir marcar uma movimentacao automatica prevista como efetivada.

RF17 - O app deve permitir ajustar o valor de uma ocorrencia especifica sem alterar toda a regra recorrente.

### 3.4 Despesas Parceladas No Boleto Ou Pix

RF18 - O usuario deve poder cadastrar despesas parceladas fora do cartao de credito.

Exemplos:

- Financiamento
- Emprestimo
- Compra parcelada no boleto
- Acordo ou renegociacao

RF19 - A despesa parcelada deve permitir:

- Descricao
- Valor total
- Numero de parcelas
- Valor de cada parcela
- Data da primeira parcela
- Frequencia das parcelas
- Conta bancaria de pagamento
- Categoria
- Credor opcional
- Observacoes opcionais

RF20 - O app deve gerar as parcelas futuras automaticamente.

RF21 - O usuario deve poder marcar parcelas como pagas.

RF22 - O usuario deve poder alterar uma parcela especifica.

RF23 - O app deve exibir parcelas vencidas, em aberto e pagas.

### 3.5 Cartoes De Credito

RF24 - O usuario deve poder cadastrar cartoes de credito vinculados a contas bancarias.

Campos sugeridos:

- Nome do cartao
- Bandeira
- Conta bancaria vinculada
- Limite total
- Dia de fechamento da fatura
- Dia de vencimento da fatura
- Status: ativo ou inativo

RF25 - O usuario deve poder editar cartoes de credito cadastrados.

RF26 - O usuario deve poder inativar cartoes sem apagar historico.

RF27 - O app deve calcular o total da fatura por mes.

RF28 - O app deve calcular limite usado e limite disponivel.

### 3.6 Parcelamentos No Cartao De Credito

RF29 - O usuario deve poder cadastrar compras parceladas no cartao de credito.

RF30 - A compra parcelada deve permitir:

- Descricao
- Valor total
- Numero de parcelas
- Valor de cada parcela
- Cartao de credito
- Categoria
- Data da compra
- Mes inicial da cobranca
- Estabelecimento opcional
- Observacoes opcionais

RF31 - O app deve gerar automaticamente as parcelas nas faturas futuras.

RF32 - O usuario deve poder editar uma compra parcelada.

RF33 - O usuario deve poder alterar uma parcela especifica quando necessario.

RF34 - O app deve exibir o impacto de parcelamentos em meses futuros.

### 3.7 Compras A Vista No Cartao De Credito

RF35 - O usuario deve poder cadastrar compras a vista no cartao de credito.

RF36 - A compra a vista deve permitir:

- Descricao
- Valor
- Cartao de credito
- Categoria
- Data da compra
- Mes da fatura
- Estabelecimento opcional
- Observacoes opcionais

RF37 - O app deve associar a compra a vista a fatura correta com base nas regras do cartao.

### 3.8 Assinaturas No Cartao De Credito

RF38 - O usuario deve poder cadastrar assinaturas recorrentes no cartao de credito.

Exemplos:

- Streaming
- Software
- Academia
- Plano de celular
- Servicos recorrentes

RF39 - A assinatura deve permitir:

- Descricao
- Valor
- Cartao de credito
- Categoria
- Dia de cobranca
- Data inicial
- Data final opcional
- Status: ativa ou inativa

RF40 - O app deve incluir assinaturas ativas nas previsoes de faturas futuras.

RF41 - O usuario deve poder encerrar uma assinatura sem apagar historico.

RF42 - O usuario deve poder ajustar uma cobranca especifica sem alterar toda a assinatura.

### 3.9 Categorias

RF43 - O usuario deve poder cadastrar categorias de receitas e despesas.

Exemplos:

- Moradia
- Alimentacao
- Transporte
- Saude
- Educacao
- Lazer
- Investimentos
- Salario
- Assinaturas
- Impostos

RF44 - O usuario deve poder editar categorias.

RF45 - O usuario deve poder definir se uma categoria e de entrada, saida ou ambas.

RF46 - O app deve usar categorias nos resumos e graficos.

### 3.10 Faturas De Cartao

RF47 - O app deve agrupar compras, parcelas e assinaturas por fatura mensal.

RF48 - O app deve exibir:

- Cartao
- Mes de referencia
- Data de fechamento
- Data de vencimento
- Total da fatura
- Itens da fatura
- Status: aberta, fechada, paga, vencida

RF49 - O usuario deve poder marcar uma fatura como paga.

RF50 - Ao pagar uma fatura, o app deve registrar uma saida na conta bancaria vinculada ao cartao.

RF51 - O usuario deve poder desfazer o pagamento de uma fatura.

### 3.11 Resumos Mensais

RF52 - O app deve exibir resumo mes a mes.

O resumo deve conter:

- Total de entradas
- Total de saidas em contas bancarias
- Total de gastos no cartao
- Total de despesas parceladas
- Saldo final previsto
- Saldo final realizado
- Despesas por categoria
- Receitas por categoria

RF53 - O app deve permitir selecionar um mes especifico.

RF54 - O app deve exibir graficos com nuxt-charts.

Graficos sugeridos:

- Entradas vs saidas por mes
- Despesas por categoria
- Evolucao do saldo
- Gastos por cartao
- Compromissos futuros por mes

### 3.12 Previsoes Futuras

RF55 - O usuario deve poder consultar uma previsao financeira para um mes futuro.

Exemplo:

- Consultar quanto havera de gastos no cartao daqui 3 meses.

RF56 - A previsao deve considerar:

- Movimentacoes automaticas ativas
- Despesas parceladas em aberto
- Parcelamentos no cartao
- Assinaturas no cartao
- Compras ja lancadas em faturas futuras
- Faturas de cartao previstas

RF57 - O app deve separar valores realizados e valores previstos.

RF58 - O app deve indicar o que compoe a previsao.

RF59 - O app deve permitir navegar entre meses anteriores, atual e futuros.

### 3.13 Autenticacao E Usuario

RF60 - O app deve possuir autenticacao de usuario.

RF61 - Cada usuario deve acessar apenas seus proprios dados.

RF62 - O usuario deve poder alterar dados basicos de perfil.

RF63 - Em uma primeira versao local, a autenticacao pode ser simplificada, mas a modelagem deve estar preparada para multiusuario.

## 4. Requisitos Nao Funcionais

### 4.1 Tecnologia

RNF01 - O frontend e o backend devem ser desenvolvidos com Nuxt.

RNF02 - A interface deve usar @nuxt/ui como base visual.

RNF03 - Os graficos devem ser construidos com nuxt-charts.

RNF04 - O acesso ao banco deve usar Drizzle ORM.

RNF05 - O ambiente de desenvolvimento deve usar SQLite.

RNF06 - O ambiente de producao deve usar PostgreSQL.

RNF07 - A camada de banco deve evitar SQL especifico de SQLite quando houver alternativa compativel com PostgreSQL.

### 4.2 Arquitetura

RNF08 - O projeto deve seguir uma organizacao MVC adaptada ao Nuxt.

Sugestao:

- Model: schemas Drizzle, repositories e regras de dominio.
- View: paginas e componentes Vue.
- Controller: server routes, actions e handlers da camada `server/api`.

RNF09 - A regra de negocio deve ficar fora dos componentes de interface sempre que possivel.

RNF10 - As consultas agregadas para dashboards devem ser isoladas em services ou repositories.

RNF11 - A geracao de parcelas, faturas e previsoes deve ser centralizada em services de dominio.

### 4.3 Usabilidade

RNF12 - A interface deve ser responsiva para desktop e mobile.

RNF13 - O app deve priorizar lancamentos rapidos.

RNF14 - Formularios devem possuir validacao clara.

RNF15 - Valores monetarios devem ser exibidos em formato brasileiro.

RNF16 - Datas devem ser exibidas em formato brasileiro.

RNF17 - O usuario deve conseguir diferenciar visualmente valores realizados, previstos, vencidos e pagos.

### 4.4 Seguranca

RNF18 - Dados financeiros devem ser protegidos por autenticacao.

RNF19 - As rotas de API devem validar permissao do usuario autenticado.

RNF20 - Entradas de usuario devem ser validadas no cliente e no servidor.

RNF21 - Valores monetarios devem ser armazenados em centavos para evitar problemas de ponto flutuante.

RNF22 - Dados sensiveis de ambiente devem ficar em variaveis de ambiente.

### 4.5 Performance

RNF23 - Resumos mensais devem carregar em tempo adequado mesmo com muitos lancamentos.

RNF24 - Consultas de dashboards devem usar indices nos campos de usuario, data, conta, cartao e categoria.

RNF25 - O app deve paginar ou filtrar listas longas de movimentacoes.

RNF26 - Previsoes futuras devem ser calculadas de forma eficiente, preferencialmente por intervalo de datas.

### 4.6 Manutenibilidade

RNF27 - O codigo deve ser organizado por dominio financeiro.

RNF28 - Schemas, validacoes e tipos devem ser reutilizaveis.

RNF29 - O projeto deve possuir migrations versionadas do Drizzle.

RNF30 - Testes devem cobrir regras importantes de recorrencia, fatura, parcelamento e previsao.

RNF31 - O projeto deve possuir padrao consistente de nomes e estrutura.

## 5. Estrutura Sugerida Do Banco De Dados

Observacao: valores monetarios devem ser armazenados como inteiros em centavos. Datas devem ser armazenadas como strings ISO (`YYYY-MM-DD`) ou timestamps, conforme decisao do projeto. Para compatibilidade entre SQLite e PostgreSQL, recomenda-se padronizar o armazenamento e encapsular diferencas no schema Drizzle.

### 5.1 users

Usuarios do sistema.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| name | text | Nome do usuario |
| email | text | Unico |
| password_hash | text | Hash da senha, se usar auth propria |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.2 bank_accounts

Contas bancarias do usuario.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| name | text | Nome amigavel |
| bank_name | text | Nome do banco |
| account_type | text | checking, savings, investment, wallet, other |
| initial_balance_cents | integer | Saldo inicial em centavos |
| currency | text | Exemplo: BRL |
| is_active | boolean | Conta ativa |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.3 categories

Categorias de entradas e saidas.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| name | text | Nome da categoria |
| type | text | income, expense, both |
| color | text | Cor opcional para graficos |
| icon | text | Icone opcional |
| is_active | boolean | Categoria ativa |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.4 bank_transactions

Movimentacoes realizadas ou previstas em contas bancarias.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| bank_account_id | text/uuid | FK para bank_accounts |
| category_id | text/uuid | FK para categories |
| description | text | Descricao |
| type | text | income ou expense |
| amount_cents | integer | Valor em centavos |
| transaction_date | date | Data da movimentacao |
| status | text | planned, completed, canceled |
| source_type | text | manual, recurring, installment, credit_card_payment |
| source_id | text/uuid | ID de origem opcional |
| notes | text | Observacoes |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.5 recurring_bank_transactions

Regras de movimentacoes automaticas em conta bancaria.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| bank_account_id | text/uuid | FK para bank_accounts |
| category_id | text/uuid | FK para categories |
| description | text | Descricao |
| type | text | income ou expense |
| amount_cents | integer | Valor padrao |
| frequency | text | weekly, biweekly, monthly, yearly |
| day_of_month | integer | Dia preferencial para recorrencia mensal |
| starts_on | date | Inicio |
| ends_on | date | Fim opcional |
| is_active | boolean | Recorrencia ativa |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.6 non_card_installments

Despesas parceladas pagas por boleto, pix ou debito em conta.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| bank_account_id | text/uuid | FK para bank_accounts |
| category_id | text/uuid | FK para categories |
| description | text | Descricao |
| creditor | text | Credor opcional |
| total_amount_cents | integer | Valor total |
| installment_count | integer | Numero de parcelas |
| first_due_date | date | Vencimento da primeira parcela |
| frequency | text | monthly, weekly, biweekly |
| notes | text | Observacoes |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.7 non_card_installment_payments

Parcelas individuais de despesas fora do cartao.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| installment_id | text/uuid | FK para non_card_installments |
| bank_transaction_id | text/uuid | FK opcional para bank_transactions |
| installment_number | integer | Numero da parcela |
| amount_cents | integer | Valor da parcela |
| due_date | date | Vencimento |
| paid_at | date | Data de pagamento opcional |
| status | text | open, paid, overdue, canceled |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.8 credit_cards

Cartoes de credito vinculados a contas bancarias.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| bank_account_id | text/uuid | FK para bank_accounts |
| name | text | Nome amigavel |
| brand | text | visa, mastercard, elo, amex, other |
| limit_cents | integer | Limite total |
| closing_day | integer | Dia de fechamento |
| due_day | integer | Dia de vencimento |
| is_active | boolean | Cartao ativo |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.9 credit_card_purchases

Compras no cartao, a vista ou parceladas.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| credit_card_id | text/uuid | FK para credit_cards |
| category_id | text/uuid | FK para categories |
| description | text | Descricao |
| merchant | text | Estabelecimento opcional |
| purchase_date | date | Data da compra |
| total_amount_cents | integer | Valor total |
| installment_count | integer | 1 para compra a vista |
| first_invoice_month | text | Mes inicial no formato YYYY-MM |
| notes | text | Observacoes |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.10 credit_card_purchase_installments

Parcelas individuais de compras no cartao.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| purchase_id | text/uuid | FK para credit_card_purchases |
| credit_card_id | text/uuid | FK para credit_cards |
| installment_number | integer | Numero da parcela |
| amount_cents | integer | Valor da parcela |
| invoice_month | text | Mes da fatura no formato YYYY-MM |
| status | text | planned, billed, canceled |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.11 credit_card_subscriptions

Assinaturas cobradas mensalmente no cartao de credito.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| credit_card_id | text/uuid | FK para credit_cards |
| category_id | text/uuid | FK para categories |
| description | text | Descricao |
| amount_cents | integer | Valor mensal |
| charge_day | integer | Dia de cobranca |
| starts_on | date | Inicio |
| ends_on | date | Fim opcional |
| is_active | boolean | Assinatura ativa |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.12 credit_card_subscription_charges

Ocorrencias mensais geradas por assinaturas.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| subscription_id | text/uuid | FK para credit_card_subscriptions |
| credit_card_id | text/uuid | FK para credit_cards |
| amount_cents | integer | Valor da ocorrencia |
| invoice_month | text | Mes da fatura no formato YYYY-MM |
| charge_date | date | Data prevista da cobranca |
| status | text | planned, billed, canceled |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.13 credit_card_invoices

Faturas mensais dos cartoes.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| credit_card_id | text/uuid | FK para credit_cards |
| invoice_month | text | Mes de referencia no formato YYYY-MM |
| closing_date | date | Data de fechamento |
| due_date | date | Data de vencimento |
| total_amount_cents | integer | Total calculado ou consolidado |
| status | text | open, closed, paid, overdue |
| paid_at | date | Data de pagamento opcional |
| payment_bank_transaction_id | text/uuid | FK para bank_transactions |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.14 credit_card_invoice_items

Itens consolidados de uma fatura.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| invoice_id | text/uuid | FK para credit_card_invoices |
| credit_card_id | text/uuid | FK para credit_cards |
| category_id | text/uuid | FK opcional para categories |
| description | text | Descricao do item |
| amount_cents | integer | Valor |
| source_type | text | purchase_installment, subscription_charge, adjustment |
| source_id | text/uuid | ID de origem |
| created_at | timestamp | Criacao |
| updated_at | timestamp | Atualizacao |

### 5.15 monthly_snapshots

Tabela opcional para cache de resumos mensais.

| Campo | Tipo | Observacao |
| --- | --- | --- |
| id | text/uuid | Chave primaria |
| user_id | text/uuid | FK para users |
| month | text | Mes no formato YYYY-MM |
| income_cents | integer | Total de entradas |
| bank_expenses_cents | integer | Total de saidas em conta |
| credit_card_expenses_cents | integer | Total de cartoes |
| projected_balance_cents | integer | Saldo previsto |
| realized_balance_cents | integer | Saldo realizado |
| generated_at | timestamp | Data de geracao |

## 6. Relacionamentos Principais

- Um usuario possui muitas contas bancarias.
- Um usuario possui muitas categorias.
- Uma conta bancaria possui muitas movimentacoes.
- Uma conta bancaria pode possuir muitos cartoes.
- Um cartao possui muitas compras.
- Uma compra no cartao pode possuir uma ou muitas parcelas.
- Um cartao possui muitas assinaturas.
- Uma assinatura gera muitas cobrancas mensais.
- Um cartao possui muitas faturas.
- Uma fatura possui muitos itens.
- Uma despesa parcelada fora do cartao gera muitas parcelas.
- O pagamento de uma fatura gera uma movimentacao bancaria de saida.

## 7. Indices Recomendados

Indices importantes:

- `users.email`
- `bank_accounts.user_id`
- `categories.user_id`
- `bank_transactions.user_id`
- `bank_transactions.bank_account_id`
- `bank_transactions.transaction_date`
- `bank_transactions.category_id`
- `recurring_bank_transactions.user_id`
- `non_card_installment_payments.user_id`
- `non_card_installment_payments.due_date`
- `credit_cards.user_id`
- `credit_card_purchases.user_id`
- `credit_card_purchase_installments.invoice_month`
- `credit_card_subscriptions.user_id`
- `credit_card_subscription_charges.invoice_month`
- `credit_card_invoices.user_id`
- `credit_card_invoices.credit_card_id`
- `credit_card_invoices.invoice_month`
- `credit_card_invoice_items.invoice_id`

## 8. Estrutura MVC Sugerida No Nuxt

Exemplo de organizacao de pastas:

```text
app/
  components/
    bank-accounts/
    credit-cards/
    transactions/
    dashboard/
  composables/
  layouts/
  pages/
    index.vue
    contas.vue
    cartoes.vue
    movimentacoes.vue
    recorrencias.vue
    parcelamentos.vue
    faturas.vue
    previsoes.vue
server/
  api/
    bank-accounts/
    credit-cards/
    transactions/
    recurring-transactions/
    non-card-installments/
    credit-card-purchases/
    credit-card-subscriptions/
    invoices/
    reports/
  database/
    schema/
    migrations/
    client.ts
  repositories/
    bank-account.repository.ts
    transaction.repository.ts
    credit-card.repository.ts
    invoice.repository.ts
    report.repository.ts
  services/
    balance.service.ts
    recurrence.service.ts
    installment.service.ts
    invoice.service.ts
    forecast.service.ts
    monthly-summary.service.ts
  validators/
    bank-account.validator.ts
    transaction.validator.ts
    credit-card.validator.ts
    installment.validator.ts
shared/
  types/
  utils/
```

### 8.1 Model

Responsavel por representar dados e regras de dominio.

Inclui:

- Schemas Drizzle
- Tipos compartilhados
- Repositories
- Services de dominio
- Validacoes de dados

Exemplos:

- `server/database/schema/credit-cards.ts`
- `server/repositories/invoice.repository.ts`
- `server/services/forecast.service.ts`

### 8.2 View

Responsavel pela interface.

Inclui:

- Paginas Nuxt
- Componentes Vue
- Componentes com @nuxt/ui
- Graficos com nuxt-charts

Exemplos:

- `app/pages/cartoes.vue`
- `app/components/dashboard/MonthlySummaryChart.vue`
- `app/components/credit-cards/CreditCardForm.vue`

### 8.3 Controller

Responsavel por receber requisicoes, validar entrada, chamar services e retornar respostas.

No Nuxt, os controllers podem ser representados pelas rotas em `server/api`.

Exemplos:

- `server/api/bank-accounts/index.get.ts`
- `server/api/bank-accounts/index.post.ts`
- `server/api/credit-card-purchases/index.post.ts`
- `server/api/reports/monthly-summary.get.ts`
- `server/api/reports/forecast.get.ts`

## 9. Services De Dominio Recomendados

### 9.1 balance.service.ts

Responsabilidades:

- Calcular saldo atual por conta.
- Calcular saldo total do usuario.
- Separar saldo realizado e previsto.

### 9.2 recurrence.service.ts

Responsabilidades:

- Gerar ocorrencias de movimentacoes automaticas.
- Calcular recorrencias por intervalo de datas.
- Ajustar ocorrencias especificas.

### 9.3 installment.service.ts

Responsabilidades:

- Gerar parcelas de despesas fora do cartao.
- Gerar parcelas de compras no cartao.
- Distribuir diferencas de centavos entre parcelas.
- Controlar status de parcelas.

### 9.4 invoice.service.ts

Responsabilidades:

- Determinar a fatura correta de uma compra.
- Gerar faturas mensais.
- Consolidar itens de fatura.
- Calcular total da fatura.
- Registrar pagamento de fatura.
- Desfazer pagamento de fatura.

### 9.5 forecast.service.ts

Responsabilidades:

- Calcular previsoes por mes.
- Considerar recorrencias, assinaturas e parcelamentos.
- Separar previsto e realizado.
- Explicar a composicao da previsao.

### 9.6 monthly-summary.service.ts

Responsabilidades:

- Calcular resumo mensal.
- Agrupar despesas por categoria.
- Agrupar receitas por categoria.
- Preparar dados para graficos.

## 10. Etapas Para Desenvolvimento Do MVC

### Etapa 1 - Setup Do Projeto

- Criar projeto Nuxt.
- Instalar @nuxt/ui.
- Instalar nuxt-charts.
- Instalar Drizzle ORM.
- Configurar SQLite para desenvolvimento.
- Configurar variaveis de ambiente.
- Criar configuracao inicial do Drizzle.

### Etapa 2 - Banco De Dados E Migrations

- Criar schemas Drizzle.
- Criar migrations iniciais.
- Configurar script para gerar migrations.
- Configurar script para aplicar migrations.
- Criar seed inicial de categorias.
- Validar compatibilidade futura com PostgreSQL.

### Etapa 3 - Base MVC

- Criar estrutura de `server/database`.
- Criar repositories base.
- Criar services base.
- Criar handlers em `server/api`.
- Criar padrao de resposta e tratamento de erros.
- Criar validadores de entrada.

### Etapa 4 - Contas Bancarias E Categorias

- Implementar CRUD de categorias.
- Implementar CRUD de contas bancarias.
- Criar telas com @nuxt/ui.
- Implementar listagem, criacao, edicao e inativacao.
- Calcular saldo inicial e saldo atual.

### Etapa 5 - Movimentacoes Avulsas

- Implementar cadastro de entradas e saidas.
- Implementar filtros por data, conta e categoria.
- Atualizar calculo de saldo.
- Criar tela de listagem de movimentacoes.
- Criar validacoes de valor, data e tipo.

### Etapa 6 - Cartoes De Credito

- Implementar CRUD de cartoes.
- Vincular cartoes a contas bancarias.
- Criar calculo de limite usado.
- Criar visualizacao de cartoes ativos.
- Preparar estrutura de faturas.

### Etapa 7 - Compras No Cartao

- Implementar compras a vista.
- Implementar compras parceladas.
- Gerar parcelas automaticamente.
- Determinar fatura correta com base em fechamento e vencimento.
- Exibir compras por cartao e por fatura.

### Etapa 8 - Faturas

- Gerar faturas mensais.
- Consolidar itens da fatura.
- Exibir fatura aberta, fechada, paga e vencida.
- Implementar pagamento de fatura.
- Ao pagar, criar movimentacao bancaria de saida.
- Permitir desfazer pagamento.

### Etapa 9 - Recorrencias E Assinaturas

- Implementar movimentacoes automaticas em conta.
- Implementar assinaturas no cartao.
- Gerar ocorrencias previstas.
- Permitir ajustar ocorrencias individuais.
- Permitir encerramento sem apagar historico.

### Etapa 10 - Despesas Parceladas Fora Do Cartao

- Implementar cadastro de parcelamentos boleto/pix.
- Gerar parcelas futuras.
- Controlar parcelas abertas, pagas e vencidas.
- Integrar parcelas ao resumo mensal.
- Integrar parcelas a previsoes futuras.

### Etapa 11 - Dashboard Mensal

- Criar tela inicial com resumo do mes.
- Exibir entradas, saidas, gastos no cartao e saldo.
- Criar graficos com nuxt-charts.
- Exibir despesas por categoria.
- Exibir lista de proximos vencimentos.

### Etapa 12 - Previsoes Futuras

- Criar tela de previsao.
- Permitir selecionar mes futuro.
- Calcular gastos previstos no cartao.
- Calcular saidas previstas em conta.
- Calcular entradas previstas.
- Mostrar composicao da previsao.
- Permitir navegar entre meses.

### Etapa 13 - Autenticacao

- Escolher solucao de autenticacao.
- Proteger rotas do app.
- Proteger rotas de API.
- Vincular dados ao usuario autenticado.
- Preparar multiusuario.

### Etapa 14 - Testes

- Testar geracao de parcelas.
- Testar calculo de faturas.
- Testar recorrencias mensais.
- Testar previsao de meses futuros.
- Testar pagamento e cancelamento de fatura.
- Testar agregacoes de dashboard.

### Etapa 15 - Producao

- Configurar PostgreSQL.
- Ajustar variaveis de ambiente.
- Rodar migrations em producao.
- Configurar build e deploy.
- Validar indices.
- Validar seguranca das rotas.

## 11. Regras De Negocio Importantes

### 11.1 Valores Monetarios

- Nunca armazenar dinheiro como `float`.
- Armazenar valores em centavos.
- Exibir valores formatados como BRL.
- Ao dividir parcelas, distribuir centavos restantes de forma previsivel.

Exemplo:

- Total: R$ 100,00
- Parcelas: 3
- Resultado: R$ 33,34, R$ 33,33, R$ 33,33

### 11.2 Fatura Do Cartao

Uma compra deve entrar na fatura correta conforme:

- Data da compra
- Dia de fechamento do cartao
- Mes de referencia da fatura

Regra inicial sugerida:

- Se a compra ocorre ate o dia de fechamento, entra na fatura do mes corrente.
- Se ocorre apos o fechamento, entra na fatura do mes seguinte.

Esta regra deve ser encapsulada em `invoice.service.ts`, pois pode variar conforme banco/cartao.

### 11.3 Previsao

A previsao deve ser calculada por mes e deve separar:

- Valores realizados
- Valores previstos
- Valores vencidos
- Valores cancelados

Itens cancelados nao devem entrar nos totais.

### 11.4 Pagamento De Fatura

Ao marcar fatura como paga:

- Criar movimentacao bancaria de saida.
- Vincular a movimentacao a fatura.
- Alterar status da fatura para paga.
- Registrar data de pagamento.

Ao desfazer pagamento:

- Cancelar ou remover a movimentacao bancaria gerada.
- Alterar status da fatura conforme data atual e vencimento.
- Limpar data de pagamento.

## 12. Sugestao De Primeira Versao

Para uma primeira entrega funcional, recomenda-se implementar nesta ordem:

1. Contas bancarias
2. Categorias
3. Movimentacoes avulsas
4. Cartoes de credito
5. Compras a vista no cartao
6. Compras parceladas no cartao
7. Faturas
8. Dashboard mensal simples
9. Movimentacoes automaticas
10. Assinaturas no cartao
11. Despesas parceladas boleto/pix
12. Previsao futura completa

## 13. Entregaveis Esperados

- Aplicacao Nuxt funcional.
- Interface com @nuxt/ui.
- Graficos com nuxt-charts.
- Banco local SQLite em desenvolvimento.
- Banco PostgreSQL em producao.
- Schemas e migrations com Drizzle ORM.
- CRUDs principais implementados.
- Dashboard mensal.
- Tela de previsao futura.
- Regras de fatura, recorrencia e parcelamento cobertas por testes.

