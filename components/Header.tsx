import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;

export default function Header() {
  return (
    <View style={[styles.header, { width: screenWidth }]}>
      <Text style={styles.logo}>Nexus</Text>

      <View style={styles.menu}>
        <TouchableOpacity><Text style={styles.link}>Home</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.link}>Messages</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.link}>Profil</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    backgroundColor: "#1877F2",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    justifyContent: "space-between",
  },
  logo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
  menu: {
    flexDirection: "row",
    gap: 15,
  },
  link: {
    color: "white",
    fontSize: 15,
  },
});
