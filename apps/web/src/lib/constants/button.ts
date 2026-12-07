import { COMPONENT } from '$constants';

export const BUTTON_TEXT = {
  login: 'Войти',
  logout: 'Выход',
  signup: 'Зарегистрироваться',
  guestAccess: 'А можно просто посмотреть?'
} as const;

export const BUTTON_CLASS = {
  rounded: `${COMPONENT.CLASS.button}_rounded`,
  elevated: `${COMPONENT.CLASS.button}_elevated`,
  circle: `${COMPONENT.CLASS.button}_circle`
} as const;

export const BUTTON_VARIANT_DEFAULT = 'default';
export const BUTTON_COLOR_PRIMARY = 'primary';
