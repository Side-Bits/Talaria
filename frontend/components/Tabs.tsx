import { ScrollView, StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { ThemedText } from './ThemedText';
import { Colors } from '@/constants/Colors';

type Tab = {
  label: string;
  onPress?: () => void;
};

type Props = {
  data: Record<string, Tab>;
  activeTab: string;
  onTabChange: (key: string) => void;
  scroll: boolean;
};

export function Tabs({ data, activeTab, onTabChange, scroll }: Props) {
  const tabs = Object.entries(data);
  const hasMoreThanFiveTabs = tabs.length > 5;
  const tabItems = tabs.map(([key, tab]) => (
    <View
      key={key}
      style={[
        globalStyles.center,
        scroll ? (hasMoreThanFiveTabs ? styles.scrollTab : styles.flexTab) : undefined,
      ]}
    >
      <ThemedText
        type="center"
        style={[styles.text, activeTab === key ? styles.active : undefined]}
        onPress={() => {
          onTabChange(key);
          tab.onPress?.();
        }}
      >
        {tab.label}
      </ThemedText>
    </View>
  ));

  return (
    <View style={styles.tabs}>
      {scroll ? (
        <ScrollView
          horizontal
          nestedScrollEnabled // Android
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsHorizontalScrollIndicator={false}
        >
          {tabItems}
        </ScrollView>
      ) : (
        <View style={[globalStyles.between, styles.container]}>{tabItems}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    width: '100%',
    height: 44,
    maxHeight: 44,
    padding: 6,
    borderRadius: 16,
    backgroundColor: Colors.light.navigationBackground,
    marginBottom: 16,
  },
  container: {
    flex: 1,
    gap: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    flexDirection: 'row',
    gap: 4,
  },
  flexTab: {
    flex: 1,
    minWidth: 80,
  },
  scrollTab: {
    flex: 0,
    width: 80,
    minWidth: 80,
  },
  text: {
    flex: 1,
    width: '100%',
    padding: 8,
    borderRadius: 12,
    color: Colors.light.navigationInactive,
    textAlignVertical: 'center',
  },
  active: {
    backgroundColor: Colors.light.navigationActive,
    color: Colors.light.onNavigationActive,
  }
});
