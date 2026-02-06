import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface ToolCardProps {
  icon: any;
  title: string;
  description: string;
  path: any;
}

const ToolCard = ({ icon, title, description, path }: ToolCardProps) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push(path)}
      className="bg-white rounded-2xl p-5 w-[48%] shadow-sm border border-gray-100"
    >
      <View className="bg-blue-50 w-12 h-12 rounded-xl items-center justify-center mb-3">
        <Image
          resizeMode="contain"
          tintColor="#3b82f6"
          className="w-6 h-6"
          source={icon}
        />
      </View>
      <Text className="font-bold text-gray-900 text-base">{title}</Text>
      <Text className="text-gray-500 text-xs mt-1">{description}</Text>
    </TouchableOpacity>
  );
};

export default ToolCard;
