import { icons } from "@/constants/icons";
import React, { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Translator = () => {
  const [value, setValue] = useState("1");
  const [result, setResult] = useState("");

  function numberToWords(num: number): string {
    if (num === 0) return "Zero";
    if (num === 1000) return "One thousand";
    if (num > 1000) return "Invalid value";

    const ones = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];

    const tens = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety",
    ];

    const toWords = (n: number): string =>
      n === 0
        ? ""
        : n < 20
          ? ones[n] + " "
          : n < 100
            ? tens[Math.floor(n / 10)] + " " + toWords(n % 10)
            : ones[Math.floor(n / 100)] + " Hundred " + toWords(n % 100);

    let res = toWords(num % 1000);

    return res.trim();
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="w-full items-center px-6 mt-12">
        <View className="bg-blue-100 rounded-full w-24 h-24 items-center justify-center mb-3">
          <Image
            resizeMode="contain"
            tintColor="#3b82f6"
            className="w-10 h-10"
            source={icons.transalator}
          />
        </View>

        <Text className="font-bold text-2xl text-gray-900">
          Convert number to words
        </Text>
        <Text className="mt-1 px-4 text-gray-500 text-sm text-center">
          Enter a number between 1 and 1000 to get its literal translation in
          English
        </Text>
      </View>

      <View className="px-6 mt-8">
        <View className="bg-white rounded-3xl p-6 shadow-sm">
          <View className="mb-6">
            <Text className="font-semibold text-gray-700 mb-2 text-sm">
              Number
            </Text>
            <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-3 border border-gray-200">
              <TextInput
                placeholder="Ej: 10"
                placeholderTextColor="#9ca3af"
                className="flex-1 text-gray-900 text-base"
                defaultValue={value}
                onChangeText={(newValue) => setValue(newValue)}
              />
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setResult(numberToWords(parseInt(value, 10) || 0))}
            className="bg-blue-500 rounded-2xl py-4 items-center mb-4"
          >
            <Text className="text-white font-bold text-base">Translate</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Result */}
      <View className="px-6 mt-12 items-center">
        <View className="bg-white px-6 justify-center items-center w-full h-48 border border-gray-300 rounded-xl">
          <Text className="uppercase text-blue-500 text-sm font-bold tracking-wider mb-2">
            Result
          </Text>
          <Text className="text-3xl font-semibold mb-4">{result}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Translator;
