import React from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function LoginForm() {
  return (
    <View style={styles.form}>
      <TextInput style={styles.input} placeholder="Email" />
      <TextInput style={styles.input} placeholder="Şifre" secureTextEntry />
      <Button title="Giriş Yap" onPress={() => {}} />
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
