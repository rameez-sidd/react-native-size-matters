import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const wp = (percentage: number): number => {
  return width * percentage / 100;
};