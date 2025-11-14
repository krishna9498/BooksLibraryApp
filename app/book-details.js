import { useLocalSearchParams, useRouter } from 'expo-router';
import { collection, doc, getDocs, query, updateDoc, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { db } from '../config/firebase';

export default function BookDetails() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const book = JSON.parse(params.book);
  
  const [isBorrowed, setIsBorrowed] = useState(book.isBorrowed || false);
  const [borrowedCount, setBorrowedCount] = useState(0);

  useEffect(() => {
    checkBorrowedBooksCount();
  }, []);

  const checkBorrowedBooksCount = async () => {
    try {
      const borrowedQuery = query(
        collection(db, 'books'),
        where('isBorrowed', '==', true)
      );
      const querySnapshot = await getDocs(borrowedQuery);
      setBorrowedCount(querySnapshot.size);
    } catch (error) {
      console.error('Error checking borrowed books:', error);
    }
  };

  const handleBorrowBook = async () => {
    if (isBorrowed) {
      Alert.alert('Already Borrowed', 'You have already borrowed this book.');
      return;
    }

    if (borrowedCount >= 3) {
      Alert.alert(
        'Borrowing Limit Reached',
        'You cannot borrow more than 3 books at a time. Please return some books first.'
      );
      return;
    }

    try {
      const bookRef = doc(db, 'books', book.id);
      await updateDoc(bookRef, {
        isBorrowed: true,
        borrowedDate: new Date().toISOString()
      });
      
      setIsBorrowed(true);
      setBorrowedCount(prev => prev + 1);
      Alert.alert('Success', `You have successfully borrowed "${book.title}"`);
    } catch (error) {
      console.error('Error borrowing book:', error);
      Alert.alert('Error', 'Failed to borrow book. Please try again.');
    }
  };

  const handleReturnBook = async () => {
    try {
      const bookRef = doc(db, 'books', book.id);
      await updateDoc(bookRef, {
        isBorrowed: false,
        borrowedDate: null
      });
      
      setIsBorrowed(false);
      setBorrowedCount(prev => prev - 1);
      Alert.alert('Success', `You have returned "${book.title}"`);
    } catch (error) {
      console.error('Error returning book:', error);
      Alert.alert('Error', 'Failed to return book. Please try again.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: book.coverImage || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' }} 
        style={styles.coverImage}
      />
      
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>by {book.author}</Text>
        
        <View style={styles.infoSection}>
          <Text style={styles.label}>Genre:</Text>
          <Text style={styles.value}>{book.genre}</Text>
        </View>
        
        <View style={styles.infoSection}>
          <Text style={styles.label}>Published Year:</Text>
          <Text style={styles.value}>{book.publishedYear}</Text>
        </View>
        
        <View style={styles.infoSection}>
          <Text style={styles.label}>Pages:</Text>
          <Text style={styles.value}>{book.pages}</Text>
        </View>
        
        <View style={styles.infoSection}>
          <Text style={styles.label}>Description:</Text>
          <Text style={styles.description}>{book.description}</Text>
        </View>
        
        <View style={styles.infoSection}>
          <Text style={styles.label}>Status:</Text>
          <Text style={[styles.status, isBorrowed ? styles.borrowed : styles.available]}>
            {isBorrowed ? 'Currently Borrowed' : 'Available'}
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          {!isBorrowed ? (
            <TouchableOpacity 
              style={styles.borrowButton}
              onPress={handleBorrowBook}
            >
              <Text style={styles.buttonText}>📖 Borrow Book</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              style={styles.returnButton}
              onPress={handleReturnBook}
            >
              <Text style={styles.buttonText}>↩️ Return Book</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.borrowedCount}>
          Currently borrowed: {borrowedCount}/3 books
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  coverImage: {
    width: '100%',
    height: 400,
    resizeMode: 'cover',
  },
  detailsContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  author: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  infoSection: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    color: '#666',
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  status: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  available: {
    color: '#4CAF50',
  },
  borrowed: {
    color: '#FF5722',
  },
  buttonContainer: {
    marginTop: 20,
    marginBottom: 10,
  },
  borrowButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  returnButton: {
    backgroundColor: '#FF5722',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  borrowedCount: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    marginTop: 10,
  },
});