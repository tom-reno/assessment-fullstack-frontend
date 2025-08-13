import {capitalize} from 'lodash';

export enum Color {
  Blue = 'BLUE',
  Green = 'GREEN',
  Red = 'RED',
  Turquoise = 'TURQUOISE',
  Violet = 'VIOLET',
  Yellow = 'YELLOW',
  White = 'WHITE'
}

export const ColorTranslations = {
  BLUE: 'Blau',
  GREEN: 'Grün',
  RED: 'Rot',
  TURQUOISE: 'Türkis',
  VIOLET: 'Violett',
  YELLOW: 'Gelb',
  WHITE: 'Weiß',
}

export const colorEnum = (color: string): Color | undefined => {
  if (!color) {
    return undefined;
  }
  return Color[capitalize(color) as keyof typeof Color];
}
