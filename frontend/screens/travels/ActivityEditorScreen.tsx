import { View, Alert } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { ThemedText } from '@/components/ThemedText';
import { Header } from '@/components/Header';
import { useFooterAction } from '@/contexts/footerActionsContext';
import { Categories } from '@/components/Categories';
import { FormDate } from '@/components/FormDate';
import { FormInput } from '@/components/FormInput';
import { Activity, DEFAULT_ACTIVITY } from '@/types/activity';
import { router, useLocalSearchParams } from 'expo-router';
import { createActivity, getTravelActivity } from '@/services/api/activity';
import { useForm } from 'react-hook-form';
import { activitySchema } from '@/schemas/activity.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCallback, useEffect, useMemo } from 'react';

export function ActivityEditorScreen() {
  const { travel_id, activity_id } = useLocalSearchParams();
  const travelId = Array.isArray(travel_id) ? travel_id[0] : travel_id;
  const activityId = Array.isArray(activity_id) ? activity_id[0] : activity_id;

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    trigger,
    watch,
    formState: { isSubmitting },
  } = useForm<z.input<typeof activitySchema>>({
    resolver: zodResolver(activitySchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: true,
    defaultValues: DEFAULT_ACTIVITY,
  });

  const activityName = watch('name');
  const activityCategory = watch('id_category');

  const handleActivity = useCallback(
    async (activity: Activity) => {
      if (!travelId) return;

      try {
        await createActivity(travelId, activity);
        router.back();
      } catch {
        Alert.alert('Error', 'Invalid credentials');
      }
    },
    [travelId],
  );

  const submitActivity = useMemo(
    () => handleSubmit(handleActivity),
    [handleSubmit, handleActivity],
  );

  useFooterAction({
    title: 'Add',
    id: 'buttonAdd',
    onPress: submitActivity,
    disabled: isSubmitting,
    loading: isSubmitting,
  });

  useEffect(() => {
    if (!travelId || !activityId) return;

    getTravelActivity(travelId, activityId)
      .then((data) => reset(data))
      .catch((error) => {
        console.error(error);
        Alert.alert('Error', 'Failed to fetch activity');
      });
  }, [travelId, activityId, reset]);

  return (
    <View style={globalStyles.left}>
      <Header button_back={true} label={!activityId ? 'Create activity' : (activityName ?? ' ')} />
      <View style={globalStyles.left}>
        <Categories
          activeTab={activityCategory}
          onTabChange={(categoryId) => setValue('id_category', categoryId)}
        />
        <FormInput
          control={control}
          trigger={trigger}
          name="name"
          type="text"
          label="Activity name"
          maxLength={64}
          required
          disabled={isSubmitting}
        />
        <View style={globalStyles.between}>
          <View style={{ flex: 1 }}>
            <FormDate
              control={control}
              trigger={trigger}
              name="start_date"
              mode="datetime"
              label="Start date"
              required
              disabled={isSubmitting}
            />
          </View>
          <ThemedText type="center" style={{ marginHorizontal: 12, marginBottom: 8 }}>
            to
          </ThemedText>
          <View style={{ flex: 1 }}>
            <FormDate
              control={control}
              trigger={trigger}
              name="end_date"
              mode="datetime"
              label="End date"
              required
              disabled={isSubmitting}
            />
          </View>
        </View>
        <FormInput
          control={control}
          trigger={trigger}
          name="location"
          type="text"
          label="Location"
          maxLength={64}
          disabled={isSubmitting}
        />
        <FormInput
          control={control}
          trigger={trigger}
          name="description"
          type="text"
          label="Description"
          maxLength={500}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          controlStyle={{
            alignItems: 'flex-start',
            minHeight: 96,
            paddingVertical: 8,
          }}
          inputStyle={{ minHeight: 80, paddingTop: 4 }}
          disabled={isSubmitting}
        />
        {/*<View style={{ width: '100%', marginBottom: 12 }}>
          <ThemedText type="small" textMuted={true} style={{ marginBottom: 6, width: '100%' }}>
            People
          </ThemedText>
          <Participants
            editable={true}
            size={40}
            data={{}}
            seeProfile={true}
          />
        </View>*/}
      </View>
      <View style={{ height: 103, width: '100%' }} />
    </View>
  );
}
