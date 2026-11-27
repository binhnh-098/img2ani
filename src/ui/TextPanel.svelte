<script lang="ts">
  import type { FontId, ProjectStore } from '../state/project.svelte';
  import Select from './controls/Select.svelte';

  let { store }: { store: ProjectStore } = $props();

  const fontOptions = [
    { value: 'Great Vibes', label: 'Thư pháp mềm' },
    { value: 'Dancing Script', label: 'Viết tay' },
    { value: 'Playfair Display', label: 'Cổ điển' },
    { value: 'Be Vietnam Pro', label: 'Hiện đại' },
  ];
  const positionOptions = [
    { value: 'top', label: 'Trên' },
    { value: 'center', label: 'Giữa' },
    { value: 'bottom', label: 'Dưới' },
  ];
</script>

<div class="card">
  <h3>Chữ trên video</h3>
  <label for="title-input">Tiêu đề</label>
  <input id="title-input" type="text" bind:value={store.state.title} />
  <label for="subtitle-input" style="margin-top:10px;display:block">Dòng phụ</label>
  <input id="subtitle-input" type="text" bind:value={store.state.subtitle} />
  <div style="margin-top:10px">
    <Select
      label="Kiểu chữ"
      value={store.state.font}
      options={fontOptions}
      onchange={(v) => (store.state.font = v as FontId)}
    />
    <Select
      label="Vị trí"
      value={store.state.textPosition}
      options={positionOptions}
      onchange={(v) => (store.state.textPosition = v as 'top' | 'center' | 'bottom')}
    />
    <label for="text-color">Màu chữ</label>
    <input id="text-color" type="color" bind:value={store.state.textColor} />
  </div>
</div>

<style>
  h3 {
    margin: 0 0 10px;
    font-size: 15px;
  }
  input[type='text'] {
    width: 100%;
  }
</style>
