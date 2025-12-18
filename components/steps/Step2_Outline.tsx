
import React from 'react';
import { PostPage } from '../../types';
import { ArrowLeft, Play, Plus, X, GripVertical } from 'lucide-react';

interface Step2Props {
  pages: PostPage[];
  onUpdate: (id: string, updates: Partial<PostPage>) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  onGenerate: () => void;
  onBack: () => void;
}

const Step2_Outline: React.FC<Step2Props> = ({ pages, onUpdate, onDelete, onAdd, onGenerate, onBack }) => {
  return (
    <div className="p-10 max-w-7xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900">编辑大纲</h1>
          <p className="text-gray-400 mt-2">调整页面顺序，修改文案，打造完美内容</p>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="px-6 py-2 rounded-full border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <ArrowLeft size={18} />
            <span>上一步</span>
          </button>
          <button 
            onClick={onGenerate}
            className="px-8 py-2 rounded-full xhs-gradient text-white font-bold shadow-lg shadow-red-100 flex items-center space-x-2"
          >
            <Play size={18} />
            <span>开始生成图片</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {pages.map((page, index) => (
          <div key={page.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col min-h-[400px] group relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-gray-300">P{index + 1}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  page.type === '封面' ? 'bg-red-50 text-red-500' : 
                  page.type === '总结' ? 'bg-green-50 text-green-500' : 
                  'bg-blue-50 text-blue-500'
                }`}>
                  {page.type}
                </span>
              </div>
              <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 text-gray-300 hover:text-gray-600"><GripVertical size={14} /></button>
                <button 
                  onClick={() => onDelete(page.id)}
                  className="p-1 text-gray-300 hover:text-red-500"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">标题</label>
                <textarea 
                  value={page.title}
                  onChange={(e) => onUpdate(page.id, { title: e.target.value })}
                  className="w-full text-sm font-bold text-gray-800 border-none p-0 focus:ring-0 resize-none bg-transparent"
                  rows={2}
                />
              </div>

              {page.subtitle !== undefined && (
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">副标题</label>
                  <textarea 
                    value={page.subtitle}
                    onChange={(e) => onUpdate(page.id, { subtitle: e.target.value })}
                    className="w-full text-xs text-gray-500 border-none p-0 focus:ring-0 resize-none bg-transparent"
                    rows={2}
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">正文内容</label>
                <textarea 
                  value={page.content}
                  onChange={(e) => onUpdate(page.id, { content: e.target.value })}
                  className="w-full text-xs text-gray-600 border-none p-0 focus:ring-0 resize-none bg-transparent leading-relaxed"
                  rows={8}
                />
              </div>

              <div className="pt-4 border-t border-gray-50">
                <label className="text-[10px] font-bold text-gray-400 uppercase block mb-2">图片描述词</label>
                <textarea 
                  value={page.visualPrompt}
                  onChange={(e) => onUpdate(page.id, { visualPrompt: e.target.value })}
                  className="w-full text-[10px] text-gray-400 border-none p-0 focus:ring-0 resize-none bg-transparent italic"
                  rows={3}
                />
              </div>
            </div>

            <div className="mt-4 text-[10px] text-gray-300 text-right">
              {page.content.length} 字
            </div>
          </div>
        ))}

        <button 
          onClick={onAdd}
          className="bg-gray-50/50 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center p-6 text-gray-300 hover:border-red-100 hover:text-red-200 transition-all min-h-[400px]"
        >
          <div className="p-4 bg-white rounded-full shadow-sm mb-4">
            <Plus size={32} />
          </div>
          <span className="font-bold">添加页面</span>
        </button>
      </div>
    </div>
  );
};

export default Step2_Outline;
