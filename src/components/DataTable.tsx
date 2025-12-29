import { SlidersHorizontal, ChevronDown, BarChart3 } from 'lucide-react';

function DataTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-3 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
            <div className="flex flex-col gap-0.5">
              <div className="w-3 h-0.5 bg-gray-400"></div>
              <div className="w-3 h-0.5 bg-gray-400"></div>
              <div className="w-3 h-0.5 bg-gray-400"></div>
            </div>
            <ChevronDown className="w-3 h-3" />
          </button>

          <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200">
            Filters
            <SlidersHorizontal className="w-3 h-3" />
          </button>

          <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
            <BarChart3 className="w-3 h-3" />
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>

        <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200">
          Filters
          <SlidersHorizontal className="w-3 h-3" />
        </button>
      </div>

      <div className="overflow-x-auto -mx-3 sm:mx-0">
      <table className="w-full min-w-[600px]">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left text-xs text-gray-500 font-medium pb-3">Sales</th>
            <th className="text-left text-xs text-gray-500 font-medium pb-3">Revenue</th>
            <th className="text-left text-xs text-gray-500 font-medium pb-3">Leads</th>
            <th className="text-left text-xs text-gray-500 font-medium pb-3">KPI</th>
            <th className="text-left text-xs text-gray-500 font-medium pb-3">W/L</th>
            <th className="text-right pb-3"></th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-100">
            <td className="py-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-300 overflow-hidden">
                  <img src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Armin A." className="w-full h-full object-cover" />
                </div>
                <span className="text-sm text-gray-700">Armin A.</span>
              </div>
            </td>
            <td className="py-3 text-sm text-gray-900">$209,633</td>
            <td className="py-3">
              <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded-full">441</span>
            </td>
            <td className="py-3 text-sm text-gray-700">118</td>
            <td className="py-3 text-sm text-gray-700">0.84</td>
            <td className="py-3 text-sm text-gray-700">31%</td>
            <td className="py-3">
              <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded-full">12</span>
            </td>
            <td className="py-3 text-sm text-gray-700">29</td>
          </tr>

          <tr className="border-b border-gray-100">
            <td className="py-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px] font-medium">
                  MA
                </div>
                <span className="text-sm text-gray-700">Mikasa A.</span>
              </div>
            </td>
            <td className="py-3 text-sm text-gray-900">$156,841</td>
            <td className="py-3">
              <span className="px-2 py-1 bg-gray-700 text-white text-xs rounded-full">574</span>
            </td>
            <td className="py-3 text-sm text-gray-700">103</td>
            <td className="py-3 text-sm text-gray-700">0.89</td>
            <td className="py-3 text-sm text-gray-700">39%</td>
            <td className="py-3">
              <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded-full">21</span>
            </td>
            <td className="py-3 text-sm text-gray-700">33</td>
            <td className="py-3">
              <button className="w-6 h-6 bg-[#E91E63] rounded-full flex items-center justify-center text-white hover:bg-[#D81B60]">
                →
              </button>
            </td>
          </tr>

          <tr>
            <td className="py-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-300 overflow-hidden">
                  <img src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Eren Y." className="w-full h-full object-cover" />
                </div>
                <span className="text-sm text-gray-700">Eren Y.</span>
              </div>
            </td>
            <td className="py-3 text-sm text-gray-900">$117,115</td>
            <td className="py-3">
              <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded-full">22</span>
            </td>
            <td className="py-3 text-sm text-gray-700">84</td>
            <td className="py-3 text-sm text-gray-700">0.79</td>
            <td className="py-3 text-sm text-gray-700">32%</td>
            <td className="py-3">
              <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded-full">6</span>
            </td>
            <td className="py-3 text-sm text-gray-700">15</td>
          </tr>
        </tbody>
      </table>
      </div>
    </div>
  );
}

export default DataTable;