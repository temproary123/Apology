import React from 'react';
import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext';
import { NavigationDock } from './components/layout/NavigationDock';
import { Screen1ChooseMood } from './components/screens/Screen1ChooseMood';
import { Screen2ClickAnywhere } from './components/screens/Screen2ClickAnywhere';
import { Screen3DigitalScrapbook } from './components/screens/Screen3DigitalScrapbook';
import { Screen4AchievementSystem } from './components/screens/Screen4AchievementSystem';
import { Screen5LoadingScreen } from './components/screens/Screen5LoadingScreen';
import { Screen6GuessPassword } from './components/screens/Screen6GuessPassword';
import { Screen7Notifications } from './components/screens/Screen7Notifications';
import { Screen8MedicalMilitaryLog } from './components/screens/Screen8MedicalMilitaryLog';
import { Screen9Inbox } from './components/screens/Screen9Inbox';
import { Screen10PressAndHold } from './components/screens/Screen10PressAndHold';

const MainWorkspaceContent: React.FC = () => {
  const { currentScreen } = useWorkspace();

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 1:
        return <Screen1ChooseMood />;
      case 2:
        return <Screen2ClickAnywhere />;
      case 3:
        return <Screen3DigitalScrapbook />;
      case 4:
        return <Screen4AchievementSystem />;
      case 5:
        return <Screen5LoadingScreen />;
      case 6:
        return <Screen6GuessPassword />;
      case 7:
        return <Screen7Notifications />;
      case 8:
        return <Screen8MedicalMilitaryLog />;
      case 9:
        return <Screen9Inbox />;
      case 10:
        return <Screen10PressAndHold />;
      default:
        return <Screen1ChooseMood />;
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8 pb-20">
      <div className="w-full transition-all duration-300 transform">
        {renderActiveScreen()}
      </div>
      <NavigationDock />
    </main>
  );
};

export function App() {
  return (
    <WorkspaceProvider>
      <MainWorkspaceContent />
    </WorkspaceProvider>
  );
}

export default App;
