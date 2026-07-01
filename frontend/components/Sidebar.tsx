'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FilePlus, BarChart3, FileText, Settings, LogOut, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(localStorage.getItem('jusoor_theme') === 'dark');
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      localStorage.setItem('jusoor_theme', 'dark');
      document.documentElement.classList.add('dark');
    } else {
      localStorage.setItem('jusoor_theme', 'light');
      document.documentElement.classList.remove('dark');
    }
  };

  const navItems = [
    { name: 'لوحة التحكم', href: '/', icon: LayoutDashboard },
    { name: 'طلب جديد', href: '/new-request', icon: FilePlus },
    { name: 'التحليل', href: '/credit-analysis', icon: BarChart3 },
    { name: 'التقرير', href: '/report', icon: FileText },
  ];

  return (
    <div className="w-72 bg-[#00162b] text-white min-h-screen flex flex-col shadow-xl z-20 sticky top-0 h-screen">
      <div className="p-8 pb-4 flex items-center gap-4">
        <div className="w-12 h-12 bg-orange rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shrink-0">
          ج
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white mb-0 leading-tight">جسور</h1>
          <p className="text-xs text-lavender font-medium tracking-wide">الائتمان بذكاء</p>
        </div>
      </div>
      
      <div className="px-6 py-4">
        <hr className="border-white/10" />
      </div>

      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.name} href={item.href} 
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${isActive ? 'bg-white/10 text-white font-semibold shadow-inner' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
              <Icon className={`w-5 h-5 ${isActive ? 'text-orange' : ''}`} />
              <span className="text-[15px]">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-6 py-4 mt-auto">
        <hr className="border-white/10 mb-4" />
        <nav className="space-y-1.5">
          <button onClick={toggleDarkMode} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-gray-400 hover:bg-white/5 hover:text-white text-right">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            <span className="text-[15px]">الوضع الداكن</span>
          </button>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-gray-400 hover:bg-white/5 hover:text-white">
            <Settings className="w-5 h-5" />
            <span className="text-[15px]">الإعدادات</span>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-gray-400 hover:bg-red-500/10 hover:text-red-400">
            <LogOut className="w-5 h-5" />
            <span className="text-[15px]">تسجيل الخروج</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
