import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert, Text } from "react-native";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { auth } from "../../services/firebase";

export default function RegisterForm({ navigation }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const validatePassword = (password: string) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(password);
  };

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Hata", "Tüm alanları doldurunuz!");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Hata", "Şifreler uyuşmuyor!");
      return;
    }

    if (!validatePassword(password)) {
      Alert.alert(
        "Şifre Hatası",
        "Şifre en az 8 karakter olmalı, büyük harf, küçük harf ve sayı içermelidir."
      );
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // 🔹 Email doğrulama maili gönder
      if (userCredential.user) {
        await sendEmailVerification(userCredential.user);
        Alert.alert(
          "Kayıt Başarılı",
          "Kayıt tamamlandı! Lütfen e-posta adresinize gönderilen doğrulama linkine tıklayarak hesabınızı aktif edin."
        );
        navigation.navigate("Login");
      }
    } catch (error: any) {
      console.log("Firebase Error Code:", error.code);

      if (error.code === "auth/invalid-email") {
        Alert.alert("Hata", "Geçersiz e-posta adresi.");
      } else if (error.code === "auth/email-already-in-use") {
        Alert.alert("Hata", "Bu e-posta zaten kullanılıyor.");
      } else if (error.code === "auth/weak-password") {
        Alert.alert("Hata", "Şifre çok zayıf.");
      } else {
        Alert.alert("Hata", error.message);
      }
    }
  };

  return (
    <View style={styles.form}>
      <Text style={styles.label}>Ad Soyad</Text>
      <TextInput
        style={styles.input}
        placeholder="Adınızı ve soyadınızı girin"
        value={name}
        onChangeText={setName}
      />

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

      <Text style={styles.label}>Şifre Tekrar</Text>
      <TextInput
        style={styles.input}
        placeholder="Şifrenizi tekrar girin"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <Button title="Kayıt Ol" onPress={handleRegister} color="#1E90FF" />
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
