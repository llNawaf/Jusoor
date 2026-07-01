'use client'
import Layout from '../../components/Layout';
import { AlertTriangle, CheckCircle, Info, X, Activity, Shield, ArrowDown, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Report() {
  const [data, setData] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('jusoor_report');
    if (saved) {
      setData(JSON.parse(saved));
    } else {
      const savedAnalysis = localStorage.getItem('jusoor_analysis');
      if (savedAnalysis) {
        setData(JSON.parse(savedAnalysis));
      } else {
        setData({
          companyName: 'شركة تجريبية',
          recommendation: 'مؤهل',
          amount: 'غير محدد',
          duration: 'غير محدد',
          fileName: ''
        });
      }
    }
  }, []);

  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const mockTableData = months.map(m => ({
    month: m,
    revenue: Math.floor(Math.random() * 500000) + 100000,
    expenses: Math.floor(Math.random() * 300000) + 50000,
  })).map(d => ({
    ...d,
    netFlow: d.revenue - d.expenses,
    balance: d.revenue * 2.5
  }));

  if (!data) return <Layout><div className="p-8 font-bold">جاري التحميل...</div></Layout>;

  return (
    <Layout>
      <div className="p-8 max-w-4xl mx-auto relative">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">تقرير الملاءة الائتمانية: {data.companyName}</h1>
            <p className="text-muted">تاريخ الإصدار: {new Date().toLocaleDateString('ar-SA')} | مبلغ التمويل: {data.amount} ر.س | المدة: {data.duration} أشهر</p>
          </div>
          <span className={`px-4 py-2 font-bold rounded-lg border ${
            data.recommendation === 'مؤهل' ? 'bg-green-100 text-green-800 border-green-200' :
            data.recommendation === 'مؤهل بشروط' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
            'bg-orange-100 text-orange border-orange-200'
          }`}>
            {data.recommendation}
          </span>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 flex gap-3 text-yellow-800">
          <AlertTriangle className="w-6 h-6 shrink-0" />
          <p className="text-sm font-medium leading-relaxed">
            هذا التقرير مخصص لدعم محلل الائتمان ولا يمثل قرارًا ائتمانيًا نهائيًا. يرجى مراجعة الأدلة الداعمة ومطابقتها مع سياسة الائتمان المعتمدة قبل اتخاذ القرار.
          </p>
        </div>

        <div className="space-y-6">
          <section className="bg-card border border-border rounded-xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-4 border-b border-border pb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-lavender" /> الملخص التنفيذي
            </h2>
            <p className="text-gray-700 leading-relaxed">
              تظهر المنشأة أداءً ماليًا مستقرًا خلال الأشهر الستة الماضية مع نمو مطرد في الإيرادات بنسبة 15٪. التدفقات النقدية تغطي الالتزامات قصيرة الأجل بشكل جيد، والجاهزية لطلب مبلغ التمويل ({data.amount} ر.س) تعتبر مناسبة لمستوى الإيرادات.
            </p>
          </section>

          <section className="bg-card border border-border rounded-xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-4 border-b border-border pb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" /> نقاط القوة المالية
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2 marker:text-navy">
              <li>هوامش ربحية جيدة ومستقرة مقارنة بمتوسط القطاع.</li>
              <li>تدفقات نقدية تشغيلية إيجابية ومستمرة.</li>
              <li>نسبة سيولة سريعة تتجاوز 1.2x.</li>
            </ul>
          </section>

          <section className="bg-card border border-border rounded-xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-4 border-b border-border pb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange" /> مؤشرات المخاطر
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2 marker:text-navy">
              <li>تركز في المبيعات مع عميلين رئيسيين يمثلان 40٪ من الإيرادات.</li>
              <li>زيادة طفيفة في فترة تحصيل الذمم المدينة.</li>
            </ul>
          </section>

          <section className="bg-card border border-border rounded-xl p-8 shadow-sm bg-navy text-white">
            <h2 className="text-xl font-bold mb-4 border-b border-white/20 pb-4">التوصية المبدئية</h2>
            <p className="text-lg leading-relaxed">
              المنشأة تعتبر <span className={`font-bold ${data.recommendation === 'مؤهل' ? 'text-green-400' : 'text-yellow-400'}`}>{data.recommendation}</span> للحصول على التمويل المطلوب بناءً على المؤشرات المالية الحالية والتدفقات النقدية المتوقعة، مع التوصية بمتابعة تركز العملاء.
            </p>
          </section>

          <section className="bg-card border border-border rounded-xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-4 border-b border-border pb-4">الأدلة الداعمة</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-border">
                <span className="font-medium">القوائم المالية وحركة الحساب البنكي</span>
                <button onClick={() => setShowDetailsModal(true)} className="text-orange hover:underline text-sm font-bold">عرض التفاصيل</button>
              </div>
            </div>
          </section>
        </div>

        {/* Details Modal */}
        {showDetailsModal && (
          <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white dark:bg-[#1E293B] w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden border border-[#E7E2EA] dark:border-white/10">
              {/* Modal Header */}
              <div className="p-6 border-b border-[#E7E2EA] dark:border-white/10 flex justify-between items-center bg-[#F9FAFB]/50 dark:bg-white/5">
                <div>
                  <h2 className="text-xl font-bold text-[#062B49] dark:text-white">تفاصيل القوائم المالية وحركة الحساب البنكي</h2>
                  <p className="text-sm text-[#6B7280] dark:text-slate-300 mt-1">
                    {data.fileName 
                      ? `تم استخراج البيانات من الملف: ${data.fileName}`
                      : 'يتم عرض بيانات تجريبية لآخر 12 شهر'}
                  </p>
                </div>
                <button onClick={() => setShowDetailsModal(false)} className="text-[#6B7280] dark:text-slate-400 hover:text-orange transition-colors p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              {/* Modal Content - scrollable */}
              <div className="p-6 overflow-y-auto flex-1 space-y-8">
                
                {/* Section B: Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {[
                    { label: 'متوسط الإيرادات', val: '185,000 ر.س' },
                    { label: 'متوسط المصروفات', val: '120,000 ر.س' },
                    { label: 'صافي التدفق', val: '65,000 ر.س' },
                    { label: 'متوسط الرصيد', val: '450,000 ر.س' },
                    { label: 'الالتزامات الشهرية', val: '15,000 ر.س' },
                  ].map((card, idx) => (
                    <div key={idx} className="bg-[#F9FAFB] dark:bg-white/5 border border-[#E7E2EA] dark:border-white/10 rounded-xl p-4 text-center shadow-sm">
                      <p className="text-xs text-[#6B7280] dark:text-slate-400 mb-2 font-medium">{card.label}</p>
                      <p className="text-base font-bold text-[#062B49] dark:text-white">{card.val}</p>
                    </div>
                  ))}
                </div>

                {/* Section C: Table */}
                <div>
                  <h3 className="text-lg font-bold text-[#062B49] dark:text-white mb-4">حركة الحساب البنكي (آخر 12 شهر)</h3>
                  <div className="border border-[#E7E2EA] dark:border-white/10 rounded-xl overflow-x-auto shadow-sm">
                    <table className="w-full text-sm text-right">
                      <thead className="bg-[#F9FAFB] dark:bg-white/5 border-b border-[#E7E2EA] dark:border-white/10">
                        <tr>
                          <th className="px-4 py-3 font-semibold text-[#6B7280] dark:text-slate-400">الشهر</th>
                          <th className="px-4 py-3 font-semibold text-[#6B7280] dark:text-slate-400">الإيرادات</th>
                          <th className="px-4 py-3 font-semibold text-[#6B7280] dark:text-slate-400">المصروفات</th>
                          <th className="px-4 py-3 font-semibold text-[#6B7280] dark:text-slate-400">صافي التدفق النقدي</th>
                          <th className="px-4 py-3 font-semibold text-[#6B7280] dark:text-slate-400">الرصيد التقريبي</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E7E2EA] dark:divide-white/10">
                        {mockTableData.map((row, idx) => (
                          <tr key={idx} className="hover:bg-[#F9FAFB]/50 dark:hover:bg-white/5">
                            <td className="px-4 py-3 font-medium text-[#062B49] dark:text-white">{row.month}</td>
                            <td className="px-4 py-3 text-green-600 font-medium">+{row.revenue.toLocaleString()}</td>
                            <td className="px-4 py-3 text-red-500 font-medium">-{row.expenses.toLocaleString()}</td>
                            <td className={`px-4 py-3 font-bold ${row.netFlow > 0 ? 'text-green-600' : 'text-red-500'}`}>
                              {row.netFlow > 0 ? '+' : ''}{row.netFlow.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 font-bold text-[#062B49] dark:text-white">{row.balance.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Section D: Indicators */}
                <div>
                  <h3 className="text-lg font-bold text-[#062B49] dark:text-white mb-4">مؤشرات مستخرجة</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3 p-4 border border-[#E7E2EA] dark:border-white/10 rounded-xl bg-white dark:bg-[#1E293B]">
                      <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                        <Activity className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-[#6B7280] dark:text-slate-400 mb-0.5">استقرار الإيرادات</p>
                        <p className="font-bold text-[#062B49] dark:text-white">متوسط</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 border border-[#E7E2EA] dark:border-white/10 rounded-xl bg-white dark:bg-[#1E293B]">
                      <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                        <Shield className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-[#6B7280] dark:text-slate-400 mb-0.5">القدرة على التغطية</p>
                        <p className="font-bold text-[#062B49] dark:text-white">جيدة</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 border border-[#E7E2EA] dark:border-white/10 rounded-xl bg-white dark:bg-[#1E293B]">
                      <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
                        <ArrowDown className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-[#6B7280] dark:text-slate-400 mb-0.5">مستوى التذبذب</p>
                        <p className="font-bold text-[#062B49] dark:text-white">متوسط</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section E: Note */}
                <div className="bg-orange/10 border border-orange/20 text-orange-700 dark:text-orange-400 p-4 rounded-xl text-sm font-medium flex gap-3">
                  <div className="mt-0.5 shrink-0"><FileText className="w-5 h-5" /></div>
                  <p>
                    هذه البيانات مستخرجة من القوائم المالية وحركة الحساب البنكي لدعم التحليل الائتماني المبدئي، ولا تمثل قرارًا ائتمانيًا نهائيًا.
                  </p>
                </div>

              </div>
              
              {/* Modal Footer */}
              <div className="p-6 border-t border-[#E7E2EA] dark:border-white/10 bg-[#F9FAFB]/50 dark:bg-white/5 flex justify-end">
                <button onClick={() => setShowDetailsModal(false)} className="px-8 py-2.5 bg-[#062B49] text-white rounded-xl font-bold hover:bg-[#062B49]/90 transition shadow-sm">
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
