import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import LoginForm from "../components/organisms/LoginForm";

export default function LoginScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giriş Yap</Text>
      <LoginForm navigation={navigation} />
      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>Hesabın yok mu? Kayıt Ol</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  link: { marginTop: 20, color: "#1E90FF", textAlign: "center" }
});
