// src/components/cards/TaskCard.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Chip, IconButton } from 'react-native-paper';
import { ScheduledMessage } from '../../types';
import { PLATFORMS } from '../../utils/constants';
import { DateHelpers } from '../../utils/dateHelpers';
import { spacing } from '../../styles/spacing';
import { colors } from '../../styles/colors';

interface TaskCardProps {
  schedule: ScheduledMessage;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggleStatus?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
  schedule,
  onEdit,
  onDelete,
  onToggleStatus,
}) => {
  return (
    <Card style={styles.card}>
      <Card.Title
        title={schedule.recipient}
        subtitle={DateHelpers.formatTime(new Date())} //need to format date and time properly, we need to modify later
        right={(props) => (
          <View style={styles.actions}>
            <IconButton icon="pencil" onPress={onEdit} />
            <IconButton icon="delete" onPress={onDelete} />
            <IconButton
              icon={schedule.status === 'pending' ? 'pause' : 'play'}
              onPress={onToggleStatus}
            />
          </View>
        )}
      />
      <Card.Content>
        <Text>{schedule.message}</Text>
        <View style={styles.chips}>
          {schedule.platforms.map((platform: string) => (
            <Chip key={platform} style={styles.chip}>
              {(typeof PLATFORMS[platform] === 'string'
                ? PLATFORMS[platform]
                : PLATFORMS[platform]?.name || platform)} 
            </Chip> // need to changed later
          ))}
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: spacing.sm,
    padding: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.xs,
  },
  chip: {
    marginRight: spacing.xs,
    marginTop: spacing.xs,
    backgroundColor: colors.lightGray,
  },
});

export default TaskCard;
