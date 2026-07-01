'use client'
import Layout from '../../components/Layout';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const revenueData = [
  { month: 'يناير', value: 400000 },
  { month: 'فبراير', value: 300000 },
  { month: 'مارس', value: 550000 },
  { month: 'أبريل', value: 450000 },
  { month: 'مايو', value: 600000 },
  { month: 'يونيو', value: 700000 },
];

export default function CreditAnalysis() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('jusoor_analysis');
    if (saved) {
      setData(JSON.parse(saved));
    } else {
      setData({
        companyName: 'شركة تجريبية',
        sector: 'غير محدد',
        amount: 'غير محدد',
        duration: 'غير محدد',
        score: 75,
        riskLevel: 'متوسط',
        recommendation: 'مؤهل بشروط',
      });
    }
  }, []);

  const handleGenerateReport = () => {
    localStorage.setItem('jusoor_report', JSON.stringify({ generated: true, ...data }));
    router.push('/report');
  };

  if (!data) return <Layout><div className="p-8 font-bold">جاري التحميل...</div></Layout>;

  return (
    <Layout>
      <div className="p-8 max-w-6xl mx-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">تحليل الائتمان: {data.companyName}</h1>
            <p className="text-muted mb-4">نظرة شاملة على الأداء المالي والمؤشرات الائتمانية</p>
            <div className="flex gap-4 text-sm bg-gray-50 border border-border rounded-lg p-3">
              <div><span className="text-muted">القطاع:</span> <span className="font-bold">{data.sector}</span></div>
              <div className="w-px bg-border"></div>
              <div><span className="text-muted">مبلغ التمويل:</span> <span className="font-bold">{data.amount} ر.س</span></div>
              <div className="w-px bg-border"></div>
              <div><span className="text-muted">المدة:</span> <span className="font-bold">{data.duration} أشهر</span></div>
            </div>
          </div>
          <button onClick={handleGenerateReport} className="bg-navy text-white px-6 py-3 rounded-lg font-semibold hover:bg-navy/90 transition shadow-sm mt-2">
            عرض التقرير
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
            <p className="text-muted text-sm font-medium mb-2">درجة الجاهزية الائتمانية</p>
            <p className="text-5xl font-bold text-navy">{data.score}/100</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
            <p className="text-muted text-sm font-medium mb-2">مستوى المخاطر</p>
            <p className="text-3xl font-bold text-orange">{data.riskLevel}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
            <p className="text-muted text-sm font-medium mb-2">التوصية المبدئية</p>
            <p className="text-2xl font-bold text-green-700">{data.recommendation}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-lg mb-6">الإيرادات الشهرية (آخر 6 أشهر)</h3>
            <div className="h-64" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E7E2EA" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                  <Tooltip cursor={{fill: '#F7F7F7'}} />
                  <Bar dataKey="value" fill="#062B49" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-lg mb-6">التدفق النقدي</h3>
            <div className="h-64" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E7E2EA" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#C86B4A" strokeWidth={3} dot={{r: 4, fill: '#C86B4A'}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
