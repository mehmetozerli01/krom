import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator, Linking, Alert, Clipboard } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

// NewsScreen'deki çalışan API interface'i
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

export default function HomeScreen({ navigation }: any) {
  const [sources, setSources] = useState<NewsSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  // 📌 Türkiye'den haber kaynaklarını çek (NewsScreen'deki çalışan kod)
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

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace("Login");
    } catch (error) {
      console.error("Çıkış hatası:", error);
    }
  };


  // Haber kaynağını aç (NewsScreen'deki çalışan kod)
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

  // Tarihi formatla (NewsScreen'deki çalışan kod)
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

  // HomeScreen tasarımını koruyarak renderItem
  const renderItem = ({ item }: { item: NewsSource }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => openNewsSource(item.url, item.name)}
      activeOpacity={0.8}
    >
      {/* HomeScreen tasarımını koru - resim ekle */}
      <Image source={{ uri: "https://picsum.photos/400/200?random=" + item.id }} style={styles.image} />
      
      <View style={styles.cardContent}>
        {/* Haber Kaynağı Adı */}
        <Text style={styles.title} numberOfLines={2}>
          {item.name}
        </Text>
        
        {/* Açıklama */}
        <Text style={styles.description} numberOfLines={3}>
          {item.description || "Açıklama mevcut değil"}
        </Text>
        
        {/* Kaynak Bilgileri */}
        <View style={styles.newsInfo}>
          <View style={styles.sourceInfo}>
            <Text style={styles.sourceIcon}>📰</Text>
            <Text style={styles.sourceName}>{item.total_article.toLocaleString('tr-TR')} haber</Text>
          </View>
          
          <View style={styles.timeInfo}>
            <Text style={styles.timeIcon}>🕒</Text>
            <Text style={styles.timeText}>{formatDate(item.last_fetch)}</Text>
          </View>
        </View>
        
        {/* Kategori */}
        {item.category && item.category.length > 0 && (
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              #{item.category[0].toUpperCase()}
            </Text>
          </View>
        )}
        
        {/* Tıklama İpucu */}
        <View style={styles.cardAction}>
          <Text style={styles.actionText}>👆 Haber kaynağını ziyaret et</Text>
        </View>
      </View>
    </TouchableOpacity>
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

      {/* Kategori Butonları */}
      <View style={styles.categoryContainer}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.key}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryButton,
                selectedCategory === item.key && styles.selectedCategoryButton
              ]}
              onPress={() => handleCategoryChange(item.key)}
            >
              <Text style={[
                styles.categoryButtonText,
                selectedCategory === item.key && styles.selectedCategoryButtonText
              ]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.categoryScrollContainer}
        />
      </View>

      {/* Seçilen Kategori Başlığı */}
      <View style={styles.categoryTitleContainer}>
        <Text style={styles.categoryTitle}>
          {selectedCategory === "all" ? "Tüm Haberler" : `${categories.find(c => c.key === selectedCategory)?.label} Haberleri`}
        </Text>
        <Text style={styles.newsCount}>
          {filteredSources.length} kaynak
        </Text>
      </View>

      {/* Yükleme Durumu */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1E90FF" />
          <Text style={styles.loadingText}>Haberler yükleniyor...</Text>
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>❌ {error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={() => fetchNewsSources()}>
            <Text style={styles.retryButtonText}>🔄 Tekrar Dene</Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* Haber Listesi */
      <FlatList
          data={filteredSources}
          keyExtractor={(item, index) => item.id || index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
      )}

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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: "#e74c3c",
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: "#1E90FF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#fff",
    margin: 10,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: { width: "100%", height: 200, resizeMode: "cover" },
  cardContent: {
    padding: 16,
  },
  title: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: "#333",
    marginBottom: 8,
    lineHeight: 24,
  },
  description: { 
    fontSize: 14, 
    color: "#555", 
    lineHeight: 20,
    marginBottom: 12,
  },
  newsInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sourceInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  sourceIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  sourceName: { 
    fontSize: 13, 
    color: "#1E90FF",
    fontWeight: "600",
  },
  timeInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  timeText: { 
    fontSize: 12, 
    color: "#888",
    fontWeight: "500",
  },
  categoryBadge: {
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 12,
    color: "#1E90FF",
    fontWeight: "600",
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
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
  categoryContainer: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  categoryScrollContainer: {
    paddingHorizontal: 10,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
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
  categoryTitleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  newsCount: {
    fontSize: 14,
    color: "#666",
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
});
