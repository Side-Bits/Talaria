import { router } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Header } from '@/components/Header';
import { useSession } from '@/contexts/authContext';
import { IconProfile } from '@/components/IconProfile';
import { ThemedText } from '@/components/ThemedText';
import { ThemedLine } from '@/components/ThemedLine';
import { Colors } from '@/constants/Colors';
import { ErrorCard } from '@/components/ErrorCard';
import { useProfile } from '@/hooks/useProfile';
import { globalStyles } from '@/constants/Global';
import { formatDateDDMMYYYY } from '@/scripts/DataScripts';

export function ProfileDetailsScreen() {
  const session = useSession();
  const user = session.user;
  const { state, retry } = useProfile();
  const profileData = state.status === 'success' ? state.data : undefined;
  const letter = user?.username ? user.username.charAt(0).toUpperCase() : ' ';

  const handlePressEditProfile = () => {
    router.push({
      pathname: '/(app)/(editor)/profile/edit',
    });
  };

  return (
    <View style={globalStyles.left}>
      <Header
        button_back={true}
        popover={{
          edit: {
            icon: 'pencil',
            option: 'Edit profile',
            color: '#000',
            onclick: handlePressEditProfile,
          },
          delete: {
            icon: 'log-out-outline',
            option: 'Log Out',
            color: 'red',
            onclick: async () => {
              await session.signOut();
              router.replace('/(auth)/sign-in');
            },
          },
        }}
        label="Profile"
      />
      {state.status === 'loading' ? (
        <View style={styles.feedback}>
          <ActivityIndicator color={Colors.light.primary} />
        </View>
      ) : state.status === 'error' ? (
        <ErrorCard
          title="We couldn't load your profile"
          description={state.error.message}
          image={require('../../assets/images/failed.png')}
          onPress={retry}
        />
      ) : (
        <>
          <View style={[globalStyles.list, { width: '100%' }]}>
            <View style={[globalStyles.left, { alignItems: 'center', marginBottom: 32 }]}>
              <IconProfile size={80} letter={letter} image={profileData?.image} />
              <ThemedText type="center" style={{ marginTop: 8 }}>
                @{user?.username}
              </ThemedText>
            </View>
            <View
              style={[
                globalStyles.between,
                { gap: 8, width: 'auto', borderRadius: 8, marginHorizontal: 16 },
              ]}
            >
              <View style={globalStyles.column}>
                <ThemedText type="subtitle">{profileData?.numTrips ?? '-'}</ThemedText>
                <ThemedText type="small" textMuted={true}>
                  Trips
                </ThemedText>
              </View>
              <View style={globalStyles.column}>
                <ThemedText type="subtitle">{profileData?.numCountries ?? '-'}</ThemedText>
                <ThemedText type="small" textMuted={true}>
                  Countries
                </ThemedText>
              </View>
              <View style={globalStyles.column}>
                <ThemedText type="subtitle">
                  {profileData?.since ? formatDateDDMMYYYY(profileData.since) : '-'}
                </ThemedText>
                <ThemedText type="small" textMuted={true}>
                  Since
                </ThemedText>
              </View>
            </View>
            <ThemedLine type="all" />
            <View style={[globalStyles.list, globalStyles.simpleContainer, { marginBottom: 8 }]}>
              <View style={[globalStyles.between, { marginBottom: 8 }]}>
                <ThemedText type="small" textMuted={true}>
                  Name
                </ThemedText>
                <ThemedText type="small">{profileData?.name}</ThemedText>
              </View>
              <View style={[globalStyles.between, { marginBottom: 8 }]}>
                <ThemedText type="small" textMuted={true}>
                  Last names
                </ThemedText>
                <ThemedText type="small">
                  {[profileData?.surname1, profileData?.surname2].filter(Boolean).join(' ')}
                </ThemedText>
              </View>
              <View style={[globalStyles.between, { marginBottom: 8 }]}>
                <ThemedText type="small" textMuted={true}>
                  Email
                </ThemedText>
                <ThemedText type="small">{profileData?.email}</ThemedText>
              </View>
              <View style={globalStyles.between}>
                <ThemedText type="small" textMuted={true}>
                  Birthdate
                </ThemedText>
                <ThemedText type="small">
                  {profileData?.birthdate ? formatDateDDMMYYYY(profileData.birthdate) : ''}
                </ThemedText>
              </View>
            </View>
            <ThemedLine type="all" />
            <View style={[globalStyles.list, globalStyles.simpleContainer, { marginBottom: 8 }]}>
              <View style={globalStyles.between}>
                <ThemedText type="small" textMuted={true}>
                  Language
                </ThemedText>
                <ThemedText type="small">{profileData?.language}</ThemedText>
              </View>
            </View>
            <View style={[globalStyles.list, globalStyles.simpleContainer, { marginBottom: 16 }]}>
              <View style={globalStyles.between}>
                <ThemedText type="small" textMuted={true}>
                  Currency
                </ThemedText>
                <ThemedText type="small">{profileData?.currency}</ThemedText>
              </View>
            </View>
          </View>
          <View style={{ height: 80, width: '100%' }} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  feedback: {
    width: '100%',
    paddingVertical: 16,
  },
});
