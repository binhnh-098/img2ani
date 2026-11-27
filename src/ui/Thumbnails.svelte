<script lang="ts">
  import type { ProjectStore } from '../state/project.svelte';

  let { store, onFiles }: { store: ProjectStore; onFiles: (files: FileList) => void } = $props();

  let fileInput: HTMLInputElement;
  let dragIndex = $state<number | null>(null);

  function handleAdd() {
    fileInput.click();
  }

  function handleFileInput(e: Event) {
    const files = (e.target as HTMLInputElement).files;
    if (files?.length) onFiles(files);
    (e.target as HTMLInputElement).value = '';
  }

  function handleDragStart(i: number) {
    dragIndex = i;
  }

  function handleDrop(i: number) {
    if (dragIndex === null || dragIndex === i) return;
    store.reorder(store.state.images[dragIndex].id, i);
    dragIndex = null;
  }
</script>

<div class="thumbs">
  {#each store.state.images as img, i (img.id)}
    <div
      class="thumb"
      role="listitem"
      draggable="true"
      ondragstart={() => handleDragStart(i)}
      ondragover={(e) => e.preventDefault()}
      ondrop={() => handleDrop(i)}
    >
      <img src={img.url} alt={img.name} />
      <span class="index">{i + 1}</span>
      <button
        class="nav prev"
        disabled={i === 0}
        onclick={() => store.moveImageUp(img.id)}
        aria-label="Đưa lên trước"
      >
        ←
      </button>
      <button class="nav remove" onclick={() => store.removeImage(img.id)} aria-label="Xoá ảnh">
        ✕
      </button>
    </div>
  {/each}
  <button class="add-card" onclick={handleAdd} aria-label="Thêm ảnh">+ Thêm ảnh</button>
  <input
    type="file"
    accept="image/*"
    multiple
    bind:this={fileInput}
    onchange={handleFileInput}
    style="display:none"
  />
</div>

<style>
  .thumbs {
    display: flex;
    gap: 10px;
    overflow-x: auto;
    padding: 10px 0;
  }
  .thumb {
    position: relative;
    width: 118px;
    height: 80px;
    flex: 0 0 auto;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid var(--line);
  }
  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .index {
    position: absolute;
    top: 4px;
    left: 4px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    font-size: 11px;
    padding: 1px 6px;
    border-radius: 6px;
  }
  .nav {
    position: absolute;
    min-height: 0;
    min-width: 0;
    width: 24px;
    height: 24px;
    padding: 0;
    border-radius: 50%;
    bottom: 4px;
    font-size: 12px;
  }
  .nav.prev {
    left: 4px;
  }
  .nav.remove {
    right: 4px;
  }
  .add-card {
    width: 118px;
    height: 80px;
    flex: 0 0 auto;
    border: 1px dashed var(--line);
    border-radius: 10px;
  }
</style>
