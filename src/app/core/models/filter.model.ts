import {Color} from './color.model';

export interface FilterRequest {
  color?: Color;
  search?: string;
}
