import { useWindowDimensions, ScrollView, View, Text } from "react-native";
import { MyStyles } from "./MyStyles";

export function CintaDeslizable() {
  const { width, height } = useWindowDimensions();
  const isLandScape = width > height;

  return (
    <ScrollView horizontal style={MyStyles.horizontalScroll}>
      {Array.from({ length: 10 }).map((_, index) => (
        <View
          key={index}
          style={[
            MyStyles.horizontalScrollItem,
            { height: isLandScape ? 75 : 150, backgroundColor: "#e0e0e0" },
          ]}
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
    </ScrollView>
  );
}
