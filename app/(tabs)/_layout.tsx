import { icons } from "@/constants/icons";
import { Tabs } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";

interface TabIconProps {
  focused: boolean;
  icon: any;
  title: string;
}

const TabIcon = ({ focused, icon, title }: TabIconProps) => {
  if (focused) {
    return (
      <View className="flex-1 justify-center items-center gap-1">
        <Image
          source={icon}
          tintColor="#2563eb"
          className="size-6 scale-110"
          resizeMode="contain"
        />
        <Text
          className="text-[9px] font-semibold text-blue-600"
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {title}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 justify-center items-center gap-1">
      <Image
        source={icon}
        tintColor="#9ca3af"
        className="size-8"
        resizeMode="contain"
      />
    </View>
  );
};

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
          paddingTop: 8,
          borderTopWidth: 1,
          borderTopColor: "#e5e7eb",
          backgroundColor: "#ffffff",
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="Home" icon={icons.home} />
          ),
        }}
      />
      <Tabs.Screen
        name="calculator"
        options={{
          title: "Calculator",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="Calc" icon={icons.calculator} />
          ),
        }}
      />
      <Tabs.Screen
        name="tables"
        options={{
          title: "Tables",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="Tables" icon={icons.table} />
          ),
        }}
      />
      <Tabs.Screen
        name="translator"
        options={{
          title: "Translator",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              title="Translate"
              icon={icons.transalator}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="bio"
        options={{
          title: "Bio",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="Bio" icon={icons.bio} />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
