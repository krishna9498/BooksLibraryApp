import { addDoc, collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

const sampleBooks = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Classic",
    publishedYear: 1925,
    pages: 180,
    description: "A classic novel of the Jazz Age, telling the story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.",
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400",
    isBorrowed: false,
    borrowedDate: null
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    publishedYear: 1960,
    pages: 281,
    description: "A gripping story of racial injustice and childhood innocence in the American South.",
    coverImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400",
    isBorrowed: false,
    borrowedDate: null
  },
  {
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    publishedYear: 1949,
    pages: 328,
    description: "A dystopian social science fiction novel that examines the consequences of totalitarianism.",
    coverImage: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400",
    isBorrowed: false,
    borrowedDate: null
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    publishedYear: 1813,
    pages: 432,
    description: "A romantic novel of manners that depicts the emotional development of protagonist Elizabeth Bennet.",
    coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
    isBorrowed: false,
    borrowedDate: null
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    publishedYear: 1937,
    pages: 310,
    description: "A fantasy novel about the adventures of hobbit Bilbo Baggins in Middle-earth.",
    coverImage: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400",
    isBorrowed: false,
    borrowedDate: null
  },
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    genre: "Fantasy",
    publishedYear: 1997,
    description: "The first novel in the Harry Potter series, following Harry Potter's first year at Hogwarts.",
    coverImage: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400",
    isBorrowed: false,
    borrowedDate: null
  }
];

export const populateSampleData = async () => {
  try {
    // Check if books already exist to avoid duplicates
    const snapshot = await getDocs(collection(db, 'books'));
    if (snapshot.size > 0) {
      console.log('Books already exist in database');
      return { success: true, message: 'Books already exist' };
    }

    // Add sample books
    for (const book of sampleBooks) {
      await addDoc(collection(db, 'books'), book);
      console.log(`Added book: ${book.title}`);
    }
    
    console.log('All sample books added successfully!');
    return { success: true, message: 'Sample books added successfully!' };
  } catch (error) {
    console.error('Error adding sample books:', error);
    return { success: false, message: 'Error adding sample books' };
  }
};