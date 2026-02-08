import { StyleSheet, Animated, View } from 'react-native';
import ParallaxHeader from '@/components/ParallaxHeader';
import { useWindowDimensions } from 'react-native';
import { useRef, useEffect } from 'react';
import * as ScreenOrientation from "expo-screen-orientation";
import { SafeAreaView } from 'react-native-safe-area-context';
import { Principal } from '@/components/Principal';
import { CintaDeslizable } from '@/components/HorGallery';
import { ScrollViewDes } from '@/components/ScrollViews';

export default function TabTwoScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;
  const { width, height } = useWindowDimensions();
  const isLandScape = width > height;

  useEffect(() => {
    ScreenOrientation.unlockAsync();
  }, []);

  return (
	<SafeAreaView style={styles.container}>
      <ParallaxHeader
        title="Dinámico"
        scrollY={scrollY}
        backgroundImage={require("@/assets/images/bg.jpg")}
      />
	  <ScrollViewDes scrollY={scrollY}>
		<Principal />
		<CintaDeslizable />
	  </ScrollViewDes>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 5,
  },
});
