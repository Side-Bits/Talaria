import React from 'react';

import { ActivityIndicator, View, StyleSheet, Alert } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { Header } from '@/components/Header';
import { router, useLocalSearchParams } from 'expo-router';
import { IconCategory } from '@/components/IconCategory';
import { Participants } from '@/components/Participants';
import { deleteActivity } from '@/services/api/activity';
import { formatActivityDates } from '@/scripts/DataScripts';
import { Colors } from '@/constants/Colors';
import { ErrorCard } from '@/components/ErrorCard';
import { useActivity } from '@/hooks/useActivity';
import { globalStyles } from '@/constants/Global';
import { generateAnchors } from '@/scripts/TextScripts';
import { useToast } from '@/hooks/useToast';

const categories = [
  { id: 1, image: require('../../assets/images/categories/activities.png') },
  { id: 2, image: require('../../assets/images/categories/explore.png') },
  { id: 3, image: require('../../assets/images/categories/food.png') },
  { id: 4, image: require('../../assets/images/categories/nature.png') },
  { id: 5, image: require('../../assets/images/categories/nightlife.png') },
  { id: 6, image: require('../../assets/images/categories/planning.png') },
  { id: 7, image: require('../../assets/images/categories/relax.png') },
  { id: 8, image: require('../../assets/images/categories/shopping.png') },
  { id: 9, image: require('../../assets/images/categories/stay.png') },
  { id: 10, image: require('../../assets/images/categories/transport.png') },
];

export function ActivityDetailsScreen() {
  const { showToast } = useToast();
  const { travel_id, activity_id, name } = useLocalSearchParams();
  const travelId = Array.isArray(travel_id) ? travel_id[0] : travel_id;
  const activityId = Array.isArray(activity_id) ? activity_id[0] : activity_id;
  const activityName = Array.isArray(name) ? name[0] : name;
  const { state: activityState, retry } = useActivity(travelId, activityId);
  const activity = activityState.status === 'success' ? activityState.data : undefined;
  
  const activityDescription = activity?.description
    ? generateAnchors(activity.description, () =>
        showToast({
          title: 'Error',
          message: 'Could not open link',
          variant: 'error',
        }),
      )
    : null;

  const handleActivity = async () => {
    if (!travelId || !activityId) return;

    try {
      await deleteActivity(travelId, activityId);
      router.back();
    } catch {
      Alert.alert('Error', 'Invalid credentials');
    }
  };

  return (
    <View style={globalStyles.left}>
      <Header
        button_back={true}
        popover={{
          delete: {
            icon: 'trash-outline',
            option: 'Delete activity',
            color: 'red',
            onclick: () => handleActivity(),
          },
        }}
        label={activityName}
      />
      {activityState.status === 'loading' ? (
        <View style={styles.feedback}>
          <ActivityIndicator color={Colors.light.primary} />
        </View>
      ) : activityState.status === 'error' ? (
        <ErrorCard
          title="We couldn't load the activity"
          description={activityState.error.message}
          image={require('../../assets/images/failed.png')}
          onPress={retry}
        />
      ) : (
        <>
          <View style={globalStyles.left}>
            {activityState.data.id_category != null && activityState.data.id_category !== 0 && (
              <View style={[globalStyles.left, { alignItems: 'center', marginBottom: 16 }]}>
                <IconCategory
                  size={80}
                  image={categories.find((category) => category.id === activityState.data.id_category)?.image}
                />
              </View>
            )}
            {activityDescription && (
              <ThemedText style={styles.description} textMuted>
                {activityDescription}
              </ThemedText>
            )}
            <ThemedText type="underlined">Information</ThemedText>
            <View style={[globalStyles.list, globalStyles.simpleContainer, { marginBottom: 8 }]}>
              <View style={[globalStyles.between, { marginBottom: 8 }]}>
                <ThemedText type="small" textMuted={true}>Date</ThemedText>
                <ThemedText type="small">
                  {formatActivityDates(activityState.data.start_date, activityState.data.end_date)}
                </ThemedText>
              </View>
              <View style={[globalStyles.between, { marginBottom: 8 }]}>
                <ThemedText type="small" textMuted={true}>
                  Location
                </ThemedText>
                <ThemedText type="small">{activityState.data.location}</ThemedText>
              </View>
              <View style={globalStyles.between}>
                <ThemedText type="small" textMuted={true}>
                  Total price
                </ThemedText>
                <ThemedText type="small">{activityState.data.price}</ThemedText>
              </View>
            </View>
            {/*<View style={{ width: '100%', marginBottom: 12 }}>
              <ThemedText type="underlined">People</ThemedText>
              <Participants
                size={40}
                data={{}}
                seeProfile={true}
              />
            </View>*/}
            {/*<View style={{ width: '100%', marginBottom: 12, }}>
                <ThemedText type="underlined">Others</ThemedText>
            </View>
            <View style={{ width: '100%', marginBottom: 12, }}>
                <ThemedText type="underlined">Documents</ThemedText>
            </View>*/}
          </View>
          <View style={{ height: 103, width: '100%' }} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  description: {
    marginBottom: 16,
    width: '100%'
  },
  feedback: {
    width: '100%',
    paddingVertical: 16,
  },
});
