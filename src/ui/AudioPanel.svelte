<script lang="ts">
  import type { ProjectStore } from '../state/project.svelte';

  let { store }: { store: ProjectStore } = $props();

  let fileInput: HTMLInputElement;

  function handleChoose() {
    fileInput.click();
  }

  function handleFile(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    store.state.audio = { file, name: file.name };
    (e.target as HTMLInputElement).value = '';
  }

  function handleRemove() {
    store.state.audio = null;
  }

  function handleVolume(e: Event) {
    store.state.audioVolume = Number((e.target as HTMLInputElement).value);
  }
</script>

<div class="card">
  <h3>Nhạc nền</h3>
  <div class="row">
    <button onclick={handleChoose}>Chọn file nhạc</button>
    {#if store.state.audio}
      <span class="name">{store.state.audio.name}</span>
      <button onclick={handleRemove} aria-label="Xoá nhạc">✕</button>
    {/if}
  </div>
  <input
    type="file"
    accept="audio/*"
    bind:this={fileInput}
    onchange={handleFile}
    style="display:none"
  />

  {#if store.state.audio}
    <div class="volume-row">
      <label for="audio-volume">Âm lượng</label>
      <input
        id="audio-volume"
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={store.state.audioVolume}
        oninput={handleVolume}
      />
    </div>
    <p class="hint">Thanh phát nhạc nằm ngay dưới khung xem trước video.</p>
  {/if}
</div>

<style>
  h3 {
    margin: 0 0 10px;
    font-size: 15px;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .name {
    color: var(--mute);
    font-size: 13px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .volume-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 14px;
  }
  .volume-row label {
    white-space: nowrap;
  }
  .hint {
    color: var(--mute);
    font-size: 12px;
    margin: 10px 0 0;
  }
</style>
