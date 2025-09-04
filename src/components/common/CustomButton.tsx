import React from 'react';
import { StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { colors } from '../../styles/colors';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  mode?: 'text' | 'outlined' | 'contained';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  style?: any;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  mode = 'contained',
  disabled = false,
  loading = false,
  icon,
  style,
}) => {
  return (
    <Button
      mode= { mode }
  onPress = { onPress }
  disabled = { disabled }
  loading = { loading }
  icon = { icon }
  style = { [styles.button, style]}
  contentStyle = { styles.content }
    >
    { title }
    </Button>
  );
};

const styles = StyleSheet.create({
  button: {
    marginVertical: 8,
  },
  content: {
    paddingVertical: 8,
  },
});

export default CustomButton;