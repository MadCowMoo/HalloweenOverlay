import React, { useState } from 'react';
import SettingsDialog from './SettingsDialog';
import VideoPlayer from './VideoPlayer';

export default function App() {
  const [settings, setSettings] = useState(null);

  function handleEditSettings() {
    setSettings(null);
  }

  return (
    <div style={{ height: '100vh', width: '100vw', background: '#000' }}>
      {!settings ? (
        <SettingsDialog onSave={setSettings} />
      ) : (
        <VideoPlayer settings={settings} onEditSettings={handleEditSettings} />
      )}
    </div>
  );
}
