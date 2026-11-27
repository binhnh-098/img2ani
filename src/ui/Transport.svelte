<script lang="ts">
  import type { ProjectStore } from '../state/project.svelte';

  let {
    store,
    onSeek,
    onToggle,
  }: { store: ProjectStore; onSeek: (t: number) => void; onToggle: () => void } = $props();

  const T = $derived(store.totalDuration());

  function fmt(s: number): string {
    return s.toFixed(1);
  }

  function handleSeek(e: Event) {
    const v = Number((e.target as HTMLInputElement).value);
    onSeek(v);
  }
</script>

<div class="transport">
  <button onclick={onToggle} aria-label={store.run.mode === 'playing' ? 'Dừng' : 'Phát'}>
    {store.run.mode === 'playing' ? '⏸' : '▶'}
  </button>
  <input
    type="range"
    min="0"
    max={T}
    step="0.05"
    value={store.run.currentTime}
    oninput={handleSeek}
    aria-label="Tua video"
  />
  <span class="clock">{fmt(store.run.currentTime)} / {fmt(T)} s</span>
</div>

<style>
  .transport {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 10px;
  }
  .transport input[type='range'] {
    flex: 1;
  }
  .clock {
    font-variant-numeric: tabular-nums;
    color: var(--mute);
    white-space: nowrap;
  }
</style>
