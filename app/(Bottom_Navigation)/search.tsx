import "../global.css";
import {View, Text, TextInput, Image, FlatList, TouchableOpacity, Alert} from 'react-native'
import {SafeAreaView} from "react-native-safe-area-context";
import {useState} from "react";
import {images, menuItems} from "@/constants";
import {useCart} from "@/contexts/CartContext";

const Search = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const {addItem} = useCart();

    const filteredItems = menuItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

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
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1 px-5">
                <View className="custom-header">
                    <Text className="h1-bold text-dark-100">Search</Text>
                    <View className="size-6"/>
                </View>

                <View className="searchbar mb-6 px-5 py-3">
                    <Image source={images.search} className="size-5" resizeMode="contain" tintColor="#878787"/>
                    <TextInput
                        className="flex-1 text-base font-quicksand-medium text-dark-100"
                        placeholder="Search for food..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholderTextColor="#878787"
                    />
                </View>

                {searchQuery === "" ? (
                    <View className="flex-1 flex-center">
                        <Image source={images.search} className="w-32 h-32" resizeMode="contain" tintColor="#e0e0e0"/>
                        <Text className="paragraph-bold text-gray-100 mt-4">Search for your favorite food</Text>
                    </View>
                ) : filteredItems.length === 0 ? (
                    <View className="flex-1 flex-center">
                        <Image source={images.emptyState} className="w-48 h-48" resizeMode="contain"/>
                        <Text className="h3-bold text-dark-100 mt-4">No results found</Text>
                        <Text className="body-regular text-gray-100 mt-2 text-center">
                            Try searching with different keywords
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={filteredItems}
                        showsVerticalScrollIndicator={false}
                        renderItem={({item}) => (
                            <View className="menu-card mb-4">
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
                        )}
                        keyExtractor={(item) => item.id}
                    />
                )}
            </View>
        </SafeAreaView>
    )
}
export default Search
