import { icons } from "@/constants/icons";
import React, { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Calculator = () => {
  const [formData, setFormData] = useState({
    number1Input: "",
    number2Input: "",
  });

  const [result, setResult] = useState<number>(0);

  const handleOnchange = (name: string, value: string) => {
    setFormData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleSum = () => {
    const num1 = parseInt(formData.number1Input, 10) || 0;
    const num2 = parseInt(formData.number2Input, 10) || 0;
    setResult(num1 + num2);
  };

  const handleClear = () => {
    setFormData({
      number1Input: "",
      number2Input: "",
    });
    setResult(0);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="w-full items-center px-6 mt-20">
        <View className="bg-blue-100 rounded-full w-24 h-24 items-center justify-center mb-3">
          <Image
            resizeMode="contain"
            tintColor="#3b82f6"
            className="w-10 h-10"
            source={icons.calculator}
          />
        </View>

        <Text className="font-bold text-2xl text-gray-900">
          Simple Calculator
        </Text>
        <Text className="mt-1 text-gray-500 text-sm text-center">
          Enter the values to get the result
        </Text>
      </View>

      <View className="px-6 mt-8">
        <View className="bg-white rounded-3xl p-6 shadow-sm">
          <View className="mb-6">
            <Text className="font-semibold text-gray-700 mb-2 text-sm">
              First Number
            </Text>
            <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-3 border border-gray-200">
              <TextInput
                placeholder="Ex: 10"
                placeholderTextColor="#9ca3af"
                className="flex-1 text-gray-900 text-base"
                onChangeText={(value) => handleOnchange("number1Input", value)}
                value={formData.number1Input}
              />
            </View>
          </View>

          <View className="mb-6">
            <Text className="font-semibold text-gray-700 mb-2 text-sm">
              Second Number
            </Text>
            <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-3 border border-gray-200">
              <TextInput
                placeholder="Ex: 5"
                placeholderTextColor="#9ca3af"
                className="flex-1 text-gray-900 text-base"
                onChangeText={(value) => handleOnchange("number2Input", value)}
                value={formData.number2Input}
              />
            </View>
          </View>

          <TouchableOpacity
            onPress={handleSum}
            className="bg-blue-500 rounded-2xl py-4 items-center mb-4"
          >
            <Text className="text-white font-bold text-base">Add</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleClear} className="items-center">
            <Text className="text-gray-500 text-sm">↻ Clear fields</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Result */}
      <View className="px-6 mt-12 items-center">
        <Text className="text-blue-400 uppercase text-sm font-semibold tracking-wider mb-2">
          final result
        </Text>
        <Text className="text-blue-500 text-6xl font-bold mb-4">{result}</Text>
      </View>
    </SafeAreaView>
  );
};

export default Calculator;
