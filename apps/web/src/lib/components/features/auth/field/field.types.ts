export interface TFieldBase {
  value: string;
}

export interface TFieldPassword extends TFieldBase {
  labelRepeatPassword?: boolean;
}

export interface TFieldCheckbox {
  value: boolean;
}
