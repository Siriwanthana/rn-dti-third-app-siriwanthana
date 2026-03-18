import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <Stack.Screen 
    name="index" 
    options={{
      headerTitleAlign: "center",
      headerStyle: {
        backgroundColor: "#8672f7",
      },
      headerTitleStyle: {
        color: "white",
      },
    }
    }/>
    <Stack.Screen name="singin" options={{
      headerBackButtonDisplayMode: "minimal",//ซ่อนข้อความปุ่ม back บน iphone
      // headerShown: false //----ซ่อน header
      title: "SINGIN SAU",
      headerTitleAlign: "center"
    }}/>
    <Stack.Screen name="singup" options={{
      headerBackButtonDisplayMode: "minimal",//ซ่อนข้อความปุ่ม back บน iphone
      title: "SINGUP SAU",
      headerTitleAlign: "center"
    }}/>
  </Stack>;
}
