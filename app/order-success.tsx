import "./global.css";
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {images} from "@/constants";
import {router} from "expo-router";
import {useCart} from "@/contexts/CartContext";

export default function OrderSuccess() {
    const {deliveryDetails} = useCart();

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1 px-5 flex-center">
                <Image source={images.success} className="w-64 h-64" resizeMode="contain"/>

                <Text className="h1-bold text-dark-100 mt-6 text-center">Order Placed Successfully!</Text>

                <Text className="body-regular text-gray-100 mt-3 text-center px-6">
                    Your order has been confirmed and will be delivered soon
                </Text>

                <View className="w-full mt-8 bg-primary/10 rounded-xl p-4">
                    <View className="flex-row items-center mb-3">
                        <Image source={images.location} className="size-5 mr-3" resizeMode="contain" tintColor="#dfb50c"/>
                        <View className="flex-1">
                            <Text className="body-medium text-gray-100">Delivery Address</Text>
                            <Text className="paragraph-bold text-dark-100">
                                {deliveryDetails?.address || "Islamic University in Medina"}
                            </Text>
                        </View>
                    </View>

                    <View className="flex-row items-center mb-3">
                        <Image source={images.person} className="size-5 mr-3" resizeMode="contain" tintColor="#dfb50c"/>
                        <View className="flex-1">
                            <Text className="body-medium text-gray-100">Name</Text>
                            <Text className="paragraph-bold text-dark-100">
                                {deliveryDetails?.name || "Guest"}
                            </Text>
                        </View>
                    </View>

                    <View className="flex-row items-center">
                        <Image source={images.phone} className="size-5 mr-3" resizeMode="contain" tintColor="#dfb50c"/>
                        <View className="flex-1">
                            <Text className="body-medium text-gray-100">Phone</Text>
                            <Text className="paragraph-bold text-dark-100">
                                {deliveryDetails?.phone || "N/A"}
                            </Text>
                        </View>
                    </View>
                </View>

                <View className="w-full mt-6 bg-success/10 rounded-xl p-4 flex-row items-center">
                    <Image source={images.clock} className="size-6 mr-3" resizeMode="contain" tintColor="#2F9B65"/>
                    <View className="flex-1">
                        <Text className="paragraph-bold text-dark-100">Estimated Delivery</Text>
                        <Text className="body-regular text-gray-100">30-45 minutes</Text>
                    </View>
                </View>

                <View className="w-full absolute bottom-10 px-5">
                    <TouchableOpacity
                        className="custom-btn"
                        onPress={() => router.replace("/")}
                    >
                        <Text className="paragraph-bold text-white">Back to Home</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className="mt-3 p-3"
                        onPress={() => router.push("/profile" as any)}
                    >
                        <Text className="paragraph-bold text-primary text-center">Track Order</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
