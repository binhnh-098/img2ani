<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { Renderer } from '../engine/renderer';
  import { loadFonts } from '../engine/text';
  import type { ProjectStore } from '../state/project.svelte';

  let {
    store,
    onReady,
    onFiles,
  }: { store: ProjectStore; onReady: (r: Renderer) => void; onFiles: (files: FileList) => void } =
    $props();

  let host: HTMLDivElement;
  let fileInput: HTMLInputElement;
  let renderer: Renderer | null = null;
  let ready = $state(false);
  let dragging = $state(false);

  onMount(async () => {
    await loadFonts();
    renderer = new Renderer(store, host);
    await renderer.init();
    renderer.renderFrame(0);
    ready = true;
    onReady(renderer);
  });

  onDestroy(() => {
    renderer?.destroy();
  });

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    dragging = false;
    if (e.dataTransfer?.files?.length) onFiles(e.dataTransfer.files);
  }

  function handleDragOver(e: DragEvent) {
    e.preventDefault();
    dragging = true;
  }

  function handleClick() {
    if (store.state.images.length === 0) fileInput.click();
  }

  function handleFileInput(e: Event) {
    const files = (e.target as HTMLInputElement).files;
    if (files?.length) onFiles(files);
  }
</script>

<div
  class="stage"
  class:dragging
  ondrop={handleDrop}
  ondragover={handleDragOver}
  ondragleave={() => (dragging = false)}
  onclick={handleClick}
  onkeydown={(e) => e.key === 'Enter' && handleClick()}
  role="button"
  tabindex="0"
  aria-label="Vùng xem trước, kéo thả ảnh vào đây"
>
  <div class="canvas-host" bind:this={host}></div>
  {#if store.state.images.length === 0 && !store.state.videoBg}
    <div class="sample-label">Ảnh mẫu — kéo thả ảnh của bạn vào đây</div>
  {/if}
  {#if !ready}
    <div class="loading">Đang tải…</div>
  {/if}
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
  .stage {
    position: relative;
    background: #0c0a0e;
    border-radius: 14px;
    max-height: 68vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .canvas-host :global(canvas) {
    max-width: 100%;
    max-height: 68vh;
    display: block;
  }
  .sample-label {
    position: absolute;
    left: 12px;
    bottom: 12px;
    color: #f2ecf1;
    background: rgba(0, 0, 0, 0.45);
    padding: 6px 10px;
    border-radius: 8px;
    font-size: 13px;
  }
  .loading {
    position: absolute;
    color: #f2ecf1;
  }
  .stage.dragging {
    outline: 3px dashed var(--acc);
    outline-offset: -3px;
  }
</style>
