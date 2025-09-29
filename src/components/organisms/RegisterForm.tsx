import React from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function RegisterForm() {
  return (
    <View style={styles.form}>
      <TextInput style={styles.input} placeholder="Ad Soyad" />
      <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Şifre" secureTextEntry />
      <TextInput style={styles.input} placeholder="Şifre Tekrar" secureTextEntry />
      <Button title="Kayıt Ol" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { width: "100%" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10
  }
});
