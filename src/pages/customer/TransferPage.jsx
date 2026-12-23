import { useState } from 'react';
import { ArrowLeftRight, Search, CheckCircle, AlertCircle } from 'lucide-react';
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
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [lastTxn, setLastTxn] = useState(null);
  const [recipientPreview, setRecipientPreview] = useState(null);
  const [recipientError, setRecipientError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setFieldErrors((p) => ({ ...p, [name]: '' }));
    setLastTxn(null);

    if (name === 'recipientAccount') {
      setRecipientPreview(null);
      setRecipientError('');
    }
  }

  function lookupRecipient() {
    if (!form.recipientAccount.trim()) {
      setRecipientError('Enter an account number to look up.');
      return;
    }
    if (form.recipientAccount.trim() === currentUser?.accountNumber) {
      setRecipientError('You cannot transfer to your own account.');
      setRecipientPreview(null);
      return;
    }
    const found = getCustomerByAccountNumber(form.recipientAccount.trim());
    if (!found) {
      setRecipientError('No account found with that number.');
      setRecipientPreview(null);
    } else if (found.status === 'inactive') {
      setRecipientError('That account is deactivated.');
      setRecipientPreview(null);
    } else {
      setRecipientPreview(found);
      setRecipientError('');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLastTxn(null);
    const errs = {};
    if (!form.recipientAccount.trim()) errs.recipientAccount = 'Recipient account is required.';
    if (!form.amount || isNaN(form.amount) || parseFloat(form.amount) <= 0) errs.amount = 'Enter a valid positive amount.';
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const result = handleTransfer(form.recipientAccount.trim(), parseFloat(form.amount), form.description);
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
        <p className="text-slate-500 text-sm mt-1">Send money to another account</p>
      </div>

      <div className="max-w-xl mx-auto flex flex-col gap-5">
        {/* Balance */}
        <div className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-xs uppercase tracking-wide mb-1">Available to Transfer</p>
            <p className="text-white text-2xl font-bold">{formatCurrency(currentUser?.balance || 0)}</p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
            <ArrowLeftRight className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Success */}
        {lastTxn && (
          <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-2xl p-4">
            <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-green-800">Transfer Successful</p>
              <p className="text-xs text-green-600 mt-0.5">
                {formatCurrency(lastTxn.amount)} sent · Remaining balance: {formatCurrency(lastTxn.balanceAfter)}
              </p>
              <p className="text-xs text-green-500 mt-0.5 font-mono">{lastTxn.id}</p>
            </div>
          </div>
        )}

        {/* Form */}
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
            {/* Recipient lookup */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">Recipient Account Number</label>
              <div className="flex gap-2">
                <input
                  name="recipientAccount"
                  type="text"
                  placeholder="e.g. 1000000002"
                  value={form.recipientAccount}
                  onChange={handleChange}
                  className={`flex-1 rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] ${fieldErrors.recipientAccount || recipientError ? 'border-red-400' : 'border-slate-300'}`}
                />
                <button
                  type="button"
                  onClick={lookupRecipient}
                  className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4 text-slate-600" />
                </button>
              </div>
              {(fieldErrors.recipientAccount || recipientError) && (
                <div className="flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-red-500" />
                  <p className="text-xs text-red-500">{fieldErrors.recipientAccount || recipientError}</p>
                </div>
              )}
              {/* Recipient preview */}
              {recipientPreview && (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-3 mt-1">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-sm">
                    {recipientPreview.fullName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-green-800">{recipientPreview.fullName}</p>
                    <p className="text-xs text-green-600">{recipientPreview.accountNumber}</p>
                  </div>
                  <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />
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
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">
                Description <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                name="description"
                type="text"
                placeholder="e.g. Rent payment"
                value={form.description}
                onChange={handleChange}
                maxLength={80}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
              />
            </div>

            <Button type="submit" fullWidth loading={loading} size="lg" variant="primary">
              <ArrowLeftRight className="w-4 h-4" />
              Send {form.amount && !isNaN(form.amount) && parseFloat(form.amount) > 0 ? formatCurrency(parseFloat(form.amount)) : 'Money'}
            </Button>
          </form>
        </Card>
      </div>
    </CustomerLayout>
  );
}
