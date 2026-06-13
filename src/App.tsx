import React, { useState, useEffect } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Download, User } from 'lucide-react';
import { fetchFinancialData, convertCurrency } from './services/api';
import { FinancialData, ReportField, UserRole } from './types';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

const App: React.FC = () => {
  const [data, setData] = useState<FinancialData[]>([]);
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-05-01');
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'TRY'>('USD');
  const [role, setRole] = useState<UserRole>('admin');
  const [reportFields, setReportFields] = useState<ReportField[]>([
    { id: 'revenue', label: 'Gelir', enabled: true },
    { id: 'expenses', label: 'Gider', enabled: true },
    { id: 'profit', label: 'Kâr', enabled: true },
  ]);
  const [isExporting, setIsExporting] = useState(false);
  const [loading, setLoading] = useState(false);

  const currentUser = { id: 1, name: 'Ahmet Yılmaz', role };

  // Load data
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const result = await fetchFinancialData(startDate, endDate);
      const converted = result.map(item => ({
        ...item,
        revenue: convertCurrency(item.revenue, item.currency, currency),
        expenses: convertCurrency(item.expenses, item.currency, currency),
        profit: convertCurrency(item.profit, item.currency, currency),
        currency,
      }));
      setData(converted);
      setLoading(false);
    };
    loadData();
  }, [startDate, endDate, currency]);

  const toggleField = (id: string) => {
    setReportFields(fields =>
      fields.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f)
    );
  };

  const exportToPDF = async () => {
    setIsExporting(true);
    const input = document.getElementById('dashboard');
    if (!input) return;

    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`muhasebe-raporu-${new Date().toISOString().slice(0, 10)}.pdf`);
    setIsExporting(false);
  };

  const filteredData = data.filter(d => d.date >= startDate && d.date <= endDate);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white border-b px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">AR</div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Accounting Reports</h1>
            <p className="text-sm text-gray-500">Profesyonel Finansal Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <select value={role} onChange={e => setRole(e.target.value as UserRole)} className="border rounded-lg px-3 py-1.5 text-sm">
            <option value="admin">Admin</option>
            <option value="analyst">Analyst</option>
            <option value="viewer">Viewer</option>
          </select>
          <div className="flex items-center gap-2 text-sm bg-gray-100 px-3 py-1.5 rounded-lg">
            <User size={16} /> {currentUser.name}
          </div>
        </div>
      </header>

      <div id="dashboard" className="max-w-7xl mx-auto px-8 py-8 space-y-8">
        {/* Filters */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border flex flex-wrap gap-6 items-end">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">BAŞLANGIÇ</label>
            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm w-44" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">BİTİŞ</label>
            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm w-44" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">PARA BİRİMİ</label>
            <select value={currency} onChange={e => setCurrency(e.target.value as any)} className="border rounded-lg px-3 py-2 text-sm w-32">
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="TRY">TRY</option>
            </select>
          </div>
          <button onClick={exportToPDF} disabled={isExporting}
            className="ml-auto flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-900 disabled:opacity-60">
            <Download size={18} /> {isExporting ? 'Dışa Aktarılıyor...' : 'PDF İndir'}
          </button>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trend */}
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-semibold mb-4">Gelir Trend</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={filteredData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="natural" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Profit vs Expenses */}
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-semibold mb-4">Kâr / Gider Karşılaştırması</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={filteredData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="profit" fill="#10b981" />
                <Bar dataKey="expenses" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Report Builder */}
        {role !== 'viewer' && (
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-semibold mb-4 flex items-center gap-2">Rapor Oluşturucu</h3>
            <div className="flex flex-wrap gap-4">
              {reportFields.map(field => (
                <label key={field.id} className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl cursor-pointer">
                  <input type="checkbox" checked={field.enabled} onChange={() => toggleField(field.id)} />
                  <span>{field.label}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3">Seçili alanlar PDF ve grafiklerde görünecek.</p>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reportFields.filter(f => f.enabled).map((field, idx) => {
            const key = field.id as keyof FinancialData;
            const total = filteredData.reduce((sum, d) => sum + (d[key] as number), 0);
            return (
              <div key={idx} className="bg-white border rounded-2xl p-6">
                <div className="text-sm text-gray-500">{field.label}</div>
                <div className="text-3xl font-semibold mt-1 tracking-tight">
                  {total.toLocaleString()} {currency}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pie Chart - Expense Distribution */}
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <h3 className="font-semibold mb-4">Gider Dağılımı</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={filteredData} dataKey="expenses" nameKey="date" cx="50%" cy="50%" outerRadius={90} label>
                {filteredData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default App;
