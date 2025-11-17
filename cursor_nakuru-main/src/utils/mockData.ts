export interface Expense {
  id: number;
  name: string;
  quantity: number;
  cost: number;
  date: string;
}
export interface Worker {
  id: number;
  name: string;
  role: string;
  amount: number;
  phone: string;
}
export interface Transaction {
  id: number;
  buyerName: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
}
export const mockExpenses: Expense[] = [{
  id: 1,
  name: 'Seeds',
  quantity: 5,
  cost: 150,
  date: '2023-10-01'
}, {
  id: 2,
  name: 'Fertilizer',
  quantity: 3,
  cost: 300,
  date: '2023-10-05'
}, {
  id: 3,
  name: 'Pesticides',
  quantity: 2,
  cost: 200,
  date: '2023-10-10'
}, {
  id: 4,
  name: 'Equipment Rental',
  quantity: 1,
  cost: 500,
  date: '2023-10-15'
}];
export const mockWorkers: Worker[] = [{
  id: 1,
  name: 'David Mutua',
  role: 'Field Worker',
  amount: 150,
  phone: '+254712345678'
}, {
  id: 2,
  name: 'Sarah Kamau',
  role: 'Supervisor',
  amount: 300,
  phone: '+254723456789'
}, {
  id: 3,
  name: 'John Odhiambo',
  role: 'Field Worker',
  amount: 150,
  phone: '+254734567890'
}, {
  id: 4,
  name: 'Mary Wanjiku',
  role: 'Field Worker',
  amount: 150,
  phone: '+254745678901'
}];
export const mockTransactions: Transaction[] = [{
  id: 1,
  buyerName: 'Local Market',
  amount: 1200,
  date: '2023-10-18',
  status: 'completed'
}, {
  id: 2,
  buyerName: 'Export Company',
  amount: 3500,
  date: '2023-10-20',
  status: 'completed'
}, {
  id: 3,
  buyerName: 'Restaurant Chain',
  amount: 800,
  date: '2023-10-22',
  status: 'pending'
}];
// Helper function to calculate totals
export const calculateTotals = () => {
  const totalIncome = mockTransactions.filter(t => t.status === 'completed').reduce((sum, transaction) => sum + transaction.amount, 0);
  const totalExpenses = mockExpenses.reduce((sum, expense) => sum + expense.cost, 0);
  const workersPayment = mockWorkers.reduce((sum, worker) => sum + worker.amount, 0);
  // AI predicted profit (simple calculation for demo)
  const predictedProfit = totalIncome - totalExpenses - workersPayment;
  return {
    totalIncome,
    totalExpenses,
    workersPayment,
    predictedProfit
  };
};