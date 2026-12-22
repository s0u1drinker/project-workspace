<script lang="ts">
  import { resolve } from "$app/paths";
  import { Button, ErrorText } from "$ui";
  import { Form } from "$common";
  import { FieldLogin, FieldPassword } from "$features/auth/field";
  import { PATH_NAME, APP_NAME, FORM_SIGNUP_HEADER_TEXT, BUTTON_TEXT, HTTP_METHOD, APP_API } from "$constants";

  let username = $state('');
  let password = $state('');
  let repeatPassword = $state('');
  let errorText = $state('');
</script>

<div class="form_signup">
  <Form method={HTTP_METHOD.POST}>
    {#snippet header()}
      <h1 class="form_signup__header">{FORM_SIGNUP_HEADER_TEXT}<br/>{APP_NAME}</h1>
    {/snippet}

    {#snippet body()}
      <FieldLogin bind:value={username} />
      <FieldPassword bind:value={password} />
      <FieldPassword bind:value={repeatPassword} labelRepeatPassword />
    {/snippet}

    {#snippet message()}
      <ErrorText text={errorText} />
    {/snippet}

    {#snippet buttons()}
      <Button
        type="button"
        text={BUTTON_TEXT.signup}
      />
      <Button
        type="submit"
        text={BUTTON_TEXT.guestAccess}
        variant="outline"
        formAction={APP_API.authDemo}
      />
    {/snippet}

    {#snippet extra()}
      <p>Уже есть аккаунт?
        <a href={resolve(PATH_NAME.login)}>Войти</a>
      </p>
    {/snippet}
  </Form>
</div>

<style lang="postcss">
  .form_signup {
    width: 18rem;

    @media (--viewport-sm) {
      width: auto;
    }

    &__header {
      text-align: center;
      font-size: 1.5rem;

      @media (--viewport-sm) {
        font-size: 2rem;
      }
    }
  }
</style>
