import { useState, useMemo } from 'react';
import { Search, Eye, ToggleLeft, ToggleRight, Users } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { getCustomers } from '../../services/storageService';
import { toggleCustomerStatus } from '../../services/accountService';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

export default function CustomersPage() {
  const [customers, setCustomers] = useState(() => getCustomers());
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = useMemo(() => {
    let list = [...customers];
    if (filterStatus !== 'all') list = list.filter((c) => c.status === filterStatus);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.fullName.toLowerCase().includes(q) ||
          c.accountNumber.includes(q) ||
          c.email.toLowerCase().includes(q)
      );
    }
    return list;
  }, [customers, search, filterStatus]);

  function handleToggle(customer) {
    const result = toggleCustomerStatus(customer.id);
    if (result.success) {
      const updated = getCustomers();
      setCustomers(updated);
      // Keep modal in sync with the freshly toggled customer
      if (selected?.id === customer.id) {
        const fresh = updated.find((c) => c.id === customer.id);
        setSelected(fresh || null);
      }
      showToast(
        `Account ${result.customer.status === 'active' ? 'activated' : 'deactivated'} successfully.`,
        result.customer.status === 'active' ? 'success' : 'warning'
      );
    }
  }

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0F172A]">Customer Management</h1>
        <p className="text-slate-500 text-sm mt-1">{customers.length} registered customers</p>
      </div>

      <Card padding={false}>
        {/* Controls */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, account, or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] bg-white"
            />
          </div>
          <div className="flex gap-1.5">
            {['all', 'active', 'inactive'].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border capitalize transition-all cursor-pointer ${
                  filterStatus === s
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#2563EB]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={<Users className="w-8 h-8 text-slate-400" />}
            title="No customers found"
            description="Try adjusting your search or filter."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  {['Customer', 'Account Number', 'Phone', 'Balance', 'Status', 'Registered', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {c.fullName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{c.fullName}</p>
                          <p className="text-xs text-slate-400">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-600">{c.accountNumber}</td>
                    <td className="px-4 py-3.5 text-slate-600">{c.phone}</td>
                    <td className="px-4 py-3.5 font-semibold text-slate-800">{formatCurrency(c.balance)}</td>
                    <td className="px-4 py-3.5">
                      <Badge variant={c.status}>{c.status}</Badge>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 text-xs whitespace-nowrap">{formatDate(c.createdAt)}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelected(c)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors cursor-pointer"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggle(c)}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            c.status === 'active'
                              ? 'text-green-500 hover:text-red-500 hover:bg-red-50'
                              : 'text-red-500 hover:text-green-500 hover:bg-green-50'
                          }`}
                          title={c.status === 'active' ? 'Deactivate' : 'Activate'}
                        >
                          {c.status === 'active' ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-slate-100 text-xs text-slate-400">
            Showing {filtered.length} of {customers.length} customers
          </div>
        )}
      </Card>

      {/* Detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Customer Details">
        {selected && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#2563EB] rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                {selected.fullName.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-slate-800 text-lg">{selected.fullName}</p>
                <Badge variant={selected.status}>{selected.status}</Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Account Number', value: selected.accountNumber, mono: true },
                { label: 'Email', value: selected.email },
                { label: 'Phone', value: selected.phone },
                { label: 'Balance', value: formatCurrency(selected.balance) },
                { label: 'Member Since', value: formatDate(selected.createdAt) },
              ].map((row) => (
                <div key={row.label} className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-400 mb-0.5">{row.label}</p>
                  <p className={`text-sm font-semibold text-slate-700 ${row.mono ? 'font-mono' : ''}`}>{row.value}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => handleToggle(selected)}
              className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                selected.status === 'active'
                  ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                  : 'bg-green-50 text-green-600 hover:bg-green-100 border border-green-200'
              }`}
            >
              {selected.status === 'active' ? 'Deactivate Account' : 'Activate Account'}
            </button>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
