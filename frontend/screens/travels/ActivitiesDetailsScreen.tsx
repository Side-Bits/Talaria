import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { ThemedText } from '@/components/ThemedText';
import { router, useLocalSearchParams } from 'expo-router';
import { Header } from '@/components/Header';
import { Tabs } from '@/components/Tabs';
import { HeroActivity } from './components/HeroActivity';
import { ActivityCard } from './components/ActivityCard';
import { Participants } from '@/components/Participants';
import { deleteTravel } from '@/services/api/travel';
import { formatDate, formatTravelDates } from '@/scripts/DataScripts';
import { ErrorCard } from '@/components/ErrorCard';
import { InformationCard } from '@/components/InformationCard';
import { Colors } from '@/constants/Colors';
import { useActivities } from '@/hooks/useActivities';
import { useTravel } from '@/hooks/useTravel';
import { useTravelParticipants } from '@/hooks/useTravelParticipants';
import { generateAnchors } from '@/scripts/TextScripts';
import { useToast } from '@/hooks/useToast';

export function ActivitiesDetailsScreen() {
  const { showToast } = useToast();
  const { travel_id, name } = useLocalSearchParams();
  const travelId = Array.isArray(travel_id) ? travel_id[0] : travel_id;
  const travelName = Array.isArray(name) ? name[0] : name;
  const [activeTab, setActiveTab] = useState('all');
  const [day, setDay] = useState(0);
  const { state: activitiesState, retry: retryActivities } = useActivities(travelId);
  const { state: travelState, retry: retryTravel } = useTravel(travelId);
  const { state: participantsState, retry: retryParticipants } = useTravelParticipants(travelId);
  const travel = travelState.status === 'success' ? travelState.data : undefined;
  const participants = participantsState.status === 'success' ? participantsState.data : {};
  const travelDate = travel ? formatTravelDates(travel.start_date, travel.end_date) : '';
  const activity = activitiesState.status === 'success' ? activitiesState.data : [];

  const travelDescription = travel?.description
    ? generateAnchors(travel.description, () =>
        showToast({
          title: 'Error',
          message: 'Could not open link',
          variant: 'error',
        }),
      )
    : null;

  const isLoading =
    activitiesState.status === 'loading' ||
    travelState.status === 'loading' ||
    participantsState.status === 'loading';

  const loadError =
    activitiesState.status === 'error'
      ? activitiesState.error
      : travelState.status === 'error'
        ? travelState.error
        : participantsState.status === 'error'
          ? participantsState.error
          : undefined;

  const retry = () => {
    if (activitiesState.status === 'error') retryActivities();
    if (travelState.status === 'error') retryTravel();
    if (participantsState.status === 'error') retryParticipants();
  };

  const handleCreateActivity = () => {
    if (!travelId) return;

    router.push({
      pathname: '/(app)/(editor)/travels/[travel_id]/activities/create',
      params: {
        travel_id: travelId,
      },
    });
  };

  const uniqueDays = [...new Set(activity.map((item) => item.day))]
    .filter((day): day is number => Number.isFinite(day))
    .sort((a, b) => a - b);

  const dayTabs = Object.fromEntries(
    uniqueDays.map((day) => [`day-${day}`, { label: `Day ${day}`, onPress: () => setDay(day) }]),
  );

  const handleTravel = async () => {
    try {
      await deleteTravel(travelId);
      router.back();
    } catch {
      Alert.alert('Error', 'Invalid credentials');
    }
  };

  const travelStats = (
    <View style={[globalStyles.gap, { width: '100%', marginBottom: 16, gap: 8 }]}>
      <View style={styles.box}>
        <ThemedText textMuted style={{ marginBottom: 4 }}>Activities</ThemedText>
        <ThemedText type="bold" style={{ fontSize: 18 }}>
          {activity.length}
        </ThemedText>
      </View>
      {/*<View style={styles.box}>
        <ThemedText textMuted style={{ marginBottom: 4 }}>Total price</ThemedText>
        <ThemedText type="bold" style={{ fontSize: 18 }}>
          0 USD
        </ThemedText>
      </View>*/}
    </View>
  );

  return (
    <View style={[globalStyles.left, { marginBottom: 64 }]}>
      <Header
        button_back={true}
        popover={{
          delete: {
            icon: 'trash-outline',
            option: 'Delete trip',
            color: 'red',
            onclick: () => handleTravel(),
          },
        }}
        label={travelName ?? ' '}
      />
      {isLoading ? (
        <View style={styles.feedback}>
          <ActivityIndicator color={Colors.light.primary} />
        </View>
      ) : loadError ? (
        <ErrorCard
          title="We couldn't load the trip details"
          description={loadError.message}
          image={require('../../assets/images/failed.png')}
          onPress={retry}
        />
      ) : (
        <>
          <HeroActivity image={travel?.image} />
          <View style={[globalStyles.between, { marginBottom: 8 }]}>
            <ThemedText>{travelDate}</ThemedText>
            <Participants
              size={25}
              data={participants}
              seeProfile={true}
            />
          </View>
          {travelDescription && (
            <ThemedText style={styles.description} textMuted>
              {travelDescription}
            </ThemedText>
          )}
          {travelStats}
          {activity.length ? (
            uniqueDays.length > 1 && (
              <Tabs
                data={{
                  all: { label: 'All', onPress: () => setDay(0) },
                  ...dayTabs,
                }}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                scroll={true}
              />
            )
          ) : (
            <InformationCard
              title="Start your itinerary"
              description="Add your first activity to start planning your trip"
              buttonTitle="Create an activity"
              onPress={handleCreateActivity}
            />
          )}
          <View style={globalStyles.left}>
            {activity
              .filter((item) => day === 0 || item.day === day)
              .map((item, i, arr) => (
                <React.Fragment key={item.id}>
                  {uniqueDays.length > 1 &&
                    item.start_date.slice(0, 10) !== arr[i - 1]?.start_date.slice(0, 10) && (
                      <ThemedText type="underlined" style={{ marginLeft: 52 }}>
                        {formatDate(item.start_date)}
                      </ThemedText>
                    )}
                  <ActivityCard activity={item} />
                </React.Fragment>
              ))}
          </View>
          <View style={{ height: 30, width: '100%' }} />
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
    gap: 8,
  },
  box: {
    flex: 1,
    flexDirection: 'column',
    textAlign: 'left',
    overflow: 'hidden',
    maxWidth: 120,
    borderRadius: 8,
    padding: 8,
    backgroundColor: '#FCFCFC'
  }
});
