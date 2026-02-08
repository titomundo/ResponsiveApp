import { StyleSheet } from "react-native";

export const MyStyles = StyleSheet.create({
  col25: {
    width: "25%",
    padding: 5,
  },
  col33: {
    width: "33%",
    padding: 5,
  },
  col50: {
    width: "50%",
    padding: 5,
  },
  col100: {
    width: "100%",
    padding: 5,
  },
  horizontalScroll: {
    flexDirection: "row",
    overflow: "scroll",
  },
  horizontalScrollItem: {
    width: 150,
    marginRight: 10,
  },
  scrollViewContainer: {
    flex: 1,
    padding: 10,
  },
  scrollViewItem: {
    backgroundColor: "#f0f0f0",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },
});
