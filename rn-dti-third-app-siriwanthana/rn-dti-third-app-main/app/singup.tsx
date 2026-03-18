//rnfs
import { Image } from 'expo-image'
import React from 'react'
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function Singup() {
  return (
    <ScrollView>
    <View style={styles.container}>
        <View style={{width: 50}}/>
        <Image source={require("../assets/images/singin.png")} style={{width: 20, height: 20, marginTop: 20}}/>
        <TextInput placeholder = "Fullname" 
                style={styles.txtinput}/>
        <TextInput placeholder = "Email" 
                style={styles.txtinput}/>
        <TextInput placeholder = "Username" 
                style={styles.txtinput}/>
        <TextInput placeholder = "Password" secureTextEntry={true} 
                style={styles.txtinput}/>
    <View style={{flexDirection: "row", marginTop: 20}}>
    <TouchableOpacity style={styles.touchable}>
                <Text style={{color: "white"}}>Clear</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.touchable}>
                <Text style={{color: "white"}}>SingUp</Text>
    </TouchableOpacity>
    </View>
    </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center"
    },
    txtinput:{
        height: 40, 
        width: 300, 
        borderWidth: 1, 
        marginTop: 20, 
        borderRadius: 10, 
        padding: 10,
    },
    touchable:{
        width: 100,
        alignItems: "center",
        backgroundColor: "#28cdff", 
        paddingHorizontal: 20, 
        paddingVertical: 10,   
        borderRadius: 10, 
        marginTop: 20,
        marginRight: 10
    }
})