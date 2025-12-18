
import React from 'react';
import { LayoutGrid, History, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'creation', icon: LayoutGrid, label: '创作中心' },
    { id: 'history', icon: History, label: '历史记录' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0">
      <div className="p-6 mb-4 flex items-center space-x-2">
        <div className="w-8 h-8 rounded-lg xhs-gradient flex items-center justify-center text-white font-bold">红</div>
        <span className="text-xl font-bold text-gray-800">红墨</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id 
                ? 'bg-red-50 text-red-500 font-medium' 
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-gray-50">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden">
            <img src="https://picsum.photos/seed/user123/100/100" alt="Avatar" />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-800">默子</div>
            <div className="text-xs text-gray-400">mozi_creator</div>
          </div>
        </div>
        <button className="flex items-center space-x-2 text-gray-400 hover:text-red-500 transition-colors">
          <LogOut size={18} />
          <span className="text-sm">退出登录</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
