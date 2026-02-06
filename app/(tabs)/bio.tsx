import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import YoutubePlayer from "react-native-youtube-iframe";

const Bio = () => {
  return (
    <SafeAreaView className="flex-1">
      <View className="px-8 mt-24">
        <View className="w-full items-center justify-center">
          <Text className="text-3xl font-semibold mb-8">
            Personal Experience
          </Text>
        </View>
        <YoutubePlayer height={300} play={true} videoId={"DCkfmeh5H-Q"} />
      </View>
    </SafeAreaView>
  );
};

export default Bio;
