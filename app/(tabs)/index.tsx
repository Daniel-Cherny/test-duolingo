import PathMap from '@/components/PathMap';
import SectionHeader from '@/components/SectionHeader';
import TopHeader from '@/components/TopHeader';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* 
        TopHeader usually sticky or fixed at top.
        In this layout, we'll just put it in the SafeAreaView.
      */}
      <TopHeader />

      <View style={styles.content}>
        <SectionHeader />
        <PathMap />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
});
