import React, { useState } from 'react';
import { User, Tab } from '../types';
import PostLoadForm from './PostLoadForm';
import { GoDropLogo, TruckIcon, PackageIcon, VideoIcon, BrainIcon } from './icons';
import VideoGenerator from './VideoGenerator';
import GeminiSearch from './GeminiSearch';
import FindTrucks from './FindTrucks';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.FindTrucks);

  const renderTabContent = () => {
    switch (activeTab) {
      case Tab.FindTrucks:
        return <FindTrucks />;
      case Tab.PostLoad:
        return <PostLoadForm user={user} />;
      case Tab.VideoTool:
        return <VideoGenerator />;
      case Tab.LogisticsAI:
        return <GeminiSearch />;
      default:
        return null;
    }
  };

  const TabButton = ({ tab, icon, label }: { tab: Tab, icon: React.ReactNode, label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex-1 flex flex-col items-center justify-center p-2 text-xs md:text-sm transition-colors duration-300 ${activeTab === tab ? 'text-green-500' : 'text-gray-500 hover:text-green-500'}`}
    >
      {icon}
      <span className="mt-1">{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="flex-shrink-0 bg-white shadow-md p-4 flex items-center justify-between">
        <GoDropLogo className="w-28 h-auto" />
        <div className="text-right">
          <p className="text-sm font-semibold capitalize text-gray-900">{user.type}</p>
          <p className="text-xs text-gray-500">{user.authValue}</p>
        </div>
      </header>
      
      <main className="flex-grow p-4 md:p-6 overflow-y-auto">
        {renderTabContent()}
      </main>

      <nav className="flex-shrink-0 bg-white shadow-lg flex justify-around">
        <TabButton tab={Tab.FindTrucks} icon={<TruckIcon className="w-6 h-6" />} label="Find Trucks" />
        <TabButton tab={Tab.PostLoad} icon={<PackageIcon className="w-6 h-6" />} label="Post Load" />
        <TabButton tab={Tab.VideoTool} icon={<VideoIcon className="w-6 h-6" />} label="Video Tool" />
        <TabButton tab={Tab.LogisticsAI} icon={<BrainIcon className="w-6 h-6" />} label="Logistics AI" />
      </nav>
    </div>
  );
};

export default Dashboard;