import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your screens
import Login from "../pages/auth/Login";
import Home from "../pages/home";
import Signup from "../pages/auth/Signup";
import ForgotScreen from "../pages/auth/ForgotPassword";
const Stack = createStackNavigator();

export default function AppNavigator() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userData = await AsyncStorage.getItem("userData");
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (e) {
        console.log("Auth check failed:", e);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  if (loading) return null; 

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          // 🔹 Not logged in → go to Login
          <>
          <Stack.Screen name="Login" component={Login} />
             <Stack.Screen name="Signup" component={Signup} />
              <Stack.Screen name="Forgot" component={ForgotScreen} />
          </>
          
        )
        //  : !user.stripeAdded ? (
        //   // 🔹 Logged in but missing account setup
        //   <Stack.Screen name="AddAccount" component={AddAccountScreen} />
        // ) 
        : (
          // 🔹 Logged in & stripeAdded → go to Home
          <Stack.Screen name="Home" component={Home} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
