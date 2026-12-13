import { View, StyleSheet, Pressable } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { IconProfile } from './IconProfile';
import { useSession } from '@/contexts/authContext';
import { ThemedText } from './ThemedText';

type Participant = {
  id_client: number;
  username: string;
  background?: string;
};

type Props = {
  onPress?: () => void;
  size: number;
  data: Record<string, Participant>;
  seeUsernames?: Boolean;
  seeProfile?: Boolean;
};

export function Participants({ onPress, size, data = {}, seeUsernames, seeProfile }: Props) {
  // Add user sesion if exist
  const { user } = useSession();
  const participants = [
    // ...(user ? [{ id_client: user.id, username: user.username }] : []),
    ...Object.values(data).filter((participant) => participant.id_client !== user?.id),
  ];

  return (
    <View style={globalStyles.row}>
      {participants.map((participant, i) => (
        <View
          key={participant.id_client}
          style={[
            styles.box,
            seeProfile ? { marginLeft: i === 0 ? 0 : -size * 0.25 } : undefined,
          ]}
        >
          <IconProfile
            size={size}
            letter={participant?.username ? participant.username.charAt(0).toUpperCase() : ' '}
          />
          {seeUsernames && ( <ThemedText type="center" textMuted={true} numberOfLines={1} ellipsizeMode="tail" style={{ maxWidth: 50, paddingHorizontal: 2 }} > @{participant.username} </ThemedText> )}
        </View>
      ))}
      {onPress && (
        <Pressable
          style={[styles.box, { marginLeft: participants.length === 0 ? 0 : -size * 0.25}]}
          onPress={onPress}
        >
          <IconProfile
            style={{ paddingBottom: 5 }}
            size={size}
            letter={'+'}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
