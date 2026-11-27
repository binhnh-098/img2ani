<script lang="ts">
  let {
    label,
    min,
    max,
    step,
    value,
    unit = '',
    onchange,
  }: {
    label: string;
    min: number;
    max: number;
    step: number;
    value: number;
    unit?: string;
    onchange: (v: number) => void;
  } = $props();

  function handleInput(e: Event) {
    onchange(Number((e.target as HTMLInputElement).value));
  }

  const id = `slider-${label.replace(/\s+/g, '-')}`;
</script>

<div class="slider-row">
  <label for={id}>{label}: {value}{unit}</label>
  <input {id} type="range" {min} {max} {step} {value} oninput={handleInput} />
</div>

<style>
  .slider-row {
    margin-bottom: 10px;
  }
</style>
