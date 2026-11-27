<script lang="ts">
  import type { ProjectStore } from '../state/project.svelte';

  let {
    store,
    onSeek,
    onToggle,
  }: { store: ProjectStore; onSeek: (t: number) => void; onToggle: () => void } = $props();

  const T = $derived(store.totalDuration());

  function fmt(s: number): string {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, '0')}`;
  }

  function handleSeek(e: Event) {
    onSeek(Number((e.target as HTMLInputElement).value));
  }
</script>

{#if store.state.audio}
  <div class="music-bar">
    <span class="note" aria-hidden="true">♪</span>
    <button
      class="play"
      onclick={onToggle}
      aria-label={store.run.mode === 'playing' ? 'Dừng nhạc' : 'Phát nhạc'}
    >
      {store.run.mode === 'playing' ? '⏸' : '▶'}
    </button>
    <span class="name">{store.state.audio.name}</span>
    <input
      type="range"
      min="0"
      max={T}
      step="0.05"
      value={store.run.currentTime}
      oninput={handleSeek}
      aria-label="Tua nhạc"
    />
    <span class="clock">{fmt(store.run.currentTime)} / {fmt(T)}</span>
  </div>
{/if}

<style>
  .music-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 10px;
    padding: 8px 12px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--panel);
  }
  .note {
    color: var(--acc);
    font-size: 16px;
  }
  .play {
    min-width: 36px;
    min-height: 36px;
    padding: 0;
    border-radius: 50%;
  }
  .name {
    color: var(--mute);
    font-size: 13px;
    max-width: 140px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .music-bar input[type='range'] {
    flex: 1;
  }
  .clock {
    font-variant-numeric: tabular-nums;
    color: var(--mute);
    font-size: 13px;
    white-space: nowrap;
  }
</style>
