import { Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import { globalStyles } from '@/constants/Global';
import { Participants } from '@/components/Participants';
import { GlassOverlay } from '@/components/GlassOverlay';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { useEffect, useState } from 'react';
import { useTravelParticipants } from '@/hooks/useTravelParticipants';
import { useToast } from '@/hooks/useToast';

type Props = {
    id_travel?: string;
    onClose: () => void;
};

export function PopParticipants({ id_travel, onClose }: Props) {
    const [search, setSearch] = useState('');
    const { showToast } = useToast();
    const { state } = useTravelParticipants(id_travel, search);

    useEffect(() => {
        if (state.status === 'error' && id_travel) {
            showToast({
                title: 'Error',
                message: 'Failed to fetch travel participants',
                variant: 'error',
            });
        }
    }, [id_travel, showToast, state]);

    return (
        <GlassOverlay>
            <View style={[styles.popover, globalStyles.column, globalStyles.shadow, { userSelect: 'text' }]}>
                <View style={[globalStyles.between, { marginBottom: 8 }]}>
                    <ThemedText>Invite people</ThemedText>
                    <Pressable onPress={onClose}>
                        <Ionicons
                            name={'close-outline'}
                            size={20}
                            style={styles.icon}
                            color={Colors.light.onSurface}
                        />
                    </Pressable>
                </View>
                <View style={[globalStyles.left]}>
                    {state.status === 'success' ? (
                        <Participants
                            size={40}
                            data={state.data}
                            seeUsernames={true}
                            seeProfile={false}
                        />
                    ) : state.status === 'loading' ? (
                        <View style={globalStyles.row}>
                            <View style={styles.participantSkeleton}>
                                <View style={styles.boxSkeleton}></View>
                                <ThemedText type="center" textMuted numberOfLines={1} ellipsizeMode="tail" style={[styles.textSkeleton, { width: 50, paddingHorizontal: 2 }]} ></ThemedText>
                            </View>
                            <View style={styles.participantSkeleton}>
                                <View style={styles.boxSkeleton}></View>
                                <ThemedText type="center" textMuted numberOfLines={1} ellipsizeMode="tail" style={[styles.textSkeleton, { width: 50, paddingHorizontal: 2 }]} ></ThemedText>
                            </View>
                            <View style={styles.participantSkeleton}>
                                <View style={styles.boxSkeleton}></View>
                                <ThemedText type="center" textMuted numberOfLines={1} ellipsizeMode="tail" style={[styles.textSkeleton, { width: 50, paddingHorizontal: 2 }]} ></ThemedText>
                            </View>
                        </View>
                    ) :
                        <View>2</View>
                    }
                </View>
            </View>
        </GlassOverlay>
    );
}

const styles = StyleSheet.create({
    popover: {
        position: 'absolute',
        bottom: 100,
        left: 0,
        right: 0,
        alignItems: 'stretch',
        padding: 16,
        marginHorizontal: 16,
        borderRadius: 16,
        backgroundColor: Colors.light.surface,
        borderWidth: 1,
        borderColor: Colors.light.border,
    },
    icon: {
        padding: 4,
        color: Colors.light.onBackground,
    },
    participantSkeleton: {
        width: 50,
        alignItems: 'center',
    },
    boxSkeleton: {
        width: 40,
        height: 40,
        borderRadius: 50,
        backgroundColor: Colors.light.skeleton,
    },
    textSkeleton: {
        maxWidth: 35,
        height: 10,
        marginVertical: 3,
        backgroundColor: Colors.light.skeleton,
    }
});