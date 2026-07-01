'use client';

import Layout from '../../components/Layout';
import { UploadCloud, CheckCircle, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useRef } from 'react';

export default function NewRequest() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    companyName: '',
    sector: '',
    amount: '',
    duration: '',
  });

  const [fileName, setFileName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progressStep, setProgressStep] = useState(-1);

  const steps = [
    'قراءة بيانات المنشأة',
    'فحص ملف القوائم المالية وحركة الحساب البنكي',
    'استخراج المؤشرات المالية الأساسية',
    'حساب درجة الجاهزية الائتمانية',
    'توليد التوصية المبدئية',
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
      setErrorMsg('');
    }
  };

  const runAnalysis = async (isDemo: boolean) => {
    if (!isDemo && !fileName) {
      setErrorMsg(
        'يرجى رفع ملف القوائم المالية وحركة الحساب البنكي أو استخدام العينة التجريبية.'
      );
      return;
    }

    setErrorMsg('');
    setIsAnalyzing(true);
    setProgressStep(0);

    for (let i = 0; i < steps.length; i++) {
      setProgressStep(i);
      await new Promise((resolve) => setTimeout(resolve, 900));
    }

    setProgressStep(steps.length);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const analysisData = {
      companyName: formData.companyName || 'شركة تجريبية',
      sector: formData.sector || 'غير محدد',
      amount: formData.amount || 'غير محدد',
      duration: formData.duration || 'غير محدد',
      score: isDemo ? 82 : Math.floor(Math.random() * (95 - 65) + 65),
      riskLevel: isDemo ? 'منخفض' : 'متوسط',
      recommendation: isDemo ? 'مؤهل' : 'مؤهل بشروط',
      uploadedFileName: fileName || '',
    };

    localStorage.setItem('jusoor_analysis', JSON.stringify(analysisData));
    router.push('/credit-analysis');
  };

  return (
    <Layout>
      <div className="p-8 max-w-4xl mx-auto relative bg-[#F7F7F7] text-[#15162a]">
        <h1 className="text-3xl font-bold mb-8 text-[#15162a]">
          طلب ائتماني جديد
        </h1>

        {/* معلومات المنشأة */}
        <div className="bg-white border border-[#E7E2EA] rounded-xl shadow-sm p-8 mb-8">
          <h2 className="text-xl font-semibold mb-6 border-b border-[#E7E2EA] pb-4 text-[#15162a]">
            معلومات المنشأة
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#15162a] mb-2">
                اسم المنشأة
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                className="w-full bg-white border border-[#E7E2EA] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#C86B4A]/50 text-[#15162a] placeholder:text-[#9CA3AF]"
                placeholder="أدخل اسم المنشأة"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#15162a] mb-2">
                القطاع
              </label>
              <select
                value={formData.sector}
                onChange={(e) =>
                  setFormData({ ...formData, sector: e.target.value })
                }
                className="w-full bg-white border border-[#E7E2EA] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#C86B4A]/50 text-[#15162a]"
              >
                <option value="">اختر القطاع</option>
                <option value="التجزئة">التجزئة</option>
                <option value="الصناعة">الصناعة</option>
                <option value="التقنية">التقنية</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#15162a] mb-2">
                مبلغ التمويل المطلوب (ر.س)
              </label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                className="w-full bg-white border border-[#E7E2EA] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#C86B4A]/50 text-[#15162a] placeholder:text-[#9CA3AF]"
                placeholder="مثال: 500000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#15162a] mb-2">
                مدة التمويل بالأشهر
              </label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: e.target.value })
                }
                className="w-full bg-white border border-[#E7E2EA] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#C86B4A]/50 text-[#15162a] placeholder:text-[#9CA3AF]"
                placeholder="مثال: 24"
              />
            </div>
          </div>
        </div>

        {/* المستندات المطلوبة */}
        <div className="bg-white border border-[#E7E2EA] rounded-xl shadow-sm p-8 mb-8">
          <h2 className="text-xl font-semibold mb-6 border-b border-[#E7E2EA] pb-4 text-[#15162a]">
            المستندات المطلوبة
          </h2>

          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-[#E7E2EA] rounded-xl p-10 flex flex-col items-center justify-center text-center hover:bg-[#F9FAFB] transition cursor-pointer mb-6 bg-white"
          >
            <UploadCloud className="w-12 h-12 text-[#958CCB] mb-4" />

            <h3 className="font-semibold text-lg mb-1 text-[#15162a]">
              رفع القوائم المالية وحركة الحساب البنكي
            </h3>

            <p className="text-sm text-[#6B7280]">
              اسحب وأفلت الملفات هنا أو انقر للاستعراض
            </p>

            <p className="text-xs text-[#6B7280] mt-2">
              يدعم Excel, CSV (الحد الأقصى 20MB)
            </p>

            <input
              type="file"
              className="hidden"
              ref={fileInputRef}
              accept=".xlsx,.xls,.csv"
              onChange={handleFileChange}
            />
          </div>

          {fileName && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>
                تم إرفاق الملف: <strong>{fileName}</strong>
              </span>
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg font-medium">
            {errorMsg}
          </div>
        )}

        {isAnalyzing ? (
          <div className="bg-white border border-[#E7E2EA] rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-xl font-bold mb-6 text-[#15162a]">
              جاري التحليل...
            </h2>

            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 transition-opacity duration-500 ${
                    idx <= progressStep ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  {idx < progressStep ? (
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  ) : idx === progressStep ? (
                    <Loader2 className="w-6 h-6 text-[#C86B4A] animate-spin" />
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-[#E7E2EA]" />
                  )}

                  <span
                    className={`font-medium ${
                      idx === progressStep
                        ? 'text-[#C86B4A]'
                        : 'text-[#15162a]'
                    }`}
                  >
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <button
              onClick={() => runAnalysis(true)}
              className="bg-[#C86B4A] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#C86B4A]/90 transition shadow-md shadow-[#C86B4A]/20 flex items-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              تحليل العينة التجريبية
            </button>

            <button
              onClick={() => runAnalysis(false)}
              className="bg-[#062B49] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#062B49]/90 transition shadow-md"
            >
              تحليل الملف المرفوع
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}