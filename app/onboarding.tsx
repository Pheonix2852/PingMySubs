import { router } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Onboarding = () => {
  return (
    <SafeAreaView className="flex-1 bg-accent">
      <View className="h-full bg-accent">
        <View>
          <Image source={require("@/assets/images/splash-pattern.png")} className="w-full h-170" resizeMode="contain" />
        </View>

        <View className="w-full bg-accent items-center pb-6">
          <Text className="text-white text-3xl font-sans-extrabold text-center">Subscriptions, Simplified</Text>
          <Text className="text-white/80 text-base font-sans text-center mt-2">
            One place to track, manage, and optimize every recurring payment
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push("/(auth)/signIn")}
            className="mt-6 bg-white rounded-full px-8 py-4 w-100 items-center"
          >
            <Text className="text-black font-medium text-base">Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Onboarding;
