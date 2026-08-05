import { Variant } from '../shared/types';

export type BannerVariant = Extract<Variant, 'info' | 'success' | 'warning' | 'error'>;
