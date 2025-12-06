import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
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
      options: { data: { username } },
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

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color="#1877F2" />
        </TouchableOpacity>

        <Text style={styles.logo}>NEXUS</Text>
        <View style={{ width: 30 }} /> 
      </View>

      {/* TITLE */}
      <Text style={styles.title}>Créer un compte</Text>
      <Text style={styles.subtitle}>
        Rejoignez la communauté et connectez-vous avec vos amis !
      </Text>

      {/* ERROR */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* FORM */}
      <View style={styles.form}>

        <View style={styles.inputWrapper}>
          <MaterialIcons name="person" size={22} color="#777" />
          <TextInput
            style={styles.input}
            placeholder="Nom d'utilisateur"
            value={username}
            onChangeText={setUsername}
          />
        </View>

        <View style={styles.inputWrapper}>
          <MaterialIcons name="email" size={22} color="#777" />
          <TextInput
            style={styles.input}
            placeholder="Adresse email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputWrapper}>
          <MaterialIcons name="lock" size={22} color="#777" />
          <TextInput
            style={styles.input}
            placeholder="Mot de passe"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View style={styles.inputWrapper}>
          <MaterialIcons name="lock-outline" size={22} color="#777" />
          <TextInput
            style={styles.input}
            placeholder="Confirmer le mot de passe"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </View>

        {/* BUTTON */}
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

        {/* LOGIN */}
        <TouchableOpacity onPress={() => navigation.navigate("login")}>
          <Text style={styles.login}>
            Déjà un compte ?{" "}
            <Text style={{ color: "#1877F2", fontWeight: "700" }}>
              Se connecter
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#FFFFFF",
  },

  header: {
    marginTop: Platform.OS === "ios" ? 60 : 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1877F2",
    letterSpacing: 1,
  },

  title: {
    marginTop: 40,
    fontSize: 32,
    fontWeight: "700",
    color: "#222",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    marginTop: 8,
    fontSize: 15,
    color: "#555",
    marginBottom: 20,
  },

  error: {
    color: "red",
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "500",
  },

  form: {
    marginTop: 10,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F3F4",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },

  button: {
    backgroundColor: "#1877F2",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#1877F2",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  login: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 16,
    color: "#555",
  },
});
