import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  simpleContainer: {
    width: '100%',
    padding: 8,
    backgroundColor: '#FCFCFC',
    borderRadius: 4,
  },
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
});
