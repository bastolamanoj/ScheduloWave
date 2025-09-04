import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { 
  TextInput, 
  Button, 
  Checkbox, 
  Title,
  Card,
  Text,
  Snackbar
} from 'react-native-paper';
import DatePicker from 'react-native-date-picker';
import DatabaseService, { ScheduleData } from '../services/DatabaseService';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { RootTabParamList } from '../navigation/navigationTypes';


type Props = {
  navigation: NativeStackNavigationProp<RootTabParamList, 'Schedule'>;
  route: RouteProp<RootTabParamList, 'Schedule'>;
};

const PLATFORMS = [
  { key: 'whatsapp', label: 'WhatsApp', icon: '📱' },
  { key: 'gmail', label: 'Gmail', icon: '📧' },
  { key: 'instagram', label: 'Instagram', icon: '📷' },
  { key: 'facebook', label: 'Facebook', icon: '👥' },
  { key: 'viber', label: 'Viber', icon: '💬' },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const ScheduleScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [recipient, setRecipient] = useState('');
  const [message, setMessage] = useState('');
  const [scheduleType, setScheduleType] = useState<'daily' | 'weekly'>('daily');
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [time, setTime] = useState<Date>(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day]
    );
  };

  const saveSchedule = async () => {
    try {
      if (selectedPlatforms.length === 0 || !recipient || !message) {
        alert('Please fill all required fields');
        return;
      }

      const scheduleData: ScheduleData = {
        platforms: selectedPlatforms,
        recipient,
        message,
        schedule_type: scheduleType,
        days: selectedDays,
        time: time.toTimeString().slice(0, 5),
        status: 'pending'
      };
      // const scheduleData = {
      //   platforms: selectedPlatforms,            // Array<string>, not stringified
      //   recipient,
      //   message,
      //   schedule_type: scheduleType as ScheduleData['schedule_type'],
      //   days: selectedDays,                      // Optional array<string>, not stringified
      //   time: time.toTimeString().slice(0, 5),
      //   status: 'pending'
      // };

      await DatabaseService.createSchedule(scheduleData);
      setSnackbarVisible(true);

      // Reset form
      setSelectedPlatforms([]);
      setRecipient('');
      setMessage('');
      setSelectedDays([]);
    } catch (error) {
      console.error('Error saving schedule:', error);
      alert('Error saving schedule');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>Select Platforms</Title>
            {PLATFORMS.map((platform) => (
              <View key={platform.key} style={styles.checkboxRow}>
                <Checkbox
                  status={selectedPlatforms.includes(platform.key) ? 'checked' : 'unchecked'}
                  onPress={() => togglePlatform(platform.key)}
                />
                <Text style={styles.checkboxLabel}>
                  {platform.icon} {platform.label}
                </Text>
              </View>
            ))}
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Message Details</Title>
            <TextInput
              label="Recipient (Phone/Email)"
              value={recipient}
              onChangeText={setRecipient}
              style={styles.input}
            />
            <TextInput
              label="Message"
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={4}
              style={styles.input}
            />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Schedule</Title>
            <View style={styles.daysContainer}>
              {DAYS.map((day) => (
                <View key={day} style={styles.dayCheckbox}>
                  <Checkbox
                    status={selectedDays.includes(day) ? 'checked' : 'unchecked'}
                    onPress={() => toggleDay(day)}
                  />
                  <Text>{day}</Text>
                </View>
              ))}
            </View>

            <Button
              mode="outlined"
              onPress={() => setShowTimePicker(true)}
              style={styles.timeButton}
            >
              Time: {time.toTimeString().slice(0, 5)}
            </Button>

            <DatePicker
              modal
              open={showTimePicker}
              date={time}
              mode="time"
              onConfirm={(selectedTime) => {
                setShowTimePicker(false);
                setTime(selectedTime);
              }}
              onCancel={() => setShowTimePicker(false)}
            />
          </Card.Content>
        </Card>

        <Button
          mode="contained"
          onPress={saveSchedule}
          style={styles.saveButton}
        >
          Save Schedule
        </Button>
      </ScrollView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
      >
        Schedule saved successfully!
      </Snackbar>
    </View>
  );
};

export default ScheduleScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkboxLabel: {
    marginLeft: 8,
  },
  input: {
    marginBottom: 12,
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 12,
  },
  dayCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 8,
  },
  timeButton: {
    marginTop: 8,
  },
  saveButton: {
    marginTop: 20,
    marginBottom: 40,
  },
});
function alert(arg0: string) {
    throw new Error('Function not implemented.');
}

