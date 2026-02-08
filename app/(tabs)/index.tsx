import { StyleSheet, Animated, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ParallaxHeader from "@/components/ParallaxHeader";
import { ScrollViewDes } from "@/components/ScrollViews";
import { useRef } from "react";

export default function HomeScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <SafeAreaView style={styles.container}>
      <ParallaxHeader
        title="Estático"
        scrollY={scrollY}
        backgroundImage={require("@/assets/images/bg.jpg")}
      />
      <ScrollViewDes scrollY={scrollY}>
        {Array.from({ length: 10 }).map((_, index) => (
          <View
            key={index}
            style={[styles.item, { backgroundColor: "#e0e0e0" }]}
          >
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text>Item {index + 1}</Text>
            </View>
          </View>
        ))}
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
  item: {
    margin: 5,
    backgroundColor: "#e0e0e0",
    padding: 10,
    flex: 1,
    height: 80,
    width: "100%",
  },
});
