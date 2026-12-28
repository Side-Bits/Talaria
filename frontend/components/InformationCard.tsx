import { ThemedButton } from '@/components/ThemedButton';
import { ThemedText } from '@/components/ThemedText';
import { globalStyles } from '@/constants/Global';
import { StyleSheet, View } from 'react-native';

type Props = {
  title: string;
  description: string;
  buttonTitle: string;
  onPress: () => void;
};

export function InformationCard({ title, description, buttonTitle, onPress }: Props) {
  return (
    <View style={[globalStyles.center, styles.container]}>
      <ThemedText type="subtitle" style={styles.text}>{title}</ThemedText>
      <ThemedText textMuted style={styles.text}>{description}</ThemedText>
      <ThemedButton
        title={buttonTitle}
        width="auto"
        size="sm"
        onPress={onPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 16,
    gap: 8,
  },
  text: {
    alignSelf: 'stretch',
    textAlign: 'center',
  },
});
