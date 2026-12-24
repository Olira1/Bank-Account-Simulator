import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, ArrowDownLeft, ArrowUpRight, ArrowLeftRight, Hash } from 'lucide-react';
import CustomerLayout from '../../components/layout/CustomerLayout';
import SummaryCard from '../../components/dashboard/SummaryCard';
import RecentTransactions from '../../components/dashboard/RecentTransactions';
import QuickActions from '../../components/dashboard/QuickActions';
import Card from '../../components/common/Card';
import { useAuth } from '../../hooks/useAuth';
import { getTransactionsByAccount } from '../../services/storageService';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function CustomerDashboard() {
  const { currentUser } = useAuth();

  // currentUser object reference changes after every refreshCurrentUser() call,
  // so this useMemo re-runs correctly after each banking operation.
  const transactions = useMemo(
    () => getTransactionsByAccount(currentUser?.accountNumber),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentUser]
  );

  const totalDeposits = useMemo(
    () => transactions.filter((t) => t.type === 'deposit').reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const totalWithdrawals = useMemo(
    () => transactions.filter((t) => t.type === 'withdrawal').reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const totalTransfers = useMemo(
    () =>
      transactions
        .filter((t) => t.type === 'transfer' && t.senderAccount === currentUser?.accountNumber)
        .reduce((s, t) => s + t.amount, 0),
    [transactions, currentUser]
  );

  const recent = transactions.slice(0, 5);

  return (
    <CustomerLayout>
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0F172A]">
          Good day, {currentUser?.fullName?.split(' ')[0]} 👋
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Here's your account overview for today, {formatDate(new Date().toISOString())}
        </p>
      </div>

      {/* Account balance banner */}
      <div className="bg-gradient-to-r from-[#142D4E] to-[#2563EB] rounded-2xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-white/60 text-xs mb-1 uppercase tracking-wide">Current Balance</p>
          <p className="text-white text-3xl font-extrabold">{formatCurrency(currentUser?.balance || 0)}</p>
          <div className="flex items-center gap-1.5 mt-2">
            <Hash className="w-3.5 h-3.5 text-white/50" />
            <span className="text-white/60 text-xs font-mono">{currentUser?.accountNumber}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-center">
            <p className="text-white/60 text-xs">Status</p>
            <p className="text-green-400 text-sm font-semibold capitalize">{currentUser?.status}</p>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-center">
            <p className="text-white/60 text-xs">Transactions</p>
            <p className="text-white text-sm font-semibold">{transactions.length}</p>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SummaryCard
          title="Balance"
          value={formatCurrency(currentUser?.balance || 0)}
          icon={<Wallet className="w-5 h-5" />}
          color="blue"
          subtitle="Available funds"
        />
        <SummaryCard
          title="Total Deposits"
          value={formatCurrency(totalDeposits)}
          icon={<ArrowDownLeft className="w-5 h-5" />}
          color="green"
          subtitle={`${transactions.filter((t) => t.type === 'deposit').length} deposits`}
        />
        <SummaryCard
          title="Total Withdrawals"
          value={formatCurrency(totalWithdrawals)}
          icon={<ArrowUpRight className="w-5 h-5" />}
          color="red"
          subtitle={`${transactions.filter((t) => t.type === 'withdrawal').length} withdrawals`}
        />
        <SummaryCard
          title="Transfers Sent"
          value={formatCurrency(totalTransfers)}
          icon={<ArrowLeftRight className="w-5 h-5" />}
          color="teal"
          subtitle={`${
            transactions.filter(
              (t) => t.type === 'transfer' && t.senderAccount === currentUser?.accountNumber
            ).length
          } transfers`}
        />
      </div>

      {/* Quick actions */}
      <Card className="mb-6">
        <h2 className="text-base font-semibold text-slate-800 mb-4">Quick Actions</h2>
        <QuickActions />
      </Card>

      {/* Recent transactions */}
      <Card>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-slate-800">Recent Transactions</h2>
          <Link to="/transactions" className="text-xs text-[#2563EB] font-medium hover:underline">
            View all
          </Link>
        </div>
        <RecentTransactions transactions={recent} currentAccountNumber={currentUser?.accountNumber} />
      </Card>
    </CustomerLayout>
  );
}
