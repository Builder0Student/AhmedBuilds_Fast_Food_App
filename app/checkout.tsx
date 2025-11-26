import "./global.css";
import {View, Text, TextInput, TouchableOpacity, ScrollView, Alert, Image} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {useState} from "react";
import {useCart} from "@/contexts/CartContext";
import {router} from "expo-router";
import {images} from "@/constants";

export default function Checkout() {
    const {getTotalPrice, setDeliveryDetails, clearCart} = useCart();
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("Islamic University in Medina");
    const [instructions, setInstructions] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePlaceOrder = () => {
        if (!name.trim()) {
            Alert.alert("Missing Information", "Please enter your name");
            return;
        }
        if (!phone.trim()) {
            Alert.alert("Missing Information", "Please enter your phone number");
            return;
        }
        if (!address.trim()) {
            Alert.alert("Missing Information", "Please enter your delivery address");
            return;
        }

        setIsProcessing(true);

        setDeliveryDetails({
            name: name.trim(),
            phone: phone.trim(),
            address: address.trim(),
            instructions: instructions.trim(),
        });

        setTimeout(() => {
            setIsProcessing(false);
            clearCart();
            router.replace("/order-success" as any);
        }, 1500);
    };

    const totalWithDelivery = getTotalPrice() + 2.99;

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1 px-5">
                <View className="custom-header">
                    <TouchableOpacity onPress={() => router.back()}>
                        <Image source={images.arrowBack} className="size-6" resizeMode="contain"/>
                    </TouchableOpacity>
                    <Text className="h1-bold text-dark-100">Checkout</Text>
                    <View className="size-6"/>
                </View>

                <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                    <View className="mb-6">
                        <Text className="h3-bold text-dark-100 mb-4">Delivery Information</Text>

                        <View className="mb-4">
                            <Text className="label">Full Name</Text>
                            <TextInput
                                className="input bg-white border-gray-200"
                                placeholder="Enter your name"
                                value={name}
                                onChangeText={setName}
                                placeholderTextColor="#878787"
                            />
                        </View>

                        <View className="mb-4">
                            <Text className="label">Phone Number</Text>
                            <TextInput
                                className="input bg-white border-gray-200"
                                placeholder="Enter your phone number"
                                value={phone}
                                onChangeText={setPhone}
                                keyboardType="phone-pad"
                                placeholderTextColor="#878787"
                            />
                        </View>

                        <View className="mb-4">
                            <Text className="label">Delivery Address</Text>
                            <TextInput
                                className="input bg-white border-gray-200"
                                placeholder="Enter delivery address"
                                value={address}
                                onChangeText={setAddress}
                                placeholderTextColor="#878787"
                            />
                        </View>

                        <View className="mb-4">
                            <Text className="label">Delivery Instructions (Optional)</Text>
                            <TextInput
                                className="input bg-white border-gray-200"
                                placeholder="Any special instructions?"
                                value={instructions}
                                onChangeText={setInstructions}
                                multiline
                                numberOfLines={3}
                                textAlignVertical="top"
                                placeholderTextColor="#878787"
                            />
                        </View>
                    </View>

                    <View className="mb-6">
                        <Text className="h3-bold text-dark-100 mb-4">Order Summary</Text>
                        <View className="bg-gray-50 rounded-xl p-4">
                            <View className="flex-row justify-between mb-3">
                                <Text className="paragraph-bold text-gray-100">Subtotal</Text>
                                <Text className="paragraph-bold text-dark-100">${getTotalPrice().toFixed(2)}</Text>
                            </View>
                            <View className="flex-row justify-between mb-3">
                                <Text className="paragraph-bold text-gray-100">Delivery Fee</Text>
                                <Text className="paragraph-bold text-dark-100">$2.99</Text>
                            </View>
                            <View className="h-px bg-gray-200 my-2"/>
                            <View className="flex-row justify-between">
                                <Text className="h3-bold text-dark-100">Total</Text>
                                <Text className="h3-bold text-primary">${totalWithDelivery.toFixed(2)}</Text>
                            </View>
                        </View>
                    </View>

                    <View className="mb-6">
                        <Text className="h3-bold text-dark-100 mb-4">Estimated Delivery Time</Text>
                        <View className="flex-row items-center bg-primary/10 rounded-xl p-4">
                            <Image source={images.clock} className="size-6 mr-3" resizeMode="contain" tintColor="#dfb50c"/>
                            <Text className="paragraph-bold text-dark-100">30-45 minutes</Text>
                        </View>
                    </View>
                </ScrollView>

                <View className="pb-4">
                    <TouchableOpacity
                        className="custom-btn"
                        onPress={handlePlaceOrder}
                        disabled={isProcessing}
                    >
                        <Text className="paragraph-bold text-white">
                            {isProcessing ? "Placing Order..." : `Place Order - $${totalWithDelivery.toFixed(2)}`}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
