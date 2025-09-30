import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import LoginForm from "../components/organisms/LoginForm";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "../services/firebase";  // ✅ düzeltilmiş import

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

    // TypeScript tip problemi için "as any"
    const idToken = (userInfo as any).idToken;

    if (!idToken) throw new Error("Google ID Token alınamadı!");

    const credential = GoogleAuthProvider.credential(idToken);

    await signInWithCredential(auth, credential);

    console.log("✅ Google ile giriş başarılı!");
    console.log("Kullanıcı bilgileri:", userInfo);
  } catch (error) {
    console.error("❌ Google Sign-In Hatası:", error);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giriş Yap</Text>
      <LoginForm navigation={navigation} />

      {/* Google Login Butonu */}
      <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
        <Text style={styles.googleButtonText}>Google ile Giriş Yap</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>Hesabın yok mu? Kayıt Ol</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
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
