import { useState } from 'react';
import { Appearance } from 'react-native';

export const useThemeVariant = () => {
  const [dark, setDark] = useState(Appearance.getColorScheme() !== 'light');
  const toggle = () => setDark((d) => !d);
  return { dark, toggle };
};

export default useThemeVariant;