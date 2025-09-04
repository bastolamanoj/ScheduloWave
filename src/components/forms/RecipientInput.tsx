import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Text, Card, HelperText } from 'react-native-paper';
import { Validators } from '../../utils/validators';
import { spacing } from '../../styles/spacing';

interface RecipientInputProps {
  recipient: string;
  onRecipientChange: (recipient: string) => void;
  selectedPlatforms: string[];
  error?: string;
}

const RecipientInput: React.FC<RecipientInputProps> = ({
  recipient,
  onRecipientChange,
  selectedPlatforms,
  error,
}) => {
  const getPlaceholder = (): string => {
    const hasEmail = selectedPlatforms.includes('gmail');
    const hasPhone = selectedPlatforms.some(p => ['whatsapp', 'viber'].includes(p));

    if (hasEmail && hasPhone) return 'Phone number or Email';
    if (hasEmail) return 'Email address';
    if (hasPhone) return 'Phone number (with country code)';
    return 'Recipient';
  };

  const getInputType = (): 'default' | 'email-address' | 'phone-pad' => {
    const hasEmail = selectedPlatforms.includes('gmail');
    const hasPhone = selectedPlatforms.some(p => ['whatsapp', 'viber'].includes(p));

    if (hasEmail && !hasPhone) return 'email-address';
    if (hasPhone && !hasEmail) return 'phone-pad';
    return 'default';
  };

  return (
    <Card style= { styles.card } >
    <Card.Content>
    <Text style={ styles.title }> Recipient </Text>
      < TextInput
  label = { getPlaceholder() }
  value = { recipient }
  onChangeText = { onRecipientChange }
  keyboardType = { getInputType() }
  placeholder = { getPlaceholder() }
  style = { styles.input }
  error = {!!error
}
        />
  < HelperText type = "error" visible = {!!error}>
    { error }
    </HelperText>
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
});

export default RecipientInput;