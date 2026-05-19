import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { generateId } from '../utils/helpers';
import type { CheckIn as CheckInType } from '../types';
import './CheckIn.css';

interface CheckInProps {
  onBack: () => void;
}

const CheckIn: React.FC<CheckInProps> = ({ onBack }) => {
  const { addCheckIn, addSUDSRecord } = useAppContext();
  const [step, setStep] = useState(1);
  const [selectedTrigger, setSelectedTrigger] = useState<string>('');
  const [triggerDetail, setTriggerDetail] = useState('');
  const [responses, setResponses] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [sudsScore, setSudsScore] = useState('45');

  const triggerOptions = [
    { id: 'visual', label: '특정 시각적 자극', emoji: '👀' },
    { id: 'sound', label: '특정 소리', emoji: '🔊' },
    { id: 'location', label: '특정 장소', emoji: '📍' },
    { id: 'crowded', label: '혼잡한 환경', emoji: '👥' },
    { id: 'time', label: '특정 시간대', emoji: '🕐' },
    { id: 'other', label: '기타', emoji: '❓' },
  ];

  const triggerDetailQuestions: Record<string, string> = {
    visual: '구체적으로 어떤 시각적 자극이었나요?',
    sound: '어떤 종류의 소리가 트리거였나요?',
    location: '어떤 장소가 불편함을 느끼게 했나요?',
    crowded: '어떤 형태의 혼잡한 환경이었나요?',
    time: '하루 중 어떤 시간대가 어려웠나요?',
    other: '그 외 트리거에 대해 설명해주세요.',
  };

  const responseOptions = [
    { id: 'heart', label: '심박수 증가', emoji: '💓' },
    { id: 'breath', label: '호흡 곤란', emoji: '😤' },
    { id: 'fear', label: '공포감', emoji: '😨' },
    { id: 'numbness', label: '무감각', emoji: '😶' },
    { id: 'sleep', label: '수면 방해', emoji: '😴' },
    { id: 'tension', label: '근육 긴장', emoji: '💪' },
  ];

  const handleSelectTrigger = (id: string) => {
    setSelectedTrigger(id);
    setStep(2); // 트리거 선택 시 자동으로 Step 2로
  };

  const toggleResponse = (id: string) => {
    let updatedResponses: string[];
    if (responses.includes(id)) {
      updatedResponses = responses.filter(r => r !== id);
    } else {
      updatedResponses = [...responses, id];
    }
    setResponses(updatedResponses);
    
    // 2개 선택하면 자동으로 Step 4로 이동
    if (updatedResponses.length === 2) {
      setTimeout(() => setStep(4), 300);
    }
  };

  const handleNext = () => {
    if (step === 2) {
      if (!triggerDetail.trim()) {
        alert('트리거에 대한 설명을 입력해주세요.');
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    const newCheckIn: CheckInType = {
      id: generateId(),
      date: new Date(),
      triggers: selectedTrigger ? [selectedTrigger] : [],
      avoidanceBehaviors: [],
      bodyResponses: responses,
      sudsScore: parseInt(sudsScore),
      notes,
    };

    addCheckIn(newCheckIn);
    addSUDSRecord({
      id: generateId(),
      score: parseInt(sudsScore),
      context: 'check-in',
      date: new Date(),
    });

    alert('오늘의 상태가 기록되었습니다! 🎯');
    onBack();
  };

  return (
    <div className="checkin-container">
      {/* Header */}
      <div className="checkin-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h1>📝 오늘 상태 체크</h1>
        <div className="step-indicator">
          <span className="step">{step}</span>
          <span className="total">/ 4</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div className="progress" style={{ width: `${(step / 4) * 100}%` }}></div>
      </div>

      {/* Content */}
      <div className="checkin-content">
        {/* Step 1: Trigger Selection */}
        {step === 1 && (
          <div className="step-content fade-in">
            <h2>오늘 영향을 미친 트리거</h2>
            <p className="step-description">
              가장 심한 증상을 유발한 것을 선택해주세요.
            </p>
            <div className="option-grid">
              {triggerOptions.map(option => (
                <label key={option.id} className="option-card">
                  <input
                    type="radio"
                    name="trigger"
                    checked={selectedTrigger === option.id}
                    onChange={() => handleSelectTrigger(option.id)}
                    className="checkbox"
                  />
                  <span className="option-emoji">{option.emoji}</span>
                  <span className="option-label">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Trigger Details */}
        {step === 2 && (
          <div className="step-content fade-in">
            <h2>트리거에 대한 자세한 설명</h2>
            <p className="step-description">
              {selectedTrigger && triggerDetailQuestions[selectedTrigger]}
            </p>
            {selectedTrigger && (
              <div className="detail-section">
                <textarea
                  value={triggerDetail}
                  onChange={(e) => setTriggerDetail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.ctrlKey) {
                      handleNext();
                    }
                  }}
                  placeholder="구체적으로 설명해주세요... (Ctrl+Enter로 다음으로)"
                  className="textarea"
                  autoFocus
                />
              </div>
            )}
          </div>
        )}

        {/* Step 3: Body Responses */}
        {step === 3 && (
          <div className="step-content fade-in">
            <h2>신체적 반응</h2>
            <p className="step-description">
              이런 상황에서 경험했던 신체적 반응들을 선택해주세요.
            </p>
            <div className="option-grid">
              {responseOptions.map(option => (
                <label key={option.id} className="option-card">
                  <input
                    type="checkbox"
                    checked={responses.includes(option.id)}
                    onChange={() => toggleResponse(option.id)}
                    className="checkbox"
                  />
                  <span className="option-emoji">{option.emoji}</span>
                  <span className="option-label">{option.label}</span>
                </label>
              ))}
            </div>
            <div className="note-text">※ Enter를 누르면 다음 단계로 이동합니다</div>
          </div>
        )}

        {/* Step 4: Summary */}
        {step === 4 && (
          <div className="step-content fade-in">
            <h2>오늘의 기록 정리</h2>
            <p className="step-description">
              SUDS 점수를 조정하고 추가 메모를 남겨주세요.
            </p>

            <div className="suds-input-section">
              <label>현재 불안도 (SUDS): {sudsScore}/100</label>
              <input
                type="range"
                min="0"
                max="100"
                value={sudsScore}
                onChange={(e) => setSudsScore(e.target.value)}
                className="suds-range-input"
              />
              <div className="suds-labels">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            <div className="summary-card">
              <h3>선택된 항목</h3>
              {selectedTrigger && (
                <div className="summary-item">
                  <strong>주요 트리거:</strong>
                  <div className="trigger-summary">
                    <p><strong>{triggerOptions.find(t => t.id === selectedTrigger)?.label}</strong></p>
                    <p className="detail-text">{triggerDetail}</p>
                  </div>
                </div>
              )}
              {responses.length > 0 && (
                <div className="summary-item">
                  <strong>신체 반응:</strong>
                  <p>{responses.map(r => responseOptions.find(o => o.id === r)?.label).join(', ')}</p>
                </div>
              )}
            </div>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="오늘 하루에 대한 추가 메모를 입력해주세요... (선택사항)"
              className="textarea"
            />
          </div>
        )}
      </div>

      {/* Footer Buttons */}
      <div className="checkin-footer">
        {step > 1 && (
          <button className="btn btn-outline" onClick={handlePrev}>
            이전
          </button>
        )}
        {step < 4 ? (
          <button className="btn btn-primary" onClick={handleNext}>
            다음
          </button>
        ) : (
          <button className="btn btn-success" onClick={handleSubmit}>
            기록 저장
          </button>
        )}
      </div>
    </div>
  );
};

export default CheckIn;
