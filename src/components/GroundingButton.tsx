import { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import type { GroundingTechnique } from '../types';
import './GroundingButton.css';

const GroundingButton: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'breathing' | 'sensory' | 'emergency'>('breathing');
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [currentTechniqueName, setCurrentTechniqueName] = useState<string>('');
  const [round, setRound] = useState(1);
  const [stage, setStage] = useState(0); // 0: 들이마시기, 1: 참기, 2: 내쉬기
  const [timeLeft, setTimeLeft] = useState(0);
  const [durations, setDurations] = useState([4, 7, 8]); // 4-7-8 호흡법 기본값

  const stageTexts = {
    0: '숨을 편안하게 들이마쉬세요',
    1: '숨을 참으세요',
    2: '천천히 숨을 내뱉으세요'
  };

  // 호흡 운동 타이머
  useEffect(() => {
    if (!isBreathingActive || timeLeft === 0) return;

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);

      // 현재 단계 시간 종료, 다음 단계로
      if (timeLeft === 1) {
        if (stage < 2) {
          // 다음 단계로
          setStage(stage + 1);
          setTimeLeft(durations[stage + 1]);
        } else {
          // 한 라운드 완료, 다음 라운드
          if (round < 5) {
            setRound(round + 1);
            setStage(0);
            setTimeLeft(durations[0]);
          } else {
            // 모든 라운드 완료
            setIsBreathingActive(false);
            setCurrentTechniqueName('');
          }
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [isBreathingActive, timeLeft, stage, round, durations]);

  const startBreathing = (techniqueId: string, techniqueName: string, techniqueDurations?: number[]) => {
    if (techniqueId === '1') {
      setDurations([4, 7, 8]);
    } else if (techniqueId === '2') {
      setDurations([4, 4, 4, 4]);
    } else {
      setDurations(techniqueDurations || [4, 7, 8]);
    }
    setCurrentTechniqueName(techniqueName);
    setIsBreathingActive(true);
    setRound(1);
    setStage(0);
    setTimeLeft(durations[0]);
  };

  const stopBreathing = () => {
    setIsBreathingActive(false);
    setCurrentTechniqueName('');
    setRound(1);
    setStage(0);
    setTimeLeft(0);
  };

  const techniques: Record<string, GroundingTechnique[]> = {
    breathing: [
      {
        id: '1',
        name: '4-7-8 호흡법',
        category: 'breathing',
        instructions: [
          '편안한 자세로 앉기',
          '4초간 천천히 숨을 들이마시기',
          '7초간 숨을 참기',
          '8초간 천천히 숨을 내쉬기',
          '이를 5회 반복하기'
        ],
        duration: 120
      },
      {
        id: '2',
        name: '상자 호흡법',
        category: 'breathing',
        instructions: [
          '4초간 숨을 들이마시기',
          '4초간 숨을 참기',
          '4초간 숨을 내쉬기',
          '4초간 숨을 참기',
          '이 패턴을 반복하기'
        ],
        duration: 120
      }
    ],
    sensory: [
      {
        id: '3',
        name: '5-4-3-2-1 감각 기법',
        category: 'sensory',
        instructions: [
          '당신이 볼 수 있는 것 5가지 나열하기',
          '당신이 만질 수 있는 것 4가지 찾기',
          '당신이 들을 수 있는 것 3가지 듣기',
          '당신이 맡을 수 있는 것 2가지 맡기',
          '당신이 맛볼 수 있는 것 1가지 맛보기'
        ]
      }
    ]
  };

  return (
    <>
      {/* Fixed SOS Button */}
      <button
        className="sos-button"
        onClick={() => setIsModalOpen(true)}
        title="안전하고 안정적인 상태를 되찾기 위해 클릭하세요"
      >
        <AlertCircle size={28} />
        <span>SOS</span>
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div className="grounding-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="grounding-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>🆘 도움이 필요해요</h2>
              <button
                className="close-btn"
                onClick={() => setIsModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-content">
              {/* 호흡법 실행 화면 */}
              {isBreathingActive && (
                <div className="breathing-exercise-screen">
                  <div className="breathing-header">
                    <h3>{currentTechniqueName}</h3>
                    <p className="progress">라운드 {round} / 5</p>
                  </div>

                  <div className="breathing-display">
                    <div className="breathing-circle" style={{
                      animation: stage === 0 ? `pulse 4s infinite` : stage === 1 ? `pulse 7s infinite` : `pulse 8s infinite`
                    }}>
                      <div className="time-display">{timeLeft}초</div>
                    </div>
                  </div>

                  <div className="breathing-instruction">
                    <p className="main-text">{(stageTexts as any)[stage]}</p>
                    <p className="stage-name">
                      {stage === 0 && '들이마시기'}
                      {stage === 1 && '참기'}
                      {stage === 2 && '내쉬기'}
                    </p>
                  </div>

                  <button 
                    className="btn btn-danger stop-btn"
                    onClick={stopBreathing}
                  >
                    조기 종료
                  </button>
                </div>
              )}

              {/* 기술 탭 (호흡법 실행 중이 아닐 때) */}
              {!isBreathingActive && (
                <>
              <div className="technique-tabs">
                <button
                  className={`tab ${activeTab === 'breathing' ? 'active' : ''}`}
                  onClick={() => setActiveTab('breathing')}
                >
                  💨 호흡 운동
                </button>
                <button
                  className={`tab ${activeTab === 'sensory' ? 'active' : ''}`}
                  onClick={() => setActiveTab('sensory')}
                >
                  👁️ 감각 기법
                </button>
                <button
                  className={`tab ${activeTab === 'emergency' ? 'active' : ''}`}
                  onClick={() => setActiveTab('emergency')}
                >
                  📱 연락처
                </button>
              </div>

              {activeTab === 'breathing' && (
                <div className="technique-list">
                  {techniques.breathing.map((tech) => (
                    <div key={tech.id} className="technique-card">
                      <h3>{tech.name}</h3>
                      <ol className="instructions">
                        {tech.instructions.map((instruction, idx) => (
                          <li key={idx}>{instruction}</li>
                        ))}
                      </ol>
                      {tech.duration && (
                        <p className="duration">소요시간: {tech.duration}초</p>
                      )}
                      <button 
                        className="btn btn-primary start-btn"
                        onClick={() => startBreathing(tech.id, tech.name)}
                      >
                        시작하기
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'sensory' && (
                <div className="technique-list">
                  {techniques.sensory.map((tech) => (
                    <div key={tech.id} className="technique-card">
                      <h3>{tech.name}</h3>
                      <ol className="instructions">
                        {tech.instructions.map((instruction, idx) => (
                          <li key={idx}>{instruction}</li>
                        ))}
                      </ol>
                      <button className="btn btn-secondary start-btn">
                        시작하기
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'emergency' && (
                <div className="emergency-contacts">
                  <div className="contact-card">
                    <h3>📞 마음 건강 전화상담</h3>
                    <p className="phone">1393 (정신보건위기상담전화)</p>
                    <button className="btn btn-danger call-btn">
                      전화 걸기
                    </button>
                  </div>
                  <div className="contact-card">
                    <h3>🏥 정신건강의료기관</h3>
                    <p className="phone">1577-0199 (정신건강위기상담전화)</p>
                    <button className="btn btn-danger call-btn">
                      전화 걸기
                    </button>
                  </div>
                  <div className="safe-plan-card">
                    <h3>안전 계획</h3>
                    <p>자신만의 안전 계획을 미리 세우고 저장해두세요.</p>
                    <button className="btn btn-outline">
                      안전 계획 설정
                    </button>
                  </div>
                </div>
              )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GroundingButton;
