import react, { useCallback, useEffect } from "react";

import { useColorScheme,StatusBar } from "react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import AppNavigator from "./src/navigation/AppNavigator";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"

SplashScreen.preventAutoHideAsync();

export default function App(){
  const [loaded,error] = useFonts({
    Base_ft: require("./assets/fonts/ProtestGuerrilla-Regular.ttf")
  });
  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);
  const theme = useColorScheme();

  if (!loaded && !error) {
    return null;
  } 
  
  return (
    <>
      <StatusBar backgroundColor={theme === "light" ? "#fff" : "#000"} barStyle={theme === "light" ? "dark-content" : "light-content"} />
      <SafeAreaProvider>
        <SafeAreaView style={{flex: 1, backgroundColor: theme === "light" ? "#fff" : "#000",}}>  
          <AppNavigator />
        </SafeAreaView>
      </SafeAreaProvider>
    </>
  );
}
