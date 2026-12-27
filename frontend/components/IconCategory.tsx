import { Image, ImageSourcePropType, View, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

type Props = {
  size: number;
  image?: ImageSourcePropType;
};

export function IconCategory({ size = 25, image }: Props) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {image && (
        <Image source={image} style={styles.image} resizeMode="contain" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
  },
  icon: {
    textAlign: 'center',
    color: Colors.light.onIcon,
  },
  image: {
    width: '75%',
    height: '75%',
  },
});
