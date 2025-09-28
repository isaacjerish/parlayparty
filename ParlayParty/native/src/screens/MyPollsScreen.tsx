import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing } from '@/theme/tokens';
import { useStore } from '@/store/AppStore';
import { Badge, Card, Button } from '@/components/ui';

export const MyPollsScreen: React.FC = () => {
  const { myPolls, pickOfDay, podChoice, podStreak, handlePodPick, dailyParlaySelection } = useStore();
  const [showConfirmation, setShowConfirmation] = React.useState(false);
  const [parlayOfTheDay, setParlayOfTheDay] = useState<any>(null);
  const [localPodChoice, setLocalPodChoice] = useState<"over" | "under" | null>(null);
  
  // Hardcoded parlays data (same as BoardScreen)
  const generateUserParlays = () => [
    {
      id: '1',
      user: 'Riley',
      picks: [
        { game: 'KC @ BUF', bet: 'Patrick Mahomes Over 2.5 Passing TDs', status: 'live' },
        { game: 'KC @ BUF', bet: 'Josh Allen Over 250.5 Passing Yards', status: 'live' },
        { game: 'KC @ BUF', bet: 'Travis Kelce Over 75.5 Receiving Yards', status: 'live' }
      ],
      odds: '+450',
      status: 'live'
    },
    {
      id: '2',
      user: 'Alex',
      picks: [
        { game: 'SF @ DAL', bet: 'Christian McCaffrey Over 85.5 Rushing Yards', status: 'live' },
        { game: 'SF @ DAL', bet: 'Dak Prescott Over 1.5 Passing TDs', status: 'live' }
      ],
      odds: '+280',
      status: 'live'
    },
    {
      id: '3',
      user: 'Jordan',
      picks: [
        { game: 'KC @ BUF', bet: 'Stefon Diggs Over 65.5 Receiving Yards', status: 'live' },
        { game: 'SF @ DAL', bet: 'Deebo Samuel Over 60.5 Receiving Yards', status: 'live' },
        { game: 'SF @ DAL', bet: 'Brandon Aiyuk Over 50.5 Receiving Yards', status: 'live' },
        { game: 'SF @ DAL', bet: 'CeeDee Lamb Over 70.5 Receiving Yards', status: 'live' }
      ],
      odds: '+1200',
      status: 'live'
    },
    {
      id: '4',
      user: 'Sam',
      picks: [
        { game: 'KC @ BUF', bet: 'Isiah Pacheco Over 60.5 Rushing Yards', status: 'live' },
        { game: 'SF @ DAL', bet: 'Tony Pollard Over 55.5 Rushing Yards', status: 'live' }
      ],
      odds: '+320',
      status: 'live'
    },
    {
      id: '5',
      user: 'Taylor',
      picks: [
        { game: 'KC @ BUF', bet: 'Patrick Mahomes Over 275.5 Passing Yards', status: 'live' },
        { game: 'KC @ BUF', bet: 'Josh Allen Over 1.5 Passing TDs', status: 'live' },
        { game: 'SF @ DAL', bet: 'Dak Prescott Over 250.5 Passing Yards', status: 'live' },
        { game: 'SF @ DAL', bet: 'Brock Purdy Over 200.5 Passing Yards', status: 'live' },
        { game: 'SF @ DAL', bet: 'Christian McCaffrey Over 1.5 Rushing TDs', status: 'live' }
      ],
      odds: '+1800',
      status: 'live'
    },
    {
      id: '6',
      user: 'Riley',
      picks: [
        { game: 'SF @ DAL', bet: 'George Kittle Over 45.5 Receiving Yards', status: 'live' },
        { game: 'SF @ DAL', bet: 'Jake Ferguson Over 35.5 Receiving Yards', status: 'live' }
      ],
      odds: '+180',
      status: 'live'
    },
    {
      id: '7',
      user: 'Alex',
      picks: [
        { game: 'KC @ BUF', bet: 'Rashee Rice Over 40.5 Receiving Yards', status: 'live' },
        { game: 'KC @ BUF', bet: 'Marquez Valdes-Scantling Over 30.5 Receiving Yards', status: 'live' },
        { game: 'KC @ BUF', bet: 'Skyy Moore Over 25.5 Receiving Yards', status: 'live' }
      ],
      odds: '+650',
      status: 'live'
    },
    {
      id: '8',
      user: 'Jordan',
      picks: [
        { game: 'SF @ DAL', bet: 'Brandon Aiyuk Over 1.5 Receiving TDs', status: 'live' },
        { game: 'SF @ DAL', bet: 'CeeDee Lamb Over 1.5 Receiving TDs', status: 'live' }
      ],
      odds: '+800',
      status: 'live'
    },
    {
      id: '9',
      user: 'Sam',
      picks: [
        { game: 'LAL @ DEN', bet: 'LeBron James Over 25.5 Points', status: 'live' },
        { game: 'LAL @ DEN', bet: 'Anthony Davis Over 20.5 Points', status: 'live' },
        { game: 'LAL @ DEN', bet: 'Nikola Jokic Over 8.5 Assists', status: 'live' }
      ],
      odds: '+420',
      status: 'live'
    },
    {
      id: '10',
      user: 'Taylor',
      picks: [
        { game: 'BOS @ MIA', bet: 'Jayson Tatum Over 28.5 Points', status: 'live' },
        { game: 'BOS @ MIA', bet: 'Jaylen Brown Over 22.5 Points', status: 'live' },
        { game: 'BOS @ MIA', bet: 'Jimmy Butler Over 20.5 Points', status: 'live' },
        { game: 'BOS @ MIA', bet: 'Bam Adebayo Over 15.5 Points', status: 'live' },
        { game: 'BOS @ MIA', bet: 'Derrick White Over 12.5 Points', status: 'live' },
        { game: 'BOS @ MIA', bet: 'Tyler Herro Over 18.5 Points', status: 'live' }
      ],
      odds: '+2500',
      status: 'live'
    }
  ];

  // Load daily parlay selection
  useEffect(() => {
    const loadDailySelection = async () => {
      try {
        const today = new Date().toDateString();
        const key = `daily_parlay_${today}`;
        const stored = await AsyncStorage.getItem(key);
        
        if (stored) {
          const { parlayId, action } = JSON.parse(stored);
          const allParlays = generateUserParlays();
          const selectedParlay = allParlays.find(p => p.id === parlayId);
          
          if (selectedParlay) {
            // Handle Tail (same picks) vs Fade (reversed picks)
            const processedParlay = {
              ...selectedParlay,
              action,
              picks: action === 'fade' 
                ? selectedParlay.picks.map(pick => ({
                    ...pick,
                    bet: pick.bet.replace('Over', 'Under').replace('Under', 'Over')
                  }))
                : selectedParlay.picks
            };
            setParlayOfTheDay(processedParlay);
          }
        }
      } catch (error) {
        console.error('Error loading daily parlay selection:', error);
      }
    };
    
    loadDailySelection();
  }, [dailyParlaySelection]); // Re-run when dailyParlaySelection changes
  
  const handlePodSelection = (choice: "over" | "under") => {
    handlePodPick(choice);
    setShowConfirmation(true);
    // Hide confirmation after 3 seconds
    setTimeout(() => setShowConfirmation(false), 3000);
  };
  
  const renderPickOfDay = () => (
    <View style={{ marginBottom: spacing(2) }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Text style={{ color: colors.textHigh, fontSize: 18, fontWeight: '700' }}>⭐ Pick of the Day</Text>
        <Badge color={colors.error}>
          <Text style={{ fontSize: 10, color: '#fff' }}>⭐ Streak {podStreak}</Text>
        </Badge>
      </View>
      
      <Card style={{ 
        marginBottom: 12, 
        backgroundColor: colors.slate,
        borderColor: colors.steel,
        borderWidth: 1
      }}>
        <View style={{ padding: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ color: colors.textLow, fontSize: 12 }}>NFL • PHI @ NYG</Text>
            <Text style={{ color: colors.textLow, fontSize: 12 }}>40 points + streak bonus</Text>
          </View>
          
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.textHigh, fontSize: 16, fontWeight: '700' }}>
                Jalen Hurts Passing Yards 225.5
              </Text>
              <Text style={{ color: colors.textLow, fontSize: 12 }}>Pick of the Day</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: colors.textMid, fontSize: 12 }}>Streak</Text>
              <Text style={{ color: colors.textHigh, fontSize: 16, fontWeight: '600' }}>
                {podStreak}
              </Text>
            </View>
          </View>
          
          {/* Game Tracker */}
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            backgroundColor: colors.ink,
            padding: 12,
            borderRadius: 8,
            marginBottom: 12
          }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: colors.textLow, fontSize: 10 }}>Current</Text>
              <Text style={{ color: colors.textHigh, fontSize: 18, fontWeight: '600' }}>0</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: colors.textLow, fontSize: 10 }}>Line</Text>
              <Text style={{ color: colors.textHigh, fontSize: 18, fontWeight: '600' }}>225.5</Text>
            </View>
          </View>
          
          {/* Over/Under buttons */}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Button
              onPress={() => handlePodSelection('over')}
              style={{ 
                flex: 1, 
                backgroundColor: podChoice === 'over' ? colors.success : colors.steel,
                opacity: podChoice ? 0.6 : 1
              }}
              disabled={!!podChoice}
            >
              <Text style={{ color: '#000', fontSize: 14, fontWeight: '600' }}>Over</Text>
            </Button>
            <Button
              onPress={() => handlePodSelection('under')}
              style={{ 
                flex: 1, 
                backgroundColor: podChoice === 'under' ? colors.error : colors.steel,
                opacity: podChoice ? 0.6 : 1
              }}
              disabled={!!podChoice}
            >
              <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600' }}>Under</Text>
            </Button>
          </View>
          
          {/* Selection confirmation */}
          {podChoice && (
            <View style={{ marginTop: 12, padding: 8, backgroundColor: colors.ink, borderRadius: 6 }}>
              <Text style={{ color: colors.textHigh, fontSize: 12, textAlign: 'center' }}>
                ✅ Pick Locked In! You selected Jalen Hurts {podChoice === 'over' ? 'Over' : 'Under'} 225.5 passing yards
              </Text>
            </View>
          )}
        </View>
      </Card>
    </View>
  );
  
  const renderParlayOfDay = () => (
    <View style={{ marginBottom: spacing(2) }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <Text style={{ color: colors.textHigh, fontSize: 18, fontWeight: '700' }}>Parlay of the Day</Text>
        {parlayOfTheDay && (
          <Badge color={parlayOfTheDay.action === 'tail' ? colors.success : colors.error}>
            <Text style={{ fontSize: 10, color: '#fff' }}>{parlayOfTheDay.action.toUpperCase()}</Text>
          </Badge>
        )}
      </View>
      
      <Card style={{ 
        marginBottom: 12, 
        backgroundColor: colors.slate,
        borderColor: colors.steel,
        borderWidth: 1
      }}>
        <View style={{ padding: 16 }}>
          {parlayOfTheDay ? (
            <>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <Text style={{ color: colors.textHigh, fontSize: 16, fontWeight: '600' }}>By {parlayOfTheDay.user}</Text>
                <Badge color={colors.primary}>{parlayOfTheDay.odds}</Badge>
              </View>
              
              {parlayOfTheDay.picks.map((pick: any, index: number) => (
                <View key={index} style={{ 
                  flexDirection: 'row', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  paddingVertical: 4
                }}>
                  <Text style={{ color: colors.textMid, fontSize: 12 }}>{pick.game}</Text>
                  <Text style={{ color: colors.textHigh, fontSize: 12 }}>{pick.bet}</Text>
                </View>
              ))}
            </>
          ) : (
            <View style={{ 
              alignItems: 'center', 
              justifyContent: 'center', 
              padding: 40,
              backgroundColor: colors.ink,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: colors.steel,
              borderStyle: 'dashed'
            }}>
              <Text style={{ color: colors.textMid, fontSize: 14, textAlign: 'center', marginBottom: 8 }}>
                Select a friend's parlay to Tail or Fade
              </Text>
              <Text style={{ color: colors.textLow, fontSize: 12, textAlign: 'center' }}>
                Go to Board → All Parlays to make your selection
              </Text>
            </View>
          )}
        </View>
      </Card>
    </View>
  );
  
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.ink }}>
      <View style={{ flex: 1, padding: spacing(2) }}>
        <Text style={{ color: colors.textHigh, fontSize: 20, fontWeight: '700', marginBottom: spacing(2) }}>My Polls</Text>
      
        {renderPickOfDay()}
        {renderParlayOfDay()}
      
      <Card style={{ backgroundColor: colors.slate, borderColor: colors.steel, borderWidth: 1, borderRadius: 12 }}>
        <View style={{ padding: 16 }}>
          <Text style={{ color: colors.textMid, fontSize: 14, marginBottom: 12 }}>Your predictions on friends' parlays.</Text>
          
          <FlatList
            data={myPolls}
            keyExtractor={(item, index) => `${item.id}-${item.choice}-${item.partyName}-${index}`}
            renderItem={({ item }) => (
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: 12, 
                backgroundColor: colors.chip, 
                borderRadius: 8, 
                borderWidth: 1, 
                borderColor: colors.steel, 
                marginBottom: 8 
              }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.textHigh, fontSize: 14, fontWeight: '600' }}>{item.pickLabel}</Text>
                  <Text style={{ color: colors.textLow, fontSize: 12, marginTop: 2 }}>{item.partyName}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Badge color={item.choice === 'hit' ? colors.mint : colors.primary}>
                    <Text style={{ color: '#000', fontSize: 10, fontWeight: '600' }}>{item.choice.toUpperCase()}</Text>
                  </Badge>
                  <Badge color={
                    item.status === 'pending' ? colors.warning : 
                    item.status === 'CASH' ? colors.mint : 
                    colors.error
                  }>
                    <Text style={{ color: '#000', fontSize: 10, fontWeight: '600' }}>{item.status}</Text>
                  </Badge>
                </View>
              </View>
            )}
          />
        </View>
      </Card>
      </View>
    </SafeAreaView>
  );
};