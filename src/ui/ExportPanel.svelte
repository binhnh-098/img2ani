<script lang="ts">
  import type { ProjectStore } from '../state/project.svelte';
  import type { Renderer } from '../engine/renderer';
  import { pickMime, recordVideo } from '../export/recorder';
  import { AudioGraph } from '../export/audio';

  let { store, getRenderer }: { store: ProjectStore; getRenderer: () => Renderer | null } =
    $props();

  let error = $state('');
  let cancelRequested = false;
  let audioEl: HTMLAudioElement | null = null;
  const audioGraph = new AudioGraph();

  function fmtBytes(n: number): string {
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }

  function filenameFor(mime: string): string {
    const now = new Date();
    const pad = (x: number) => String(x).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
    const ext = mime.includes('mp4') ? 'mp4' : 'webm';
    return `video-animation-${stamp}.${ext}`;
  }

  async function handleExport() {
    error = '';
    const renderer = getRenderer();
    if (!renderer) return;
    const mime = pickMime();
    if (!mime) {
      error = 'Trình duyệt này không hỗ trợ ghi video. Hãy dùng Chrome, Edge hoặc Safari mới.';
      return;
    }

    const T = store.totalDuration();
    let audioTracks: MediaStreamTrack[] = [];
    if (store.state.audio) {
      if (!audioEl) {
        audioEl = new Audio();
      }
      audioEl.src = URL.createObjectURL(store.state.audio.file);
      audioEl.currentTime = 0;
      audioGraph.attach(audioEl);
      audioGraph.resumeIfNeeded();
      audioGraph.scheduleFadeOut(T);
      await audioEl.play();
      audioTracks = audioGraph.getStreamTracks();
    }

    cancelRequested = false;
    store.run.mode = 'exporting';
    store.run.exportProgress = 0;
    store.run.result = null;

    const onVisibility = () => {
      if (document.hidden) {
        cancelRequested = true;
        error = 'Giữ tab này mở trong lúc xuất.';
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    try {
      const result = await recordVideo({
        canvas: renderer.app.canvas as HTMLCanvasElement,
        mime,
        videoBitsPerSecond: store.state.resolution === 1080 ? 12_000_000 : 8_000_000,
        audioTracks,
        totalDuration: T,
        renderFrame: (t) => renderer.renderFrame(t),
        onProgress: (p) => (store.run.exportProgress = p),
        onCancelCheck: () => cancelRequested,
      });

      if (result) {
        const url = URL.createObjectURL(result.blob);
        store.run.result = {
          blob: result.blob,
          url,
          mime: result.mime,
          sizeBytes: result.blob.size,
        };
      }
    } catch {
      error = 'Có lỗi khi ghi video. Vui lòng thử lại.';
    } finally {
      document.removeEventListener('visibilitychange', onVisibility);
      audioEl?.pause();
      store.run.mode = 'idle';
    }
  }

  function handleCancel() {
    cancelRequested = true;
  }
</script>

<div class="card">
  <h3>Xuất video</h3>
  {#if store.run.mode === 'exporting'}
    <p>Đang ghi video…</p>
    <progress value={store.run.exportProgress} max="1"></progress>
    <button onclick={handleCancel}>Huỷ</button>
  {:else}
    <button class="primary" onclick={handleExport}>Xuất video</button>
  {/if}

  {#if error}
    <p class="error-text">{error}</p>
  {/if}

  {#if store.run.result}
    {@const r = store.run.result}
    {@const [W, H] = store.canvasSize()}
    <div class="result">
      <video src={r.url} controls style="width:100%;border-radius:10px">
        <track kind="captions" />
      </video>
      <p>
        {fmtBytes(r.sizeBytes)} · {r.mime.includes('mp4') ? 'MP4' : 'WebM'} · {W}×{H}
      </p>
      {#if r.mime.includes('webm')}
        <p class="note">Facebook/YouTube vẫn nhận file WebM bình thường.</p>
      {/if}
      <a href={r.url} download={filenameFor(r.mime)}>
        <button class="primary">Tải về</button>
      </a>
    </div>
  {/if}
</div>

<style>
  h3 {
    margin: 0 0 10px;
    font-size: 15px;
  }
  progress {
    width: 100%;
    margin: 10px 0;
  }
  .result {
    margin-top: 14px;
  }
  .note {
    color: var(--mute);
    font-size: 13px;
  }
</style>
