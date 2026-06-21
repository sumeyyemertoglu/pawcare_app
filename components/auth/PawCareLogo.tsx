import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { authColors, authSpacing, authTypography } from '@/constants/authTheme';

export function PawCareLogo() {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="paw" size={28} color={authColors.primary} />
      </View>
      <Text style={authTypography.brand}>PawCare</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: authSpacing.logoSize,
    height: authSpacing.logoSize,
    borderRadius: authSpacing.logoSize / 2,
    backgroundColor: authColors.logoCircle,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
