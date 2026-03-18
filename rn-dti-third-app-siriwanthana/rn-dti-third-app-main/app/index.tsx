import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.maincontainer}
    >
      <Text style={styles.wth}>Welcome to Thailand</Text>
      <Text style={[{ fontSize: 20,  },styles.txtwel, styles.txtbold]}>Welcome to SAU</Text>
      <Text style={[{ fontSize: 10,  },styles.txtwel]}>Welcome to DTI</Text>
      <Link href="/singin" style={{
        backgroundColor: "#31cfff",
        color: "white",
        fontWeight: "bold",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
      }}>Go to Singin</Link>
    </View>
  );
}

// rnstyle
const styles = StyleSheet.create({
  txtbold:{
    fontWeight: "bold"
  },
  txtwel: {
    color: "blue", textDecorationLine: "underline"
  },
  maincontainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
      },
  wth:{ fontSize: 30, fontWeight: "bold", color: "#e05555" }
})