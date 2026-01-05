import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  iconBgColor?: string;
  iconColor?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
}

export function StatCard({
  title,
  value,
  icon,
  iconBgColor = 'bg-indigo-100 dark:bg-indigo-900/30',
  iconColor = 'text-indigo-600 dark:text-indigo-400',
  trend,
  subtitle,
}: StatCardProps) {
  return (
    <div className="bg-white dark:bg-[#18181B] rounded-lg p-6 border border-black/10 dark:border-white/10 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{title}</p>
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">{value}</h3>
          {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>}
        </div>
        {icon && (
          <div
            className={`w-12 h-12 rounded-lg ${iconBgColor} flex items-center justify-center flex-shrink-0`}
          >
            <div className={iconColor}>{icon}</div>
          </div>
        )}
      </div>
      {trend && (
        <div className={`text-sm ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {trend.isPositive ? '+' : ''}
          {trend.value}% from last month
        </div>
      )}
    </div>
  );
}
