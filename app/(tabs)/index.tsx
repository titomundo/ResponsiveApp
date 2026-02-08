import { StyleSheet, Animated, useWindowDimensions, Text } from "react-native";
import * as ScreenOrientation from "expo-screen-orientation";
import { SafeAreaView } from "react-native-safe-area-context";
import ParallaxHeader from "@/components/ParallaxHeader";
import { ScrollViewDes } from "@/components/ScrollViews";
import { useEffect, useRef } from "react";
import { CintaDeslizable } from "@/components/HorGallery";

export default function HomeScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;
  const { width, height } = useWindowDimensions();
  const isLandScape = width > height;

  useEffect(() => {
    ScreenOrientation.unlockAsync();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ParallaxHeader
        title="Estático"
        scrollY={scrollY}
        backgroundImage={require("@/assets/images/bg.jpg")}
      />
      <ScrollViewDes scrollY={scrollY}>
		<CintaDeslizable />
	  </ScrollViewDes>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 10,
  },
});
