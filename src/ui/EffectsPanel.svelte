<script lang="ts">
  import { EFFECT_LIST } from '../engine/effects/index';
  import type { ProjectStore } from '../state/project.svelte';
  import Chip from './controls/Chip.svelte';
  import Slider from './controls/Slider.svelte';

  let { store }: { store: ProjectStore } = $props();
</script>

<div class="card">
  <h3>Hiệu ứng</h3>
  <div class="chips">
    {#each EFFECT_LIST as fx (fx.id)}
      <Chip
        label={fx.label}
        pressed={store.state.effects.has(fx.id)}
        onclick={() => store.toggleEffect(fx.id)}
      />
    {/each}
  </div>
  <Slider
    label="Mật độ hiệu ứng"
    min={20}
    max={200}
    step={5}
    value={store.state.effectDensity}
    unit="%"
    onchange={(v) => (store.state.effectDensity = v)}
  />
</div>

<style>
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 14px;
  }
  h3 {
    margin: 0 0 10px;
    font-size: 15px;
  }
</style>
