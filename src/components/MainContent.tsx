import { Plus, Share2, Download, MoreVertical, ChevronDown, Star, TrendingUp, TrendingDown, BarChart3, SlidersHorizontal } from 'lucide-react';
import MetricCard from './MetricCard';
import DataTable from './DataTable';
import PlatformCards from './PlatformCards';
import SalesChart from './SalesChart';

function MainContent() {
  return (
    <div className="flex-1 overflow-auto bg-[#E8E5E1] p-3 sm:p-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="bg-white rounded-2xl shadow-sm p-3 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
            <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto">
              <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                <Plus className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden border-2 border-white">
                  <img src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Armin A." className="w-full h-full object-cover" />
                </div>
                <span className="text-xs text-gray-600">Armin A.</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden border-2 border-white">
                  <img src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Eren Y." className="w-full h-full object-cover" />
                </div>
                <span className="text-xs text-gray-600">Eren Y.</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium border-2 border-white">
                  MA
                </div>
                <span className="text-xs text-gray-600">Mikasa A.</span>
              </div>

              <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-50 rounded-lg">
                <Share2 className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-50 rounded-lg">
                <Download className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-50 rounded-lg">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-3">
            <h1 className="text-2xl sm:text-3xl font-light text-gray-300">New report</h1>

            <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200">
                <div className="w-5 h-5 rounded-full bg-white border-2 border-black"></div>
                <span className="text-sm text-gray-700">Timeframe</span>
              </div>

              <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                Sep 1 - Nov 30, 2023
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Revenue Section - Full Width Single Row */}
          <div className="mb-8">
            <h2 className="text-sm text-gray-500 mb-4">Revenue</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div>
                <div className="flex flex-wrap items-baseline gap-2 mb-3">
                  <span className="text-3xl sm:text-5xl font-bold text-gray-900">$528,976</span>
                  <span className="text-2xl sm:text-3xl font-light text-gray-300">.82</span>
                  <span className="px-2 py-1 bg-[#E91E63] text-white text-xs rounded-full font-medium">-7.9%</span>
                  <span className="px-2 py-1 bg-pink-100 text-[#E91E63] text-xs rounded-full font-medium">$27,335.04</span>
                </div>
                <p className="text-xs text-gray-500">vs prev. $601,641,173 Jun 1 - Aug 31, 2023 <ChevronDown className="w-3 h-3 inline" /></p>
              </div>

              {/* Revenue Breakdown - Single Horizontal Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div className="flex flex-col items-center text-center p-3">
                  <div className="w-12 h-12 lg:w-10 lg:h-10 rounded-full bg-gray-300 overflow-hidden mx-auto mb-2">
                    <img src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100" alt="User" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-sm font-medium text-gray-900">$209,633</div>
                  <div className="text-xs text-gray-500 mt-1">39.63%</div>
                </div>

                <div className="flex flex-col items-center text-center p-3">
                  <div className="w-12 h-12 lg:w-10 lg:h-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium mx-auto mb-2">
                    MA
                  </div>
                  <div className="text-sm font-medium text-gray-900">$156,841</div>
                  <div className="text-xs text-gray-500 mt-1">29.65%</div>
                </div>

                <div className="flex flex-col items-center text-center p-3">
                  <div className="w-12 h-12 lg:w-10 lg:h-10 rounded-full bg-gray-300 overflow-hidden mx-auto mb-2">
                    <img src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100" alt="User" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-sm font-medium text-gray-900">$117,115</div>
                  <div className="text-xs text-gray-500 mt-1">22.14%</div>
                </div>

                <div className="flex flex-col items-center text-center p-3">
                  <div className="w-12 h-12 lg:w-10 lg:h-10 rounded-full bg-black flex items-center justify-center mx-auto mb-2">
                    <span className="text-white font-bold text-sm">C</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">$45,386</div>
                  <div className="text-xs text-gray-500 mt-1">8.58%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Metric Cards - Single Perfect Horizontal Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
            <MetricCard
              title="Top sales"
              value="72"
              subtitle="Mikasa"
              icon="user"
              iconColor="bg-blue-500"
            />

            <MetricCard
              title="Best deal"
              value="Rolf Inc."
              icon="star"
              iconColor="bg-black"
              hasStarIcon
            />

            <MetricCard
              title="Deals"
              value="5"
              trend="down"
              trendValue="40%"
            />

            <MetricCard
              title="Value"
              value="$288"
              trend="up"
              trendValue="7.9%"
              badge
            />

            <MetricCard
              title="Win rate"
              value="41%"
              trend="up"
              trendValue="1.2%"
            />
          </div>

          <button className="w-full px-6 py-2 bg-black text-white text-sm rounded-full hover:bg-gray-800 mb-6">
            Details
          </button>
        </div>

        <DataTable />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <PlatformCards />
          <SalesChart />
        </div>
      </div>
    </div>
  );
}

export default MainContent;
