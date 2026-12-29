import { ImageSourcePropType, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { ThemedText } from './ThemedText';
import { IconCategory } from './IconCategory';
import { Colors } from '@/constants/Colors';

type Category = {
  id: number;
  name: string;
  image?: ImageSourcePropType;
};

const categories: Category[] = [
  { id: 0, name: 'Default', image: require('../assets/images/categories/default.png')},
  { id: 1, name: 'Activities', image: require('../assets/images/categories/activities.png') },
  { id: 2, name: 'Explore', image: require('../assets/images/categories/explore.png') },
  { id: 3, name: 'Food', image: require('../assets/images/categories/food.png') },
  { id: 4, name: 'Nature', image: require('../assets/images/categories/nature.png') },
  { id: 5, name: 'Nightlife', image: require('../assets/images/categories/nightlife.png') },
  { id: 6, name: 'Planning', image: require('../assets/images/categories/planning.png') },
  { id: 7, name: 'Relax', image: require('../assets/images/categories/relax.png') },
  { id: 8, name: 'Shopping', image: require('../assets/images/categories/shopping.png') },
  { id: 9, name: 'Stay', image: require('../assets/images/categories/stay.png') },
  { id: 10, name: 'Transport', image: require('../assets/images/categories/transport.png') },
];

type Props = {
  activeTab: number;
  onTabChange: (key: number) => void;
};

export function Categories({ activeTab, onTabChange } : Props) {
  return (
    <View style={[globalStyles.left, styles.container]}>
      <ThemedText type="small" textMuted={true} style={{ marginBottom: 6, width: '100%' }}>
        Categories
      </ThemedText>
      <ScrollView
        horizontal
        style={styles.scrollView}
        contentContainerStyle={[globalStyles.row, styles.icons]}
        showsHorizontalScrollIndicator={false}
      >
        {categories.map((category) => (
          <Pressable
            key={category.id}
            style={[styles.icon, activeTab === category.id ? styles.active : styles.inactive]}
            onPress={() => onTabChange(category.id)}
          >
            <IconCategory size={40} image={category.image} />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  icons: {
    justifyContent: 'flex-start',
    gap: 6,
  },
  scrollView: {
    width: '100%',
  },
  icon: {
    borderWidth: 1,
    borderRadius: 50,
  },
  active: {
    borderColor: Colors.light.navigationActive,
  },
  inactive: {
    borderColor: Colors.light.border,
  }
});
