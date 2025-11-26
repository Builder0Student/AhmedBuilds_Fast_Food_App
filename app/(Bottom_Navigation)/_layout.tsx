import {View, Text, Image} from 'react-native'
import {Tabs, Redirect} from "expo-router";
import {images} from "@/constants";

const _Layout = () => {
    const isAuth = true; // Set to true to enable the app
    if(!isAuth) return <Redirect href={"/sign-in"}/>

    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: "#dfb50c",
            tabBarInactiveTintColor: "#878787",
            tabBarStyle: {
                backgroundColor: "#ffffff",
                borderTopWidth: 1,
                borderTopColor: "#f0f0f0",
                height: 84,
                paddingBottom: 10,
                paddingTop: 10,
            },
            tabBarLabelStyle: {
                fontFamily: "Quicksand-SemiBold",
                fontSize: 12,
            }
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({color, focused}) => (
                        <Image
                            source={images.home}
                            style={{width: 24, height: 24, tintColor: color}}
                            resizeMode="contain"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: "Search",
                    tabBarIcon: ({color, focused}) => (
                        <Image
                            source={images.search}
                            style={{width: 24, height: 24, tintColor: color}}
                            resizeMode="contain"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    title: "Cart",
                    tabBarIcon: ({color, focused}) => (
                        <Image
                            source={images.bag}
                            style={{width: 24, height: 24, tintColor: color}}
                            resizeMode="contain"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({color, focused}) => (
                        <Image
                            source={images.user}
                            style={{width: 24, height: 24, tintColor: color}}
                            resizeMode="contain"
                        />
                    )
                }}
            />
        </Tabs>
    )
}
export default _Layout
