import React from "react";
import { Text, View } from "react-native";

interface MultiplicationCardProps {
  number: number;
  multiplier: number;
  result: number;
}

const MultiplicationCard = ({
  number,
  multiplier,
  result,
}: MultiplicationCardProps) => {
  return (
    <View className="flex-row items-center justify-between bg-white rounded-2xl px-6 py-4 shadow-sm border border-gray-100">
      <View className="flex-row gap-4 items-center justify-center">
        <View className="flex-row gap-3">
          <Text className=" text-xl font-semibold">{multiplier}</Text>
          <Text className="text-gray-400 text-xl  font-medium">x  {number}</Text>
        </View>
      </View>

      <Text className="text-blue-500 text-3xl font-bold w-12 text-right">
        {result}
      </Text>
    </View>
  );
};

export default MultiplicationCard;
