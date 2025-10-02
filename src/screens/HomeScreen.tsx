import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Button } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

const dummyNews = [
  {
    id: "1",
    title: "Yeni Teknoloji Gelişmeleri",
    description: "Yapay zekâ dünyasında son yenilikler...",
    image: "https://picsum.photos/400/200?random=1",
    category: "Teknoloji",
  },
  {
    id: "2",
    title: "Spor Gündemi",
    description: "Futbol liginde haftanın maçları...",
    image: "https://picsum.photos/400/200?random=2",
    category: "Spor",
  },
  {
    id: "3",
    title: "Ekonomi Haberleri",
    description: "Döviz ve altın fiyatlarındaki son durum...",
    image: "https://picsum.photos/400/200?random=3",
    category: "Ekonomi",
  },
];

export default function HomeScreen({ navigation }: any) {
  const [news] = useState(dummyNews);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace("Login");
    } catch (error) {
      console.error("Çıkış hatası:", error);
    }
  };

  const handleGoNews = () => {
    navigation.navigate("News"); // Burada yönlendirme yapıyoruz
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.category}>#{item.category}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📰 Haberler</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logout}>Çıkış Yap</Text>
        </TouchableOpacity>
      </View>

      {/* Haber Listesi */}
      <FlatList
        data={news}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      {/* Haber ekranına yönlendiren buton */}
      <View style={styles.newsButton}>
        <Button title="Tüm Haberleri Gör" onPress={handleGoNews} color="#1E90FF" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  header: {
    padding: 15,
    backgroundColor: "#1E90FF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  logout: { color: "#fff", fontWeight: "bold" },
  card: {
    backgroundColor: "#fff",
    margin: 10,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 2,
    paddingBottom: 10,
  },
  image: { width: "100%", height: 150 },
  title: { fontSize: 18, fontWeight: "bold", margin: 10 },
  description: { fontSize: 14, color: "#555", marginHorizontal: 10 },
  category: {
    fontSize: 12,
    color: "#1E90FF",
    marginTop: 5,
    marginHorizontal: 10,
    fontStyle: "italic",
  },
  newsButton: {
    padding: 10,
    margin: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
});
