import { useEffect, useMemo, useState } from 'react';
import { LayoutDashboard, Users, FolderKanban, ListChecks, Wallet, Receipt, Download } from 'lucide-react';
import { loadData, saveData } from '@/lib/store';
import { money, sumBy, todayISO } from '@/lib/format';

const TABS = [
  { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
  { id: 'clients', label: 'ক্লায়েন্ট', icon: Users },
  { id: 'projects', label: 'প্রকল্প', icon: FolderKanban },
  { id: 'work', label: 'কাজের আইটেম', icon: ListChecks },
  { id: 'ledger', label: 'লেজার', icon: Wallet },
  { id: 'rod', label: 'রড বিল', icon: Receipt },
];

export default function App() {
  const [tab, setTab] = useState('dashboard');
  const [data, setData] = useState(() => loadData());
  const [entryForm, setEntryForm] = useState({
    entry_type: 'income',
    category: '',
    project_id: data.projects[0]?.id || '',
    account: 'bank',
    amount: '',
    entry_date: todayISO(),
  });

  useEffect(() => {
    saveData(data);
  }, [data]);

  const totals = useMemo(() => {
    const income = data.ledger.filter((x) => x.entry_type === 'income');
    const expense = data.ledger.filter((x) => x.entry_type === 'expense');
    return {
      income: sumBy(income, 'amount'),
      expense: sumBy(expense, 'amount'),
      rodDue: sumBy(data.rodBills, 'due'),
    };
  }, [data]);

  const addLedger = (e) => {
    e.preventDefault();
    const amount = Number(entryForm.amount || 0);
    if (!entryForm.category.trim() || amount <= 0) return;
    const newEntry = { ...entryForm, id: 'l_' + Date.now(), amount };
    setData((prev) => {
      const ledger = [newEntry, ...prev.ledger];
      const projects = prev.projects.map((p) => {
        if (p.id !== newEntry.project_id) return p;
        const pEntries = ledger.filter((x) => x.project_id === p.id);
        return {
          ...p,
          received: sumBy(pEntries.filter((x) => x.entry_type === 'income'), 'amount'),
          expenses: sumBy(pEntries.filter((x) => x.entry_type === 'expense'), 'amount'),
        };
      });
      return { ...prev, ledger, projects };
    });
    setEntryForm((f) => ({ ...f, category: '', amount: '' }));
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rafiya-erp-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-navy text-navy-foreground border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
              RC
            </div>
            <span className="font-display text-sm font-bold tracking-wider uppercase">
              রাফিয়া কনস্ট্রাকশন ও ইঞ্জিনিয়ারিং
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={exportBackup}
              className="inline-flex items-center gap-1.5 rounded-md bg-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-white/25"
            >
              <Download className="h-3.5 w-3.5" /> ব্যাকআপ
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row">
        <aside className="flex gap-1 overflow-x-auto md:w-52 md:shrink-0 md:flex-col">
          {TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-medium whitespace-nowrap transition ${
                  active ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-accent'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </aside>

        <main className="flex-1 space-y-5">
          <section className="cad-grid-dark rounded-lg bg-navy px-6 py-5 text-navy-foreground">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">ERP সিস্টেম</p>
            <h1 className="mt-1 font-display text-2xl font-semibold">
              {TABS.find((t) => t.id === tab)?.label}
            </h1>
          </section>

          {tab === 'dashboard' && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border bg-card p-4">
                <p className="text-xs text-muted-foreground">মোট প্রকল্প</p>
                <p className="mt-1 font-display text-2xl font-bold">{data.projects.length}</p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <p className="text-xs text-muted-foreground">মোট আয়</p>
                <p className="mt-1 font-display text-2xl font-bold text-emerald-600">{money(totals.income)}</p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <p className="text-xs text-muted-foreground">মোট ব্যয়</p>
                <p className="mt-1 font-display text-2xl font-bold text-destructive">{money(totals.expense)}</p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <p className="text-xs text-muted-foreground">রড বিল বকেয়া</p>
                <p className="mt-1 font-display text-2xl font-bold text-amber-600">{money(totals.rodDue)}</p>
              </div>
            </div>
          )}

          {tab === 'clients' && (
            <div className="rounded-lg border bg-card overflow-x-auto">
              <table className="data-table">
                <thead><tr><th>নাম</th><th>আইডি</th><th>মোবাইল</th><th>ঠিকানা</th></tr></thead>
                <tbody>
                  {data.clients.map((c) => (
                    <tr key={c.id}><td className="font-medium">{c.name}</td><td>{c.client_no}</td><td>{c.phone}</td><td>{c.address}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'projects' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {data.projects.map((p) => (
                <div key={p.id} className="rounded-lg border bg-card p-4">
                  <p className="text-xs font-semibold text-primary">{p.project_code}</p>
                  <h2 className="font-display text-lg font-semibold">{p.name}</h2>
                  <div className="mt-2 flex gap-4 text-xs">
                    <span>চুক্তি: <b>{money(p.agreed)}</b></span>
                    <span className="text-emerald-600">আদায়: <b>{money(p.received)}</b></span>
                    <span className="text-destructive">ব্যয়: <b>{money(p.expenses)}</b></span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'work' && (
            <div className="rounded-lg border bg-card overflow-x-auto">
              <table className="data-table">
                <thead><tr><th>কাজ</th><th>প্রোভাইডার</th><th>অবস্থা</th><th>শেষ</th></tr></thead>
                <tbody>
                  {data.workItems.map((w) => (
                    <tr key={w.id}><td className="font-medium">{w.task}</td><td>{w.service_provider}</td><td>{w.status}</td><td>{w.finish_date}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'ledger' && (
            <div className="space-y-4">
              <form onSubmit={addLedger} className="grid gap-2 rounded-lg border bg-card p-4 sm:grid-cols-5">
                <select value={entryForm.entry_type} onChange={(e) => setEntryForm({ ...entryForm, entry_type: e.target.value })} className="h-10 rounded-md border px-2 text-sm">
                  <option value="income">আয়</option>
                  <option value="expense">ব্যয়</option>
                </select>
                <input required placeholder="খাত / প্রোভাইডার" value={entryForm.category} onChange={(e) => setEntryForm({ ...entryForm, category: e.target.value })} className="h-10 rounded-md border px-3 text-sm" />
                <select value={entryForm.account} onChange={(e) => setEntryForm({ ...entryForm, account: e.target.value })} className="h-10 rounded-md border px-2 text-sm">
                  <option value="bank">ব্যাংক</option>
                  <option value="hand_cash">হাতের ক্যাশ</option>
                </select>
                <input required type="number" placeholder="টাকা" value={entryForm.amount} onChange={(e) => setEntryForm({ ...entryForm, amount: e.target.value })} className="h-10 rounded-md border px-3 text-sm" />
                <button className="h-10 rounded-md bg-primary text-sm font-semibold text-primary-foreground">+ যোগ করুন</button>
              </form>
              <div className="rounded-lg border bg-card overflow-x-auto">
                <table className="data-table">
                  <thead><tr><th>তারিখ</th><th>ধরন</th><th>খাত</th><th>অ্যাকাউন্ট</th><th className="text-right">পরিমাণ</th></tr></thead>
                  <tbody>
                    {data.ledger.map((l) => (
                      <tr key={l.id}>
                        <td>{l.entry_date}</td>
                        <td>{l.entry_type === 'income' ? 'আয়' : 'ব্যয়'}</td>
                        <td className="font-medium">{l.category}</td>
                        <td>{l.account === 'bank' ? 'ব্যাংক' : 'হাতের ক্যাশ'}</td>
                        <td className="text-right font-semibold">{money(l.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'rod' && (
            <div className="rounded-lg border bg-card overflow-x-auto">
              <table className="data-table">
                <thead><tr><th>বিল নং</th><th>কন্ট্রাক্টর</th><th className="text-right">রিং</th><th className="text-right">বিল</th><th className="text-right">বকেয়া</th></tr></thead>
                <tbody>
                  {data.rodBills.map((r) => (
                    <tr key={r.id}>
                      <td className="font-medium">{r.bill_no}</td>
                      <td>{r.contractor}</td>
                      <td className="text-right">{r.quantity}</td>
                      <td className="text-right">{money(r.amount)}</td>
                      <td className="text-right text-destructive">{money(r.due)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
