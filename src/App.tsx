import { useState } from 'react';
import './styles/global.css';
import './App.css';
import HomeDashboard from './pages/Dashboard';
import CheckIn from './pages/CheckIn';
import Missions from './pages/Missions';
import Calendar from './pages/Calendar';
import GroundingButton from './components/GroundingButton';
import { AppProvider } from './context/AppContext';

type PageType = 'dashboard' | 'checkin' | 'missions' | 'calendar';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <HomeDashboard
            onCheckIn={() => setCurrentPage('checkin')}
            onMissions={() => setCurrentPage('missions')}
          />
        );
      case 'checkin':
        return <CheckIn onBack={() => setCurrentPage('dashboard')} />;
      case 'missions':
        return <Missions onBack={() => setCurrentPage('dashboard')} />;
      case 'calendar':
        return <Calendar onBack={() => setCurrentPage('dashboard')} />;
      default:
        return <HomeDashboard
          onCheckIn={() => setCurrentPage('checkin')}
          onMissions={() => setCurrentPage('missions')}
        />;
    }
  };

  return (
    <div className="app">
      {renderPage()}
      <GroundingButton />
      
      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button
          className={`nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentPage('dashboard')}
          title="홈"
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-label">홈</span>
        </button>
        <button
          className={`nav-item ${currentPage === 'missions' ? 'active' : ''}`}
          onClick={() => setCurrentPage('missions')}
          title="미션"
        >
          <span className="nav-icon">⚔️</span>
          <span className="nav-label">미션</span>
        </button>
        <button
          className={`nav-item ${currentPage === 'checkin' ? 'active' : ''}`}
          onClick={() => setCurrentPage('checkin')}
          title="체크인"
        >
          <span className="nav-icon">📝</span>
          <span className="nav-label">체크인</span>
        </button>
        <button
          className={`nav-item ${currentPage === 'calendar' ? 'active' : ''}`}
          onClick={() => setCurrentPage('calendar')}
          title="기록"
        >
          <span className="nav-icon">📅</span>
          <span className="nav-label">기록</span>
        </button>
      </nav>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;

