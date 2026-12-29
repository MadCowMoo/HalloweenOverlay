import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

it('restores preferences without starting playback with missing files', () => {
  localStorage.setItem('video_overlay_player_settings', JSON.stringify({
    playlistMuted: true, lastPlaylistNames: ['movie.mp4'],
  }));
  render(<App />);
  expect(screen.getByLabelText(/mute playlist/i)).toBeChecked();
  expect(screen.getByText(/Last used: movie.mp4/)).toBeInTheDocument();
  localStorage.clear();
});
