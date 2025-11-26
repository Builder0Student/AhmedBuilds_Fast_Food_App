import "../global.css";
import {View, Text, Image, TouchableOpacity, ScrollView, Alert} from 'react-native'
import {SafeAreaView} from "react-native-safe-area-context";
import {useCart} from "@/contexts/CartContext";
import {images} from "@/constants";
import {router} from "expo-router";
import {useState} from "react";

const Cart = () => {
    const {items, removeItem, updateQuantity, getTotalPrice, clearCart} = useCart();
    const [isProcessing, setIsProcessing] = useState(false);

    const handleCheckout = () => {
        if (items.length === 0) {
            Alert.alert("Cart Empty", "Please add items to your cart before checkout");
            return;
        }
        router.push("/checkout" as any);
    };

    const renderCartItem = (item: any, index: number) => {
        const itemTotal = item.price * item.quantity;
        return (
            <View key={`${item.id}-${index}`} className="cart-item">
                <View className="flex-row flex-1">
                    <View className="cart-item__image">
                        <Image source={item.image} className="size-20" resizeMode="contain"/>
                    </View>
                    <View className="flex-1 ml-3 justify-between">
                        <View>
                            <Text className="paragraph-bold text-dark-100">{item.name}</Text>
                            {item.toppings && item.toppings.length > 0 && (
                                <Text className="body-regular text-gray-100">
                                    Toppings: {item.toppings.map((t: any) => t.name).join(', ')}
                                </Text>
                            )}
                            {item.sides && item.sides.length > 0 && (
                                <Text className="body-regular text-gray-100">
                                    Sides: {item.sides.map((s: any) => s.name).join(', ')}
                                </Text>
                            )}
                        </View>
                        <Text className="paragraph-bold text-primary">${itemTotal.toFixed(2)}</Text>
                    </View>
                </View>
                <View className="flex-row items-center gap-x-3 mt-2">
                    <View className="flex-row items-center gap-x-2">
                        <TouchableOpacity
                            className="cart-item__actions"
                            onPress={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                            <Image source={images.minus} className="size-3" resizeMode="contain"/>
                        </TouchableOpacity>
                        <Text className="paragraph-bold text-dark-100 min-w-6 text-center">{item.quantity}</Text>
                        <TouchableOpacity
                            className="cart-item__actions"
                            onPress={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                            <Image source={images.plus} className="size-3" resizeMode="contain"/>
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => removeItem(item.id)}>
                        <Image source={images.trash} className="size-5" resizeMode="contain" tintColor="#F14141"/>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1 px-5">
                <View className="custom-header">
                    <Text className="h1-bold text-dark-100">My Cart</Text>
                    {items.length > 0 && (
                        <TouchableOpacity onPress={() => {
                            Alert.alert(
                                "Clear Cart",
                                "Are you sure you want to clear your cart?",
                                [
                                    {text: "Cancel", style: "cancel"},
                                    {text: "Clear", style: "destructive", onPress: clearCart}
                                ]
                            );
                        }}>
                            <Text className="paragraph-bold text-error">Clear All</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {items.length === 0 ? (
                    <View className="flex-1 flex-center">
                        <Image source={images.emptyState} className="w-64 h-64" resizeMode="contain"/>
                        <Text className="h3-bold text-dark-100 mt-4">Your cart is empty</Text>
                        <Text className="body-regular text-gray-100 mt-2 text-center">
                            Add items to your cart to get started
                        </Text>
                        <TouchableOpacity
                            className="custom-btn mt-6 w-48"
                            onPress={() => router.push("/")}
                        >
                            <Text className="paragraph-bold text-white">Browse Menu</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <>
                        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                            {items.map((item, index) => renderCartItem(item, index))}
                            <View className="mt-6 mb-4">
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
                                    <Text className="h3-bold text-primary">${(getTotalPrice() + 2.99).toFixed(2)}</Text>
                                </View>
                            </View>
                        </ScrollView>

                        <View className="pb-4">
                            <TouchableOpacity
                                className="custom-btn"
                                onPress={handleCheckout}
                                disabled={isProcessing}
                            >
                                <Text className="paragraph-bold text-white">
                                    {isProcessing ? "Processing..." : "Proceed to Checkout"}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </>
                )}
            </View>
        </SafeAreaView>
    )
}
export default Cart
