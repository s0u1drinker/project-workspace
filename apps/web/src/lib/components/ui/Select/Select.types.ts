import type { HTMLSelectAttributes } from 'svelte/elements';

export interface ISelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ISelect extends Omit<HTMLSelectAttributes, 'value' | 'multiple' | 'children'> {
  options: ISelectOption[];
  value: string;
  placeholder?: string;
}
