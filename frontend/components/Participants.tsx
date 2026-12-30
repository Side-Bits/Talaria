import { View, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { IconProfile } from './IconProfile';
import { useSession } from '@/contexts/authContext';
import { ThemedText } from './ThemedText';
import { globalStyles } from '@/constants/Global';
import { Colors } from '@/constants/Colors';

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
  seeProfile: Boolean;
};

export function Participants({ onPress, size, data = {}, seeUsernames, seeProfile }: Props) {
  const { user } = useSession();
  const participants = seeProfile
    ? Object.values(data)
    : Object.values(data).filter((participant) => participant.id_client !== user?.id);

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
            image={participant?.background}
          />
          {seeUsernames && ( <ThemedText type="center" textMuted numberOfLines={1} ellipsizeMode="tail" style={{ width: 50, paddingHorizontal: 2 }} > @{participant.username} </ThemedText> )}
        </View>
      ))}
      {onPress && (
        <Pressable
          style={[styles.box, { marginLeft: participants.length === 0 ? 0 : -size * 0.25}]}
          onPress={onPress}
        >
          <View style={[styles.addIcon, { width: size, height: size }]}>
            <Ionicons name="add-outline" size={size * 0.45} color={Colors.light.onIcon} />
          </View>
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
  addIcon: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    backgroundColor: Colors.light.iconBackground,
    borderWidth: 2,
    borderColor: Colors.light.background,
  },
});
