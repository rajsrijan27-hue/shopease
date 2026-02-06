import { View, Text } from 'react-native';

export default function TopBanner({ message }: { message: string }) {
  if (!message) return null;

  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        padding: 14,
        backgroundColor: '#000',
        zIndex: 1000,
      }}
    >
      <Text style={{ color: '#fff', textAlign: 'center' }}>
        {message}
      </Text>
    </View>
  );
}
