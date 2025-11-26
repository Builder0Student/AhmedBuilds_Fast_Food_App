import "../global.css";
import {View, Text, Image, TouchableOpacity, ScrollView} from 'react-native'
import {SafeAreaView} from "react-native-safe-area-context";
import {images} from "@/constants";
import {useCart} from "@/contexts/CartContext";

const Profile = () => {
    const {deliveryDetails} = useCart();

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1 px-5">
                <View className="custom-header">
                    <Text className="h1-bold text-dark-100">My Profile</Text>
                    <View className="size-6"/>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    <View className="flex-center mb-8">
                        <View className="profile-avatar">
                            <Image source={images.avatar} className="size-full rounded-full" resizeMode="cover"/>
                            <TouchableOpacity className="profile-edit">
                                <Image source={images.pencil} className="size-3" resizeMode="contain" tintColor="#ffffff"/>
                            </TouchableOpacity>
                        </View>
                        <Text className="h3-bold text-dark-100 mt-4">
                            {deliveryDetails?.name || "Guest User"}
                        </Text>
                        <Text className="body-regular text-gray-100">
                            {deliveryDetails?.phone || "Not provided"}
                        </Text>
                    </View>

                    <View className="mb-6">
                        <Text className="h3-bold text-dark-100 mb-4">Account Information</Text>

                        <View className="profile-field">
                            <View className="profile-field__icon">
                                <Image source={images.person} className="size-6" resizeMode="contain" tintColor="#dfb50c"/>
                            </View>
                            <View className="flex-1">
                                <Text className="body-medium text-gray-100">Full Name</Text>
                                <Text className="paragraph-bold text-dark-100">
                                    {deliveryDetails?.name || "Guest User"}
                                </Text>
                            </View>
                        </View>

                        <View className="profile-field">
                            <View className="profile-field__icon">
                                <Image source={images.phone} className="size-6" resizeMode="contain" tintColor="#dfb50c"/>
                            </View>
                            <View className="flex-1">
                                <Text className="body-medium text-gray-100">Phone Number</Text>
                                <Text className="paragraph-bold text-dark-100">
                                    {deliveryDetails?.phone || "Not provided"}
                                </Text>
                            </View>
                        </View>

                        <View className="profile-field">
                            <View className="profile-field__icon">
                                <Image source={images.location} className="size-6" resizeMode="contain" tintColor="#dfb50c"/>
                            </View>
                            <View className="flex-1">
                                <Text className="body-medium text-gray-100">Delivery Address</Text>
                                <Text className="paragraph-bold text-dark-100">
                                    {deliveryDetails?.address || "Islamic University in Medina"}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View className="mb-6">
                        <Text className="h3-bold text-dark-100 mb-4">Order History</Text>
                        <View className="flex-center py-8">
                            <Image source={images.emptyState} className="w-40 h-40" resizeMode="contain"/>
                            <Text className="paragraph-bold text-gray-100 mt-4">No orders yet</Text>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}
export default Profile
