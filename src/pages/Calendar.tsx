import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth } from 'date-fns';
import { ko } from 'date-fns/locale';
import { useAppContext } from '../context/AppContext';
import './Calendar.css';

interface CalendarProps {
  onBack: () => void;
}

const Calendar: React.FC<CalendarProps> = ({ onBack }) => {
  const { missions, sudsRecords, checkIns, totalPoints, currentStreak } = useAppContext();
  const [currentDate, setCurrentDate] = useState(new Date());

  // 월별 완료된 일들 계산
  const monthlyMissions = useMemo(() => {
    return missions.filter(m => {
      const mDate = new Date(m.dueDate);
      return (
        mDate.getFullYear() === currentDate.getFullYear() &&
        mDate.getMonth() === currentDate.getMonth()
      );
    });
  }, [missions, currentDate]);

  const completedDays = useMemo(() => {
    return monthlyMissions
      .filter(m => m.isCompleted)
      .map(m => new Date(m.dueDate).getDate());
  }, [monthlyMissions]);

  const partialDays = useMemo(() => {
    return monthlyMissions
      .filter(m => !m.isCompleted && m.status === 'in-progress')
      .map(m => new Date(m.dueDate).getDate());
  }, [monthlyMissions]);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Get days from previous and next month to fill grid
  const firstDayOfWeek = monthStart.getDay();
  const previousMonthDays = Array.from({ length: firstDayOfWeek }, (_, i) => {
    const date = new Date(monthStart);
    date.setDate(date.getDate() - (firstDayOfWeek - i));
    return date;
  });

  const allDays = [...previousMonthDays, ...daysInMonth];
  const remainingDays = 42 - allDays.length;
  const nextMonthDays = Array.from({ length: remainingDays }, (_, i) => {
    const date = new Date(monthEnd);
    date.setDate(date.getDate() + (i + 1));
    return date;
  });

  const calendarDays = [...allDays, ...daysInMonth, ...nextMonthDays];

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  // Statistics 계산
  const monthlyStats = useMemo(() => {
    const completedCount = completedDays.length;
    const totalCount = monthlyMissions.length;
    const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    // 월별 평균 SUDS
    const monthSUDS = sudsRecords.filter(r => {
      const rDate = new Date(r.date);
      return (
        rDate.getFullYear() === currentDate.getFullYear() &&
        rDate.getMonth() === currentDate.getMonth()
      );
    });
    const averageSUDS = monthSUDS.length > 0
      ? Math.round(monthSUDS.reduce((sum, r) => sum + r.score, 0) / monthSUDS.length * 10) / 10
      : 0;

    return { completionRate, completedCount, totalCount, averageSUDS };
  }, [completedDays, monthlyMissions, sudsRecords, currentDate]);

  return (
    <div className="calendar-container">
      {/* Header */}
      <div className="calendar-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h1>📅 기록 & 통계</h1>
      </div>

      {/* Month Navigation */}
      <div className="month-nav">
        <button className="nav-btn" onClick={goToPreviousMonth}>
          <ChevronLeft size={20} />
        </button>
        <h2>{format(currentDate, 'MMMM yyyy', { locale: ko })}</h2>
        <button className="nav-btn" onClick={goToNextMonth}>
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="stats-section">
        <div className="stat-card-small">
          <p className="stat-label">완료율</p>
          <p className="stat-big">{monthlyStats.completionRate}%</p>
          <p className="stat-detail">{monthlyStats.completedCount}/{monthlyStats.totalCount}</p>
        </div>
        <div className="stat-card-small">
          <p className="stat-label">연속 달성</p>
          <p className="stat-big">{currentStreak}</p>
          <p className="stat-detail">일</p>
        </div>
        <div className="stat-card-small">
          <p className="stat-label">평균 SUDS</p>
          <p className="stat-big">{monthlyStats.averageSUDS}</p>
          <p className="stat-detail">점</p>
        </div>
      </div>

      {/* Calendar */}
      <div className="calendar-content">
        <div className="calendar-weekdays">
          {['일', '월', '화', '수', '목', '금', '토'].map(day => (
            <div key={day} className="weekday">
              {day}
            </div>
          ))}
        </div>

        <div className="calendar-grid">
          {calendarDays.slice(0, 42).map((date, index) => {
            const isCurrentMonth = isSameMonth(date, currentDate);
            const dateNum = date.getDate();
            const isCompleted = isCurrentMonth && completedDays.includes(dateNum);
            const isPartial = isCurrentMonth && partialDays.includes(dateNum);

            return (
              <div
                key={index}
                className={`calendar-day ${!isCurrentMonth ? 'other-month' : ''} ${
                  isCompleted ? 'completed' : ''
                } ${isPartial ? 'partial' : ''}`}
              >
                <span className="day-number">{dateNum}</span>
                {isCompleted && <span className="completion-badge">✓</span>}
                {isPartial && <span className="partial-badge">△</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="legend">
        <div className="legend-item">
          <span className="legend-badge completed">✓</span>
          <span>완료</span>
        </div>
        <div className="legend-item">
          <span className="legend-badge partial">△</span>
          <span>부분 완료</span>
        </div>
      </div>

      {/* Record Details */}
      <div className="record-details">
        <h3>이번달 통계</h3>
        <div className="detail-row">
          <span>총 미션 완료</span>
          <strong>{monthlyStats.completedCount}회</strong>
        </div>
        <div className="detail-row">
          <span>체크인 횟수</span>
          <strong>
            {checkIns.filter(ci => {
              const ciDate = new Date(ci.date);
              return (
                ciDate.getFullYear() === currentDate.getFullYear() &&
                ciDate.getMonth() === currentDate.getMonth()
              );
            }).length}회
          </strong>
        </div>
        <div className="detail-row">
          <span>획득 포인트</span>
          <strong>{totalPoints}점</strong>
        </div>
        <div className="detail-row">
          <span>평균 SUDS</span>
          <strong>{monthlyStats.averageSUDS}점</strong>
        </div>
        <button className="btn btn-outline">월간 기록 다운로드</button>
      </div>
    </div>
  );
};

export default Calendar;
