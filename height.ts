import { Dimensions } from 'react-native';

const { height } = Dimensions.get('window');

export const hp = (percentage: number): number => {
  return height * percentage / 100;
};