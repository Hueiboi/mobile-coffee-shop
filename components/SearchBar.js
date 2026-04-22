import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const SearchBar = () => (
    <View style={styles.row}>
       <View style={styles.searchInputContainer}>
        <Ionicons name="search" size={20} color="#9B9B9B" style={styles.icon} />
        <TextInput 
            placeholder="Search coffee" 
            placeholderTextColor="#9B9B9B" 
            style={styles.input} 
        />
      </View> 
      <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={20} color="#FFF" />
      </TouchableOpacity>
    </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#313131',
    borderRadius: 16,
    height: 52,
  },
  icon: { marginLeft: 15 },
  input: { flex: 1, color: '#FFF', paddingLeft: 10, fontSize: 14 },
  filterBtn: { 
    backgroundColor: '#C67C4E', 
    height: 52, 
    width: 52,
    borderRadius: 12, 
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  }
});