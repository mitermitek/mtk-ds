import { Size, Variant } from '../shared/types';

export type ButtonSize = Extract<Size, 'sm' | 'md' | 'lg'>;
export type ButtonVariant = Extract<Variant, 'primary' | 'secondary' | 'outline' | 'text'>;
