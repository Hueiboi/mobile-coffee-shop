import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, FlatList, 
  TouchableOpacity, StatusBar, Image, ScrollView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COFFEE_DATA, CATEGORIES } from '../constants/data';
import CoffeeCard from '../components/CoffeeCard'; 
import { SearchBar } from '../components/SearchBar'; 
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const HomeScreen = ({ navigation }) => {
  const [activeCat, setActiveCat] = useState("All Coffee");
  const insets = useSafeAreaInsets();

  // Render Header (Location + Search + Promo)
  const renderHeader = () => (
    <View style={styles.topWrapper}>
      {/* Dark Section */}
      <View style={styles.darkHeader}>
        <View style={styles.locationContainer}>
          <View>
            <Text style={styles.locTitle}>Location</Text>
            <TouchableOpacity style={styles.locRow}>
              <Text style={styles.locName}>Bilzen, Tanjungbalai</Text>
              <Ionicons name="chevron-down" size={14} color="#D1D1D1" />
            </TouchableOpacity>
          </View>
        </View>
        <SearchBar />
      </View>

      {/* Promo Banner - Tuyệt chiêu xử lý đè banner */}
      <View style={styles.promoContainer}>
        <Image 
          source={require('../assets/Banner1.png')} 
          style={styles.promoBg} 
        />
        <View style={styles.promoOverlay}>
          <View style={styles.promoTag}><Text style={styles.promoTagText}>Promo</Text></View>
          <Text style={styles.promoTitle}>Buy one get{"\n"}one FREE</Text>
        </View>
      </View>

      {/* Category List */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catList}>
        {CATEGORIES.map(item => (
          <TouchableOpacity 
            key={item} 
            onPress={() => setActiveCat(item)}
            style={[styles.catItem, activeCat === item && styles.catItemActive]}
          >
            <Text style={[styles.catText, activeCat === item && styles.catTextActive]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <View style={[styles.container, { marginTop: insets.top }]}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={COFFEE_DATA}
        renderItem={({ item }) => (
          <CoffeeCard 
            item={item} 
            onPress={() => navigation.navigate('Detail', { product: item })} 
          />
        )}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listPadding}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9' },
  topWrapper: { marginBottom: 20 },
  darkHeader: {
    backgroundColor: '#131313',
    paddingTop: 60,
    paddingHorizontal: 30,
    paddingBottom: 70, // Để lại khoảng trống cho banner
  },
  locTitle: { color: '#B7B7B7', fontSize: 12 },
  locRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locName: { color: '#D1D1D1', fontSize: 14, fontWeight: 'bold', marginRight: 4 },
  
  promoContainer: {
    marginHorizontal: 30,
    height: 140,
    borderRadius: 16,
    marginTop: -50, // Đè lên phần đen
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  promoBg: { width: '100%', height: '100%', opacity: 0.7, position: 'absolute' },
  promoOverlay: { padding: 20, justifyContent: 'center', flex: 1 },
  promoTag: { backgroundColor: '#ED5151', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start' },
  promoTagText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  promoTitle: { color: '#FFF', fontSize: 30, fontWeight: 'bold', marginTop: 10 },

  catList: { marginTop: 25, paddingLeft: 30 },
  catItem: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, backgroundColor: '#FFF', marginRight: 12, borderWidth: 1, borderColor: '#EDEDED' },
  catItemActive: { backgroundColor: '#C67C4E', borderColor: '#C67C4E' },
  catText: { color: '#2F2D2C', fontSize: 14 },
  catTextActive: { color: '#FFF', fontWeight: 'bold' },

  row: { justifyContent: 'space-between', paddingHorizontal: 30 },
  listPadding: { paddingBottom: 100 }
});

export default HomeScreen;