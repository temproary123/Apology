import React, { createContext, useContext, useState } from 'react';

export type ScreenId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

interface WorkspaceContextType {
  currentScreen: ScreenId;
  setCurrentScreen: (screen: ScreenId) => void;
  selectedMood: string | null;
  setSelectedMood: (mood: string) => void;
  isUnlocked: boolean;
  setIsUnlocked: (unlocked: boolean) => void;
  scrapbookPageIndex: number;
  setScrapbookPageIndex: (index: number | ((prev: number) => number)) => void;
  completedMissions: string[];
  toggleMission: (id: string) => void;
  selectedEmailId: string | null;
  setSelectedEmailId: (id: string | null) => void;
  holdComplete: boolean;
  setHoldComplete: (complete: boolean) => void;
  resetWorkspace: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(1);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [scrapbookPageIndex, setScrapbookPageIndex] = useState<number>(0);
  const [completedMissions, setCompletedMissions] = useState<string[]>([
    'ach-1', 'ach-2', 'ach-3', 'ach-4'
  ]);
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);
  const [holdComplete, setHoldComplete] = useState<boolean>(false);

  const toggleMission = (id: string) => {
    setCompletedMissions((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const resetWorkspace = () => {
    setCurrentScreen(1);
    setSelectedMood(null);
    setIsUnlocked(false);
    setScrapbookPageIndex(0);
    setSelectedEmailId(null);
    setHoldComplete(false);
  };

  return (
    <WorkspaceContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        selectedMood,
        setSelectedMood,
        isUnlocked,
        setIsUnlocked,
        scrapbookPageIndex,
        setScrapbookPageIndex,
        completedMissions,
        toggleMission,
        selectedEmailId,
        setSelectedEmailId,
        holdComplete,
        setHoldComplete,
        resetWorkspace,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
};
