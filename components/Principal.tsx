import React from "react";
import { View, StyleSheet, useWindowDimensions, Text } from "react-native";
import { MyStyles } from "./MyStyles";
import symbolicateStackTrace from "react-native/Libraries/Core/Devtools/symbolicateStackTrace";
import { CintaDeslizable } from "./HorGallery";

export function Principal() {
  const { width, height } = useWindowDimensions();
  const isLandScape = width > height;

  return (
    <View style={styles.container}>
      {isLandScape ? (
        <View style={MyStyles.row}>
            <View style={MyStyles.col25}>
              <View style={styles.item}>
                <Text>Card 1</Text>
              </View>
            </View>
            <View style={MyStyles.col25}>
              <View style={styles.item}>
                <Text>Card 2</Text>
              </View>
            </View>
          <View style={MyStyles.col50}>
            <View style={styles.item}>
              <Text>Card 3</Text>
            </View>
          </View>
        </View>
      ) : (
        <View style={MyStyles.col100}>
          <View style={[MyStyles.row]}>
            <View style={MyStyles.col50}>
              <View style={styles.item}>
                <Text>Card 1</Text>
              </View>
            </View>
            <View style={MyStyles.col50}>
              <View style={styles.item}>
                <Text>Card 2</Text>
              </View>
            </View>
          </View>
          <View style={[MyStyles.row]}>
            <View style={MyStyles.col100}>
              <View style={styles.item}>
                <Text>Card 3</Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    height: 200,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
  },
});
