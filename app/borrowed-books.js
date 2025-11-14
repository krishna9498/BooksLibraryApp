import { useRouter } from 'expo-router';
import { collection, doc, onSnapshot, query, updateDoc, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import BookItem from '../components/BookItem';
import { db } from '../config/firebase';

export default function BorrowedBooks() {
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const borrowedQuery = query(
      collection(db, 'books'),
      where('isBorrowed', '==', true)
    );

    const unsubscribe = onSnapshot(
      borrowedQuery,
      (snapshot) => {
        const booksData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setBorrowedBooks(booksData);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching borrowed books:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleReturnBook = async (book) => {
    try {
      const bookRef = doc(db, 'books', book.id);
      await updateDoc(bookRef, {
        isBorrowed: false,
        borrowedDate: null
      });
      
      Alert.alert('Success', `You have returned "${book.title}"`);
    } catch (error) {
      console.error('Error returning book:', error);
      Alert.alert('Error', 'Failed to return book. Please try again.');
    }
  };

  const handleBookPress = (book) => {
    router.push({ pathname: '/book-details', params: { book: JSON.stringify(book) } });
  };

  const confirmReturn = (book) => {
    Alert.alert(
      'Return Book',
      `Are you sure you want to return "${book.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Return', onPress: () => handleReturnBook(book) },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text>Loading borrowed books...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          📚 My Borrowed Books ({borrowedBooks.length}/3)
        </Text>
      </View>

      <FlatList
        data={borrowedBooks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.bookItemContainer}>
            <BookItem book={item} onPress={() => handleBookPress(item)} />
            <TouchableOpacity 
              style={styles.returnButton}
              onPress={() => confirmReturn(item)}
            >
              <Text style={styles.returnButtonText}>↩️ Return Book</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No borrowed books</Text>
            <Text style={styles.emptySubText}>
              Borrow some books from the library to see them here!
            </Text>
            <TouchableOpacity 
              style={styles.browseButton}
              onPress={() => router.back()}
            >
              <Text style={styles.browseButtonText}>Browse Library</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#2196F3',
    padding: 15,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  bookItemContainer: {
    backgroundColor: 'white',
    marginHorizontal: 10,
    marginVertical: 5,
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  returnButton: {
    backgroundColor: '#FF5722',
    padding: 12,
    alignItems: 'center',
  },
  returnButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  emptySubText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginBottom: 20,
  },
  browseButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 6,
    paddingHorizontal: 20,
  },
  browseButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});