'use client';

import Layout from '../components/Layout';
import Link from 'next/link';
import {
  ArrowUpRight,
  Plus,
  Download,
  BarChart2,
  Activity,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Filter,
  FilePlus,
  Shield,
  Landmark,
} from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [filterMode, setFilterMode] = useState('الكل');

  const allRequests = [
    {
      name: 'شركة النخبة التجارية',
      sector: 'التجزئة',
      amount: '2,500,000 ر.س',
      risk: 'منخفض',
      status: 'مكتمل',
      id: 'REQ-1042',
    },
    {
      name: 'مؤسسة مدار التقنية',
      sector: 'تقنية المعلومات',
      amount: '800,000 ر.س',
      risk: 'متوسط',
      status: 'قيد التحليل',
      id: 'REQ-1043',
    },
    {
      name: 'شركة روافد الأغذية',
      sector: 'التصنيع',
      amount: '4,200,000 ر.س',
      risk: 'مرتفع',
      status: 'بانتظار المستندات',
      id: 'REQ-1044',
    },
    {
      name: 'مجموعة الأفق العقارية',
      sector: 'العقارات',
      amount: '10,000,000 ر.س',
      risk: 'منخفض',
      status: 'مكتمل',
      id: 'REQ-1045',
    },
  ];

  const filteredRequests = allRequests.filter((row) => {
    if (filterMode === 'الكل') return true;

    if (filterMode === 'قيد التحليل') {
      return row.status.includes('التحليل') || row.status.includes('بانتظار');
    }

    if (filterMode === 'مكتمل') {
      return row.status === 'مكتمل' || row.status === 'مؤهل';
    }

    return true;
  });

  const handleRowClick = (row: any) => {
    const analysisData = {
      companyName: row.name,
      sector: row.sector,
      amount: row.amount,
      duration: '24',
      score: row.risk === 'منخفض' ? 88 : row.risk === 'متوسط' ? 72 : 55,
      riskLevel: row.risk,
      recommendation:
        row.risk === 'منخفض'
          ? 'مؤهل'
          : row.risk === 'متوسط'
            ? 'مؤهل بشروط'
            : 'يحتاج مراجعة إضافية',
    };

    localStorage.setItem('jusoor_analysis', JSON.stringify(analysisData));
    router.push('/credit-analysis');
  };

  return (
    <Layout>
      <div className="p-8 max-w-[1400px] mx-auto">
        {/* Hero Card */}
        <div
          className="rounded-[32px] p-10 md:p-14 mb-10 relative overflow-hidden shadow-2xl text-white"
          style={{
            background:
              'linear-gradient(135deg, #001A2F 0%, #031522 50%, #062B49 100%)',
          }}
        >
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, rgba(255,255,255,1) 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          />

          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none transform -translate-x-1/4 translate-y-1/4 mix-blend-screen" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 px-3 py-1.5 rounded-full text-xs font-bold mb-8 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                نظام التحليل الذكي نشط
              </div>

              <h1 className="text-3xl lg:text-4xl xl:text-[44px] font-black mb-6 leading-[1.45] tracking-tight">
                حول البيانات إلى{' '}
                <span
                  className="text-transparent bg-clip-text drop-shadow-[0_0_12px_rgba(212,111,77,0.3)]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to left, #FFFFFF, #F6C1A6, #D46F4D, #F3B08F)',
                  }}
                >
                  قرارات ائتمانية
                </span>{' '}
                موثوقة.
              </h1>

              <p className="text-lg text-lavender/90 leading-relaxed mb-10 max-w-xl font-medium">
                جسور يحلل بيانات المنشآت وحركة الحساب البنكي ويولد تقرير ملاءة
                ائتمانية مدعومًا بمؤشرات واضحة وسريعة.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/new-request"
                  className="flex items-center justify-center gap-2 bg-gradient-to-l from-orange-500 to-orange-400 text-white px-6 py-3.5 rounded-xl font-bold hover:opacity-90 transition shadow-lg shadow-orange-500/25"
                >
                  <Plus className="w-5 h-5" />
                  تحليل طلب تمويل جديد
                </Link>

                <button className="flex items-center justify-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-white/10 transition shadow-md shadow-black/10">
                  <Download className="w-5 h-5 opacity-80" />
                  تصدير ملخص اليوم
                </button>
              </div>
            </div>

            {/* Visual Floating Cards */}
            <div className="hidden lg:block relative w-[420px] h-[320px]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-3xl backdrop-blur-xl transform -rotate-6 shadow-2xl p-6 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <Landmark className="w-7 h-7 text-white" />
                  </div>
                  <Activity className="w-6 h-6 text-white/20" />
                </div>

                <div>
                  <div className="text-xs text-lavender/60 mb-1 font-medium">
                    الملاءة المالية للمنشأة
                  </div>

                  <div className="h-2 w-3/4 bg-white/10 rounded-full mb-3 overflow-hidden">
                    <div className="h-full w-4/5 bg-gradient-to-l from-green-400 to-green-500 rounded-full shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                  </div>

                  <div className="flex justify-between text-sm text-lavender/90 font-medium">
                    <span>مؤشر الائتمان</span>
                    <span className="font-bold text-white text-lg">A+</span>
                  </div>
                </div>
              </div>

              <div className="absolute -top-2 right-12 bg-gradient-to-br from-lavender/90 to-[#7A71B6] text-navy p-4 rounded-2xl shadow-xl shadow-black/20 transform rotate-12 flex items-center gap-4 border border-lavender/30 backdrop-blur-md z-20">
                <div className="bg-white/90 p-2.5 rounded-xl text-navy shadow-sm">
                  <BarChart2 className="w-6 h-6" />
                </div>

                <div>
                  <div className="text-[11px] font-bold opacity-80 mb-0.5">
                    النمو المالي
                  </div>
                  <div className="font-black text-xl text-white drop-shadow-sm">
                    +24.5%
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 left-4 bg-gradient-to-br from-[#122A40] to-[#0A1E30] border border-white/10 p-4 rounded-2xl shadow-2xl backdrop-blur-xl transform -rotate-12 flex items-center gap-4 z-20">
                <div className="bg-gradient-to-br from-orange-400 to-orange-500 p-2.5 rounded-xl text-white shadow-lg shadow-orange-500/30">
                  <Shield className="w-6 h-6" />
                </div>

                <div>
                  <div className="text-[11px] text-lavender/80 font-medium mb-0.5">
                    حالة المخاطر
                  </div>
                  <div className="font-bold text-lg text-white">منخفضة</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              label: 'الطلبات النشطة',
              value: '24',
              icon: FilePlus,
              color: 'text-blue-600',
              bg: 'bg-blue-100',
              trend: '+12%',
              isUp: true,
            },
            {
              label: 'متوسط وقت التحليل',
              value: '1.2 ساعة',
              icon: Activity,
              color: 'text-orange',
              bg: 'bg-orange/10',
              trend: '-15%',
              isUp: true,
            },
            {
              label: 'التقارير المكتملة',
              value: '156',
              icon: CheckCircle,
              color: 'text-green-600',
              bg: 'bg-green-100',
              trend: '+8%',
              isUp: true,
            },
            {
              label: 'متوسط المخاطر',
              value: 'متوسط',
              icon: AlertTriangle,
              color: 'text-yellow-600',
              bg: 'bg-yellow-100',
              trend: 'مستقر',
              isUp: false,
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} dark:bg-opacity-20`}
                >
                  <stat.icon className="w-6 h-6" />
                </div>

                <div
                  className={`flex items-center gap-1 text-sm font-semibold ${
                    stat.isUp ? 'text-green-600' : 'text-gray-500'
                  }`}
                >
                  {stat.trend}
                  {stat.isUp ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                </div>
              </div>

              <h3 className="text-muted text-sm font-bold mb-1">
                {stat.label}
              </h3>
              <p className="text-3xl font-black text-navy">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Requests Table */}
        <div className="bg-card border border-border rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-navy mb-1">
                الطلبات الأخيرة
              </h2>
              <p className="text-sm text-muted">
                نظرة عامة على أحدث طلبات التمويل المقدمة من المنشآت
              </p>
            </div>

            {/* Filter buttons - always visible */}
            <div className="flex items-center gap-2 bg-[#00162b] p-1.5 rounded-full border border-[#00162b] shadow-sm">
              <div className="flex gap-2">
                {['الكل', 'قيد التحليل', 'مكتمل'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setFilterMode(filter)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors border ${
                      filter === filterMode
                        ? 'bg-white border-white text-[#00162b]'
                        : 'bg-transparent border-transparent text-white hover:bg-white/10'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-transparent text-white hover:bg-white/10 transition-colors"
                aria-label="الفلاتر"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-gray-50 border-b border-border text-sm font-bold text-muted">
                <tr>
                  <th className="px-6 py-4 whitespace-nowrap">اسم المنشأة</th>
                  <th className="px-6 py-4 whitespace-nowrap">القطاع</th>
                  <th className="px-6 py-4 whitespace-nowrap">مبلغ التمويل</th>
                  <th className="px-6 py-4 whitespace-nowrap">
                    مستوى المخاطرة
                  </th>
                  <th className="px-6 py-4 whitespace-nowrap">الحالة</th>
                  <th className="px-6 py-4 whitespace-nowrap">إجراء</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {filteredRequests.map((row, i) => (
                  <tr
                    key={i}
                    className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-navy font-bold text-lg">
                          {row.name.charAt(0)}
                        </div>

                        <div>
                          <p className="font-bold text-navy">{row.name}</p>
                          <p className="text-xs text-muted">{row.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5 font-medium text-gray-700 dark:text-slate-300">
                      {row.sector}
                    </td>

                    <td className="px-6 py-5 font-bold text-navy">
                      {row.amount}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`flex items-center gap-1.5 font-bold text-sm ${
                          row.risk === 'منخفض'
                            ? 'text-green-600'
                            : row.risk === 'متوسط'
                              ? 'text-yellow-600'
                              : 'text-red-600'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            row.risk === 'منخفض'
                              ? 'bg-green-500'
                              : row.risk === 'متوسط'
                                ? 'bg-yellow-500'
                                : 'bg-red-500'
                          }`}
                        />
                        {row.risk}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                          row.status === 'مكتمل'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : row.status.includes('التحليل')
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-orange/10 text-orange border-orange/20'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-left">
                      <button
                        onClick={() => handleRowClick(row)}
                        className="text-gray-400 hover:text-orange transition-colors bg-white dark:bg-white/5 border border-border group-hover:border-orange/30 p-2 rounded-lg shadow-sm cursor-pointer"
                        aria-label="فتح تحليل الطلب"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredRequests.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-10 text-center text-muted font-bold"
                    >
                      لا توجد طلبات تطابق الفلتر الحالي
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}