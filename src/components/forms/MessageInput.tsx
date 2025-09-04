import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Text, Card, HelperText } from 'react-native-paper';
import { spacing } from '../../styles/spacing';

interface MessageInputProps {
  message: string;
  onMessageChange: (message: string) => void;
  placeholder?: string;
  maxLength?: number;
  error?: string;
}

const MessageInput: React.FC<MessageInputProps> = ({
  message,
  onMessageChange,
  placeholder = 'Enter your message...',
  maxLength = 1000,
  error,
}) => {
  return (
    <Card style= { styles.card } >
    <Card.Content>
    <Text style={ styles.title }> Message </Text>
      < TextInput
  label = "Message Content"
  value = { message }
  onChangeText = { onMessageChange }
  multiline
  numberOfLines = { 4}
  placeholder = { placeholder }
  maxLength = { maxLength }
  style = { styles.input }
  error = {!!error
}
        />
  < View style = { styles.footer } >
    <HelperText type="error" visible = {!!error}>
      { error }
      </HelperText>
      < Text style = { styles.characterCount } >
        { message.length } / { maxLength }
        </Text>
        </View>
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
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: 'transparent',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  characterCount: {
    fontSize: 12,
    color: '#666',
  },
});

export default MessageInput;
