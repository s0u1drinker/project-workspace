<script lang="ts">
  import { Field } from "$common";
  import { InputPassword } from "$ui";
  import { FORM_LABEL } from "$constants";
  import type { TFieldPassword } from "./field.types";

  let {
    value = $bindable(),
    labelRepeatPassword = false
  }: TFieldPassword = $props();
  const label = $derived(labelRepeatPassword ? FORM_LABEL.repeatPassword : FORM_LABEL.password);
</script>

<Field tag="label">
  <span>{ label }</span>
  <InputPassword
    bind:value={value}
  />
</Field>
