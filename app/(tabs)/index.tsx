import ToolCard from "@/components/ToolCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 ">
      <View className="w-full items-center px-6 mt-20">
        <View className="rounded-full overflow-hidden w-44 h-44 border-4 border-blue-500">
          <Image
            resizeMode="cover"
            className="w-full h-full"
            source={images.profileImage}
          />
        </View>

        <Text className="mt-4 font-bold text-2xl text-gray-900">
          Yenzel Baez
        </Text>
        <Text className="mt-1 text-gray-500 text-sm">20241824@itla.edu.do</Text>
      </View>

      <View className="px-6 mt-12">
        <Text className="font-bold mb-2 text-xl text-gray-900">
          Herramientas
        </Text>

        <View className="flex-row flex-wrap gap-3">
          <ToolCard
            icon={icons.calculator}
            title="Calculator"
            description="Add two numbers"
            path={"/calculator"}
          />
          <ToolCard
            icon={icons.table}
            title="Tables"
            description="Multiplication Tables"
            path={"/tables"}
          />
          <ToolCard
            icon={icons.transalator}
            title="Translator"
            description="Number to letter translator"
            path={"/translator"}
          />
          <ToolCard
            icon={icons.bio}
            title="Bio"
            description="Personal Experience"
            path={"/bio"}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
