import { Colors } from '@/constants/Colors';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { getImageBase64 } from '@/scripts/ImageScripts';

type Props = {
  image?: string;
};

export function HeroActivity({ image }: Props) {
  return (
    <View style={[globalStyles.left, styles.conteiner]}>
      {image ? (
        <ImageBackground
          source={{ uri: getImageBase64(image) }}
          style={styles.banner}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.banner}></View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  conteiner: {
    overflow: 'hidden',
    width: '100%',
    height: 138,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
    backgroundColor: '#FCFCFC',
  },
  banner: {
    width: '100%',
    height: 138,
    backgroundColor: '#fCfCfC',
  },
});
