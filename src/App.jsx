import React, { useState, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import GPSPrompt from './components/GPSPrompt';
import Dashboard from './components/Dashboard';
import NavigationView from './components/NavigationView';
import CartStatus from './components/CartStatus';
import ReportIssue from './components/ReportIssue';
import AirportMap from './components/AirportMap';

const SCREENS = {
  WELCOME: 'welcome',
  GPS_PROMPT: 'gps_prompt',
  DASHBOARD: 'dashboard',
  NAVIGATION: 'navigation',
  CART_STATUS: 'cart_status',
  REPORT_ISSUE: 'report_issue',
  MAP: 'map',
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.WELCOME);
  const [gpsEnabled, setGpsEnabled] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [cartState, setCartState] = useState({
    status: 'idle',
    battery: 87,
    obstacleDetected: false,
  });

  const navigate = useCallback((s) => setScreen(s), []);

  const handleGPSChoice = useCallback((enabled) => {
    setGpsEnabled(enabled);
    navigate(SCREENS.DASHBOARD);
  }, [navigate]);

  const handleSelectDestination = useCallback((dest) => {
    setSelectedDestination(dest);
    navigate(SCREENS.NAVIGATION);
  }, [navigate]);

  const handleStartNavigation = useCallback(() => {
    setCartState(prev => ({ ...prev, status: 'navigating' }));
  }, []);

  const handlePauseCart = useCallback(() => {
    setCartState(prev => ({
      ...prev,
      status: prev.status === 'paused' ? 'navigating' : 'paused',
    }));
  }, []);

  const handleDockCart = useCallback(() => {
    setCartState(prev => ({ ...prev, status: 'returning_to_dock' }));
  }, []);

  const props = {
    navigate,
    SCREENS,
    gpsEnabled,
    selectedDestination,
    cartState,
  };

  return (
    <div style={{ width: 1280, height: 800, position: 'relative', overflow: 'hidden', background: 'var(--bg)' }}>
      {screen === SCREENS.WELCOME && (
        <WelcomeScreen onStart={() => navigate(SCREENS.GPS_PROMPT)} />
      )}
      {screen === SCREENS.GPS_PROMPT && (
        <GPSPrompt onChoice={handleGPSChoice} />
      )}
      {screen === SCREENS.DASHBOARD && (
        <Dashboard
          {...props}
          onSelectDestination={handleSelectDestination}
        />
      )}
      {screen === SCREENS.NAVIGATION && (
        <NavigationView
          {...props}
          destination={selectedDestination}
          onStartNavigation={handleStartNavigation}
          onBack={() => navigate(SCREENS.DASHBOARD)}
        />
      )}
      {screen === SCREENS.CART_STATUS && (
        <CartStatus
          {...props}
          onPause={handlePauseCart}
          onDock={handleDockCart}
          onBack={() => navigate(SCREENS.DASHBOARD)}
        />
      )}
      {screen === SCREENS.REPORT_ISSUE && (
        <ReportIssue
          {...props}
          onBack={() => navigate(SCREENS.DASHBOARD)}
        />
      )}
      {screen === SCREENS.MAP && (
        <AirportMap
          {...props}
          onSelectDestination={handleSelectDestination}
          onBack={() => navigate(SCREENS.DASHBOARD)}
        />
      )}
    </div>
  );
}
