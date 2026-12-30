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

    const participantsSkeleton = Array.from({ length: 3 }, (_, index) => (
        <View style={styles.participantSkeleton}>
            <View style={styles.boxSkeleton}></View>
            <ThemedText style={styles.textSkeleton} ></ThemedText>
        </View>
    ));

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
        <GlassOverlay centerContent>
            <View style={styles.container}>
                <View style={[styles.popover, globalStyles.column, { userSelect: 'text' }]}>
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
                            <View style={globalStyles.row}>{participantsSkeleton}</View>
                        ) :
                            <View></View>
                        }
                    </View>
                </View>
            </View>
        </GlassOverlay>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        alignSelf: 'center',
        width: '100%',
        paddingHorizontal: 16,
        paddingBottom: 32,
        maxWidth: 450,
    },
    popover: {
        width: '100%',
        padding: 16,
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
        width: 35,
        height: 10,
        marginTop: 6,
        backgroundColor: Colors.light.skeleton,
    }
});