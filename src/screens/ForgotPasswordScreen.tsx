import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert, Text } from "react-native";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth as firebaseAuth } from "../services/firebase";

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState("");

  const handleReset = async () => {
    if (!email) {
      Alert.alert("Hata", "Lütfen email adresinizi giriniz.");
      return;
    }

    try {
      await sendPasswordResetEmail(firebaseAuth, email);

      Alert.alert(
        "Başarılı",
        "Şifre sıfırlama bağlantısı e-posta adresinize gönderildi."
      );
      navigation.navigate("Login");
    } catch (error: any) {
      console.log("Firebase Error Code:", error.code);
      if (error.code === "auth/user-not-found") {
        Alert.alert("Hata", "Bu email adresi ile kayıtlı kullanıcı yok.");
      } else if (error.code === "auth/invalid-email") {
        Alert.alert("Hata", "Geçersiz email adresi.");
      } else {
        Alert.alert("Hata", error.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Şifremi Unuttum</Text>
      <TextInput
        style={styles.input}
        placeholder="Email adresinizi girin"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <Button title="Sıfırlama Maili Gönder" onPress={handleReset} color="#1E90FF" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
});
