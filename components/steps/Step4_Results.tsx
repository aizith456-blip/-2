
import React from 'react';
import { PostPage } from '../../types';
import { Download, RefreshCw, Send, CheckCircle2, LayoutGrid } from 'lucide-react';

interface Step4Props {
  pages: PostPage[];
  onReset: () => void;
  onBackToOutline: () => void;
}

const Step4_Results: React.FC<Step4Props> = ({ pages, onReset, onBackToOutline }) => {
  const downloadAll = () => {
    pages.forEach((page, i) => {
      if (page.imageUrl) {
        const link = document.createElement('a');
        link.href = page.imageUrl;
        link.download = `xhs-post-page-${i + 1}.png`;
        link.click();
      }
    });
  };

  return (
    <div className="p-10 max-w-7xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900">创作完成</h1>
          <p className="text-gray-400 mt-2 flex items-center space-x-2">
            <CheckCircle2 size={16} className="text-green-500" />
            <span>恭喜！你的小红书图文已生成完毕，共 {pages.length} 张</span>
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={onReset}
            className="px-6 py-2 rounded-full border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <RefreshCw size={18} />
            <span>再来一篇</span>
          </button>
          <button 
            onClick={downloadAll}
            className="px-8 py-2 rounded-full xhs-gradient text-white font-bold shadow-lg shadow-red-100 flex items-center space-x-2"
          >
            <Download size={18} />
            <span>一键下载全部</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pages.map((page, i) => (
            <div key={page.id} className="group space-y-4">
              <div className="aspect-[3/4] bg-gray-50 rounded-2xl overflow-hidden shadow-md relative ring-1 ring-gray-100">
                {page.imageUrl && (
                  <>
                    <img src={page.imageUrl} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 p-6 flex flex-col pointer-events-none">
                       {/* Simplified mock text overlay to simulate XHS look */}
                       <div className="bg-white/80 backdrop-blur-sm p-3 rounded-lg border border-white/50 shadow-lg">
                          <h3 className="text-sm font-black text-gray-800 line-clamp-2 leading-tight">{page.title}</h3>
                          {page.subtitle && <p className="text-[10px] font-bold text-gray-500 mt-1 line-clamp-1">{page.subtitle}</p>}
                       </div>
                       <div className="mt-auto space-y-1">
                          <div className="bg-black/40 backdrop-blur-sm p-2 rounded-lg text-white/90 text-[10px] line-clamp-3">
                            {page.content}
                          </div>
                       </div>
                    </div>
                    <div className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-full bg-black/40 text-white text-xs font-bold backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                        {i + 1}
                    </div>
                  </>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center space-x-4">
                  <a 
                    href={page.imageUrl} 
                    download={`page-${i+1}.png`}
                    className="p-3 bg-white rounded-full text-gray-800 hover:text-red-500 transition-colors shadow-xl"
                  >
                    <Download size={20} />
                  </a>
                  <button className="p-3 bg-white rounded-full text-gray-800 hover:text-red-500 transition-colors shadow-xl">
                    <RefreshCw size={20} />
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Page {i + 1}</span>
                <button className="text-xs font-bold text-red-400 flex items-center space-x-1 hover:underline">
                    <Download size={12} />
                    <span>下载单张</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center space-x-6 pt-4">
         <button 
           onClick={onBackToOutline}
           className="text-gray-400 hover:text-gray-600 flex items-center space-x-2 text-sm font-medium transition-colors"
         >
           <LayoutGrid size={16} />
           <span>回到大纲修改</span>
         </button>
         <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
         <button className="text-gray-400 hover:text-gray-600 flex items-center space-x-2 text-sm font-medium transition-colors">
           <Send size={16} />
           <span>分享项目</span>
         </button>
      </div>
    </div>
  );
};

export default Step4_Results;
