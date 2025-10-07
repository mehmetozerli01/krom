import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
} from "react-native";

interface NewsItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

interface DetailScreenProps {
  route: {
    params: {
      newsItem: NewsItem;
    };
  };
  navigation: any;
}

export default function DetailScreen({ route, navigation }: DetailScreenProps) {
  const { newsItem } = route.params;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${newsItem.title}\n\n${newsItem.description}`,
        title: newsItem.title,
      });
    } catch (error) {
      console.error("Paylaşım hatası:", error);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Geri</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
          <Text style={styles.shareButtonText}>Paylaş</Text>
        </TouchableOpacity>
      </View>

      {/* Haber Resmi */}
      <Image source={{ uri: newsItem.image }} style={styles.image} />

      {/* Haber İçeriği */}
      <View style={styles.content}>
        {/* Kategori */}
        <View style={styles.categoryContainer}>
          <Text style={styles.category}>#{newsItem.category}</Text>
        </View>

        {/* Başlık */}
        <Text style={styles.title}>{newsItem.title}</Text>

        {/* Açıklama */}
        <Text style={styles.description}>{newsItem.description}</Text>

        {/* Detaylı İçerik */}
        <View style={styles.detailContent}>
          <Text style={styles.detailText}>
            Bu haber hakkında daha detaylı bilgi için lütfen kaynak linkini ziyaret edin. 
            Haberimiz güncel bilgileri içermektedir ve sürekli güncellenmektedir.
          </Text>
          
          <Text style={styles.detailText}>
            Kategori: {newsItem.category} {"\n"}
            Yayın Tarihi: {new Date().toLocaleDateString('tr-TR')} {"\n"}
            Okuma Süresi: 2-3 dakika
          </Text>
        </View>

        {/* Alt Bilgi */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Bu haber otomatik olarak oluşturulmuştur.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#1E90FF",
    paddingTop: 50, // Status bar için
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  shareButton: {
    padding: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 8,
  },
  shareButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  image: {
    width: "100%",
    height: 250,
    resizeMode: "cover",
  },
  content: {
    padding: 20,
  },
  categoryContainer: {
    alignSelf: "flex-start",
    marginBottom: 15,
  },
  category: {
    fontSize: 14,
    color: "#1E90FF",
    backgroundColor: "#e3f2fd",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    fontWeight: "bold",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    lineHeight: 32,
  },
  description: {
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
    marginBottom: 20,
  },
  detailContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  detailText: {
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
    marginBottom: 15,
  },
  footer: {
    backgroundColor: "#f0f0f0",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#888",
    fontStyle: "italic",
  },
});
