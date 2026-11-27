<script lang="ts">
  import { onMount } from 'svelte';
  import { createProjectStore, type ImageItem } from './state/project.svelte';
  import type { Renderer } from './engine/renderer';
  import Stage from './ui/Stage.svelte';
  import Transport from './ui/Transport.svelte';
  import MusicBar from './ui/MusicBar.svelte';
  import VideoBar from './ui/VideoBar.svelte';
  import Thumbnails from './ui/Thumbnails.svelte';
  import PresetPicker from './ui/PresetPicker.svelte';
  import FramePanel from './ui/FramePanel.svelte';
  import EffectsPanel from './ui/EffectsPanel.svelte';
  import TextPanel from './ui/TextPanel.svelte';
  import AudioPanel from './ui/AudioPanel.svelte';
  import VideoPanel from './ui/VideoPanel.svelte';
  import ExportPanel from './ui/ExportPanel.svelte';

  const store = createProjectStore();
  let renderer: Renderer | null = null;
  let selectedPreset = $state('wedding');
  let rafId = 0;
  let lastTs = 0;
  let previewAudio: HTMLAudioElement | null = null;
  let previewAudioUrl: string | null = null;
  let lastAudioFile: File | null = null;

  function onRendererReady(r: Renderer) {
    renderer = r;
    store.run.mode = 'playing';
    lastTs = performance.now();
    loop();
  }

  function syncPreviewAudio() {
    const info = store.state.audio;
    if (!info) {
      if (previewAudio) {
        previewAudio.pause();
      }
      return;
    }
    if (!previewAudio || lastAudioFile !== info.file) {
      if (previewAudioUrl) URL.revokeObjectURL(previewAudioUrl);
      previewAudioUrl = URL.createObjectURL(info.file);
      lastAudioFile = info.file;
      previewAudio = new Audio(previewAudioUrl);
    }
    const audio = previewAudio;
    audio.volume = store.state.audioVolume;

    if (store.run.mode === 'exporting') {
      audio.pause();
      return;
    }

    if (Math.abs(audio.currentTime - store.run.currentTime) > 0.2) {
      audio.currentTime = Math.min(store.run.currentTime, audio.duration || store.run.currentTime);
    }

    if (store.run.mode === 'playing' && store.run.currentTime <= store.totalDuration()) {
      if (audio.paused) void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }

  function loop() {
    rafId = requestAnimationFrame((ts) => {
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;
      if (store.run.mode === 'playing') {
        const T = store.totalDuration();
        let t = store.run.currentTime + dt;
        if (t >= T) t = 0;
        store.run.currentTime = t;
      }
      if (store.run.mode !== 'exporting' && renderer) {
        renderer.resize();
        renderer.renderFrame(store.run.currentTime);
      }
      syncPreviewAudio();
      loop();
    });
  }

  function handleToggle() {
    if (store.run.mode === 'exporting') return;
    store.run.mode = store.run.mode === 'playing' ? 'paused' : 'playing';
  }

  function handleSeek(t: number) {
    store.run.currentTime = t;
    store.run.mode = 'paused';
  }

  async function handleFiles(files: FileList) {
    const items: ImageItem[] = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue;
      try {
        const bitmap = await createImageBitmap(file);
        const maxSide = store.canvasSize()[0] * 2;
        let finalBitmap = bitmap;
        if (bitmap.width > maxSide || bitmap.height > maxSide) {
          const scale = maxSide / Math.max(bitmap.width, bitmap.height);
          const w = Math.round(bitmap.width * scale);
          const h = Math.round(bitmap.height * scale);
          finalBitmap = await createImageBitmap(bitmap, { resizeWidth: w, resizeHeight: h });
        }
        items.push({
          id: crypto.randomUUID(),
          url: URL.createObjectURL(file),
          bitmap: finalBitmap,
          name: file.name,
        });
      } catch {
        // file không decode được, bỏ qua
      }
    }
    if (items.length > 0) {
      store.addImages(items);
      store.run.currentTime = 0;
    }
  }

  function handleKeydown(e: KeyboardEvent) {
    const target = e.target as HTMLElement;
    const inField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
    if (inField) return;
    if (e.code === 'Space') {
      e.preventDefault();
      handleToggle();
    } else if (e.code === 'ArrowLeft') {
      handleSeek(Math.max(0, store.run.currentTime - 0.5));
    } else if (e.code === 'ArrowRight') {
      handleSeek(Math.min(store.totalDuration(), store.run.currentTime + 0.5));
    }
  }

  onMount(() => {
    window.addEventListener('keydown', handleKeydown);
    return () => {
      window.removeEventListener('keydown', handleKeydown);
      cancelAnimationFrame(rafId);
      previewAudio?.pause();
      if (previewAudioUrl) URL.revokeObjectURL(previewAudioUrl);
    };
  });
</script>

<div class="app">
  <header>
    <h1>Ảnh thành video</h1>
    <p>Tải ảnh, chọn hiệu ứng, xuất video MP4/WebM — hoàn toàn trong trình duyệt.</p>
  </header>

  <div class="layout">
    <div class="left">
      <Stage {store} onReady={onRendererReady} onFiles={handleFiles} />
      <Transport {store} onSeek={handleSeek} onToggle={handleToggle} />
      <MusicBar {store} onSeek={handleSeek} onToggle={handleToggle} />
      <VideoBar {store} onSeek={handleSeek} onToggle={handleToggle} />
      <Thumbnails {store} onFiles={handleFiles} />
    </div>
    <div class="right" class:locked={store.run.mode === 'exporting'}>
      <PresetPicker {store} selected={selectedPreset} onSelect={(id) => (selectedPreset = id)} />
      <FramePanel {store} />
      <EffectsPanel {store} />
      <TextPanel {store} />
      <AudioPanel {store} />
      <VideoPanel {store} />
      <ExportPanel {store} getRenderer={() => renderer} />
    </div>
  </div>
</div>

<style>
  .app {
    max-width: 1500px;
    margin: 0 auto;
    padding: 20px 16px 60px;
  }
  header h1 {
    font-size: 22px;
    margin: 0 0 4px;
  }
  header p {
    color: var(--mute);
    margin: 0 0 18px;
  }
  .layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 360px;
    gap: 22px;
  }
  .right {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .right.locked {
    pointer-events: none;
    opacity: 0.6;
  }
  @media (max-width: 900px) {
    .layout {
      grid-template-columns: 1fr;
    }
  }
</style>
