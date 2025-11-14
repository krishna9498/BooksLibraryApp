import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const BookItem = ({ book, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image 
        source={{ uri: book.coverImage || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' }} 
        style={styles.coverImage}
      />
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
        <Text style={styles.author}>by {book.author}</Text>
        <Text style={styles.genre}>{book.genre}</Text>
        <Text style={[styles.status, book.isBorrowed ? styles.borrowed : styles.available]}>
          {book.isBorrowed ? 'Borrowed' : 'Available'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: 'white',
  },
  coverImage: {
    width: 80,
    height: 120,
    borderRadius: 8,
    marginRight: 15,
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  author: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  genre: {
    fontSize: 12,
    color: '#888',
    marginBottom: 3,
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 5,
  },
  available: {
    color: '#4CAF50',
  },
  borrowed: {
    color: '#FF5722',
  },
});

export default BookItem;