import { useState, useEffect } from 'react';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { Summary } from './components/Summary';
import { Card } from './components/ui/card';
import supabase from './supabase.js';

export interface Transaction {
  // id: string;
  // type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string;
}

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(async ()=>{
    const { data, error } = await supabase
        .from('income')
        .select('*');

    console.log(data);
    setTransactions(data);
  } , []);


  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    };

    try {
      const { data, error } = await supabase
        .from('income')
        .insert({
          // type: newTransaction.type,
          // amount: newTransaction.amount,
          description: newTransaction.description,
          date: newTransaction.date
        })
        .select();

      if (error) {
        console.error('Error inserting transaction:', error);
        return;
      }


    

      setTransactions([data[0], ...transactions]);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-slate-900">Cash Manager</h1>
          <p className="text-slate-600">Track your income and expenses</p>
        </div>

        <Summary
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          balance={balance}
        />

        <Card className="p-6">
          <h2 className="text-slate-900 mb-4">Add Transaction</h2>
          <TransactionForm onSubmit={addTransaction} />
        </Card>

        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
        />
      </div>
    </div>
  );
}
