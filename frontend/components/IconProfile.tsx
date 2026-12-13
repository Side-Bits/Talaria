import { View, StyleSheet, ImageBackground, type StyleProp, type TextStyle } from 'react-native';
import { ThemedText } from './ThemedText';
import { Colors } from '@/constants/Colors';
import { getImageBase64 } from '@/scripts/ImageScripts';

type Props = {
  letter: string;
  size: number;
  image?: string;
  style?: StyleProp<TextStyle>;
};

export function IconProfile({ size = 25, letter, image, style }: Props) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {image ? (
        <ImageBackground
          source={{ uri: getImageBase64(image) }}
          style={{ width: size, height: size }}
          resizeMode="cover"
        />
      ) : (
        <ThemedText
          type="title"
          selectable={false}
          style={[
            { color: Colors.light.onIcon, fontSize: size * 0.5, paddingBottom: size * 0.05 },
            style,
          ]}
        >
          {letter}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    backgroundColor: Colors.light.iconBackground,
    borderWidth: 2,
    borderColor: Colors.light.background,
  },
});
