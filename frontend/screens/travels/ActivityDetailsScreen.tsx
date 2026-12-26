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

export function ActivityDetailsScreen() {
  const { showToast } = useToast();
  const { travel_id, activity_id, name } = useLocalSearchParams();
  const travelId = Array.isArray(travel_id) ? travel_id[0] : travel_id;
  const activityId = Array.isArray(activity_id) ? activity_id[0] : activity_id;
  const activityName = Array.isArray(name) ? name[0] : name;

  const { state, retry } = useActivity(travelId, activityId);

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
      {state.status === 'loading' ? (
        <View style={styles.feedback}>
          <ActivityIndicator color={Colors.light.primary} />
        </View>
      ) : state.status === 'error' ? (
        <ErrorCard
          title="We couldn't load the activity"
          description={state.error.message}
          image={require('../../assets/images/failed.png')}
          onPress={retry}
        />
      ) : (
        <>
          <View style={globalStyles.left}>
            <View style={[globalStyles.left, { alignItems: 'center', marginBottom: 16 }]}>
              <IconCategory size={80} />
            </View>
            <ThemedText style={styles.description} textMuted={true}>
              {generateAnchors(state.data.description, () =>
                showToast({
                  title: 'Error',
                  message: 'Could not open link',
                  variant: 'error',
                }),
              )}
            </ThemedText>
            <ThemedText type="underlined">Information</ThemedText>
            <View style={[globalStyles.list, globalStyles.simpleContainer, { marginBottom: 8 }]}>
              <View style={[globalStyles.between, { marginBottom: 8 }]}>
                <ThemedText type="small" textMuted={true}>Date</ThemedText>
                <ThemedText type="small">
                  {formatActivityDates(state.data.start_date, state.data.end_date)}
                </ThemedText>
              </View>
              <View style={[globalStyles.between, { marginBottom: 8 }]}>
                <ThemedText type="small" textMuted={true}>
                  Location
                </ThemedText>
                <ThemedText type="small">{state.data.location}</ThemedText>
              </View>
              <View style={globalStyles.between}>
                <ThemedText type="small" textMuted={true}>
                  Total price
                </ThemedText>
                <ThemedText type="small">{state.data.price}</ThemedText>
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
  },
  feedback: {
    width: '100%',
    paddingVertical: 16,
  },
});
