import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Book Library' }} />
      <Stack.Screen name="book-details" options={{ title: 'Book Details' }} />
      <Stack.Screen name="borrowed-books" options={{ title: 'My Borrowed Books' }} />
    </Stack>
  );
}