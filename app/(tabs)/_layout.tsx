
import { MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Dimensions } from "react-native";

export default function TabsLayout() {
  const { height } = Dimensions.get("window");

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor:"blue", // Active tab color
        tabBarInactiveTintColor: "#BBF7D0", // Inactive tab color
        // tabBarLabelStyle: { fontSize: moderateScale(10) },
        tabBarStyle: {
          backgroundColor:"white",
          paddingTop: 4,
        //   height: Platform.OS === "ios" ?  verticalScale( height * 0.07) : verticalScale(height * 0.09),
          // paddingBottom:6
        },
        headerShown: false,
        tabBarHideOnKeyboard: true,
        
      }}
      
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" size={size} color={color} />
          ),
          title:"Home",
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="favorite" size={size} color={color} />
          ),
          title: "Favorites",
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          tabBarIcon: ({ color, size }) => (
            // <AntDesign name="message1" size={size} color={color} />
            <MaterialIcons
              name="chat-bubble"
              size={size}
              color={color}
              
            />
          ),
          
          title:"Messages",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person" size={size} color={color} />
          ),
          title: "Profile",
        }}
      />
    </Tabs>
  );
}
