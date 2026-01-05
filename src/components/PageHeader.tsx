import { ReactNode } from 'react';
import { HeaderActions } from './HeaderActions';
import { MonthCarousel } from './MonthCarousel';

interface PageHeaderProps {
  /** Page title displayed in the header */
  title: string;
  /** Optional: Show month carousel navigation (default: false) */
  showMonthCarousel?: boolean;
  /** Optional: Additional actions to display on the right side (desktop) */
  rightActions?: ReactNode;
}

/**
 * Reusable page header component used across all authenticated pages
 * Maintains consistent design from the Dashboard
 */
export function PageHeader({ title, showMonthCarousel = false, rightActions }: PageHeaderProps) {
  return (
    <div className="flex-shrink-0 bg-white dark:bg-[#0A0A0A] border-b border-black/10 dark:border-white/10 px-4 lg:px-8 py-4">
      {/* Mobile Header */}
      <div className="flex items-center justify-between gap-3 lg:hidden mb-4">
        <div className="flex items-center gap-3">
          <img src="/icon.svg" alt="LGA Trucking Logo" className="w-10 h-10 object-contain" />
          <h1 className="text-[20px] leading-7 text-[#0A0A0A] dark:text-white">LGA Trucking</h1>
        </div>
        <div className="flex items-center gap-2">
          <HeaderActions />
        </div>
      </div>

      {/* Mobile: Title and actions on same row */}
      <div className="flex items-center justify-between lg:hidden">
        <h2 className="text-2xl leading-8 text-[#0A0A0A] dark:text-white capitalize">{title}</h2>
        {showMonthCarousel && <MonthCarousel />}
        {rightActions && <div className="flex items-center gap-2">{rightActions}</div>}
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:flex items-center justify-between">
        <h2 className="text-2xl leading-8 text-[#0A0A0A] dark:text-white capitalize">{title}</h2>
        <div className="flex items-center gap-4">
          {showMonthCarousel && <MonthCarousel />}
          {rightActions}
          <HeaderActions />
        </div>
      </div>
    </div>
  );
}
