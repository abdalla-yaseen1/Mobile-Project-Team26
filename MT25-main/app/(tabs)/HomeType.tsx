import Header from "@/src/components/Header/Header";
import Room from "@/src/components/Rooms/Room";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function HomeType() {
  return (
    <View style={styles.container}>
      <Header />
      <Room />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingBottom: 60,
  },
});
