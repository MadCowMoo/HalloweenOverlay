import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import SettingsDialog from './SettingsDialog';

describe('SettingsDialog', () => {
  it('renders mute checkboxes', () => {
    const { getByLabelText } = render(<SettingsDialog savedSettings={{}} onSave={() => {}} open={true} />);
    expect(getByLabelText(/mute playlist/i)).toBeInTheDocument();
    expect(getByLabelText(/mute overlay/i)).toBeInTheDocument();
  });

  it('starts with the selected playlist and remembers only its name', () => {
    const onSave = jest.fn();
    const { getByRole, getByLabelText } = render(<SettingsDialog onSave={onSave} />);
    const file = new File([], 'clip.mp4', { type: 'video/mp4' });
    fireEvent.change(getByLabelText('Playlist videos'), { target: { files: [file] } });
    fireEvent.click(getByRole('button', { name: /start/i }));
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ playlist: [file] }));
    const saved = JSON.parse(localStorage.getItem('video_overlay_player_settings'));
    expect(saved.lastPlaylistNames).toEqual(['clip.mp4']);
    expect(saved).not.toHaveProperty('playlist');
  });
});
