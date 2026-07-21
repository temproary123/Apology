import React from 'react';
import { useWorkspace, ScreenId } from '../../context/WorkspaceContext';
import { 
  Smile, 
  StickyNote, 
  BookOpen, 
  Award, 
  Loader, 
  Lock, 
  Bell, 
  ClipboardList, 
  Mail, 
  Heart 
} from 'lucide-react';

const SCREENS: { id: ScreenId; title: string; icon: React.ReactNode }[] = [
  { id: 1, title: 'Choose Mood', icon: <Smile className="w-4 h-4" /> },
  { id: 2, title: 'Click Anywhere', icon: <StickyNote className="w-4 h-4" /> },
  { id: 3, title: 'Scrapbook', icon: <BookOpen className="w-4 h-4" /> },
  { id: 4, title: 'Missions', icon: <Award className="w-4 h-4" /> },
  { id: 5, title: 'Processing', icon: <Loader className="w-4 h-4" /> },
  { id: 6, title: 'Password Check', icon: <Lock className="w-4 h-4" /> },
  { id: 7, title: 'Notifications', icon: <Bell className="w-4 h-4" /> },
  { id: 8, title: 'Case File', icon: <ClipboardList className="w-4 h-4" /> },
  { id: 9, title: 'Inbox', icon: <Mail className="w-4 h-4" /> },
  { id: 10, title: 'Press & Hold', icon: <Heart className="w-4 h-4" /> },
];

export const NavigationDock: React.FC = () => {
  const { currentScreen, setCurrentScreen } = useWorkspace();

  return (
    <div className="fixed bottom-3 left-1/2 transform -translate-x-1/2 z-50 max-w-full px-4">
      <div className="bg-[#1a2018]/90 backdrop-blur-md border border-[#434f3c]/60 rounded-full px-3 py-2 shadow-2xl flex items-center gap-1.5 overflow-x-auto max-w-[94vw] sm:max-w-none scrollbar-none">
        {SCREENS.map((screen) => {
          const isActive = currentScreen === screen.id;
          return (
            <button
              key={screen.id}
              onClick={() => setCurrentScreen(screen.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-[#56644f] text-[#efe7da] shadow-md ring-1 ring-[#8c9c84]'
                  : 'text-[#8c9c84] hover:text-[#efe7da] hover:bg-[#252d22]'
              }`}
              title={`Screen ${screen.id}: ${screen.title}`}
            >
              <span className={isActive ? 'text-[#e2d5bd]' : ''}>{screen.icon}</span>
              <span className="hidden md:inline">{screen.id}. {screen.title}</span>
              <span className="md:hidden">{screen.id}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
