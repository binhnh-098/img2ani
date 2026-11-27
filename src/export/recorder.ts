const MIME_CANDIDATES = [
  'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
  'video/mp4;codecs=avc1',
  'video/mp4',
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp8,opus',
  'video/webm',
];

export function pickMime(): string | null {
  if (typeof MediaRecorder === 'undefined') return null;
  for (const mime of MIME_CANDIDATES) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return null;
}

export interface RecordResult {
  blob: Blob;
  mime: string;
}

export interface RecordOptions {
  canvas: HTMLCanvasElement;
  mime: string;
  videoBitsPerSecond: number;
  audioTracks: MediaStreamTrack[];
  totalDuration: number;
  renderFrame: (t: number) => void;
  onProgress: (progress: number) => void;
  onCancelCheck: () => boolean;
}

export function recordVideo(opts: RecordOptions): Promise<RecordResult | null> {
  return new Promise((resolve, reject) => {
    const stream = opts.canvas.captureStream(30);
    for (const track of opts.audioTracks) stream.addTrack(track);

    const rec = new MediaRecorder(stream, {
      mimeType: opts.mime,
      videoBitsPerSecond: opts.videoBitsPerSecond,
    });
    const chunks: BlobPart[] = [];
    rec.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    let cancelled = false;
    let rafId = 0;

    rec.onstop = () => {
      cancelAnimationFrame(rafId);
      if (cancelled) {
        resolve(null);
        return;
      }
      const blob = new Blob(chunks, { type: opts.mime.split(';')[0] });
      resolve({ blob, mime: opts.mime });
    };
    rec.onerror = (e) => reject(e);

    opts.renderFrame(0);
    rec.start(250);
    const t0 = performance.now();

    const tick = () => {
      if (opts.onCancelCheck()) {
        cancelled = true;
        rec.stop();
        return;
      }
      const t = Math.max(0, (performance.now() - t0) / 1000);
      const clamped = Math.min(t, opts.totalDuration);
      opts.renderFrame(clamped);
      opts.onProgress(Math.min(1, clamped / opts.totalDuration));

      if (t >= opts.totalDuration + 0.15) {
        rec.stop();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  });
}
