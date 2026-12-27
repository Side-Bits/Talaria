import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';

import { Colors } from '@/constants/Colors';
import { Activity } from '@/types/activity';
import { ThemedText } from '@/components/ThemedText';
import { formatActivityDates } from '@/scripts/DataScripts';
import { IconCategory } from '@/components/IconCategory';

type ActivityCardProps = {
  activity: Activity;
};

const categories = [
  { id: 1, image: require('../../../assets/images/categories/activities.png') },
  { id: 2, image: require('../../../assets/images/categories/explore.png') },
  { id: 3, image: require('../../../assets/images/categories/food.png') },
  { id: 4, image: require('../../../assets/images/categories/nature.png') },
  { id: 5, image: require('../../../assets/images/categories/nightlife.png') },
  { id: 6, image: require('../../../assets/images/categories/planning.png') },
  { id: 7, image: require('../../../assets/images/categories/relax.png') },
  { id: 8, image: require('../../../assets/images/categories/shopping.png') },
  { id: 9, image: require('../../../assets/images/categories/stay.png') },
  { id: 10, image: require('../../../assets/images/categories/transport.png') },
];

export function ActivityCard({ activity }: ActivityCardProps) {
  const router = useRouter();

  const handlePress = () =>
    router.push({
      pathname: '/(app)/(main)/travels/[travel_id]/activities/[activity_id]',
      params: {
        travel_id: activity.id_travel,
        activity_id: activity.id,
        name: activity.name,
      },
    });

  return (
    <Pressable style={styles.container} onPress={handlePress}>
      <View style={globalStyles.row}>
        <View style={styles.box1}>
          {/*<View style={styles.line} />*/}
          <IconCategory
            size={40}
            image={categories.find((category) => category.id === activity.id_category)?.image}
          />
          {/*<View style={styles.line} />*/}
        </View>
        <View style={[globalStyles.list, styles.box2]}>
          <ThemedText type="default" textMuted={true}>
            {formatActivityDates(activity.start_date, activity.end_date)}
          </ThemedText>
          <ThemedText type="default">{activity.name}</ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 8,
    backgroundColor: Colors.light.surface,
    marginBottom: 8
  },
  box1: {
    // alignItems: 'center',
    // justifyContent: 'space-between',
    marginRight: 8,
  },
  box2: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#FBFBFB',
    borderRadius: 8,
    padding: 8,
  },
  /*line: {
    width: 1,
    height: 10,
    borderLeftWidth: 1.5,
    borderLeftColor: '#000',
  },*/
});
