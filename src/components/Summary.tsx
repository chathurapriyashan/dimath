import { Card } from './ui/card';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface SummaryProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export function Summary({ totalIncome, totalExpense, balance }: SummaryProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-700 mb-1">Total Income</p>
            <p className="text-green-900">{formatCurrency(totalIncome)}</p>
          </div>
          <div className="p-3 bg-green-100 rounded-full">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-red-50 to-rose-50 border-red-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-red-700 mb-1">Total Expenses</p>
            <p className="text-red-900">{formatCurrency(totalExpense)}</p>
          </div>
          <div className="p-3 bg-red-100 rounded-full">
            <TrendingDown className="w-6 h-6 text-red-600" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-700 mb-1">Balance</p>
            <p className={balance >= 0 ? 'text-blue-900' : 'text-red-900'}>
              {formatCurrency(balance)}
            </p>
          </div>
          <div className="p-3 bg-blue-100 rounded-full">
            <Wallet className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </Card>
    </div>
  );
}
