import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function MainLayout() {
  const { isSidebarCollapsed, language } = useAppStore();
  const isRTL = language === 'ar';

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      
      <motion.main
        initial={false}
        animate={{
          marginLeft: isRTL ? 0 : (isSidebarCollapsed ? 80 : 280),
          marginRight: isRTL ? (isSidebarCollapsed ? 80 : 280) : 0,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={cn(
          'min-h-screen pt-16 transition-all duration-300',
          'md:pt-16'
        )}
      >
        <div className="p-4 md:p-6 lg:p-8">
          <Outlet />
        </div>
      </motion.main>
    </div>
  );
}
