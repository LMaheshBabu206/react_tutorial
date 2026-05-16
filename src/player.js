const demoTracks = [
  { title: 'Aurora Drift', artist: 'Local Demo', length: '3:12' },
  { title: 'Midnight Loop', artist: 'Local Demo', length: '2:48' },
  { title: 'Soft Signal', artist: 'Local Demo', length: '4:05' },
];

const audio = document.querySelector('[data-audio]');
const fileInput = document.querySelector('[data-file-input]');
const playButton = document.querySelector('[data-toggle-play]');
const muteButton = document.querySelector('[data-mute]');
const restartButton = document.querySelector('[data-restart]');
const progressBar = document.querySelector('[data-progress-bar]');
const currentTime = document.querySelector('[data-current-time]');
const duration = document.querySelector('[data-duration]');
const title = document.querySelector('[data-track-title]');
const artist = document.querySelector('[data-track-artist]');
const trackList = document.querySelector('[data-track-list]');

let currentObjectUrl = '';

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) {
    return '0:00';
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainingSeconds}`;
};

const setProgress = () => {
  const percentage = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  progressBar.style.width = `${percentage}%`;
  currentTime.textContent = formatTime(audio.currentTime);
};

const renderDemoTracks = () => {
  trackList.innerHTML = demoTracks
    .map(
      (track, index) => `
        <li class="track${index === 0 ? ' track--active' : ''}">
          <span class="track__number">${String(index + 1).padStart(2, '0')}</span>
          <span>
            <strong>${track.title}</strong>
            <small>${track.artist}</small>
          </span>
          <em>${track.length}</em>
        </li>
      `,
    )
    .join('');
};

fileInput.addEventListener('change', () => {
  const [file] = fileInput.files;
  if (!file) {
    return;
  }

  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
  }

  currentObjectUrl = URL.createObjectURL(file);
  audio.src = currentObjectUrl;
  title.textContent = file.name.replace(/\.[^/.]+$/, '');
  artist.textContent = 'Local file';
  playButton.textContent = '▶';
});

playButton.addEventListener('click', async () => {
  if (!audio.src) {
    fileInput.click();
    return;
  }

  if (audio.paused) {
    await audio.play();
    playButton.textContent = '⏸';
  } else {
    audio.pause();
    playButton.textContent = '▶';
  }
});

muteButton.addEventListener('click', () => {
  audio.muted = !audio.muted;
  muteButton.textContent = audio.muted ? '🔈' : '🔇';
});

restartButton.addEventListener('click', () => {
  audio.currentTime = 0;
  setProgress();
});

audio.addEventListener('loadedmetadata', () => {
  duration.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', setProgress);
audio.addEventListener('ended', () => {
  playButton.textContent = '▶';
  setProgress();
});

renderDemoTracks();
