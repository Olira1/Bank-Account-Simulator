import { useState } from 'react';
import { ArrowDownLeft, Wallet, CheckCircle, AlertCircle } from 'lucide-react';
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

  const [amount, setAmount]   = useState('');
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [lastTxn, setLastTxn] = useState(null);

  const parsedAmt = parseFloat(amount);
  const amountValid = amount.trim() !== '' && !isNaN(parsedAmt) && parsedAmt > 0;

  function handleQuick(val) {
    setAmount(String(val));
    setError('');
    setLastTxn(null);
  }

  function handleAmountChange(e) {
    // Prevent negative sign
    const val = e.target.value.replace(/-/g, '');
    setAmount(val);
    setError('');
    setLastTxn(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLastTxn(null);

    if (!amountValid) {
      setError('Please enter a valid positive amount greater than 0.');
      return;
    }
    if (parsedAmt < 1) {
      setError('Minimum deposit amount is ETB 1.00.');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const result = handleDeposit(parsedAmt);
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
        <p className="text-slate-500 text-sm mt-1">Add funds to your account instantly</p>
      </div>

      <div className="max-w-xl mx-auto flex flex-col gap-5">
        {/* Balance banner */}
        <div className="bg-gradient-to-r from-[#142D4E] to-[#2563EB] rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-xs uppercase tracking-wide mb-1">Available Balance</p>
            <p className="text-white text-2xl font-bold">{formatCurrency(currentUser?.balance || 0)}</p>
            <p className="text-white/40 text-xs mt-1 font-mono">{currentUser?.accountNumber}</p>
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
              <p className="text-sm font-semibold text-green-800">Deposit Successful!</p>
              <p className="text-xs text-green-600 mt-0.5">
                {formatCurrency(lastTxn.amount)} added · New balance:{' '}
                <span className="font-bold">{formatCurrency(lastTxn.balanceAfter)}</span>
              </p>
              <p className="text-xs text-green-500 mt-1 font-mono">Ref: {lastTxn.id}</p>
            </div>
          </div>
        )}

        {/* Deactivated warning */}
        {currentUser?.status === 'inactive' && (
          <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl p-4">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">
              Your account is deactivated. Contact support to restore access.
            </p>
          </div>
        )}

        {/* Form card */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <ArrowDownLeft className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Make a Deposit</p>
              <p className="text-xs text-slate-500">Minimum: ETB 1.00</p>
            </div>
          </div>

          {/* Quick amounts */}
          <div className="mb-5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Quick Amounts
            </p>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_AMOUNTS.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => handleQuick(v)}
                  className={`py-2.5 rounded-xl text-sm font-medium border transition-all duration-150 cursor-pointer ${
                    amount === String(v)
                      ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-blue-50'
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
              placeholder="e.g. 1,000"
              value={amount}
              onChange={handleAmountChange}
              error={error}
            />

            <Button
              type="submit"
              fullWidth
              loading={loading}
              size="lg"
              variant="success"
              disabled={currentUser?.status === 'inactive'}
            >
              <ArrowDownLeft className="w-4 h-4" />
              {amountValid
                ? `Deposit ${formatCurrency(parsedAmt)}`
                : 'Deposit Funds'}
            </Button>
          </form>
        </Card>
      </div>
    </CustomerLayout>
  );
}
