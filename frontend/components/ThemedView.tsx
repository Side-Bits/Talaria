import { View, StyleSheet, ViewProps, ViewStyle } from 'react-native';

type Preset =
  | 'center'
  | 'left'
  | 'right'
  | 'align'
  | 'column'
  | 'list'
  | 'container'
  | 'box'
  | 'between'
  | 'middle'
  | 'row'
  | 'gap';

type Props = ViewProps & {
  type?: Preset;
};

export function ThemedView({ type, style, ...rest }: Props) {
  return <View style={[type ? styles[type!] : undefined, style]} {...rest} />;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  left: {
    width: '100%',
    alignItems: 'flex-start',
  },
  right: {
    width: '100%',
    alignItems: 'flex-end',
  },
  align: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'stretch',
  },
  column: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
  },
  list: {
    flexDirection: 'column',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  box: {
    paddingVertical: 8,
  },
  between: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  middle: {
    flex: 1,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gap: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
}) satisfies Record<Preset, ViewStyle>;
