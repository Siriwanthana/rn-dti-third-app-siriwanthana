//rnfs
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import React from 'react'
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function Singin() {
  return (
    <ScrollView>
    <View style={styles.container}>
      <Image source={require("../assets/images/singin.png")} style={{width: 20, height: 20, marginTop: 20}} />
      <Text style={{fontSize: 20,}}>
        เข้าใช้งานระบบ
        </Text>
        <TextInput placeholder = "Username" 
        style={{height: 40, width: 300, borderWidth: 1, marginTop: 20, 
            borderRadius: 10, padding: 10,}}
        />
        <TextInput placeholder = "Password" secureTextEntry={true} 
        style={{height: 40, width: 300, borderWidth: 1, marginTop: 20, 
            borderRadius: 10, padding: 10,}}
        />
        <TouchableOpacity style={{
            backgroundColor: "#28cdff", paddingHorizontal: 20, paddingVertical: 10, 
            borderRadius: 10, marginTop: 20
        }}>
            <Text style={{color: "white"}}>SingIn</Text>
        </TouchableOpacity>
        <Link href={"/singup"} style={{marginTop: 20, color: "blue"}}>
        Do not have account, SingUp
        </Link>
    </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center"
    }
})