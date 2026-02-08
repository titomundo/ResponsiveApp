import { Animated, StyleSheet, Text, useWindowDimensions } from "react-native";

interface Props {
  title?: string;
  backgroundImage: any;
  scrollY: Animated.Value;
}

const ParallaxHeader: React.FC<Props> = ({ title, backgroundImage, scrollY }) => {
  const {width, height} = useWindowDimensions();
  const isLandScape = width > height;
  const MAX_HEADER_HEIGHT = isLandScape ? 80 : 250;

  const headerHeight = scrollY.interpolate({
    inputRange: [0, MAX_HEADER_HEIGHT],
    outputRange: [MAX_HEADER_HEIGHT, 0],
    extrapolate: "clamp",
  });

  const titleOpacity = scrollY.interpolate({
    inputRange: [150, 200],
    outputRange: [1, 1],
    extrapolate: "clamp",
  });

  return (
    <Animated.View style={[styles.header, { height: headerHeight, width: width }]}>
      <Animated.Image
        source={backgroundImage}
        style={[styles.backgroundImage, { height: headerHeight }]}
      ></Animated.Image>
      <Animated.View style={[styles.titleContainer, { opacity: titleOpacity }]}>
        <Text style={styles.title}>{title}</Text>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  header: {
    width: "100%",
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 10,
  },
  backgroundImage: {
    width: "100%",
    position: "absolute",
  },
  titleContainer: {
    position: "absolute",
    bottom: 20,
    left: 20,
  },
  title: {
    fontSize: 30,
    color: "#ccc",
    fontWeight: "bold",
  },
});

export default ParallaxHeader;
