import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert, Text,TouchableOpacity } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../services/firebase";

export default function LoginForm({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Hata", "Email ve şifre boş olamaz!");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      // 🔹 Email doğrulama kontrolü
      if (userCredential.user && !userCredential.user.emailVerified) {
        Alert.alert(
          "Doğrulama Gerekli",
          "Lütfen e-posta adresinizi doğrulayın. E-posta kutunuzu kontrol edin."
        );
        await auth.signOut(); // doğrulanmamış kullanıcıyı çıkış yap
        return;
      }

      Alert.alert("Başarılı", "Giriş başarılı!");
      navigation.navigate("Home"); // başarılı giriş sonrası yönlendirme

    } catch (error: any) {
      console.log("Firebase Error Code:", error.code);

      if (error.code === "auth/invalid-email") {
        Alert.alert("Hata", "Geçersiz e-posta adresi.");
      } else if (error.code === "auth/user-not-found") {
        Alert.alert("Hata", "Kullanıcı bulunamadı. Lütfen kayıt olun.");
      } else if (error.code === "auth/wrong-password") {
        Alert.alert("Hata", "Şifre yanlış.");
      } else {
        Alert.alert("Hata", error.message);
      }
    }
  };

  return (
    <View style={styles.form}>
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Email adresinizi girin"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Text style={styles.label}>Şifre</Text>
      <TextInput
        style={styles.input}
        placeholder="Şifrenizi girin"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Giriş Yap" onPress={handleLogin} color="#1E90FF" />
      <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
  <Text style={{ color: "blue", marginTop: 10, textAlign: "center" }}>
    Şifremi Unuttum?
  </Text>
</TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    width: "100%",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15
  },
  label: {
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333"
  }
});
