'use client'
import Sidebar from './Sidebar';
import { Search, Bell, HelpCircle, User, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('jusoor_theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-navy transition-colors">
      <Sidebar />
      <div className="flex-1 flex flex-col relative">
        {/* Top Header Bar */}
        <header className="h-20 bg-card border-b border-border flex items-center justify-between px-8 sticky top-0 z-50 shadow-sm">
          {/* Right side (Search) */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              <input 
                type="text" 
                placeholder="ابحث عن منشأة، رقم طلب، أو تقرير..." 
                className="w-full bg-background border border-border rounded-full py-2.5 pr-12 pl-4 focus:outline-none focus:ring-2 focus:ring-navy/20 transition-all text-sm"
              />
            </div>
          </div>

          {/* Left side (Profile & Icons) */}
          <div className="flex items-center gap-6 mr-8">
            <div className="flex items-center gap-3 text-muted relative">
              <button onClick={() => setShowNotif(!showNotif)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange rounded-full"></span>
              </button>
              
              {showNotif && (
                <div className="absolute top-12 left-0 w-80 bg-white dark:bg-navy border border-border dark:border-white/10 rounded-xl shadow-xl z-50 p-4">
                  <h3 className="font-bold mb-3 border-b border-border dark:border-white/10 pb-2 text-navy dark:text-white">الإشعارات</h3>
                  <div className="space-y-2 text-sm text-navy dark:text-white">
                    <p className="p-3 bg-gray-50 dark:bg-white/5 rounded-lg border border-transparent hover:border-gray-200 dark:hover:border-white/20 transition-colors cursor-pointer font-medium">تم اكتمال تحليل طلب شركة النخبة التجارية.</p>
                    <p className="p-3 bg-gray-50 dark:bg-white/5 rounded-lg border border-transparent hover:border-gray-200 dark:hover:border-white/20 transition-colors cursor-pointer font-medium">يوجد طلب بحاجة إلى مراجعة إضافية.</p>
                    <p className="p-3 bg-gray-50 dark:bg-white/5 rounded-lg border border-transparent hover:border-gray-200 dark:hover:border-white/20 transition-colors cursor-pointer font-medium">تم توليد تقرير ملاءة ائتمانية جديد.</p>
                  </div>
                </div>
              )}

              <button onClick={() => setShowHelpModal(true)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="h-8 w-px bg-border"></div>
            
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
              <div className="text-left hidden md:block">
                <p className="text-sm font-bold text-navy">أحمد محمد</p>
                <p className="text-xs text-muted">محلل ائتمان أول</p>
              </div>
              <div className="w-10 h-10 bg-lavender/20 text-navy dark:text-lavender rounded-full flex items-center justify-center border border-lavender/30">
                <User className="w-5 h-5" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">{children}</main>

        {/* Help Modal */}
        {showHelpModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
            <div className="bg-card w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-border">
              <div className="p-6 border-b border-border flex justify-between items-center">
                <h2 className="text-xl font-bold text-navy">مساعدة سريعة</h2>
                <button onClick={() => setShowHelpModal(false)} className="text-muted hover:text-orange">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-6 space-y-4 text-navy">
                <ul className="list-disc list-inside space-y-3 text-sm leading-relaxed text-muted">
                  <li>ابدأ من <strong className="text-navy">طلب جديد</strong> لإدخال بيانات المنشأة.</li>
                  <li>ارفع ملف القوائم المالية وحركة الحساب البنكي.</li>
                  <li>اضغط <strong className="text-navy">تحليل الملف المرفوع</strong> لعرض المؤشرات.</li>
                  <li>راجع تقرير الملاءة الائتمانية قبل اتخاذ القرار.</li>
                </ul>
                <div className="mt-6 pt-4 border-t border-border flex justify-end">
                  <button onClick={() => setShowHelpModal(false)} className="px-6 py-2 bg-navy text-white rounded-lg font-bold hover:bg-navy/90 transition shadow-sm">
                    إغلاق
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
