const KEY = 'rafiya_erp_data_v1';

export const INITIAL_DATA = {
  clients: [
    { id: 'c1', name: 'মোঃ আলমগীর হোসেন মোল্লা', client_no: 'CL-101', phone: '01711000001', address: 'কাশিনাথপুর, পাবনা', notes: 'আন্নি-শিশির টাওয়ার' },
  ],
  projects: [
    {
      id: 'p1',
      project_code: '#2131-11-26',
      name: 'আন্নি-শিশির টাওয়ার',
      client_id: 'c1',
      status: 'active',
      agreed: 450000,
      received: 300000,
      expenses: 165000,
      floor_plan: 'done',
      soil_test: 'done',
      exterior_3d: 'done',
      aspe: 'in_progress',
      aaspe: 'na',
      approval_sheet: 'not_started',
    },
  ],
  workItems: [
    { id: 'w1', project_id: 'p1', task: 'ASPE', service_provider: 'প্ল্যানিং পয়েন্ট', status: 'in_progress', start_date: '2026-11-05', finish_date: '2027-01-15' },
  ],
  ledger: [
    { id: 'l1', entry_date: '2026-11-10', entry_type: 'income', category: 'ডিজাইন', project_id: 'p1', account: 'bank', amount: 300000 },
    { id: 'l2', entry_date: '2026-11-18', entry_type: 'expense', category: 'প্ল্যানিং পয়েন্ট', project_id: 'p1', account: 'bank', amount: 165000 },
  ],
  rodBills: [
    { id: 'r1', bill_no: 'RB-401', bill_date: '2026-11-22', contractor: 'মডার্ন বাংলা রড বেন্ডিং', quantity: 1450, amount: 87000, received: 60000, due: 27000 },
  ],
};

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...INITIAL_DATA, ...JSON.parse(raw) } : structuredClone(INITIAL_DATA);
  } catch {
    return structuredClone(INITIAL_DATA);
  }
}

export function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}
