import MultiplicationCard from "@/components/MultiplicationCard";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Tables = () => {
  const [formValue, setFormValue] = useState("0");
  const [multiplier, setMultiplier] = useState("1");

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView contentContainerStyle={{ paddingBottom: 10 }}>
        <View className="mt-4 justify-center items-center w-full">
          <Text className="text-3xl font-bold ">Tables</Text>
        </View>

        <View className="w-full px-6 mt-12">
          <View className="mb-6">
            <Text className="font-semibold text-gray-700 mb-2">
              Which table do you want to see?
            </Text>
            <View className="flex-row items-center bg-white rounded-xl px-4 py-4 border border-gray-200">
              <TextInput
                placeholder="Ej: 10"
                placeholderTextColor="#9ca3af"
                className="flex-1 text-gray-900 text-base"
                onChangeText={(newValue) => setFormValue(newValue)}
                defaultValue={formValue}
              />
            </View>
            <TouchableOpacity
              onPress={() => setMultiplier(formValue)}
              className="mt-2 bg-blue-500 rounded-2xl py-4 items-center mb-4"
            >
              <Text className="text-white font-bold text-base">Show table</Text>
            </TouchableOpacity>
          </View>

          <View className="mt-8">
            <Text className="font-semibold text-gray-500 mb-2">
              Showing tables from 1 to 13
            </Text>

            <View style={{ gap: 8 }} className="flex-col">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((num) => (
                <MultiplicationCard
                  key={num}
                  number={num}
                  multiplier={parseInt(multiplier, 10) || 0}
                  result={parseInt(multiplier, 10) * num}
                />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Tables;
