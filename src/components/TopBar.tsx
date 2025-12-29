import { Search, Menu, Plus } from 'lucide-react';

function TopBar() {
  return (
    <div className="bg-white border-b border-gray-200 px-3 sm:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder='Try searching "insights"'
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Menu className="w-5 h-5 text-gray-600 cursor-pointer hidden sm:block" />
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-orange-400 via-pink-400 to-purple-400 cursor-pointer"></div>
          <button className="w-7 h-7 sm:w-8 sm:h-8 bg-[#E91E63] rounded-full flex items-center justify-center text-white hover:bg-[#D81B60] transition-colors">
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
