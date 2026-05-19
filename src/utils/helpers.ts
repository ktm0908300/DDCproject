// 날짜 관련 유틸
export const isToday = (date: Date): boolean => {
  const today = new Date();
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
};

export const isSameDate = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

export const getDayOfMonth = (date: Date): number => {
  return date.getDate();
};

export const getMonthStart = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

export const getMonthEnd = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

// SUDS 관련
export const getSUDSDescription = (score: number): string => {
  if (score < 30) return '좋은 상태입니다 😊';
  if (score < 60) return '안정적인 상태입니다 🙂';
  if (score < 80) return '불안감을 느끼고 있습니다 😟';
  return '긴급 지원이 필요할 수 있습니다 😰';
};

export const getSUDSColor = (score: number): string => {
  if (score < 30) return '#10b981';
  if (score < 60) return '#3b82f6';
  if (score < 80) return '#f59e0b';
  return '#ef4444';
};

// 계산 유틸
export const calculateCompletionRate = (completed: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

export const calculateAverageSUDS = (scores: number[]): number => {
  if (scores.length === 0) return 0;
  const sum = scores.reduce((acc, score) => acc + score, 0);
  return Math.round(sum / scores.length);
};

// ID 생성
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// 포인트 계산
export const getPointsForDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): number => {
  const points = {
    easy: 20,
    medium: 40,
    hard: 60,
  };
  return points[difficulty];
};

// 난이도 이름
export const getDifficultyName = (difficulty: 'easy' | 'medium' | 'hard'): string => {
  const names = {
    easy: '쉬움',
    medium: '중간',
    hard: '어려움',
  };
  return names[difficulty];
};

// 상태 한글화
export const getMissionStatusName = (status: 'completed' | 'in-progress' | 'pending'): string => {
  const names = {
    completed: '완료됨',
    'in-progress': '진행 중',
    pending: '대기 중',
  };
  return names[status];
};

// 시간 포맷
export const formatTime = (hours: number, minutes: number): string => {
  const h = String(hours).padStart(2, '0');
  const m = String(minutes).padStart(2, '0');
  return `${h}:${m}`;
};

// 날짜 포맷
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 시간 전 형식
export const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return '방금 전';
  if (diffMins < 60) return `${diffMins}분 전`;
  if (diffHours < 24) return `${diffHours}시간 전`;
  if (diffDays < 7) return `${diffDays}일 전`;
  return formatDate(date);
};
