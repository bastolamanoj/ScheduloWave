
// src/components/forms/SchedulePicker.tsx
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, Button, Checkbox, Menu } from 'react-native-paper';
import DatePicker from 'react-native-date-picker';
import { DAYS, SCHEDULE_TYPES } from '../../utils/constants';
import { DateHelpers } from '../../utils/dateHelpers';
import { spacing } from '../../styles/spacing';

interface SchedulePickerProps {
  scheduleType: string;
  onScheduleTypeChange: (type: string) => void;
  selectedDays: string[];
  onDaysChange: (days: string[]) => void;
  time: Date;
  onTimeChange: (time: Date) => void;
  startDate?: Date;
  onStartDateChange?: (date: Date) => void;
}

const SchedulePicker: React.FC<SchedulePickerProps> = ({
  scheduleType,
  onScheduleTypeChange,
  selectedDays,
  onDaysChange,
  time,
  onTimeChange,
  startDate,
  onStartDateChange,
}) => {
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTypeMenu, setShowTypeMenu] = useState(false);

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      onDaysChange(selectedDays.filter(d => d !== day));
    } else {
      onDaysChange([...selectedDays, day]);
    }
  };

  const getScheduleTypeLabel = (type: string): string => {
    switch (type) {
      case SCHEDULE_TYPES.ONCE: return 'One Time';
      case SCHEDULE_TYPES.DAILY: return 'Daily';
      case SCHEDULE_TYPES.WEEKLY: return 'Weekly';
      case SCHEDULE_TYPES.CUSTOM: return 'Custom';
      default: return 'Select Type';
    }
  };

  return (
    <Card style= { styles.card } >
    <Card.Content>
    <Text style={ styles.title }> Schedule </Text>

  {/* Schedule Type Selector */ }
  <Menu
          visible={ showTypeMenu }
  onDismiss = {() => setShowTypeMenu(false)}
anchor = {
            < Button
mode = "outlined"
onPress = {() => setShowTypeMenu(true)}
style = { styles.menuButton }
  >
  { getScheduleTypeLabel(scheduleType) }
  </Button>
          }
        >
  <Menu.Item
            onPress={
  () => {
    onScheduleTypeChange(SCHEDULE_TYPES.ONCE);
    setShowTypeMenu(false);
  }
}
title = "One Time"
  />
  <Menu.Item
            onPress={
  () => {
    onScheduleTypeChange(SCHEDULE_TYPES.DAILY);
    setShowTypeMenu(false);
  }
}
title = "Daily"
  />
  <Menu.Item
            onPress={
  () => {
    onScheduleTypeChange(SCHEDULE_TYPES.WEEKLY);
    setShowTypeMenu(false);
  }
}
title = "Weekly"
  />
  </Menu>

{/* Days Selection (for weekly) */ }
{
  scheduleType === SCHEDULE_TYPES.WEEKLY && (
    <View style={ styles.daysContainer }>
      <Text style={ styles.subtitle }> Select Days </Text>
        < View style = { styles.daysRow } >
          {
            DAYS.map((day) => (
              <View key= { day.key } style = { styles.dayCheckbox } >
              <Checkbox
                    status={ selectedDays.includes(day.key) ? 'checked' : 'unchecked' }
                    onPress = {() => toggleDay(day.key)}
          />
          <Text style={ styles.dayLabel }> { day.label } </Text>
            </View>
              ))
}
</View>
  </View>
        )}

{/* Start Date (for one-time) */ }
{
  scheduleType === SCHEDULE_TYPES.ONCE && (
    <Button
            mode="outlined"
  onPress = {() => setShowDatePicker(true)
}
style = { styles.dateButton }
  >
  Date: { startDate ? DateHelpers.formatDate(startDate) : 'Select Date' }
</Button>
        )}

{/* Time Picker */ }
<Button
          mode="outlined"
onPress = {() => setShowTimePicker(true)}
style = { styles.timeButton }
  >
  Time: { DateHelpers.formatTime(time) }
</Button>

{/* Date Picker Modal */ }
<DatePicker
          modal
open = { showDatePicker }
date = { startDate || new Date()}
mode = "date"
onConfirm = {(selectedDate) => {
  setShowDatePicker(false);
  onStartDateChange?.(selectedDate);
}}
onCancel = {() => setShowDatePicker(false)}
        />

{/* Time Picker Modal */ }
<DatePicker
          modal
open = { showTimePicker }
date = { time }
mode = "time"
onConfirm = {(selectedTime) => {
  setShowTimePicker(false);
  onTimeChange(selectedTime);
}}
onCancel = {() => setShowTimePicker(false)}
        />
  </Card.Content>
  </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  menuButton: {
    marginBottom: spacing.md,
  },
  daysContainer: {
    marginBottom: spacing.md,
  },
  daysRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
    marginBottom: spacing.sm,
  },
  dayLabel: {
    marginLeft: spacing.xs,
    fontSize: 14,
  },
  dateButton: {
    marginBottom: spacing.md,
  },
  timeButton: {
    marginBottom: spacing.sm,
  },
});

export default SchedulePicker;