import React from 'react';
import { Text, View, Image, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '@/store/AppStore';
import { colors } from '@/theme/tokens';
import { Card, Badge, Button } from '@/components/ui';

export const ActionChannel: React.FC = () => {
  const { events, clutch } = useStore();
  const navigation = useNavigation<any>();
  
  // Hardcoded live legs
  const hardcodedLiveLegs = [
    {
      id: '1',
      game: 'KC @ BUF',
      user: 'Patrick Mahomes',
      text: '198/275.5 Passing Yards',
      priority: 8,
      isClutch: false
    },
    {
      id: '2', 
      game: 'SF @ DAL',
      user: 'Christian McCaffrey',
      text: '67/85.5 Rushing Yards',
      priority: 7,
      isClutch: false
    },
    {
      id: '3',
      game: 'MIA @ NE',
      user: 'Tua Tagovailoa', 
      text: '1/2.5 Passing TDs',
      priority: 6,
      isClutch: false
    }
  ];

  return (
    <Card style={{ backgroundColor: colors.slate, borderColor: colors.steel, borderWidth: 1, borderRadius: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.steel }}>
        <Text style={{ color: colors.textHigh, fontSize: 18, fontWeight: '700' }}>Action Channel</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Badge color={colors.primary}>Live</Badge>
          <Button 
            variant="secondary"
            onPress={() => {
              // Navigate to view all action events
              console.log('View All clicked');
            }}
            style={{ paddingHorizontal: 8, paddingVertical: 4 }}
          >
            <Text style={{ fontSize: 12, fontWeight: '600' }}>View All</Text>
          </Button>
        </View>
      </View>
      <View style={{ padding: 16 }}>
        {hardcodedLiveLegs.map((item) => (
          <View 
            key={item.id}
            style={{ 
              flexDirection: 'row', 
              justifyContent: 'space-between', 
              alignItems: 'flex-start', 
              gap: 12, 
              padding: 12, 
              backgroundColor: colors.chip, 
              borderWidth: 1, 
              borderColor: colors.steel, 
              borderRadius: 12, 
              marginBottom: 8 
            }}
          >
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Text style={{ color: item.priority >= 9 ? colors.gold : colors.primary, fontSize: 16 }}>⚡</Text>
                <Text style={{ color: colors.textLow, fontSize: 12 }}>{item.game} • {item.user}</Text>
              </View>
              <Text style={{ color: colors.textHigh, fontSize: 14 }}>{item.text}</Text>
            </View>
            {item.isClutch && (
              <Button 
                variant="primary" 
                onPress={() => {
                  navigation.navigate('ClutchVote', {
                    game: item.game,
                    user: item.user,
                    bet: item.text,
                    progress: 0,
                    current: 0,
                    total: 0
                  });
                }}
                style={{ backgroundColor: colors.gold }}
              >
                <Text style={{ color: '#000', fontSize: 12, fontWeight: '600' }}>Clutch</Text>
              </Button>
            )}
          </View>
        ))}
      </View>
    </Card>
  );
};