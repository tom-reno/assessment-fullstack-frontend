import {Color} from './color.model';

export interface Person {
  id: number;
  name: string;
  lastname: string;
  zipcode: string;
  city: string;
  color: Color;
}
