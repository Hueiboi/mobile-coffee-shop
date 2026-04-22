// src/screens/DetailScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const DetailScreen = ({ route, navigation }) => {
  const { product } = route.params; // Nhận dữ liệu product từ params của route
  const [selectedSize, setSelectedSize] = useState('M'); // Trạng thái size mặc định
  const insets = useSafeAreaInsets()

  return (
    <View style={[styles.container, {marginTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />
      
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="#2F2D2C" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail</Text>
        <TouchableOpacity>
          <Ionicons name="heart-outline" size={24} color="#2F2D2C" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <Image source={product.image} style={styles.image} />

        {/* Basic Info (Name, Rating) */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.subTitle}>{product.subTitle}</Text>
          
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.ratingText}>{product.rating}</Text>
            <Text style={styles.reviewsText}> ({product.reviews})</Text>
          </View>
        </View>

        {/* Description - "Read More" logic giả định */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionTitle}>Description</Text>
          <Text style={styles.descriptionText} numberOfLines={3}>
            {product.description} <Text style={{color: '#C67C4E', fontWeight: 'bold'}}>Read More</Text>
          </Text>
        </View>

        {/* Size Selector - Logic chọn size */}
        <View style={styles.sizeContainer}>
          <Text style={styles.sizeTitle}>Size</Text>
          <View style={styles.sizeOptions}>
            {['S', 'M', 'L'].map(size => (
              <TouchableOpacity 
                key={size}
                style={[
                  styles.sizeButton,
                  selectedSize === size && styles.sizeButtonActive
                ]}
                onPress={() => setSelectedSize(size)}
              >
                <Text style={[
                  styles.sizeText,
                  selectedSize === size && styles.sizeTextActive
                ]}>
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.price}>$ {product.price.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 25, 
    paddingTop: 50, 
    height: 100,
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#2F2D2C' },
  scrollContent: { paddingHorizontal: 25, paddingBottom: 120 },
  image: { width: '100%', height: 230, borderRadius: 20, marginTop: 10 },
  
  infoContainer: { marginTop: 20 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#2F2D2C' },
  subTitle: { fontSize: 12, color: '#9B9B9B', marginTop: 4 },
  
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 15 },
  ratingText: { fontSize: 16, fontWeight: 'bold', marginLeft: 5, color: '#2F2D2C' },
  reviewsText: { fontSize: 12, color: '#808080' },

  descriptionContainer: { marginTop: 25, borderTopWidth: 1, borderTopColor: '#EAEAEA', paddingTop: 20 },
  descriptionTitle: { fontSize: 16, fontWeight: 'bold', color: '#2F2D2C' },
  descriptionText: { fontSize: 14, color: '#9B9B9B', lineHeight: 22, marginTop: 10 },

  sizeContainer: { marginTop: 25 },
  sizeTitle: { fontSize: 16, fontWeight: 'bold', color: '#2F2D2C' },
  sizeOptions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  sizeButton: {
    width: '30%',
    height: 45,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DEDEDE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeButtonActive: { borderColor: '#C67C4E', backgroundColor: '#FFF5EE' },
  sizeText: { fontSize: 14, color: '#2F2D2C' },
  sizeTextActive: { color: '#C67C4E', fontWeight: 'bold' },

  bottomBar: {
    position: 'absolute', bottom: 0, width: '100%',
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 25, backgroundColor: '#FFF',
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05, shadowRadius: 10, elevation: 20
  },
  priceLabel: { fontSize: 14, color: '#9B9B9B' },
  price: { fontSize: 18, fontWeight: 'bold', color: '#C67C4E' },
  buyButton: { 
    backgroundColor: '#C67C4E', 
    paddingHorizontal: 60, 
    paddingVertical: 18, 
    borderRadius: 16 
  },
  buyButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});

export default DetailScreen;