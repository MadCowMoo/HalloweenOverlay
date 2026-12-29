import React from 'react';
import { render, fireEvent, act } from '@testing-library/react';
import VideoPlayer from './VideoPlayer';

const first = new File([], 'first.mp4');
const second = new File([], 'second.mp4');

beforeEach(() => {
  jest.clearAllMocks();
  URL.createObjectURL.mockImplementation(file => 'blob:' + file.name);
});
afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

it('loops a single video without resetting it when controls hide', () => {
  jest.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
  jest.useFakeTimers({ doNotFake: ["requestAnimationFrame"] });
  const { container, unmount } = render(
    <VideoPlayer settings={{ playlist: [first], playlistLoop: true }} />
  );
  expect(container.querySelector('video').loop).toBe(true);
  expect(container.querySelector('canvas')).toBeInTheDocument();
  act(() => jest.advanceTimersByTime(3100));
  expect(container.querySelector('button')).toHaveStyle({ opacity: '0' });
  fireEvent.mouseMove(window);
  expect(URL.createObjectURL.mock.calls.filter(([file]) => file === first)).toHaveLength(1);
  unmount();
  expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:first.mp4');
});

it('wraps the playlist without restarting the overlay', () => {
  const { container } = render(<VideoPlayer settings={{
    playlist: [first, second], playlistLoop: true, playlistMuted: true,
    overlayFile: new File([], 'overlay.mp4'), overlayAlpha: 0.4,
  }} />);
  const [base, overlay] = container.querySelectorAll('video');
  expect(base.muted).toBe(true);
  expect(overlay.muted).toBe(false);
  expect(overlay.style.opacity).toBe('0.4');
  expect(container.querySelector('canvas')).toBeNull();
  fireEvent.ended(base);
  expect(base.getAttribute('src')).toBe('blob:second.mp4');
  fireEvent.ended(base);
  expect(base.getAttribute('src')).toBe('blob:first.mp4');
  expect(URL.createObjectURL).toHaveBeenCalledTimes(4);
  expect(URL.revokeObjectURL).not.toHaveBeenCalledWith('blob:overlay.mp4');
});

it('delays overlay replay and cancels a pending restart on unmount', () => {
  jest.useFakeTimers({ doNotFake: ["requestAnimationFrame"] });
  const { container, unmount } = render(<VideoPlayer settings={{
    playlist: [first], overlayFile: second, overlayLoop: true, overlayDelay: 2,
  }} />);
  const overlay = container.querySelectorAll('video')[1];
  jest.spyOn(overlay, 'pause').mockImplementation(() => {});
  const play = jest.spyOn(overlay, 'play').mockResolvedValue();
  fireEvent.ended(overlay);
  act(() => jest.advanceTimersByTime(1999));
  expect(play).not.toHaveBeenCalled();
  act(() => jest.advanceTimersByTime(1));
  expect(play).toHaveBeenCalledTimes(1);
  fireEvent.ended(overlay);
  unmount();
  act(() => jest.advanceTimersByTime(2000));
  expect(play).toHaveBeenCalledTimes(1);
});
