import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight } from 'lucide-react';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';

const TYPE_META = {
  deposit:    { label: 'Deposit',    icon: <ArrowDownLeft className="w-4 h-4" />, color: 'deposit',    textColor: 'text-green-600' },
  withdrawal: { label: 'Withdrawal', icon: <ArrowUpRight className="w-4 h-4" />,  color: 'withdrawal', textColor: 'text-red-600'   },
  transfer:   { label: 'Transfer',   icon: <ArrowLeftRight className="w-4 h-4" />, color: 'transfer',  textColor: 'text-blue-600'  },
};

export default function RecentTransactions({ transactions = [], currentAccountNumber }) {
  if (transactions.length === 0) {
    return <EmptyState title="No transactions yet" description="Your recent activity will appear here." />;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="pb-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Type</th>
            <th className="pb-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Description</th>
            <th className="pb-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Amount</th>
            <th className="pb-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide hidden sm:table-cell">Date</th>
            <th className="pb-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {transactions.map((txn) => {
            const meta = TYPE_META[txn.type] || TYPE_META.transfer;
            const isIncoming =
              txn.type === 'deposit' ||
              (txn.type === 'transfer' && txn.receiverAccount === currentAccountNumber);
            const sign = isIncoming ? '+' : '-';
            const amtColor = isIncoming ? 'text-green-600' : 'text-red-600';

            return (
              <tr key={txn.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <span className={meta.textColor}>{meta.icon}</span>
                    <Badge variant={meta.color}>{meta.label}</Badge>
                  </div>
                </td>
                <td className="py-3 pr-4 text-slate-600 max-w-[160px] truncate">{txn.description}</td>
                <td className={`py-3 pr-4 text-right font-semibold ${amtColor}`}>
                  {sign}{formatCurrency(txn.amount)}
                </td>
                <td className="py-3 text-right text-slate-400 hidden sm:table-cell">{formatDateTime(txn.createdAt)}</td>
                <td className="py-3 text-right">
                  <Badge variant="completed">{txn.status}</Badge>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
