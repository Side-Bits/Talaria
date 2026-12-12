import { Alert, Pressable, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { globalStyles } from '@/constants/Global';
import { ThemedView } from '@/components/ThemedView';
import { Participants } from '@/components/Participants';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { TextInputField } from '@/components/TextInputField';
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
      <ThemedView type='column' style={[styles.popover, globalStyles.shadow]}>
        <ThemedView type='between' style={{ marginBottom: 8 }}>
            <ThemedText>Invite people</ThemedText>
            <Pressable
                onPress={onClose}
            >
                <Ionicons
                    name={'close-outline'}
                    size={20}
                    style={styles.icon}
                    color={Colors.light.onSurface}
                />
            </Pressable>
        </ThemedView>
        {/*<TextInputField
            label='Search'
            containerStyle={{ marginBottom: 8 }}
            value={search}
            onChangeText={setSearch}
        />*/}
        <Participants
            size={40}
            data={state.status === 'success' ? state.data : {}}
            seeUsernames={true}
            seeProfile={false}
        />
      </ThemedView>  
    );
}

const styles = StyleSheet.create({
    popover: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        flex: 0,
        width: "100%",
        maxWidth: 500,
        alignItems: 'stretch',
        padding: 16,
        borderRadius: 16,
        backgroundColor: Colors.light.surface,
        borderWidth: 1,
        borderColor: Colors.light.border,
        zIndex: 888,
    },
    icon: {
        padding: 4,
        color: Colors.light.onBackground,
    }
});