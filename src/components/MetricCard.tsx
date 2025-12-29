import { TrendingUp, TrendingDown, Star } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: string;
  iconColor?: string;
  trend?: 'up' | 'down';
  trendValue?: string;
  badge?: boolean;
  hasStarIcon?: boolean;
}

function MetricCard({ title, value, subtitle, icon, iconColor, trend, trendValue, badge, hasStarIcon }: MetricCardProps) {
  return (
    <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
      <div className="text-xs text-gray-500 mb-2">{title}</div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-bold text-gray-900">{value}</div>
          {subtitle && (
            <div className="flex items-center gap-1 mt-1">
              {icon === 'user' && (
                <div className={`w-4 h-4 rounded-full ${iconColor} flex items-center justify-center text-white text-[8px] font-medium`}>
                  M
                </div>
              )}
              <span className="text-xs text-gray-600">{subtitle}</span>
            </div>
          )}
          {trend && trendValue && (
            <div className="flex items-center gap-1 mt-1">
              {trend === 'up' ? (
                <TrendingUp className="w-3 h-3 text-green-500" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-500" />
              )}
              <span className="text-xs text-gray-600">{trendValue}</span>
            </div>
          )}
        </div>
        {hasStarIcon && (
          <div className={`w-6 h-6 ${iconColor} rounded flex items-center justify-center`}>
            <Star className="w-3 h-3 text-white fill-white" />
          </div>
        )}
        {badge && (
          <div className="px-2 py-0.5 bg-[#E91E63] text-white text-xs rounded-full">
            $288
          </div>
        )}
      </div>
    </div>
  );
}

export default MetricCard;
