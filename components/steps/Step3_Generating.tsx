
import React from 'react';
import { PostPage } from '../../types';
import { RefreshCw, Loader2 } from 'lucide-react';

interface Step3Props {
  pages: PostPage[];
}

const Step3_Generating: React.FC<Step3Props> = ({ pages }) => {
  const generatedCount = pages.filter(p => !!p.imageUrl).length;
  const progress = Math.round((generatedCount / pages.length) * 100);

  return (
    <div className="p-10 max-w-7xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900">生成结果</h1>
          <p className="text-gray-400 mt-2">正在生成第 {generatedCount + 1} / {pages.length} 页</p>
        </div>
        <button className="px-6 py-2 rounded-full border border-gray-200 text-gray-400 font-medium cursor-not-allowed">
          返回大纲
        </button>
      </div>

      <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 space-y-12">
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <span className="text-sm font-bold text-gray-700">生成进度</span>
            <span className="text-sm font-black text-red-500">{progress}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full xhs-gradient transition-all duration-500" 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {pages.map((page, i) => (
            <div key={page.id} className="space-y-2">
              <div className="aspect-[3/4] bg-gray-50 rounded-xl overflow-hidden border border-gray-50 relative">
                {page.imageUrl ? (
                  <img src={page.imageUrl} alt="" className="w-full h-full object-cover animate-in fade-in zoom-in duration-500" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center space-y-3">
                    <Loader2 className="animate-spin text-red-200" size={32} />
                    <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">生成中...</span>
                  </div>
                )}
              </div>
              <p className="text-[10px] text-gray-400 text-center font-bold">Page {i + 1}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Step3_Generating;
