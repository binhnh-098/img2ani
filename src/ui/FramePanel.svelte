<script lang="ts">
  import type { Aspect, Background } from '../state/project.svelte';
  import type { Motion } from '../engine/motion';
  import type { ProjectStore } from '../state/project.svelte';
  import Select from './controls/Select.svelte';
  import Slider from './controls/Slider.svelte';

  let { store }: { store: ProjectStore } = $props();

  const aspectOptions = [
    { value: '16:9', label: '16:9' },
    { value: '9:16', label: '9:16' },
    { value: '1:1', label: '1:1' },
    { value: '4:5', label: '4:5' },
  ];
  const resolutionOptions = [
    { value: '720', label: '720p' },
    { value: '1080', label: '1080p' },
  ];
  const motionOptions = [
    { value: 'auto', label: 'Tự động đổi' },
    { value: 'in', label: 'Zoom vào' },
    { value: 'out', label: 'Zoom ra' },
    { value: 'left', label: 'Lia trái' },
    { value: 'right', label: 'Lia phải' },
    { value: 'up', label: 'Lia lên' },
    { value: 'down', label: 'Lia xuống' },
    { value: 'none', label: 'Đứng yên' },
  ];
  const fitOptions = [
    { value: 'cover', label: 'Lấp đầy khung' },
    { value: 'contain', label: 'Vừa khung nền mờ' },
  ];
  const bgOptions = [
    { value: 'sample', label: 'Ảnh mẫu cổng cưới' },
    { value: 'night', label: 'Đêm sân khấu (nền LED)' },
    { value: 'velvet', label: 'Nhung tím' },
    { value: 'blush', label: 'Hồng phấn' },
    { value: 'ivory', label: 'Ngà sang trọng' },
  ];
</script>

<div class="card">
  <h3>Khung hình và chuyển động</h3>
  <Select
    label="Tỉ lệ"
    value={store.state.aspect}
    options={aspectOptions}
    onchange={(v) => (store.state.aspect = v as Aspect)}
  />
  <Select
    label="Chất lượng"
    value={String(store.state.resolution)}
    options={resolutionOptions}
    onchange={(v) => (store.state.resolution = Number(v) as 720 | 1080)}
  />
  <Select
    label="Chuyển động"
    value={store.state.motion}
    options={motionOptions}
    onchange={(v) => (store.state.motion = v as Motion)}
  />
  <Select
    label="Cách đặt ảnh"
    value={store.state.fit}
    options={fitOptions}
    onchange={(v) => (store.state.fit = v as 'cover' | 'contain')}
  />
  {#if store.state.images.length === 0 && !store.state.videoBg}
    <Select
      label="Nền khi chưa tải ảnh"
      value={store.state.background}
      options={bgOptions}
      onchange={(v) => (store.state.background = v as Background)}
    />
  {/if}
  <Slider
    label="Thời lượng mỗi ảnh"
    min={2}
    max={12}
    step={0.5}
    value={store.state.durationPerImage}
    unit=" s"
    onchange={(v) => (store.state.durationPerImage = v)}
  />
  <Slider
    label="Độ mạnh chuyển động"
    min={0}
    max={40}
    step={1}
    value={store.state.motionStrength}
    unit="%"
    onchange={(v) => (store.state.motionStrength = v)}
  />
</div>

<style>
  h3 {
    margin: 0 0 10px;
    font-size: 15px;
  }
</style>
