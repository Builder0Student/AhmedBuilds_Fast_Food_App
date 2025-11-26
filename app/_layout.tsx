import {SplashScreen, Stack} from "expo-router";
import "./global.css";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import { CartProvider } from "@/contexts/CartContext";


export default function RootLayout() {
  const  [fontloaded, error] = useFonts({
    "Quicksand-Bold": require('../assets/fonts/Quicksand-Bold.ttf'),
    "Quicksand-SemiBold": require('../assets/fonts/Quicksand-SemiBold.ttf'),
    "Quicksand-Medium": require('../assets/fonts/Quicksand-Medium.ttf'),
    "Quicksand-Regular": require('../assets/fonts/Quicksand-Regular.ttf'),
    "Quicksand-Light": require('../assets/fonts/Quicksand-Light.ttf'),
  });
  useEffect(() => {
    if (error) throw error;
    if (fontloaded) {SplashScreen.hideAsync();}
  }, [fontloaded, error]);
  return (
    <CartProvider>
      <Stack screenOptions={{headerShown: false}}/>
    </CartProvider>
  );
}
