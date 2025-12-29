import { TrendingUp, ChevronDown } from 'lucide-react';

function PlatformCards() {
  const data = [12, 15, 8, 14, 11, 13, 9, 16, 12, 14];
  const maxHeight = Math.max(...data); // 16
  const containerHeight = 128; // 32 * 4 (Tailwind h-32 = 128px)

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Cards unchanged */}
          <div className="bg-pink-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-6 h-6 rounded bg-pink-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.628 0-12 5.373-12 12s5.372 12 12 12 12-5.373 12-12-5.372-12-12-12zm9.304 17.652c-.372.115-.771.184-1.184.184-2.314 0-4.186-1.872-4.186-4.186 0-2.313 1.872-4.186 4.186-4.186.413 0 .812.069 1.184.184-1.145-4.227-5.003-7.333-9.622-7.333-5.406 0-9.788 4.382-9.788 9.788s4.382 9.788 9.788 9.788c4.619 0 8.477-3.106 9.622-7.333z"/>
                </svg>
              </div>
              <span className="text-xs text-gray-500">43%</span>
            </div>
            <div className="text-sm font-medium text-gray-700">Dribbble</div>
            <div className="text-lg font-bold text-gray-900">$227,459</div>
          </div>

          <div className="bg-pink-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                </svg>
              </div>
              <span className="text-xs text-gray-500">27%</span>
            </div>
            <div className="text-sm font-medium text-gray-700">Instagram</div>
            <div className="text-lg font-bold text-gray-900">$142,823</div>
          </div>

          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-6 h-6 rounded bg-blue-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </div>
              <span className="text-xs text-gray-500">11%</span>
            </div>
            <div className="text-sm font-medium text-gray-700">Behance</div>
            <div className="text-lg font-bold text-gray-900">$89,935</div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
                </svg>
              </div>
              <span className="text-xs text-gray-500">7%</span>
            </div>
            <div className="text-sm font-medium text-gray-700">Google</div>
            <div className="text-lg font-bold text-gray-900">$37,028</div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 rounded bg-pink-500"></div>
            <span className="text-xs text-gray-600">Dribbble</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 rounded bg-blue-500"></div>
            <span className="text-xs text-gray-600">Behance</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 rounded bg-gray-400"></div>
            <span className="text-xs text-gray-600">Google</span>
          </div>
        </div>

        <div className="text-xs text-gray-500 mb-2">Deals amount <br />by referrer category <ChevronDown className="w-3 h-3 inline" /></div>

        {/* Fixed Bar Chart Container */}
        <div className="relative h-32 overflow-hidden flex items-end justify-between gap-1">
          {data.map((height, i) => (
            <div key={i} className="flex-1 flex flex-col h-full justify-end">
              <div
                className="bg-gradient-to-t from-pink-500 to-pink-300 rounded-t w-full flex-shrink-0 relative z-10"
                style={{ 
                  height: `${Math.min((height / maxHeight) * (containerHeight * 0.8), containerHeight * 0.8)}px` 
                }}
              >
                {i === 4 && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-[#E91E63] text-white text-xs rounded shadow-lg whitespace-nowrap z-20">
                    $11,635
                  </div>
                )}
                {i === 7 && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-[#E91E63] text-white text-xs rounded shadow-lg whitespace-nowrap z-20">
                    $9,801
                  </div>
                )}
              </div>
              <div className="flex items-center justify-center mt-1 gap-0.5 flex-shrink-0 h-3">
                {[1, 2, 3].map((_, idx) => (
                  <div key={idx} className="w-2 h-2 rounded-full bg-gray-300 border border-white shadow-sm"></div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
          <span>Sep</span>
          <span>Oct</span>
          <span>Nov</span>
        </div>
      </div>

      {/* Second card unchanged */}
      <div className="bg-gradient-to-br from-[#D81B60] to-[#E91E63] rounded-2xl shadow-sm p-6 text-white">
        <div className="mb-4">
          <div className="text-xs opacity-80 mb-1">Platform value</div>
          <div className="text-sm mb-1">Dribbble <ChevronDown className="w-3 h-3 inline" /></div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="text-xs opacity-80">Revenue</div>
            <div className="text-2xl font-bold">$18,552</div>
          </div>

          <div>
            <div className="text-xs opacity-80">Leads</div>
            <div className="text-lg">373 <span className="text-sm opacity-60">97/276</span></div>
          </div>

          <div>
            <div className="text-xs opacity-80">Win/Loss</div>
            <div className="text-lg">18% <span className="text-sm opacity-60">51/318</span></div>
          </div>
        </div>

        <div className="mt-4 text-xs opacity-80">Another platform</div>
      </div>
    </div>
  );
}

export default PlatformCards;


