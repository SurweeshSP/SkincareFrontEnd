import { Vibration, Platform } from 'react-native';

export const useHaptics = () => {
  const lightHaptic = () => {
    try {
      if (Platform.OS === 'ios') {
        // For better results integrate expo-haptics or react-native-haptic-feedback.
        Vibration.vibrate(10);
      } else {
        Vibration.vibrate(8);
      }
    } catch (e) {
      // noop
    }
  };

  const success = () => {
    Vibration.vibrate([6, 8, 6]);
  };

  return { lightHaptic, success };
};

export default useHaptics;