import { Ionicons } from '@expo/vector-icons'; // Make sure you have this installed
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Header = () => {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Left: Back arrow */}
      <TouchableOpacity onPress={() => console.log("Back pressed")}>
        <Ionicons name="arrow-back" size={30} color="black" />
      </TouchableOpacity>

      {/* Center: Title */}
      <Text style={styles.title}>Header</Text>

      {/* Right: Notification */}
      <TouchableOpacity onPress={() => console.log("Notification pressed")}>
        <Ionicons name="notifications-outline" size={26} color="black" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    // height: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // backgroundColor: '#fff',
    // elevation: 4, // Android shadow
    // shadowColor: '#000', // iOS shadow
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
