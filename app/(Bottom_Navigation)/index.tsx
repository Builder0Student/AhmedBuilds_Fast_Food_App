import "../global.css"

import {SafeAreaView} from "react-native-safe-area-context";
import {FlatList, Pressable, View, Text, Image, TouchableOpacity, ScrollView, Alert} from "react-native";
import {images, offers, menuItems} from "@/constants";
import {Fragment, useState} from "react";
import cn from "clsx";
import CartButton from "@/components/CartButton";
import {useCart} from "@/contexts/CartContext";


export default function App() {
    const {addItem} = useCart();

    const handleAddToCart = (item: any) => {
        addItem({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
        });
        Alert.alert("Added to Cart", `${item.name} has been added to your cart`);
    };

    return (
        <SafeAreaView className={"flex-1 bg-white"}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View className="px-5">
                    <View className= "flex-between flex-row w-full my-5">
                        <View className={"flex-start"}>
                            <Text className={"small-bold text-primary"}> Deliver to</Text>
                            <TouchableOpacity className={"flex-center flex-row gap-x-1 mt-0.5"}>
                                <Text className={"paragraph-bold text-dark-100"}>Islamic University in Medina</Text>
                                <Image source={images.arrowDown} className={"size-3"} resizeMode={"contain"}></Image>
                            </TouchableOpacity>
                        </View>
                        <CartButton />
                    </View>

                    <Text className="h1-bold text-dark-100 mb-4">Special Offers</Text>
                    <FlatList
                        horizontal
                        data={offers}
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item, index }) => {
                            const isEven = index % 2 == 0;
                            return (
                                <Pressable
                                    className={cn("w-80 h-48 mr-3 rounded-xl overflow-hidden shadow-lg flex items-center", isEven ? 'flex-row-reverse' : 'flex-row')}
                                    style={{backgroundColor: item.color}}
                                    android_ripple={{color: "#fffff22"}}
                                >
                                    {({pressed}) => (
                                        <Fragment>
                                            <View className={"h-full w-1/2"}>
                                                <Image source={item.image} className={"size-full"} resizeMode={"contain"}/>
                                            </View>
                                            <View className={cn("flex-1 h-full flex flex-col justify-center items-start gap-4", isEven ? 'pl-6': 'pr-6')}>
                                                <Text className={"h1-bold text-white leading-tight"}>
                                                    {item.title}
                                                </Text>
                                                <Image
                                                    source={images.arrowRight}
                                                    className="size-10"
                                                    resizeMode="contain"
                                                    tintColor="ffffff"
                                                />
                                            </View>
                                        </Fragment>
                                    )}
                                </Pressable>
                            );
                        }}
                        keyExtractor={(item) => item.id.toString()}
                    />

                    <Text className="h1-bold text-dark-100 mt-8 mb-4">Popular Menu</Text>
                    <View>
                        {menuItems.map((item) => (
                            <View key={item.id} className="menu-card mb-4">
                                <View className="absolute top-3 left-3 right-3">
                                    <Image source={item.image} className="w-full h-32" resizeMode="contain"/>
                                </View>
                                <View className="w-full">
                                    <View className="flex-row justify-between items-start mb-2">
                                        <View className="flex-1">
                                            <Text className="paragraph-bold text-dark-100">{item.name}</Text>
                                            <View className="flex-row items-center mt-1">
                                                <Image source={images.star} className="size-4 mr-1" resizeMode="contain" tintColor="#dfb50c"/>
                                                <Text className="body-regular text-gray-100">{item.rating}</Text>
                                            </View>
                                        </View>
                                        <Text className="h3-bold text-primary">${item.price}</Text>
                                    </View>
                                    <TouchableOpacity
                                        className="custom-btn mt-2"
                                        onPress={() => handleAddToCart(item)}
                                    >
                                        <Image source={images.plus} className="size-5 mr-2" resizeMode="contain" tintColor="#ffffff"/>
                                        <Text className="paragraph-bold text-white">Add to Cart</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
