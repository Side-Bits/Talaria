import { Colors } from '@/constants/Colors';
import { ThemedView } from '../../../components/ThemedView';
import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { Travel } from '@/types/travel';
import { formatTravelDates } from '@/scripts/DataScripts';
import { useRouter } from 'expo-router';
import { getImageBase64 } from '@/scripts/ImageScripts';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
  travel: Travel;
};

export function HeroTravel({ travel }: Props) {
  const router = useRouter();
  const date = formatTravelDates(travel.start_date, travel.end_date);

  const handlePress = () =>
    router.push({
      pathname: '/(app)/(main)/travels/[travel_id]/activities',
      params: {
        travel_id: travel.id,
        name: travel.name,
      },
    });

  return (
    <Pressable style={styles.container} onPress={handlePress}>
      {travel.image ? (
        <ImageBackground
          source={{ uri: getImageBase64(travel.image) }}
          style={styles.banner}
          resizeMode="cover"
        >
          <LinearGradient
            colors={[
              'rgba(0,0,0,0.60)',
              'rgba(0,0,0,0.55)',
              'rgba(0,0,0,0.50)',
              'rgba(0,0,0,0.45)',
              'rgba(0,0,0,0.40)',
              'rgba(0,0,0,0.25)',
              'rgba(0,0,0,0)',
            ]}
            locations={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 1]}
            start={{ x: 0.5, y: 1 }}
            end={{ x: 0.5, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </ImageBackground>
      ) : (
        <View style={styles.banner} />
      )}
      <ThemedView type="list" style={styles.box}>
        <ThemedText style={[styles.name, travel.image && styles.textOnImage]}>
          {travel.name}
        </ThemedText>
        <ThemedText style={[styles.date, travel.image && styles.textOnImage]}>{date}</ThemedText>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    alignItems: 'flex-start',
    overflow: 'hidden',
    height: 180,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
    backgroundColor: Colors.light.background,
  },
  banner: {
    width: '100%',
    height: 180,
    backgroundColor: '#FCFCFC',
  },
  box: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 12,
  },
  name: {
    fontSize: 20,
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
  },
  textOnImage: {
    color: '#fff',
  },
});
