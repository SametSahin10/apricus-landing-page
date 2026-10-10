const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const root of document.querySelectorAll<HTMLElement>('[data-scenes]')) {
  const videos = Array.from(root.querySelectorAll<HTMLVideoElement>('[data-scene]'));
  const toggle = root.querySelector<HTMLButtonElement>('[data-motion-toggle]')!;
  const label = root.querySelector<HTMLElement>('[data-motion-label]')!;
  const icon = root.querySelector<HTMLElement>('[data-motion-icon]')!;
  const headline = root.querySelector<HTMLElement>('[data-scene-headline]')!;
  const caption = root.querySelector<HTMLElement>('[data-scene-caption]')!;
  let activeIndex = 0;
  let active = videos[0];
  let wantsPlayback = !motionPreference.matches;
  let visible = false;

  function updateButton() {
    const playing = !active.paused;
    label.textContent = playing ? 'Pause motion' : 'Play motion';
    icon.textContent = playing ? 'Ⅱ' : '▶';
  }

  function syncPlayback() {
    videos.forEach(video => { if (video !== active) video.pause(); });
    if (!wantsPlayback || !visible || document.hidden) {
      active.pause();
      updateButton();
      return;
    }
    // Only load the current clip once it is visible and motion is allowed.
    if (!active.getAttribute('src')) active.src = active.dataset.src!;
    active.muted = true;
    const selectedVideo = active;
    selectedVideo.play().catch(() => {
      // Leave the poster and manual play control available if autoplay is blocked.
      if (active === selectedVideo) updateButton();
    });
  }

  videos.forEach(video => {
    video.addEventListener('play', updateButton);
    video.addEventListener('pause', updateButton);
  });
  function advanceScene() {
    active.pause();
    active.hidden = true;
    activeIndex = (activeIndex + 1) % videos.length;
    active = videos[activeIndex];
    active.currentTime = 0;
    active.hidden = false;
    headline.textContent = active.dataset.headline!;
    caption.textContent = active.dataset.caption!;
    syncPlayback();
    updateButton();
  }
  videos.forEach(video => video.addEventListener('ended', () => {
    if (video === active && wantsPlayback) advanceScene();
  }));
  toggle.addEventListener('click', () => {
    wantsPlayback = active.paused;
    syncPlayback();
  });
  motionPreference.addEventListener('change', () => {
    wantsPlayback = !motionPreference.matches;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  toggle.hidden = false;

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      syncPlayback();
    }, { threshold: 0.2 }).observe(root.querySelector('.scene-frame')!);
  } else {
    visible = true;
    syncPlayback();
  }
}
