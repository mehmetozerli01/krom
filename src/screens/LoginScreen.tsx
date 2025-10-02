import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import LoginForm from "../components/organisms/LoginForm";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "../services/firebase";

// Google ayarı (senin Web Client ID)
GoogleSignin.configure({
  webClientId: "784364298333-etuch372suh65d48de61i7e6gt47gmi1.apps.googleusercontent.com",
});

export default function LoginScreen({ navigation }: any) {
  // Google login fonksiyonu
  const handleGoogleLogin = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();

      const idToken = (userInfo as any).idToken;

      if (!idToken) throw new Error("Google ID Token alınamadı!");

      const credential = GoogleAuthProvider.credential(idToken);

      await signInWithCredential(auth, credential);

      console.log("✅ Google ile giriş başarılı!", userInfo);

      // Başarılı giriş sonrası Home sayfasına yönlendirme
      navigation.replace("Home");
    } catch (error: any) {
      console.error("❌ Google Sign-In Hatası:", error);

      Alert.alert(
        "Giriş Hatası",
        error?.message || "Google ile giriş sırasında bir hata oluştu."
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giriş Yap</Text>

      {/* Email/Password ile giriş formu */}
      <LoginForm navigation={navigation} />

      {/* Google ile giriş butonu */}
      <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
        <Text style={styles.googleButtonText}>Google ile Giriş Yap</Text>
      </TouchableOpacity>

      {/* Kayıt sayfasına link */}
      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>Hesabın yok mu? Kayıt Ol</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  link: { marginTop: 20, color: "#1E90FF", textAlign: "center" },
  googleButton: {
    backgroundColor: "#4285F4",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  googleButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
