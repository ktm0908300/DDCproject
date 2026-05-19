import React, { useState } from 'react';
import { ArrowLeft, Award } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './Missions.css';

interface MissionsProps {
  onBack: () => void;
}

const Missions: React.FC<MissionsProps> = ({ onBack }) => {
  const { missions, completeMission, startMission, totalPoints } = useAppContext();
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [expandedMission, setExpandedMission] = useState<string | null>(null);

  // 오늘's 미션만 필터링
  const todayMissions = missions.filter(m => {
    const today = new Date();
    const mDate = new Date(m.dueDate);
    return today.toDateString() === mDate.toDateString();
  });

  const filteredMissions = todayMissions.filter(mission => {
    if (selectedDifficulty === 'all') return true;
    return mission.difficulty === selectedDifficulty;
  });

  const completedCount = todayMissions.filter(m => m.isCompleted).length;

  const handleCompleteMission = (missionId: string) => {
    completeMission(missionId);
    setExpandedMission(null);
  };

  const handleStartMission = (missionId: string) => {
    startMission(missionId);
  };

  return (
    <div className="missions-container">
      {/* Header */}
      <div className="missions-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h1>⚔️ 오늘의 미션</h1>
      </div>

      {/* Stats */}
      <div className="missions-stats">
        <div className="stat">
          <span className="stat-label">완료됨</span>
          <span className="stat-value">{completedCount}/{todayMissions.length}</span>
        </div>
        <div className="stat">
          <span className="stat-label">획득 포인트</span>
          <span className="stat-value">{totalPoints}점</span>
        </div>
        <div className="stat">
          <span className="stat-label">난이도</span>
          <div className="difficulty-filter">
            {(['all', 'easy', 'medium', 'hard'] as const).map(level => (
              <button
                key={level}
                className={`filter-btn ${selectedDifficulty === level ? 'active' : ''}`}
                onClick={() => setSelectedDifficulty(level)}
              >
                {level === 'all' && '전체'}
                {level === 'easy' && '쉬움'}
                {level === 'medium' && '중간'}
                {level === 'hard' && '어려움'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Missions List */}
      <div className="missions-list">
        {filteredMissions.length === 0 ? (
          <div className="no-missions">
            <p>오늘의 미션이 없습니다. 목표를 설정해보세요! 🎯</p>
          </div>
        ) : (
          filteredMissions.map(mission => (
            <div
              key={mission.id}
              className={`mission-item ${mission.status}`}
              onClick={() => setExpandedMission(expandedMission === mission.id ? null : mission.id)}
            >
              <div className="mission-main">
                <div className="mission-status">
                  {mission.isCompleted && <span className="status-badge completed">✓</span>}
                  {!mission.isCompleted && mission.status === 'in-progress' && (
                    <span className="status-badge in-progress">⏳</span>
                  )}
                  {!mission.isCompleted && mission.status === 'pending' && (
                    <span className="status-badge pending">🔵</span>
                  )}
                </div>

                <div className="mission-info">
                  <h3>{mission.title}</h3>
                  <p className="mission-description">{mission.description}</p>
                  <div className="mission-footer">
                    <span className={`difficulty difficulty-badge-${mission.difficulty}`}>
                      {mission.difficulty === 'easy' && '쉬움'}
                      {mission.difficulty === 'medium' && '중간'}
                      {mission.difficulty === 'hard' && '어려움'}
                    </span>
                    <span className="reward">
                      <Award size={14} /> {mission.reward}점
                    </span>
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {expandedMission === mission.id && (
                <div className="mission-expanded fade-in">
                  <div className="nudge-box">
                    <p>{mission.nudge}</p>
                  </div>

                  {mission.isCompleted ? (
                    <div className="mission-actions completed-actions">
                      <p className="completion-time">
                        완료: {mission.completedAt ? new Date(mission.completedAt).toLocaleTimeString('ko-KR', {hour: '2-digit', minute:'2-digit'}) : ''}
                      </p>
                      <button className="btn btn-success" disabled>✓ 완료됨</button>
                    </div>
                  ) : mission.status === 'in-progress' ? (
                    <div className="mission-actions">
                      <button 
                        className="btn btn-primary wide"
                        onClick={() => handleCompleteMission(mission.id)}
                      >
                        완료하기
                      </button>
                      <button className="btn btn-outline">일시 중단</button>
                    </div>
                  ) : (
                    <div className="mission-actions">
                      <button 
                        className="btn btn-primary wide"
                        onClick={() => handleStartMission(mission.id)}
                      >
                        시작하기
                      </button>
                      <button className="btn btn-outline">미리보기</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Motivation Footer */}
      <div className="missions-footer">
        <p>
          {completedCount === todayMissions.length && todayMissions.length > 0
            ? '오늘 모든 미션을 완료했어요! 🎉'
            : '작은 미션을 완료하면, 더 큰 목표를 달성할 수 있어요! 💪'}
        </p>
      </div>
    </div>
  );
};

export default Missions;
