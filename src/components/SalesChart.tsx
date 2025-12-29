import { TrendingUp, ExternalLink } from 'lucide-react';

function SalesChart() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="px-3 py-1 bg-pink-100 rounded-full">
            <span className="text-xs font-medium text-[#E91E63]">Top sales</span>
            <TrendingUp className="w-3 h-3 inline ml-1 text-[#E91E63]" />
          </div>
          <div className="px-3 py-1 bg-orange-100 rounded-full">
            <span className="text-xs font-medium text-orange-600">Sales streak</span>
            <TrendingUp className="w-3 h-3 inline ml-1 text-orange-600" />
          </div>
          <div className="px-3 py-1 bg-yellow-100 rounded-full">
            <span className="text-xs font-medium text-yellow-600">Top review</span>
            <TrendingUp className="w-3 h-3 inline ml-1 text-yellow-600" />
          </div>
        </div>

        <div className="text-sm text-gray-600 mb-2">Work with platforms</div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-pink-500 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.628 0-12 5.373-12 12s5.372 12 12 12 12-5.373 12-12-5.372-12-12-12zm9.304 17.652c-.372.115-.771.184-1.184.184-2.314 0-4.186-1.872-4.186-4.186 0-2.313 1.872-4.186 4.186-4.186.413 0 .812.069 1.184.184-1.145-4.227-5.003-7.333-9.622-7.333-5.406 0-9.788 4.382-9.788 9.788s4.382 9.788 9.788 9.788c4.619 0 8.477-3.106 9.622-7.333z"/>
                </svg>
              </div>
              <span className="text-sm text-gray-700">Dribbble</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                </svg>
              </div>
              <span className="text-sm text-gray-700">Instagram</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-2 bg-pink-50 rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-900">Google</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#E91E63]">14.1%</span>
              <span className="px-2 py-0.5 bg-[#E91E63] text-white text-xs rounded-full">$156,841</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">28.1%</span>
            <span className="text-gray-400">$44,072</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-black"></div>
              <span className="text-gray-700">5.4%</span>
            </div>
            <span className="text-gray-400">$8,469</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-gray-300"></div>
              <span className="text-gray-700">Other</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-gray-700">7.1%</span>
              <span className="text-gray-400">$11,135</span>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Sales dynamic</span>
            <ExternalLink className="w-4 h-4 text-gray-400" />
          </div>

          <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
            <span>U 1</span>
            <span>W 5</span>
            <span>W 7</span>
            <span>U 9</span>
            <span>W 11</span>
          </div>

          <div className="text-3xl font-bold text-gray-900 mb-1">45.3% <span className="text-xl text-gray-300">$71,048</span></div>

          <div className="relative h-24 mb-2">
            <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
              <polyline
                points="0,80 50,70 100,75 150,60 200,50 250,55 300,45 350,40 400,35"
                fill="none"
                stroke="#E91E63"
                strokeWidth="2"
              />
              <polyline
                points="0,85 50,80 100,82 150,70 200,65 250,68 300,60 350,55 400,50"
                fill="none"
                stroke="#4CAF50"
                strokeWidth="2"
              />
              <polyline
                points="0,90 50,88 100,90 150,85 200,80 250,82 300,75 350,70 400,65"
                fill="none"
                stroke="#2196F3"
                strokeWidth="2"
              />
              <circle cx="150" cy="60" r="4" fill="#E91E63" stroke="white" strokeWidth="2" />
              <circle cx="250" cy="55" r="4" fill="#4CAF50" stroke="white" strokeWidth="2" />
              <circle cx="350" cy="40" r="4" fill="#2196F3" stroke="white" strokeWidth="2" />
            </svg>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
          <div className="w-6 h-6 rounded-full bg-gray-300 overflow-hidden">
            <img src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Eren Y." className="w-full h-full object-cover" />
          </div>
          <span className="text-sm text-gray-700">Eren Y.</span>
          <span className="text-sm font-medium text-gray-900 ml-auto">$117,115</span>
          <span className="px-2 py-0.5 bg-gray-900 text-white text-xs rounded-full">22</span>
          <span className="text-sm text-gray-700">84</span>
          <span className="text-sm text-gray-700">0.79</span>
          <span className="text-sm text-gray-700">32%</span>
          <span className="px-2 py-0.5 bg-gray-900 text-white text-xs rounded-full">6</span>
          <span className="text-sm text-gray-700">15</span>
        </div>
      </div>
    </div>
  );
}

export default SalesChart;