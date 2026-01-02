"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Project, TimeLog } from '@/lib/types';
import useLocalStorage from '@/hooks/useLocalStorage';
import { generateId } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface AppContextType {
  projects: Project[];
  addProject: (name: string) => void;
  timeLogs: TimeLog[];
  addTimeLog: (log: Omit<TimeLog, 'id' | 'endTime'>) => void;
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
  timerRunning: boolean;
  setTimerRunning: (running: boolean) => void;
  startTime: number | null;
  setStartTime: (time: number | null) => void;
  elapsedTime: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', []);
  const [timeLogs, setTimeLogs] = useLocalStorage<TimeLog[]>('timeLogs', []);
  const [activeProjectId, setActiveProjectId] = useLocalStorage<string | null>('activeProjectId', null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerRunning && startTime) {
      interval = setInterval(() => {
        setElapsedTime((Date.now() - startTime) / 1000);
      }, 1000);
    } else if (!timerRunning) {
      if (interval) clearInterval(interval);
      setElapsedTime(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning, startTime]);

  const addProject = (name: string) => {
    const newProject: Project = {
      id: generateId(),
      name,
      createdAt: new Date().toISOString(),
    };
    setProjects([...projects, newProject]);
    toast({
        title: "Project Created",
        description: `Project "${name}" has been successfully created.`,
    });
  };

  const addTimeLog = (log: Omit<TimeLog, 'id' | 'endTime'>) => {
    const newLog: TimeLog = {
      ...log,
      id: generateId(),
      endTime: new Date().toISOString(),
    };
    setTimeLogs([...timeLogs, newLog]);
    toast({
        title: "Time Logged",
        description: "Your work session has been saved.",
    });
  };

  const contextValue: AppContextType = {
    projects,
    addProject,
    timeLogs,
    addTimeLog,
    activeProjectId,
    setActiveProjectId,
    timerRunning,
    setTimerRunning,
    startTime,
    setStartTime,
    elapsedTime,
  };

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
