import { Star, Clock, List, Target, LayoutDashboard, FileText, ChevronDown, ChevronRight, FolderOpen, Search, Settings } from 'lucide-react';
import { useState } from 'react';

function Sidebar() {
  const [sharedExpanded, setSharedExpanded] = useState(true);
  const [reportsExpanded, setReportsExpanded] = useState(true);
  const [shareWithMeExpanded, setShareWithMeExpanded] = useState(true);
  const [myReportsExpanded, setMyReportsExpanded] = useState(true);

  return (
    <div className="hidden lg:flex w-[280px] bg-white flex-col h-full border-r border-gray-200">
      <div className="p-4 flex items-center gap-3 border-b border-gray-200">
        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-lg">C</span>
        </div>
        <span className="font-semibold text-sm">Codename.com</span>
        <ChevronDown className="w-4 h-4 ml-auto text-gray-400" />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
            <Star className="w-4 h-4" />
            <span>Starred</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
            <Clock className="w-4 h-4" />
            <span>Recent</span>
          </div>
        </div>

        <div className="px-4 py-2">
          <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 font-medium">
            <List className="w-4 h-4" />
            <span>Sales list</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 font-medium">
            <Target className="w-4 h-4" />
            <span>Goals</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-white bg-[#E91E63] rounded-lg font-medium">
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
            <button className="ml-auto">+</button>
          </div>
        </div>

        <div className="px-4 py-2 space-y-1">
          <div className="px-2 py-1.5 text-sm text-gray-700 font-medium">Codename</div>

          <div>
            <div
              className="flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 rounded-lg"
              onClick={() => setSharedExpanded(!sharedExpanded)}
            >
              {sharedExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
              <span>Shared with me</span>
            </div>

            {sharedExpanded && (
              <div className="ml-4 space-y-0.5">
                <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">Cargo2go</div>
                <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer flex items-center justify-between">
                  <span>Cloudz3r</span>
                  <span className="w-4 h-4 bg-[#E91E63] rounded text-white text-xs flex items-center justify-center">2</span>
                </div>
                <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">Idioma</div>
                <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">Syllables</div>
                <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">x-Qb</div>
              </div>
            )}
          </div>

          <div>
            <div
              className="flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 rounded-lg"
              onClick={() => setReportsExpanded(!reportsExpanded)}
            >
              <span>Reports</span>
              <button className="ml-auto">+</button>
            </div>

            {reportsExpanded && (
              <div className="ml-4 space-y-0.5">
                <div>
                  <div
                    className="flex items-center gap-2 px-2 py-1.5 text-sm text-gray-600 cursor-pointer hover:bg-gray-50 rounded-lg"
                    onClick={() => setShareWithMeExpanded(!shareWithMeExpanded)}
                  >
                    {shareWithMeExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                    <span>Share with me</span>
                  </div>
                  {shareWithMeExpanded && (
                    <div className="ml-4 space-y-0.5">
                      <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">Deals by user</div>
                      <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">Deal duration</div>
                    </div>
                  )}
                </div>

                <div>
                  <div
                    className="flex items-center gap-2 px-2 py-1.5 text-sm text-gray-600 cursor-pointer hover:bg-gray-50 rounded-lg"
                    onClick={() => setMyReportsExpanded(!myReportsExpanded)}
                  >
                    {myReportsExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                    <span>My reports</span>
                  </div>
                  {myReportsExpanded && (
                    <div className="ml-4 space-y-0.5">
                      <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">Emails received</div>
                      <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">Deal duration</div>
                      <div className="px-3 py-1.5 text-sm text-[#E91E63] hover:bg-gray-50 rounded-lg cursor-pointer font-medium">New report</div>
                      <div className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer flex items-center justify-between">
                        <span>Analytics</span>
                        <span className="w-4 h-4 bg-[#E91E63] rounded text-white text-xs flex items-center justify-center">2</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-gray-500 cursor-pointer hover:bg-gray-50 rounded-lg">
            <FolderOpen className="w-4 h-4" />
            <span>Manage folders</span>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 space-y-2">
        <button className="w-full flex items-center justify-center p-2 hover:bg-gray-50 rounded-lg">
          <Search className="w-5 h-5 text-gray-600" />
        </button>
        <button className="w-full flex items-center justify-center p-2 hover:bg-gray-50 rounded-lg">
          <Settings className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
