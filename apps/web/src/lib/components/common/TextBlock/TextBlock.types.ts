import { POSITION } from '$constants';
import type { TIconName } from '$lib/types';

type TextPosition = typeof POSITION.top | typeof POSITION.bottom;

export interface ITextBlock {
  text: string;
  value: number;
  icon?: TIconName;
  textPosition?: TextPosition;
}
