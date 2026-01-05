import { Outlet, useLocation } from 'react-router';
import { useState, useMemo } from 'react';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { MobileSidebar } from './MobileSidebar';
import { FloatingActionButton } from './FloatingActionButton';
import { PageHeader } from './PageHeader';

/**
 * Get page title and configuration based on current route
 */
function usePageConfig() {
  const location = useLocation();

  const config = useMemo(() => {
    const path = location.pathname;

    // Map routes to page titles and configurations
    if (path === '/dashboard' || path === '/dashboard/') {
      return { title: 'Home', showMonthCarousel: true };
    }
    if (path.startsWith('/dashboard/trucks')) {
      return { title: 'Trucks', showMonthCarousel: false };
    }
    if (path.startsWith('/dashboard/expenses')) {
      return { title: 'Monthly Expenses', showMonthCarousel: true };
    }
    if (path.startsWith('/dashboard/fuel')) {
      return { title: 'Fuel Logs', showMonthCarousel: true };
    }
    if (path.startsWith('/dashboard/maintenance')) {
      return { title: 'Maintenance & Repair', showMonthCarousel: true };
    }
    if (path.startsWith('/dashboard/payroll')) {
      return { title: 'Weekly Payroll', showMonthCarousel: true };
    }
    if (path.startsWith('/dashboard/contributions')) {
      return { title: 'Government Contributions', showMonthCarousel: true };
    }
    if (path.startsWith('/dashboard/compliance')) {
      return { title: 'Registration & Compliance', showMonthCarousel: false };
    }
    if (path.startsWith('/dashboard/reports')) {
      return { title: 'Reports', showMonthCarousel: true };
    }
    if (path.startsWith('/dashboard/profile')) {
      return { title: 'Profile', showMonthCarousel: false };
    }
    if (path.startsWith('/dashboard/feedback')) {
      return { title: 'Feedback', showMonthCarousel: false };
    }
    if (path.startsWith('/dashboard/admin')) {
      return { title: 'Admin', showMonthCarousel: false };
    }

    // Default fallback
    return { title: 'Dashboard', showMonthCarousel: false };
  }, [location.pathname]);

  return config;
}

export function RootLayout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const pageConfig = usePageConfig();

  return (
    <div className="flex h-screen bg-white dark:bg-[#0A0A0A] overflow-hidden">
      {/* Desktop Sidebar - Fixed */}
      <div
        className={`hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 transition-all duration-300 ${
          isSidebarCollapsed ? 'lg:w-20' : 'lg:w-64'
        }`}
      >
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      <MobileSidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />

      {/* Main Content - With left margin to account for fixed sidebar */}
      <div
        className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ${
          isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'
        }`}
      >
        {/* Shared Page Header */}
        <PageHeader title={pageConfig.title} showMonthCarousel={pageConfig.showMonthCarousel} />

        {/* Page Content */}
        <Outlet />
      </div>

      {/* Floating Action Button */}
      <FloatingActionButton />

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav onMenuClick={() => setIsMobileSidebarOpen(true)} />
      </div>
    </div>
  );
}
