import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import RegisterForm from "../components/organisms/RegisterForm";

export default function RegisterScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Yeni Hesap Oluştur</Text>
      <Text style={styles.subtitle}>Lütfen bilgilerinizi doldurarak kayıt olun.</Text>
      <RegisterForm navigation={navigation} />
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Zaten hesabınız var mı? Giriş Yap</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f9f9f9"
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20
  },
  link: {
    marginTop: 20,
    color: "#1E90FF",
    textAlign: "center",
    fontWeight: "bold"
  }
});
