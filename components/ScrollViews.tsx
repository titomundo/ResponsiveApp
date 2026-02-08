import {
  StyleSheet,
  Animated,
  ScrollView as SV,
  useWindowDimensions,
} from "react-native";

interface ScrollViewProps {
  children?: React.ReactNode;
}

export const ScrollView: React.FC<ScrollViewProps> = ({ children }) => {
  return <SV contentContainerStyle={styles.container}>{children}</SV>;
};

interface ScrollViewDesProps {
  children: React.ReactNode;
  scrollY: Animated.Value;
}

export const ScrollViewDes: React.FC<ScrollViewDesProps> = ({
  children,
  scrollY,
}) => {
  const { width, height } = useWindowDimensions();
  const paddingTop = width > height ? 80 : 200;

  return (
    <Animated.ScrollView
      style={styles.scrollView}
      contentContainerStyle={[styles.contentContainer, { paddingTop }]}
      onScroll={Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        { useNativeDriver: false },
      )}
      scrollEventThrottle={16}
    >
      {children}
    </Animated.ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 5,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: 10,
    paddingHorizontal: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
