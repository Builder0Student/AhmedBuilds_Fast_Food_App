import {View, Text, TouchableOpacity, Image} from 'react-native'
import React from 'react'
import {images} from "@/constants";
import {useCart} from "@/contexts/CartContext";
import {router} from "expo-router";

const CartButton = () => {
    const {getTotalItems} = useCart();
    const total_items = getTotalItems();

    return (
        <TouchableOpacity className={"cart-btn"} onPress={() => router.push("/cart")}>
            <Image source={images.bag} className={"size-5"} resizeMode={"contain"}/>

            {total_items > 0 && (
                <View className={"cart-badge"}>
                    <Text className={"small-bold text-white"}>{total_items}</Text>
                </View>
            )}
        </TouchableOpacity>
    )
}
export default CartButton
