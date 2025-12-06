import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";  // ✅ IMPORT AJOUTÉ
import { supabase } from "../supabase";

export default function Signup() {
  const navigation = useNavigation();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async () => {
    setError("");

    if (!username || !email || !password || !confirmPassword) {
      return setError("Veuillez remplir tous les champs.");
    }
    if (password !== confirmPassword) {
      return setError("Les mots de passe ne correspondent pas.");
    }

    setLoading(true);

    const { error: signErr } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username } }
    });

    setLoading(false);

    if (signErr) return setError(signErr.message);

    Alert.alert(
      "Compte créé",
      "Veuillez confirmer votre email.",
      [{ text: "OK", onPress: () => navigation.navigate("login") }]
    );
  };

  return (
    <View style={styles.container}>
      
      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={28} color="#1877F2" />
        </TouchableOpacity>

        <Text style={styles.logo}>NEXUS</Text>
      </View>

      {/* ===== TITLE ===== */}
      <Text style={styles.title}>Créer un compte</Text>

      {/* ===== ERROR MESSAGE ===== */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* ===== INPUTS ===== */}
      <TextInput
        style={styles.input}
        placeholder="Nom d'utilisateur"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Adresse email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirmer le mot de passe"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      {/* ===== BUTTON ===== */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleSignUp}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Créer mon compte</Text>
        )}
      </TouchableOpacity>

      {/* ===== NAV LOGIN ===== */}
      <TouchableOpacity onPress={() => navigation.navigate("login")}>
        <Text style={styles.login}>Déjà un compte ? Se connecter</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
  },

  header: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    marginRight: 10,
  },

  logo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1877F2",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 30,
    textAlign: "center",
    color: "#222",
  },

  error: {
    color: "red",
    marginBottom: 15,
    textAlign: "center",
    fontSize: 14,
  },

  input: {
    backgroundColor: "#F1F3F4",
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#1877F2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  login: {
    marginTop: 20,
    textAlign: "center",
    color: "#1877F2",
    fontSize: 16,
    fontWeight: "500",
  },
});
