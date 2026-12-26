/**
 * Dados locais para abrir o app sem Google e sem Apps Script.
 * Ativo no `npm run dev` enquanto não houver VITE_API_URL.
 */
export const isLocalPreview =
  import.meta.env.VITE_PREVIEW === 'true' && !import.meta.env.VITE_API_URL

function shiftDays(base: Date, days: number) {
  const date = new Date(base)
  date.setDate(date.getDate() + days)
  return date
}

function br(date: Date) {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}/${month}/${date.getFullYear()}`
}

function referenceMonth(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

function buildPreview() {
  const today = new Date()
  const overdue = shiftDays(today, -6)
  const soon = shiftDays(today, 3)
  const paidDay = shiftDays(today, -10)
  const year = today.getFullYear()

  const commitments = [
    {
      rowIndex: 2,
      description: 'Aluguel',
      category: 'Casa',
      type: 'Fixo',
      amount: 1800,
      dueDate: br(overdue),
      referenceMonth: referenceMonth(overdue),
    },
    {
      rowIndex: 3,
      description: 'Internet',
      category: 'Serviços',
      type: 'Fixo',
      amount: 120,
      dueDate: br(today),
      referenceMonth: referenceMonth(today),
    },
    {
      rowIndex: 4,
      description: 'Conta de luz',
      category: 'Casa',
      type: 'Variável',
      amount: 210,
      dueDate: br(soon),
      referenceMonth: referenceMonth(soon),
    },
    {
      rowIndex: 5,
      description: 'Academia',
      category: 'Saúde',
      type: 'Fixo',
      amount: 129,
      dueDate: br(paidDay),
      paymentDate: br(paidDay),
      referenceMonth: referenceMonth(paidDay),
    },
    {
      rowIndex: 6,
      description: 'Supermercado',
      category: 'Alimentação',
      type: 'Cartão',
      card: 'Itaú',
      amount: 640,
      installment: 1,
      totalInstallments: 1,
      dueDate: br(today),
      referenceMonth: referenceMonth(today),
    },
    {
      rowIndex: 7,
      description: 'Notebook',
      category: 'Casa',
      type: 'Cartão',
      card: 'Bradesco',
      amount: 350,
      installment: 4,
      totalInstallments: 10,
      dueDate: br(soon),
      referenceMonth: referenceMonth(soon),
    },
  ]

  const incomes = [
    {
      rowIndex: 2,
      description: 'Salário',
      amount: 6500,
      expectedDate: br(shiftDays(today, -12)),
      receivedDate: br(shiftDays(today, -12)),
      referenceMonth: referenceMonth(today),
    },
    {
      rowIndex: 3,
      description: 'Freelance',
      amount: 800,
      expectedDate: br(soon),
      receivedDate: null,
      referenceMonth: referenceMonth(today),
    },
  ]

  const expenses = [
    {
      rowIndex: 2,
      description: 'Feira',
      category: 'Alimentação',
      amount: 186.4,
      paymentDate: br(shiftDays(today, -2)),
    },
    {
      rowIndex: 3,
      description: 'Uber',
      category: 'Transporte',
      amount: 42.9,
      paymentDate: br(shiftDays(today, -1)),
    },
    {
      rowIndex: 4,
      description: 'Farmácia',
      category: 'Saúde',
      amount: 67.5,
      paymentDate: br(paidDay),
    },
  ]

  const summary = {
    totalIncomes: 7300,
    totalExpenses: 296.8,
    totalCommitments: 3249,
    totalReceivedAmount: 6500,
    totalPaidExpenses: 296.8,
    totalPaidCommitments: 129,
    totalReceivedInMonth: 6500,
    totalPaidExpensesInMonth: 296.8,
    totalPaidCommitmentsInMonth: 129,
    accumulatedBalanceFromPreviousMonth: 420,
    availableYears: [year - 1, year],
  }

  const balances = [900, 1400, 800, 1100, 600, 1500, 400, 980, 1200, 700, 1750, 900]
  const labels = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ']

  const dashboard = {
    monthlyBalance: labels.map((month, index) => ({
      month,
      balance: balances[index],
    })),
    topCategories: [
      { category: 'Casa', total: 2360 },
      { category: 'Alimentação', total: 826.4 },
      { category: 'Saúde', total: 196.5 },
      { category: 'Transporte', total: 42.9 },
      { category: 'Serviços', total: 120 },
    ],
    cardsSummary: [
      {
        cardName: 'Bradesco',
        image: 'bradesco',
        totalLimit: 8000,
        availableLimit: 5200,
        usedPercentage: 35,
        statementTotal: 2800,
      },
      {
        cardName: 'Itaú',
        image: 'itau',
        totalLimit: 5000,
        availableLimit: 3100,
        usedPercentage: 38,
        statementTotal: 1900,
      },
      {
        cardName: 'Mercado Pago',
        image: 'mercadopago',
        totalLimit: 2000,
        availableLimit: 1640,
        usedPercentage: 18,
        statementTotal: 360,
      },
    ],
  }

  return { commitments, incomes, expenses, summary, dashboard }
}

const data = buildPreview()

export function previewGet(params: Record<string, string | number>) {
  switch (params.action ?? params.acao) {
    case 'verifyEmailAuthorization':
      return true
    case 'getFullSummary':
      return data.summary
    case 'listExpenses':
      return data.expenses
    case 'listIncomes':
      return data.incomes
    case 'listCommitments':
      return data.commitments
    case 'listDashboardData':
      return data.dashboard
    case 'fetchAllData':
      return {
        commitments: data.commitments,
        incomes: data.incomes,
        expenses: data.expenses,
      }
    default:
      return []
  }
}

export function previewPost(body: Record<string, unknown>) {
  if (body.action === 'askGeminiAdvisor') {
    return {
      success: true,
      answer: 'Neste modo local não há modelo ligado. Com a planilha conectada, a resposta usa os números do mês.',
    }
  }

  if (body.action === 'createExpense') {
    return {
      rowIndex: 99,
      description: body.description,
      category: body.category,
      amount: body.amount,
      paymentDate: '01/01/2026',
    }
  }

  if (body.action === 'updateExpense' || body.action === 'deleteExpense') {
    return {
      rowIndex: body.rowIndex,
      description: 'Atualizado',
      category: 'Casa',
      amount: body.amount ?? 0,
      paymentDate: '01/01/2026',
    }
  }

  return []
}
