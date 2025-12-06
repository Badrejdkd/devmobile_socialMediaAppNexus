import { View, Text, TouchableOpacity, StyleSheet, Image, SafeAreaView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function Index() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#1877F2', '#0A5BC4']}
        style={styles.header}
      >
        <View style={styles.logoContainer}>
          <FontAwesome5 name="layer-group" size={36} color="white" />
          <Text style={styles.appName}>NEXUS</Text>
        </View>
        <Text style={styles.tagline}>Connectez-vous au monde</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.featureCard}>
          <MaterialIcons name="groups" size={40} color="#1877F2" />
          <Text style={styles.featureTitle}>Communautés</Text>
          <Text style={styles.featureDescription}>
            Rejoignez des groupes partageant vos centres d'intérêt
          </Text>
        </View>

        <View style={styles.featureCard}>
          <MaterialIcons name="forum" size={40} color="#1877F2" />
          <Text style={styles.featureTitle}>Messagerie</Text>
          <Text style={styles.featureDescription}>
            Discutez en temps réel avec vos amis et contacts
          </Text>
        </View>

        <View style={styles.featureCard}>
          <MaterialIcons name="trending-up" size={40} color="#1877F2" />
          <Text style={styles.featureTitle}>Actualités</Text>
          <Text style={styles.featureDescription}>
            Restez informé des dernières tendances et événements
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.primaryButton}
          onPress={() => navigation.navigate("login")}
        >
          <MaterialIcons name="login" size={24} color="white" />
          <Text style={styles.primaryButtonText}>Se connecter</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("signup")}
        >
          <MaterialIcons name="person-add" size={24} color="#1877F2" />
          <Text style={styles.secondaryButtonText}>Créer un compte</Text>
        </TouchableOpacity>

        <Text style={styles.termsText}>
          En continuant, vous acceptez nos Conditions d'utilisation et notre Politique de confidentialité
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  appName: {
    fontSize: 42,
    fontWeight: '800',
    color: 'white',
    marginLeft: 12,
    letterSpacing: 1.5,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    fontStyle: 'italic',
  },
  content: {
    flex: 1,
    padding: 20,
    marginTop: 20,
  },
  featureCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 12,
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    padding: 20,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  primaryButton: {
    backgroundColor: '#1877F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  secondaryButton: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#1877F2',
    marginBottom: 20,
  },
  secondaryButtonText: {
    color: '#1877F2',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  termsText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
    paddingHorizontal: 10,
  },
});