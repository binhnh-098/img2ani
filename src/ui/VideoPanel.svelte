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
    store.setVideoBg(file);
    (e.target as HTMLInputElement).value = '';
  }

  function handleRemove() {
    store.setVideoBg(null);
  }
</script>

<div class="card">
  <h3>Video nền</h3>
  <div class="row">
    <button onclick={handleChoose}>Chọn file video</button>
    {#if store.state.videoBg}
      <span class="name">{store.state.videoBg.name}</span>
      <button onclick={handleRemove} aria-label="Xoá video nền">✕</button>
    {/if}
  </div>
  <input
    type="file"
    accept="video/*"
    bind:this={fileInput}
    onchange={handleFile}
    style="display:none"
  />
  {#if store.state.videoBg}
    <p class="hint">
      Video nền sẽ thay thế ảnh mẫu/nền có sẵn khi chưa tải ảnh, luôn tắt tiếng (dùng nhạc nền ở
      mục trên nếu cần âm thanh). Thanh phát video nằm ngay dưới khung xem trước.
    </p>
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
  .hint {
    color: var(--mute);
    font-size: 12px;
    margin: 10px 0 0;
  }
</style>
