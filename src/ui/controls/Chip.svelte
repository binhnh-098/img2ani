<script lang="ts">
  let { label, pressed, onclick }: { label: string; pressed: boolean; onclick: () => void } =
    $props();
</script>

<button class="chip" aria-pressed={pressed} {onclick}>{label}</button>
