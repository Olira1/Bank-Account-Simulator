import { useState } from 'react';
import { ArrowDownLeft, Wallet, CheckCircle } from 'lucide-react';
import CustomerLayout from '../../components/layout/CustomerLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAuth } from '../../hooks/useAuth';
import { useBank } from '../../hooks/useBank';
import { formatCurrency } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

const QUICK_AMOUNTS = [500, 1000, 2000, 5000, 10000, 20000];

export default function DepositPage() {
  const { currentUser } = useAuth();
  const { handleDeposit } = useBank();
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
    const result = handleDeposit(parseFloat(amount));
    setLoading(false);
    if (!result.success) {
      setError(result.error);
      showToast(result.error, 'error');
      return;
    }
    setLastTxn(result.transaction);
    setAmount('');
    showToast(`Deposited ${formatCurrency(result.transaction.amount)} successfully!`, 'success');
  }

  return (
    <CustomerLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0F172A]">Deposit Money</h1>
        <p className="text-slate-500 text-sm mt-1">Add funds to your account</p>
      </div>

      <div className="max-w-xl mx-auto flex flex-col gap-5">
        {/* Balance card */}
        <div className="bg-gradient-to-r from-[#142D4E] to-[#2563EB] rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-xs uppercase tracking-wide mb-1">Available Balance</p>
            <p className="text-white text-2xl font-bold">{formatCurrency(currentUser?.balance || 0)}</p>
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
              <p className="text-sm font-semibold text-green-800">Deposit Successful</p>
              <p className="text-xs text-green-600 mt-0.5">
                {formatCurrency(lastTxn.amount)} deposited · New balance: {formatCurrency(lastTxn.balanceAfter)}
              </p>
              <p className="text-xs text-green-500 mt-0.5 font-mono">{lastTxn.id}</p>
            </div>
          </div>
        )}

        {/* Form */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <ArrowDownLeft className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Make a Deposit</p>
              <p className="text-xs text-slate-500">Enter the amount you want to deposit</p>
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
                  className={`py-2 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
                    amount === String(v)
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB]'
                  }`}
                >
                  {formatCurrency(v)}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Deposit Amount (ETB)"
              type="number"
              min="1"
              step="0.01"
              placeholder="e.g. 1000"
              value={amount}
              onChange={(e) => { setAmount(e.target.value); setError(''); setLastTxn(null); }}
              error={error}
            />
            <Button type="submit" fullWidth loading={loading} size="lg" variant="success">
              <ArrowDownLeft className="w-4 h-4" />
              Deposit {amount && !isNaN(amount) && parseFloat(amount) > 0 ? formatCurrency(parseFloat(amount)) : 'Funds'}
            </Button>
          </form>
        </Card>
      </div>
    </CustomerLayout>
  );
}
