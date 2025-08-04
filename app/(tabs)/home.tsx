import Header from "@/components/Header";
import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";

const Home = () => {
  const { height } = Dimensions.get("window");
  return (
    <View style={styles.container}>
      <View style={{height: height * 0.05, backgroundColor: "#BBF7D0"}}>
        <Header />
      </View>
      <View style={{height:height*0.50,backgroundColor:"red"}}>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    // backgroundColor: '#BBF7D0',
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
});

export default Home;
