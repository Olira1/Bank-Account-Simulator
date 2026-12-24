import { useState } from 'react';
import { ArrowLeftRight, Search, CheckCircle, AlertCircle, Wallet } from 'lucide-react';
import CustomerLayout from '../../components/layout/CustomerLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAuth } from '../../hooks/useAuth';
import { useBank } from '../../hooks/useBank';
import { getCustomerByAccountNumber } from '../../services/storageService';
import { formatCurrency } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

export default function TransferPage() {
  const { currentUser } = useAuth();
  const { handleTransfer } = useBank();

  const [form, setForm] = useState({ recipientAccount: '', amount: '', description: '' });
  const [fieldErrors, setFieldErrors]       = useState({});
  const [loading, setLoading]               = useState(false);
  const [lastTxn, setLastTxn]               = useState(null);
  const [recipientPreview, setRecipientPreview] = useState(null);
  const [recipientError, setRecipientError]     = useState('');

  const balance    = currentUser?.balance || 0;
  const parsedAmt  = parseFloat(form.amount);
  const amountValid = form.amount.trim() !== '' && !isNaN(parsedAmt) && parsedAmt > 0;
  const insufficient = amountValid && parsedAmt > balance;

  function handleChange(e) {
    const { name, value } = e.target;
    const sanitised = name === 'amount' ? value.replace(/-/g, '') : value;
    setForm((p) => ({ ...p, [name]: sanitised }));
    setFieldErrors((p) => ({ ...p, [name]: '' }));
    setLastTxn(null);
    if (name === 'recipientAccount') {
      setRecipientPreview(null);
      setRecipientError('');
    }
  }

  function lookupRecipient() {
    const acc = form.recipientAccount.trim();
    if (!acc) { setRecipientError('Enter an account number to look up.'); return; }
    if (acc === currentUser?.accountNumber) {
      setRecipientError('You cannot transfer to your own account.');
      setRecipientPreview(null);
      return;
    }
    const found = getCustomerByAccountNumber(acc);
    if (!found) {
      setRecipientError('No account found with that number.');
      setRecipientPreview(null);
    } else if (found.status === 'inactive') {
      setRecipientError('That account is currently deactivated.');
      setRecipientPreview(null);
    } else {
      setRecipientPreview(found);
      setRecipientError('');
    }
  }

  // Also look up when Enter is pressed in the account field
  function handleAccountKeyDown(e) {
    if (e.key === 'Enter') { e.preventDefault(); lookupRecipient(); }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLastTxn(null);
    const errs = {};

    if (!form.recipientAccount.trim())
      errs.recipientAccount = 'Recipient account number is required.';
    if (!amountValid)
      errs.amount = 'Please enter a valid positive amount.';
    else if (parsedAmt < 1)
      errs.amount = 'Minimum transfer amount is ETB 1.00.';
    else if (insufficient)
      errs.amount = `Insufficient funds. Your balance is ${formatCurrency(balance)}.`;

    if (Object.keys(errs).length) { setFieldErrors(errs); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const result = handleTransfer(form.recipientAccount.trim(), parsedAmt, form.description);
    setLoading(false);

    if (!result.success) {
      setFieldErrors({ amount: result.error });
      showToast(result.error, 'error');
      return;
    }
    setLastTxn(result.senderTxn);
    setForm({ recipientAccount: '', amount: '', description: '' });
    setRecipientPreview(null);
    showToast(`Transferred ${formatCurrency(result.senderTxn.amount)} successfully!`, 'success');
  }

  return (
    <CustomerLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0F172A]">Transfer Money</h1>
        <p className="text-slate-500 text-sm mt-1">Send money to any registered account</p>
      </div>

      <div className="max-w-xl mx-auto flex flex-col gap-5">
        {/* Balance banner */}
        <div className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-xs uppercase tracking-wide mb-1">Available to Transfer</p>
            <p className="text-white text-2xl font-bold">{formatCurrency(balance)}</p>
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
              <p className="text-sm font-semibold text-green-800">Transfer Successful!</p>
              <p className="text-xs text-green-600 mt-0.5">
                {formatCurrency(lastTxn.amount)} sent · Remaining:{' '}
                <span className="font-bold">{formatCurrency(lastTxn.balanceAfter)}</span>
              </p>
              <p className="text-xs text-green-500 mt-1 font-mono">Ref: {lastTxn.id}</p>
            </div>
          </div>
        )}

        {/* Deactivated warning */}
        {currentUser?.status === 'inactive' && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <p className="text-sm text-red-700">Your account is deactivated. Contact support.</p>
          </div>
        )}

        {/* Form card */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <ArrowLeftRight className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Send Money</p>
              <p className="text-xs text-slate-500">Fill in the recipient details below</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Recipient account lookup */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">
                Recipient Account Number
              </label>
              <div className="flex gap-2">
                <input
                  name="recipientAccount"
                  type="text"
                  placeholder="e.g. 1000000002"
                  value={form.recipientAccount}
                  onChange={handleChange}
                  onKeyDown={handleAccountKeyDown}
                  className={`flex-1 rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-800
                    placeholder:text-slate-400 outline-none transition-all
                    focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]
                    ${fieldErrors.recipientAccount || recipientError ? 'border-red-400' : 'border-slate-300'}`}
                />
                <button
                  type="button"
                  onClick={lookupRecipient}
                  title="Look up account"
                  className="px-3 py-2.5 bg-slate-100 hover:bg-blue-50 hover:text-[#2563EB] rounded-xl transition-colors cursor-pointer border border-slate-200 hover:border-[#2563EB]"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>

              {(fieldErrors.recipientAccount || recipientError) && (
                <div className="flex items-center gap-1.5 mt-0.5">
                  <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <p className="text-xs text-red-500">
                    {fieldErrors.recipientAccount || recipientError}
                  </p>
                </div>
              )}

              {/* Verified recipient preview */}
              {recipientPreview && (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-3 mt-1">
                  <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-sm shrink-0">
                    {recipientPreview.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-green-800 truncate">
                      {recipientPreview.fullName}
                    </p>
                    <p className="text-xs text-green-600 font-mono">
                      {recipientPreview.accountNumber}
                    </p>
                  </div>
                  <CheckCircle className="w-4 h-4 text-green-500 ml-auto shrink-0" />
                </div>
              )}
            </div>

            <Input
              label="Amount (ETB)"
              name="amount"
              type="number"
              min="1"
              step="0.01"
              placeholder="e.g. 500"
              value={form.amount}
              onChange={handleChange}
              error={fieldErrors.amount}
              hint={
                amountValid && !insufficient
                  ? `Remaining after transfer: ${formatCurrency(balance - parsedAmt)}`
                  : undefined
              }
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">
                Description{' '}
                <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                name="description"
                type="text"
                placeholder="e.g. Rent payment, loan repayment…"
                value={form.description}
                onChange={handleChange}
                maxLength={80}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5
                  text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all
                  focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
              />
              <p className="text-xs text-slate-400 text-right">
                {form.description.length}/80
              </p>
            </div>

            <Button
              type="submit"
              fullWidth
              loading={loading}
              size="lg"
              variant="primary"
              disabled={insufficient || currentUser?.status === 'inactive'}
            >
              <ArrowLeftRight className="w-4 h-4" />
              {amountValid && !insufficient
                ? `Send ${formatCurrency(parsedAmt)}`
                : 'Send Money'}
            </Button>
          </form>
        </Card>
      </div>
    </CustomerLayout>
  );
}
