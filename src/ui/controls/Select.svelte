<script lang="ts">
  let {
    label,
    value,
    options,
    onchange,
  }: {
    label: string;
    value: string;
    options: Array<{ value: string; label: string }>;
    onchange: (v: string) => void;
  } = $props();

  function handleChange(e: Event) {
    onchange((e.target as HTMLSelectElement).value);
  }
</script>

<div class="select-row">
  <label for={label}>{label}</label>
  <select id={label} {value} onchange={handleChange} aria-label={label}>
    {#each options as opt (opt.value)}
      <option value={opt.value}>{opt.label}</option>
    {/each}
  </select>
</div>

<style>
  .select-row {
    margin-bottom: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
</style>
