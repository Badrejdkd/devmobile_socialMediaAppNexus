import { useEffect, useState } from "react";
import { SafeAreaView, View, Text, Button, StyleSheet, ActivityIndicator, ScrollView, Dimensions } from "react-native";
import { supabase } from "../supabase";
import { useNavigation } from "@react-navigation/native";
import Header from "../components/Header";

const screenWidth = Dimensions.get("window").width;

type Profile = {
  id: string;
  username: string;
  email: string;
};

export default function Home() {
  const navigation = useNavigation();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const getProfile = async () => {
    setLoading(true);

    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      navigation.reset({ index: 0, routes: [{ name: "login" }] });
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("id, username, email")
      .eq("id", session.user.id)
      .single();

    if (!error) setProfile(data as Profile);
    setLoading(false);
  };

  useEffect(() => {
    getProfile();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    navigation.reset({ index: 0, routes: [{ name: "login" }] });
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );

  return (
    <SafeAreaView style={styles.safe}>
      <Header />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Bienvenue sur Nexus 👋</Text>

        <View style={[styles.card, { width: screenWidth * 0.9 }]}>
          <Text style={styles.cardTitle}>Ton Profil</Text>
          <Text style={styles.text}>👤 Nom : {profile?.username}</Text>
          <Text style={styles.text}>📧 Email : {profile?.email}</Text>
        </View>

        <View style={{ width: screenWidth * 0.9 }}>
          <Button title="Se déconnecter" onPress={logout} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    padding: 15,
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#333",
    textAlign: "center",
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom: 25,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  text: {
    fontSize: 16,
    marginTop: 5,
  },
});
