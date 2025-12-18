
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Step1_Input from './components/steps/Step1_Input';
import Step2_Outline from './components/steps/Step2_Outline';
import Step3_Generating from './components/steps/Step3_Generating';
import Step4_Results from './components/steps/Step4_Results';
import { AppStep, PostPage, CreationHistory } from './types';
import { generateOutline, generatePageImage } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('creation');
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.IDLE);
  const [topic, setTopic] = useState('');
  const [pages, setPages] = useState<PostPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<CreationHistory[]>([]);

  const handleStartCreation = async (userTopic: string) => {
    setLoading(true);
    setTopic(userTopic);
    try {
      const outline = await generateOutline(userTopic);
      setPages(outline);
      setCurrentStep(AppStep.EDIT_OUTLINE);
    } catch (error) {
      console.error("Failed to generate outline", error);
      alert("生成大纲失败，请重试。");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePage = (id: string, updates: Partial<PostPage>) => {
    setPages(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const handleDeletePage = (id: string) => {
    setPages(prev => prev.filter(p => p.id !== id));
  };

  const handleAddPage = () => {
    const newId = `page-${Date.now()}`;
    setPages(prev => [...prev, {
      id: newId,
      type: '内容',
      title: '新页面',
      content: '',
      visualPrompt: 'a clean aesthetic background'
    }]);
  };

  const handleStartGenerating = async () => {
    setCurrentStep(AppStep.GENERATING);
    const updatedPages = [...pages];
    
    for (let i = 0; i < updatedPages.length; i++) {
      try {
        const imageUrl = await generatePageImage(updatedPages[i]);
        if (imageUrl) {
          updatedPages[i] = { ...updatedPages[i], imageUrl };
          setPages([...updatedPages]); // Update live to show progress
        }
      } catch (error) {
        console.error(`Failed to generate image for page ${i}`, error);
      }
    }
    
    setCurrentStep(AppStep.RESULT);
    const newHistory: CreationHistory = {
      id: Date.now().toString(),
      topic,
      timestamp: Date.now(),
      pages: updatedPages
    };
    setHistory(prev => [newHistory, ...prev]);
  };

  const renderHistory = () => (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-8 text-gray-800">历史记录</h1>
      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-96 text-gray-400">
          <div className="bg-gray-100 p-6 rounded-full mb-4">
            <History size={48} className="text-gray-300" />
          </div>
          <p>暂无创作历史，去开始你的第一篇爆款吧！</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map(item => (
            <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="aspect-[3/4] bg-gray-50 rounded-xl overflow-hidden mb-4 relative group">
                {item.pages[0]?.imageUrl ? (
                  <img src={item.pages[0].imageUrl} alt="Cover" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 italic">No image</div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => {
                        setPages(item.pages);
                        setTopic(item.topic);
                        setCurrentStep(AppStep.RESULT);
                        setActiveTab('creation');
                    }}
                    className="bg-white text-gray-800 px-4 py-2 rounded-full font-medium"
                  >
                    查看详情
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-gray-800 line-clamp-1">{item.topic}</h3>
              <p className="text-xs text-gray-400 mt-1">{new Date(item.timestamp).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'history' ? (
          renderHistory()
        ) : (
          <div className="h-full">
            {currentStep === AppStep.IDLE && (
              <Step1_Input onStart={handleStartCreation} isLoading={loading} />
            )}
            {currentStep === AppStep.EDIT_OUTLINE && (
              <Step2_Outline 
                pages={pages} 
                onUpdate={handleUpdatePage}
                onDelete={handleDeletePage}
                onAdd={handleAddPage}
                onGenerate={handleStartGenerating}
                onBack={() => setCurrentStep(AppStep.IDLE)}
              />
            )}
            {currentStep === AppStep.GENERATING && (
              <Step3_Generating pages={pages} />
            )}
            {currentStep === AppStep.RESULT && (
              <Step4_Results 
                pages={pages} 
                onReset={() => {
                  setCurrentStep(AppStep.IDLE);
                  setPages([]);
                  setTopic('');
                }}
                onBackToOutline={() => setCurrentStep(AppStep.EDIT_OUTLINE)}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
