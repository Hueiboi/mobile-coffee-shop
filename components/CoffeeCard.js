// src/components/CoffeeCard.js
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CoffeeCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.ratingBadge}>
        <Ionicons name="star" size={10} color="#FFD700" />
        <Text style={styles.ratingText}>{item.rating}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.subTitle}>{item.subTitle}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>$ {item.price}</Text>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 8,
    width: '48%',
    marginBottom: 16,
  },
  image: { width: '100%', height: 120, borderRadius: 12 },
  ratingBadge: {
    position: 'absolute',
    top: 15, left: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 6, borderRadius: 10
  },
  ratingText: { color: '#FFF', fontSize: 10, marginLeft: 2, fontWeight: 'bold' },
  info: { marginTop: 8 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#2F2D2C' },
  subTitle: { fontSize: 12, color: '#9B9B9B', marginVertical: 4 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 18, fontWeight: 'bold', color: '#2F4B4E' },
  addButton: { backgroundColor: '#C67C4E', borderRadius: 10, padding: 4 }
});

export default CoffeeCard;