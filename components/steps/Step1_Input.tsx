
import React, { useState } from 'react';
import { Search, Image as ImageIcon, Sparkles, TrendingUp, RefreshCw } from 'lucide-react';

interface Step1Props {
  onStart: (topic: string) => void;
  isLoading: boolean;
}

const Step1_Input: React.FC<Step1Props> = ({ onStart, isLoading }) => {
  const [topic, setTopic] = useState('');

  const trendingTopics = [
    { label: '#OOTD 每日穿搭', count: '234w' },
    { label: '#探店日记', count: '189w' },
    { label: '#低脂减肥餐', count: '156w' },
    { label: '#家居改造', count: '120w' },
  ];

  const examples = [
    "秋冬显白美甲（暗广一个：默子牌美甲），符合我的风格生成",
    "职场新人必看的高级感工位布置",
    "如何利用周末两天在杭州玩得开心又出片",
  ];

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center p-6">
      {/* Animated background covers */}
      <div className="absolute inset-0 z-0 opacity-10 blur-sm pointer-events-none">
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 rotate-12 -translate-y-24">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-gray-300 rounded-lg shadow-lg">
              <img src={`https://picsum.photos/seed/bg${i}/300/400`} alt="" className="w-full h-full object-cover rounded-lg" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 w-full max-w-4xl space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-red-50 text-red-500 rounded-full text-xs font-semibold tracking-wide border border-red-100">
            <Sparkles size={14} />
            <span>AI 驱动的红墨创作助手</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
            让传播不再需要门槛，让创作从未如此简单
          </h1>
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 xhs-text-gradient">
            灵感一触即发
          </h2>
          <p className="text-gray-500 text-lg">输入你的创意主题，让 AI 帮你生成爆款标题、正文和封面图</p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50 space-y-6">
          <div className="relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={24} />
            </div>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="输入主题，例如：秋冬显白美甲..."
              className="w-full bg-gray-50/50 border-0 rounded-2xl pl-16 pr-6 py-8 text-xl focus:ring-4 focus:ring-red-100 transition-all resize-none min-h-[140px]"
            />
            <div className="absolute bottom-6 right-6 flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                <ImageIcon size={24} />
              </button>
              <button
                disabled={!topic || isLoading}
                onClick={() => onStart(topic)}
                className={`xhs-gradient text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-red-200 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2`}
              >
                {isLoading ? <RefreshCw className="animate-spin" size={20} /> : null}
                <span>{isLoading ? '生成大纲中...' : '生成大纲'}</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="text-sm text-gray-400 mr-2">试试这些：</span>
            {examples.map((ex, i) => (
              <button 
                key={i}
                onClick={() => setTopic(ex)}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex-1">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <Sparkles size={18} />
                </div>
                <h3 className="font-bold text-gray-800">最近创作</h3>
              </div>
              <button className="text-xs text-gray-400">全部记录</button>
            </div>
            <div className="h-40 flex items-center justify-center text-gray-300 italic">
              暂无最近记录
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex-1">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                  <TrendingUp size={18} />
                </div>
                <h3 className="font-bold text-gray-800">全站热搜</h3>
              </div>
              <button className="text-gray-400"><RefreshCw size={14} /></button>
            </div>
            <div className="space-y-4">
              {trendingTopics.map((topic, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className={`italic font-bold w-4 ${i < 3 ? 'text-red-500' : 'text-gray-300'}`}>{i + 1}</span>
                    <span className="text-sm text-gray-700 font-medium">{topic.label}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-gray-400">
                    <TrendingUp size={12} className="text-red-400" />
                    <span>{topic.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step1_Input;
