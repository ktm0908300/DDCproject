import React from 'react';
import { CheckCircle2, Clock, Zap, Trophy, TrendingUp } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { getSUDSDescription, getSUDSColor } from '../utils/helpers';
import './Dashboard.css';

interface DashboardProps {
  onCheckIn: () => void;
  onMissions: () => void;
}

const HomeDashboard: React.FC<DashboardProps> = ({ onCheckIn, onMissions }) => {
  const { currentSUDS, missions, totalPoints, currentStreak, setSUDS } = useAppContext();

  // 오늘의 미션
  const todayMissions = missions.filter(m => {
    const today = new Date();
    const mDate = new Date(m.dueDate);
    return today.toDateString() === mDate.toDateString();
  });

  const completedTodayMissions = todayMissions.filter(m => m.isCompleted);
  const todayMission = todayMissions[0];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h1>🏠 오늘의 상태</h1>
        <button className="header-btn" onClick={onCheckIn} title="설정">
          ⚙️
        </button>
      </header>

      {/* SUDS Score Card */}
      <div className="card suds-card" style={{ 
        background: `linear-gradient(135deg, ${getSUDSColor(currentSUDS)} 0%, ${getSUDSColor(currentSUDS + 20)} 100%)`
      }}>
        <div className="suds-content">
          <div className="suds-indicator">
            <div className="suds-circle">
              <span className="suds-score">{currentSUDS}</span>
              <span className="suds-max">/100</span>
            </div>
          </div>
          <div className="suds-info">
            <h2>현재 불안도</h2>
            <p className="suds-description">
              {getSUDSDescription(currentSUDS)}
            </p>
            <div className="suds-controls">
              <button 
                className="btn btn-secondary suds-btn"
                onClick={() => setSUDS(currentSUDS - 5)}
                disabled={currentSUDS <= 0}
              >
                -
              </button>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={currentSUDS}
                onChange={(e) => setSUDS(parseInt(e.target.value))}
                className="suds-slider"
              />
              <button 
                className="btn btn-secondary suds-btn"
                onClick={() => setSUDS(currentSUDS + 5)}
                disabled={currentSUDS >= 100}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Mission Card */}
      {todayMission && (
        <div className="card mission-card">
          <div className="mission-header">
            <h3>📋 오늘의 미션</h3>
            <span className="mission-count">{completedTodayMissions.length}/{todayMissions.length}</span>
          </div>
          <div className="mission-content">
            <h4>{todayMission.title}</h4>
            <div className="mission-meta">
              <span className={`difficulty difficulty-${todayMission.difficulty}`}>
                난이도: {todayMission.difficulty === 'easy' ? '쉬움' : todayMission.difficulty === 'medium' ? '중간' : '어려움'}
              </span>
              {!todayMission.isCompleted && (
                <span className="mission-status">진행 중... ⏳</span>
              )}
              {todayMission.isCompleted && (
                <span className="mission-status completed">완료! ✓</span>
              )}
            </div>
            <div className="mission-actions">
              {!todayMission.isCompleted && (
                <>
                  <button className="btn btn-primary" onClick={onMissions}>
                    시작하기
                  </button>
                  <button className="btn btn-outline" onClick={onMissions}>연기</button>
                </>
              )}
              {todayMission.isCompleted && (
                <button className="btn btn-success" disabled>✓ 완료됨</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Weekly Progress Card */}
      <div className="card progress-card">
        <div className="progress-header">
          <h3>📅 이번주 진행도</h3>
          <span className="progress-percentage">
            {Math.round((completedTodayMissions.length / (todayMissions.length || 1)) * 100)}%
          </span>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar" 
            style={{ width: `${Math.round((completedTodayMissions.length / (todayMissions.length || 1)) * 100)}%` }}
          ></div>
        </div>
        <div className="progress-details">
          <div className="progress-item">
            <span>완료한 미션</span>
            <strong>{completedTodayMissions.length}/{todayMissions.length}</strong>
          </div>
          <div className="progress-item">
            <span>평균 SUDS</span>
            <strong>{currentSUDS}점</strong>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <Trophy className="stat-icon" />
          <div className="stat-content">
            <p className="stat-label">획득 포인트</p>
            <p className="stat-value">{totalPoints}</p>
          </div>
        </div>
        <div className="stat-card">
          <Zap className="stat-icon" />
          <div className="stat-content">
            <p className="stat-label">연속 달성</p>
            <p className="stat-value">{currentStreak}일</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button className="action-btn" disabled title="준비 중">
          <Clock size={20} />
          <span>오늘의 미션</span>
        </button>
        <button className="action-btn" onClick={onCheckIn}>
          <TrendingUp size={20} />
          <span>상태 체크인</span>
        </button>
        <button className="action-btn" disabled title="준비 중">
          <CheckCircle2 size={20} />
          <span>목표 진행</span>
        </button>
      </div>

      {/* Motivational Message */}
      <div className="motivation-card">
        <p>
          {completedTodayMissions.length > 0 
            ? `오늘 ${completedTodayMissions.length}개 미션을 완료했어요! 👏` 
            : '오늘 하루도 수고했어요. 작은 발걸음도 큰 진전입니다. 💪'}
        </p>
      </div>
    </div>
  );
};

export default HomeDashboard;
