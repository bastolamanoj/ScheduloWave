import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Checkbox, Text, Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { PLATFORMS } from '../../utils/constants';
import { colors } from '../../styles/colors';
import { spacing } from '../../styles/spacing';

interface PlatformSelectorProps {
  selectedPlatforms: string[];
  onPlatformToggle: (platform: string) => void;
  availablePlatforms?: string[];
}

const PlatformSelector: React.FC<PlatformSelectorProps> = ({
  selectedPlatforms,
  onPlatformToggle,
  availablePlatforms = Object.keys(PLATFORMS),
}) => {
  return (
    <Card style= { styles.card } >
    <Card.Content>
    <Text style={ styles.title }> Select Platforms </Text>
      < ScrollView horizontal showsHorizontalScrollIndicator = { false} >
        <View style={ styles.platformsContainer }>
        {
          Object.values(PLATFORMS)
            .filter(platform => availablePlatforms.includes(platform.key))
            .map((platform) => (
              <View key= { platform.key } style = { styles.platformItem } >
              <Checkbox
                    status={ selectedPlatforms.includes(platform.key) ? 'checked' : 'unchecked' }
                    onPress = {() => onPlatformToggle(platform.key)}
                  />
  < View style = { styles.platformInfo } >
    <Icon 
                      name={ platform.icon }
size = { 24}
color = { platform.color }
  />
  <Text style={ styles.platformLabel }> { platform.name } </Text>
    </View>
    </View>
              ))}
</View>
  </ScrollView>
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
  platformsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  platformItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.lg,
    marginBottom: spacing.sm,
  },
  platformInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  platformLabel: {
    marginLeft: spacing.sm,
    fontSize: 14,
  },
});

export default PlatformSelector;