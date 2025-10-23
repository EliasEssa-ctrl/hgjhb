// App.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  StatusBar,
  useColorScheme,
  Image,
  Animated,
  StyleSheet,
  Dimensions,
  Platform,
} from "react-native";
import "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { NavigationContainer, DefaultTheme, Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Stripe

// Google Sign-In
import { GoogleSignin } from "@react-native-google-signin/google-signin";

// Screens
import WelcomeScreen from "./Screens/welcomeScreen";
import OB1Screen from "./Screens/OB1Screen";
import OB2Screen from "./Screens/OB2Screen";
import OB3Screen from "./Screens/OB3Screen";
import LoginScreen from "./Screens/LoginScreen";
import SignUpScreen from "./Screens/SignUpScreen";
import HomeScreen from "./Screens/HomeScreen";
import SearchCourseScreen from "./Screens/SearchCourseScreen";
import CourseDetails from "./Screens/CourseDetails";
import CourseList from "./Screens/CourseList";
import SubscriptionPlansScreen from "./Screens/SubscriptionPlansScreen";
import PaymentMethodScreen from "./Screens/PaymentMethodScreen";
import CoursePlaying from "./Screens/CoursePlaying";
import Profile from "./Screens/Profile";



// -------- Navigation Types --------
export type RootStackParamList = {
  Welcome: undefined;
  OB1: undefined;
  OB2: undefined;
  OB3: undefined;
  Login: undefined;
  SignUp: undefined;
  Home: undefined;
  SearchCourse: undefined;
  CourseDetails: { id: string } | undefined;
  CourseList: { category?: string } | undefined;
  SubscriptionPlans: undefined;
    PaymentMethod: { plan: any };
  CoursePlaying: { courseId: string };
 Profile: undefined
};
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const isDark = useColorScheme() === "dark";

  // Splash
  const [showSplash, setShowSplash] = useState(true);
  const fade = useRef(new Animated.Value(1)).current;

  // Google Sign-In config
  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        "987935377565-ih4efmm088rmr97rbs6rq7meoefddub3.apps.googleusercontent.com",
    });
  }, []);

  // Hide splash with fade
  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(fade, {
        toValue: 0,
        duration: 350,
        useNativeDriver: true,
      }).start(() => setShowSplash(false));
    }, 1200);
    return () => clearTimeout(timer);
  }, [fade]);

  // Navigation theme
  const navTheme: Theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: "#F8F1F1",
    },
  };

  return (
    <SafeAreaProvider>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={isDark ? "light-content" : "dark-content"}
      />

      {/* ✅ StripeProvider يغلّف كل النافيجيشن */}
        <NavigationContainer theme={navTheme}>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              animation: Platform.select({ ios: "fade", android: "fade_from_bottom" }),
            }}
            initialRouteName="Welcome" >
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="OB1" component={OB1Screen} />
            <Stack.Screen name="OB2" component={OB2Screen} />
            <Stack.Screen name="OB3" component={OB3Screen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />

            {/* ✅ الاسم المتطابق مع التنقّل: "SearchCourse" */}
            <Stack.Screen name="SearchCourse" component={SearchCourseScreen} />

            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Profile" component={Profile} />

            {/* ✅ الاسم بحروف كبيرة كما في الاستيراد */}
            <Stack.Screen name="CourseDetails" component={CourseDetails} />
            <Stack.Screen name="CourseList" component={CourseList} />
            <Stack.Screen name="SubscriptionPlans" component={SubscriptionPlansScreen} />
            <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} />
            <Stack.Screen name="CoursePlaying" component={CoursePlaying} />
          
          </Stack.Navigator>
        </NavigationContainer> 

      {/* Splash Overlay */}
      {showSplash && (
        <Animated.View style={[styles.splashContainer, { opacity: fade }]}>
          <Image source={require("./assets/splash.png")} style={styles.splashImage} resizeMode="cover" />
        </Animated.View>
      )}
    </SafeAreaProvider>
  );
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  splashContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
    backgroundColor: "#F7F1EF",
  },
  splashImage: {
    width,
    height,
  },
});
