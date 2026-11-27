<script lang="ts">
  import { PRESETS } from '../state/presets';
  import type { ProjectStore } from '../state/project.svelte';
  import Chip from './controls/Chip.svelte';

  let {
    store,
    selected,
    onSelect,
  }: { store: ProjectStore; selected: string; onSelect: (id: string) => void } = $props();

  function apply(presetId: string) {
    const preset = PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    store.state.effects.clear();
    for (const fx of preset.effects) store.state.effects.add(fx);
    store.state.font = preset.font;
    store.state.motion = preset.motion;
    if (preset.background) store.state.background = preset.background;
    onSelect(presetId);
  }
</script>

<div class="card">
  <h3>Preset</h3>
  <div class="chips">
    {#each PRESETS as p (p.id)}
      <Chip label={p.label} pressed={selected === p.id} onclick={() => apply(p.id)} />
    {/each}
  </div>
</div>

<style>
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  h3 {
    margin: 0 0 10px;
    font-size: 15px;
  }
</style>
