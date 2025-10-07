import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert, ImageBackground } from "react-native";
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
    <ImageBackground 
      source={require('../assets/images/mr-cup-fabien-barral-Mwuod2cm8g4-unsplash.jpg')} 
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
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
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Hafif koyu overlay
  },
  container: { 
    flex: 1, 
    justifyContent: "center", 
    padding: 20 
  },
  title: { 
    fontSize: 24, 
    fontWeight: "bold", 
    marginBottom: 20, 
    textAlign: "center",
    color: "#fff",
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  link: { 
    marginTop: 20, 
    color: "#87CEEB", 
    textAlign: "center",
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  googleButton: {
    backgroundColor: "rgba(66, 133, 244, 0.9)",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  googleButtonText: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "bold" 
  },
});
