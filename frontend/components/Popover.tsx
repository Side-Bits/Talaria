import { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';

import { ThemedText } from './ThemedText';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '@/constants/Global';

export type PopoverItem = {
  icon: ComponentProps<typeof Ionicons>['name'];
  option: string;
  color?: string;
  onclick: () => void;
};

type Props = {
  data: Record<string, PopoverItem>;
};

export function Popover({ data }: Props) {
    return (
      <View style={[globalStyles.column, globalStyles.shadow, styles.popover, { width: 160 }]}>
        {Object.entries(data).map(([key, element]) => (
            <Pressable
                key={key}
                style={styles.option}
                onPress={element.onclick}
            >
                <Ionicons name={element.icon} size={20} color={element.color ?? Colors.light.onSurface} />
                <ThemedText style={{ color: element.color ?? Colors.light.onSurface }}>{element.option}</ThemedText>
            </Pressable>
        ))}
      </View>
    );
}

const styles = StyleSheet.create({
    popover: {
        position: 'absolute',
        top: 70,
        right: 0,
        flex: 0,
        alignItems: 'stretch',
        paddingHorizontal: 8,
        borderRadius: 8,
        backgroundColor: Colors.light.surface,
        borderWidth: 1,
        borderColor: Colors.light.border,
        zIndex: 888,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 8,
    }
});
