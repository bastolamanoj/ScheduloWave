import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  Button, 
  FAB, 
  Chip,
  Text
} from 'react-native-paper';
import DatabaseService, { Schedule } from '../services/DatabaseService';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

// Replace with your actual navigation type
type RootStackParamList = {
  Home: undefined;
  Schedule: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
  route: RouteProp<RootStackParamList, 'Home'>;
};

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [todayMessages, setTodayMessages] = useState<Schedule[]>([]);

  useEffect(() => {
    loadTodayMessages();
  }, []);

  const loadTodayMessages = async () => {
    try {
      const messages = await DatabaseService.getTodaySchedules();
      setTodayMessages(messages);
    } catch (error) {
      console.error('Error loading today messages:', error);
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'sent': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'failed': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  const getPlatformIcon = (platform: string): string => {
    const icons: { [key: string]: string } = {
      whatsapp: '📱',
      gmail: '📧',
      instagram: '📷',
      facebook: '👥',
      viber: '💬'
    };
    return icons[platform] || '📱';
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Title>Today's Schedule</Title>
            <Paragraph>{todayMessages.length} messages planned</Paragraph>
          </Card.Content>
        </Card>

        {todayMessages.map((message) => (
          <Card key={message.id} style={styles.messageCard}>
            <Card.Content>
              <View style={styles.messageHeader}>
                <Text style={styles.timeText}>{message.time}</Text>
                <Chip 
                  mode="outlined" 
                  style={{ backgroundColor: getStatusColor(message.status) }}
                >
                  {message.status}
                </Chip>
              </View>

              <View style={styles.platformRow}>
                {JSON.parse(message.platforms).map((platform: string) => (
                  <Text key={platform} style={styles.platformText}>
                    {getPlatformIcon(platform)} {platform}
                  </Text>
                ))}
              </View>

              <Paragraph numberOfLines={2}>{message.message}</Paragraph>
              <Text style={styles.recipientText}>To: {message.recipient}</Text>
            </Card.Content>
          </Card>
        ))}

        {todayMessages.length === 0 && (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Title>No messages scheduled for today</Title>
              <Paragraph>Tap the + button to create your first scheduled message!</Paragraph>
            </Card.Content>
          </Card>
        )}
      </ScrollView>

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('Schedule')}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  summaryCard: {
    marginBottom: 16,
  },
  messageCard: {
    marginBottom: 12,
  },
  emptyCard: {
    marginTop: 24,
  },
  fab: {
    position: 'absolute',
    bottom: 16,
    right: 16,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  platformRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  timeText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  platformText: {
    marginRight: 8,
  },
  recipientText: {
    marginTop: 4,
    fontStyle: 'italic',
  },
});
