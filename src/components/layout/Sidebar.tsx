import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import { supabase } from '@/integrations/supabase/client';
import {
  LayoutDashboard,
  Award,
  ClipboardCheck,
  BarChart3,
  ListTodo,
  FileText,
  GraduationCap,
  MessageSquare,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Target,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from 'sonner';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, labelKey: 'nav.dashboard' },
  { path: '/standards', icon: Award, labelKey: 'nav.standards' },
  { path: '/assessment', icon: ClipboardCheck, labelKey: 'nav.assessment' },
  { path: '/gap-analysis', icon: BarChart3, labelKey: 'nav.gapAnalysis' },
  { path: '/improvement', icon: ListTodo, labelKey: 'nav.improvement' },
  { path: '/templates', icon: FileText, labelKey: 'nav.templates' },
  { path: '/training', icon: GraduationCap, labelKey: 'nav.training' },
  { path: '/consultations', icon: MessageSquare, labelKey: 'nav.consultations' },
  { path: '/settings', icon: Settings, labelKey: 'nav.settings' },
];

export function Sidebar() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { isSidebarCollapsed, toggleSidebar, logout, language } = useAppStore();
  const isRTL = language === 'ar';

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      logout();
      toast.success(t('common.success'), {
        description: 'Logged out successfully',
      });
      navigate('/login');
    } catch (error) {
      toast.error(t('common.error'), {
        description: 'Failed to logout',
      });
    }
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isSidebarCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={cn(
        'fixed top-0 h-screen bg-sidebar border-sidebar-border z-40 flex flex-col',
        isRTL ? 'right-0 border-l' : 'left-0 border-r'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
        <AnimatePresence mode="wait">
          {!isSidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-sidebar-foreground">
                {t('common.appName')}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        
        {isSidebarCollapsed && (
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow mx-auto">
            <Target className="w-6 h-6 text-primary-foreground" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          const linkContent = (
            <NavLink
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                'hover:bg-sidebar-accent group',
                isActive && 'bg-sidebar-accent text-sidebar-primary',
                !isActive && 'text-sidebar-foreground/70 hover:text-sidebar-foreground'
              )}
            >
              <Icon
                className={cn(
                  'w-5 h-5 shrink-0 transition-colors',
                  isActive && 'text-sidebar-primary'
                )}
              />
              <AnimatePresence mode="wait">
                {!isSidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="font-medium whitespace-nowrap overflow-hidden"
                  >
                    {t(item.labelKey)}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className={cn(
                    'absolute w-1 h-6 rounded-full bg-sidebar-primary',
                    isRTL ? 'left-0' : 'right-0'
                  )}
                />
              )}
            </NavLink>
          );

          return isSidebarCollapsed ? (
            <Tooltip key={item.path} delayDuration={0}>
              <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
              <TooltipContent side={isRTL ? 'left' : 'right'} className="font-medium">
                {t(item.labelKey)}
              </TooltipContent>
            </Tooltip>
          ) : (
            <div key={item.path} className="relative">
              {linkContent}
            </div>
          );
        })}
      </nav>

      {/* Logout & Collapse */}
      <div className="p-3 border-t border-sidebar-border space-y-2">
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                'w-full justify-start gap-3 text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10',
                isSidebarCollapsed && 'justify-center px-2'
              )}
              onClick={handleLogout}
            >
              <LogOut className="w-5 h-5" />
              {!isSidebarCollapsed && <span>{t('nav.logout')}</span>}
            </Button>
          </TooltipTrigger>
          {isSidebarCollapsed && (
            <TooltipContent side={isRTL ? 'left' : 'right'}>{t('nav.logout')}</TooltipContent>
          )}
        </Tooltip>

        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className="w-full justify-center text-sidebar-foreground/50 hover:text-sidebar-foreground"
        >
          {isSidebarCollapsed ? (
            isRTL ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />
          ) : (
            isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />
          )}
        </Button>
      </div>
    </motion.aside>
  );
}
