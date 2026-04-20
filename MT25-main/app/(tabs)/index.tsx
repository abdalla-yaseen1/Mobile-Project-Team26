import { SafeAreaView } from "react-native-safe-area-context";
import HomeType from "./HomeType";
import React from "react";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <HomeType />
    </SafeAreaView>
  );
}
