import React, { createContext, useContext, useState, useEffect } from 'react';
import type { CheckIn, Mission, Goal, SUDSRecord } from '../types';

interface AppContextType {
  // User data
  currentSUDS: number;
  setSUDS: (score: number) => void;
  
  // Check-ins
  checkIns: CheckIn[];
  addCheckIn: (checkIn: CheckIn) => void;
  getTodayCheckIn: () => CheckIn | undefined;
  
  // Goals & Sub-goals
  goals: Goal[];
  addGoal: (goal: Goal) => void;
  
  // Missions
  missions: Mission[];
  addMission: (mission: Mission) => void;
  completeMission: (missionId: string) => void;
  startMission: (missionId: string) => void;
  
  // Statistics
  totalPoints: number;
  currentStreak: number;
  averageSUDS: number;
  
  // SUDS Records
  sudsRecords: SUDSRecord[];
  addSUDSRecord: (record: SUDSRecord) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSUDS, setCurrentSUDS] = useState(35);
  const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [sudsRecords, setSUDSRecords] = useState<SUDSRecord[]>([]);
  const [totalPoints, setTotalPoints] = useState(240);
  const [currentStreak, setCurrentStreak] = useState(5);
  const [averageSUDS, setAverageSUDS] = useState(45);

  // LocalStorage에서 데이터 로드
  useEffect(() => {
    const savedData = localStorage.getItem('ptsd-app-data');
    if (savedData) {
      try {
        const { checkIns, missions, sudsRecords, currentSUDS, totalPoints, currentStreak } = JSON.parse(savedData);
        if (checkIns) setCheckIns(checkIns);
        if (missions) setMissions(missions);
        if (sudsRecords) setSUDSRecords(sudsRecords);
        if (currentSUDS) setCurrentSUDS(currentSUDS);
        if (totalPoints) setTotalPoints(totalPoints);
        if (currentStreak) setCurrentStreak(currentStreak);
      } catch (error) {
        console.error('Failed to load data from localStorage:', error);
      }
    }
  }, []);

  // LocalStorage에 데이터 저장 (변경 시마다)
  useEffect(() => {
    const data = {
      checkIns,
      missions,
      sudsRecords,
      currentSUDS,
      totalPoints,
      currentStreak,
    };
    localStorage.setItem('ptsd-app-data', JSON.stringify(data));
  }, [checkIns, missions, sudsRecords, currentSUDS, totalPoints, currentStreak]);

  // SUDS 점수 업데이트
  const setSUDS = (score: number) => {
    setCurrentSUDS(Math.min(100, Math.max(0, score)));
  };

  // 체크인 추가
  const addCheckIn = (checkIn: CheckIn) => {
    setCheckIns([...checkIns, checkIn]);
  };

  // 오늘의 체크인 가져오기
  const getTodayCheckIn = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return checkIns.find(ci => {
      const ciDate = new Date(ci.date);
      ciDate.setHours(0, 0, 0, 0);
      return ciDate.getTime() === today.getTime();
    });
  };

  // 목표 추가
  const addGoal = (goal: Goal) => {
    setGoals([...goals, goal]);
  };

  // 미션 추가
  const addMission = (mission: Mission) => {
    setMissions([...missions, mission]);
  };

  // 미션 완료
  const completeMission = (missionId: string) => {
    setMissions(missions.map(m => {
      if (m.id === missionId) {
        const updatedMission = { ...m, isCompleted: true, completedAt: new Date() };
        // 포인트 추가
        setTotalPoints(prev => prev + m.reward);
        // 연속 달성일 업데이트
        updateStreak();
        return updatedMission;
      }
      return m;
    }));
  };

  // 미션 시작
  const startMission = (missionId: string) => {
    setMissions(missions.map(m => {
      if (m.id === missionId) {
        return { ...m, status: 'in-progress' as const };
      }
      return m;
    }));
  };

  // SUDS 기록 추가
  const addSUDSRecord = (record: SUDSRecord) => {
    setSUDSRecords([...sudsRecords, record]);
    // 평균 SUDS 계산
    const avg = Math.round(
      sudsRecords.reduce((sum, r) => sum + r.score, 0) / (sudsRecords.length + 1)
    );
    setAverageSUDS(avg);
  };

  // 연속 달성일 업데이트
  const updateStreak = () => {
    const today = new Date();
    let streak = 0;
    
    for (let i = 0; i < 100; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      checkDate.setHours(0, 0, 0, 0);
      
      const dayMissions = missions.filter(m => {
        const mDate = new Date(m.dueDate);
        mDate.setHours(0, 0, 0, 0);
        return mDate.getTime() === checkDate.getTime();
      });
      
      if (dayMissions.length === 0) break;
      
      const allCompleted = dayMissions.every(m => m.isCompleted);
      if (allCompleted) {
        streak++;
      } else {
        break;
      }
    }
    
    setCurrentStreak(streak);
  };

  const value: AppContextType = {
    currentSUDS,
    setSUDS,
    checkIns,
    addCheckIn,
    getTodayCheckIn,
    goals,
    addGoal,
    missions,
    addMission,
    completeMission,
    startMission,
    totalPoints,
    currentStreak,
    averageSUDS,
    sudsRecords,
    addSUDSRecord,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
