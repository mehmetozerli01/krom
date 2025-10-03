import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity, ScrollView, Linking, Alert, Clipboard } from "react-native";

interface NewsSource {
  id: string;
  name: string;
  description: string;
  url: string;
  icon?: string;
  priority: number;
  category: string[];
  language: string[];
  country: string[];
  total_article: number;
  last_fetch: string;
}

export default function NewsScreen() {
  const [sources, setSources] = useState<NewsSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // 📌 Türkiye'den haber kaynaklarını çek
  const fetchNewsSources = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://newsdata.io/api/1/sources?country=TR&apikey=pub_95ac63ee41164ab7a027bf5744ea4baa`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("NewsData API Yanıtı:", JSON.stringify(data, null, 2));

      // API yanıtının yapısını kontrol et
      if (data && data.results && Array.isArray(data.results)) {
        setSources(data.results);
      } else {
        console.error("NewsData API yanıt yapısı:", data);
        setError(`Haber kaynakları alınırken bir hata oluştu. Status: ${data.status || 'unknown'}`);
      }
    } catch (err) {
      console.error("Veri çekme hatası:", err);
      setError("Haber kaynakları alınırken bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  // 📌 useEffect ile fetchNewsSources çağrılır
  useEffect(() => {
    fetchNewsSources();
  }, []);

  // Kategori değiştiğinde kaynakları filtrele
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  // Filtrelenmiş kaynaklar
  const filteredSources = selectedCategory === "all" 
    ? sources 
    : sources.filter(source => source.category.includes(selectedCategory));

  // Benzersiz kategorileri al
  const allCategories = sources.flatMap(source => source.category);
  const uniqueCategories = ["all", ...Array.from(new Set(allCategories))];
  
  const categories = uniqueCategories.map(cat => ({
    key: cat,
    label: cat === "all" ? "Tümü" : cat.charAt(0).toUpperCase() + cat.slice(1)
  }));

  // Haber kaynağını aç
  const openNewsSource = async (url: string, name: string) => {
    try {
      // URL'yi temizle ve düzelt
      let cleanUrl = url.trim();
      
      // URL'de http/https yoksa ekle
      if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
        cleanUrl = 'https://' + cleanUrl;
      }
      
      console.log('Orijinal URL:', url);
      console.log('Temizlenmiş URL:', cleanUrl);
      
      // URL'nin geçerli olup olmadığını kontrol et
      try {
        new URL(cleanUrl);
      } catch (urlError) {
        Alert.alert("Geçersiz URL", "Bu haber kaynağının URL'si geçersiz: " + url);
        return;
      }
      
      // Link açılabilir mi kontrol et
      const supported = await Linking.canOpenURL(cleanUrl);
      console.log('URL destekleniyor mu:', supported);
      
      if (supported) {
        await Linking.openURL(cleanUrl);
        console.log('URL başarıyla açıldı:', cleanUrl);
      } else {
        // Desteklenmiyorsa yine de açmayı dene
        console.log('URL desteklenmiyor ama açmayı deniyoruz...');
        await Linking.openURL(cleanUrl);
      }
    } catch (error) {
      console.error('Link açma hatası:', error);
      Alert.alert(
        "Link Açılamadı", 
        `"${name}" haber kaynağı açılamadı.\n\nURL: ${url}\n\nHata: ${error}`,
        [
          { text: "Tamam", style: "cancel" },
          { 
            text: "URL'yi Kopyala", 
            onPress: () => {
              Clipboard.setString(url);
              Alert.alert("Kopyalandı", "URL panoya kopyalandı");
            }
          }
        ]
      );
    }
  };

  // Tarihi formatla
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "red", fontSize: 16 }}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📰 Türkiye Haber Kaynakları</Text>
        <Text style={styles.headerSubtitle}>{filteredSources.length} kaynak</Text>
      </View>

      {/* Kategori Filtreleri */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.key}
            style={[
              styles.categoryButton,
              selectedCategory === category.key && styles.selectedCategoryButton
            ]}
            onPress={() => handleCategoryChange(category.key)}
          >
            <Text style={[
              styles.categoryButtonText,
              selectedCategory === category.key && styles.selectedCategoryButtonText
            ]}>
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Haber Kaynakları Listesi */}
      <FlatList
        data={filteredSources}
        keyExtractor={(item, index) => item.id || index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => openNewsSource(item.url, item.name)}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeader}>
              <View style={styles.titleContainer}>
                <Text style={styles.title} numberOfLines={2}>{item.name}</Text>
                <View style={styles.liveIndicator} />
              </View>
              <View style={styles.categoryTag}>
                <Text style={styles.categoryTagText}>{item.category[0] || "Genel"}</Text>
              </View>
            </View>
            
            <Text style={styles.desc} numberOfLines={3}>
              {item.description || "Açıklama mevcut değil"}
            </Text>
            
            <View style={styles.cardFooter}>
              <View style={styles.urlContainer}>
                <Text style={styles.urlIcon}>📊</Text>
                <Text style={styles.url} numberOfLines={1}>
                  {item.total_article.toLocaleString('tr-TR')} haber
                </Text>
              </View>
              <View style={styles.languageContainer}>
                <Text style={styles.languageIcon}>🗣️</Text>
                <Text style={styles.language}>{item.language[0] || "Türkçe"}</Text>
              </View>
            </View>
            
            <View style={styles.cardFooter}>
              <View style={styles.urlContainer}>
                <Text style={styles.urlIcon}>🌐</Text>
                <Text style={styles.url} numberOfLines={1}>
                  {item.url}
                </Text>
              </View>
              <View style={styles.languageContainer}>
                <Text style={styles.languageIcon}>📅</Text>
                <Text style={styles.language}>{formatDate(item.last_fetch)}</Text>
              </View>
            </View>
            
            <View style={styles.cardAction}>
              <Text style={styles.actionText}>👆 Haber kaynağını ziyaret et</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f5f5f5" 
  },
  header: {
    backgroundColor: "#1E90FF",
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#fff",
    textAlign: "center",
    marginTop: 5,
    opacity: 0.8,
  },
  categoryContainer: {
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  selectedCategoryButton: {
    backgroundColor: "#1E90FF",
    borderColor: "#1E90FF",
  },
  categoryButtonText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  selectedCategoryButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  listContainer: {
    padding: 10,
  },
  card: {
    backgroundColor: "#fff",
    marginBottom: 16,
    padding: 18,
    borderRadius: 16,
    elevation: 5,
    shadowColor: "#1E90FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#1E90FF",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },
  title: { 
    fontSize: 19, 
    fontWeight: "bold", 
    color: "#333",
    flex: 1,
  },
  liveIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#00FF00",
    marginLeft: 8,
    shadowColor: "#00FF00",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  categoryTag: {
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryTagText: {
    fontSize: 12,
    color: "#1E90FF",
    fontWeight: "600",
  },
  desc: { 
    fontSize: 15, 
    color: "#666", 
    lineHeight: 22,
    marginBottom: 14,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  urlContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },
  urlIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  url: { 
    fontSize: 13, 
    color: "#1E90FF",
    flex: 1,
    fontWeight: "500",
  },
  languageContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  languageIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  language: { 
    fontSize: 12, 
    color: "#888",
    fontWeight: "500",
  },
  cardAction: {
    backgroundColor: "#F0F8FF",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  actionText: {
    fontSize: 13,
    color: "#1E90FF",
    fontWeight: "600",
  },
});
