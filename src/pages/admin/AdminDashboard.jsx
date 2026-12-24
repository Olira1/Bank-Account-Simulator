import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowDownLeft, ArrowUpRight, Wallet, TrendingUp, RefreshCw } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import SummaryCard from '../../components/dashboard/SummaryCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { getCustomers, getTransactions } from '../../services/storageService';
import { resetDemoData } from '../../services/seedData';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

export default function AdminDashboard() {
  // Use state so the component re-renders if resetDemoData is called
  const [customers, setCustomers] = useState(() => getCustomers());
  const [transactions, setTransactions] = useState(() => getTransactions());

  const totalDeposits = useMemo(
    () => transactions.filter((t) => t.type === 'deposit').reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const totalWithdrawals = useMemo(
    () => transactions.filter((t) => t.type === 'withdrawal').reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const totalBalance = useMemo(
    () => customers.reduce((s, c) => s + c.balance, 0),
    [customers]
  );

  // Build a quick lookup map: accountNumber → fullName
  const nameMap = useMemo(() => {
    const m = {};
    customers.forEach((c) => { m[c.accountNumber] = c.fullName; });
    return m;
  }, [customers]);

  const recent = transactions.slice(0, 10);

  function handleReset() {
    if (window.confirm('Reset all demo data? This will clear all accounts and transactions.')) {
      resetDemoData();
      setCustomers(getCustomers());
      setTransactions(getTransactions());
      showToast('Demo data has been reset successfully.', 'success');
    }
  }

  return (
    <AdminLayout>
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Admin Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">System overview and monitoring</p>
        </div>
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:border-red-300 hover:text-red-600 hover:bg-red-50 text-sm font-medium transition-all cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Reset Demo Data
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SummaryCard
          title="Total Customers"
          value={customers.length}
          icon={<Users className="w-5 h-5" />}
          color="blue"
          subtitle={`${customers.filter((c) => c.status === 'active').length} active`}
        />
        <SummaryCard
          title="Total Deposits"
          value={formatCurrency(totalDeposits)}
          icon={<ArrowDownLeft className="w-5 h-5" />}
          color="green"
          subtitle={`${transactions.filter((t) => t.type === 'deposit').length} transactions`}
        />
        <SummaryCard
          title="Total Withdrawals"
          value={formatCurrency(totalWithdrawals)}
          icon={<ArrowUpRight className="w-5 h-5" />}
          color="red"
          subtitle={`${transactions.filter((t) => t.type === 'withdrawal').length} transactions`}
        />
        <SummaryCard
          title="Total Funds Held"
          value={formatCurrency(totalBalance)}
          icon={<Wallet className="w-5 h-5" />}
          color="teal"
          subtitle="Across all accounts"
        />
      </div>

      {/* Quick stat row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-slate-100 p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-[#2563EB]">{transactions.length}</p>
          <p className="text-xs text-slate-500 mt-1">Total Transactions</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-green-600">
            {customers.filter((c) => c.status === 'active').length}
          </p>
          <p className="text-xs text-slate-500 mt-1">Active Accounts</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-red-500">
            {customers.filter((c) => c.status === 'inactive').length}
          </p>
          <p className="text-xs text-slate-500 mt-1">Deactivated Accounts</p>
        </div>
      </div>

      {/* Recent transactions table */}
      <Card padding={false}>
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#2563EB]" />
            <h2 className="font-semibold text-slate-800">Recent Transactions</h2>
          </div>
          <Link to="/admin/transactions" className="text-xs text-[#2563EB] font-medium hover:underline">
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm">No transactions yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  {['Customer', 'Account', 'Type', 'Amount', 'Description', 'Date'].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recent.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 text-slate-700 font-medium">
                      {nameMap[txn.senderAccount] || '—'}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">
                      {txn.senderAccount}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={txn.type}>{txn.type}</Badge>
                    </td>
                    <td
                      className={`px-4 py-3 font-semibold whitespace-nowrap ${
                        txn.type === 'deposit' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {formatCurrency(txn.amount)}
                    </td>
                    <td className="px-4 py-3 text-slate-500 max-w-[180px]">
                      <span className="line-clamp-1">{txn.description}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">
                      {formatDateTime(txn.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </AdminLayout>
  );
}
