import { useState } from 'react';
import { ArrowUpRight, Wallet, CheckCircle } from 'lucide-react';
import CustomerLayout from '../../components/layout/CustomerLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAuth } from '../../hooks/useAuth';
import { useBank } from '../../hooks/useBank';
import { formatCurrency } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

const QUICK_AMOUNTS = [200, 500, 1000, 2000, 5000, 10000];

export default function WithdrawPage() {
  const { currentUser } = useAuth();
  const { handleWithdraw } = useBank();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastTxn, setLastTxn] = useState(null);

  function handleQuick(val) {
    setAmount(String(val));
    setError('');
    setLastTxn(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLastTxn(null);
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const result = handleWithdraw(parseFloat(amount));
    setLoading(false);
    if (!result.success) {
      setError(result.error);
      showToast(result.error, 'error');
      return;
    }
    setLastTxn(result.transaction);
    setAmount('');
    showToast(`Withdrawn ${formatCurrency(result.transaction.amount)} successfully!`, 'success');
  }

  const parsedAmt = parseFloat(amount);
  const insufficient = !isNaN(parsedAmt) && parsedAmt > 0 && parsedAmt > (currentUser?.balance || 0);

  return (
    <CustomerLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0F172A]">Withdraw Money</h1>
        <p className="text-slate-500 text-sm mt-1">Withdraw cash from your account</p>
      </div>

      <div className="max-w-xl mx-auto flex flex-col gap-5">
        {/* Balance card */}
        <div className="bg-gradient-to-r from-red-700 to-red-500 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-xs uppercase tracking-wide mb-1">Available Balance</p>
            <p className="text-white text-2xl font-bold">{formatCurrency(currentUser?.balance || 0)}</p>
            <p className="text-white/50 text-xs mt-1">Maximum withdrawal amount</p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
            <Wallet className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Success banner */}
        {lastTxn && (
          <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-2xl p-4">
            <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-green-800">Withdrawal Successful</p>
              <p className="text-xs text-green-600 mt-0.5">
                {formatCurrency(lastTxn.amount)} withdrawn · Remaining balance: {formatCurrency(lastTxn.balanceAfter)}
              </p>
              <p className="text-xs text-green-500 mt-0.5 font-mono">{lastTxn.id}</p>
            </div>
          </div>
        )}

        {/* Insufficient funds warning */}
        {insufficient && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl p-3">
            <ArrowUpRight className="w-4 h-4 text-red-500 shrink-0" />
            <p className="text-sm text-red-700">Amount exceeds your available balance.</p>
          </div>
        )}

        {/* Form */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Make a Withdrawal</p>
              <p className="text-xs text-slate-500">Enter the amount you want to withdraw</p>
            </div>
          </div>

          {/* Quick amounts */}
          <div className="mb-5">
            <p className="text-xs font-medium text-slate-500 mb-2">Quick Amounts</p>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_AMOUNTS.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => handleQuick(v)}
                  disabled={v > (currentUser?.balance || 0)}
                  className={`py-2 rounded-xl text-sm font-medium border transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    amount === String(v)
                      ? 'bg-red-600 text-white border-red-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-red-400 hover:text-red-600'
                  }`}
                >
                  {formatCurrency(v)}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Withdrawal Amount (ETB)"
              type="number"
              min="1"
              step="0.01"
              placeholder="e.g. 500"
              value={amount}
              onChange={(e) => { setAmount(e.target.value); setError(''); setLastTxn(null); }}
              error={error}
            />
            <Button type="submit" fullWidth loading={loading} size="lg" variant="danger" disabled={insufficient}>
              <ArrowUpRight className="w-4 h-4" />
              Withdraw {amount && !isNaN(amount) && parseFloat(amount) > 0 ? formatCurrency(parseFloat(amount)) : 'Funds'}
            </Button>
          </form>
        </Card>
      </div>
    </CustomerLayout>
  );
}
