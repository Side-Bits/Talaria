import { StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { ThemedText } from './ThemedText';
import { IconCategory } from './IconCategory';

export function Categories() {
  return (
    <View style={[globalStyles.left, styles.container]}>
      <ThemedText type="small" textMuted={true} style={{ marginBottom: 6, width: '100%' }}>
        Categories
      </ThemedText>
      <View style={[globalStyles.row, styles.icons]}>
        {Array.from({ length: 1 }, (_, index) => (
          <IconCategory key={index} size={40} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  icons: {
    width: '100%',
    justifyContent: 'flex-start',
    gap: 6,
  },
});
