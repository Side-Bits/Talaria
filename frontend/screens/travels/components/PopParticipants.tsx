import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import { globalStyles } from '@/constants/Global';
import { Participants } from '@/components/Participants';
import { GlassOverlay } from '@/components/GlassOverlay';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { useEffect, useState } from 'react';
import { useTravelParticipants } from '@/hooks/useTravelParticipants';

type Props = {
    id_travel?: string;
    onClose: () => void;
};

export function PopParticipants({ id_travel, onClose }: Props) {
    const [search, setSearch] = useState('');
    const { state } = useTravelParticipants(id_travel, search);

    useEffect(() => {
        if (state.status === 'error' && id_travel) {
            console.error(state.error);
            Alert.alert('Error', 'Failed to fetch travel participants');
        }
    }, [id_travel, state]);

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
                {/*<TextInputField
                    label='Search'
                    containerStyle={{ marginBottom: 8 }}
                    value={search}
                    onChangeText={setSearch}
                />*/}
                <View style={[globalStyles.left]}>
                    <Participants
                        size={40}
                        data={state.status === 'success' ? state.data : {}}
                        seeUsernames={true}
                        seeProfile={false}
                    />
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
    }
});