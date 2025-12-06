import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const screenWidth = Dimensions.get("window").width;

export default function Header() {
  return (
    <View style={[styles.header, { width: screenWidth }]}>
      <Text style={styles.logo}>Nexus</Text>

      <View style={styles.menu}>
        <TouchableOpacity><Text style={styles.link}>Home</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.link}>Messages</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.link}>Profil</Text></TouchableOpacity>
        
        {/* Avatar par défaut pour la session */}
        <TouchableOpacity style={styles.avatarContainer}>
          <Image 
            source={require('../assets/images/avatar.jpg')} // Chemin vers votre image par défaut
            style={styles.avatar}
            resizeMode="cover"
          />
        </TouchableOpacity>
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
    alignItems: "center",
  },
  link: {
    color: "white",
    fontSize: 15,
  },
  avatarContainer: {
    marginLeft: 10, // Espacement supplémentaire pour séparer des liens
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18, // Pour un cercle parfait
    borderWidth: 2,
    borderColor: "white",
  },
});