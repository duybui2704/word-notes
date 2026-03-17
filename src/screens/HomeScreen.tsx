import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Dimensions,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { RootStackParamList } from '../navigation/types';
import LinearGradient from 'react-native-linear-gradient';
import { useQuery } from '@realm/react';
import { WorkTask } from '../realm/WorkTask';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'HomeTabs' | 'Detail' | 'History'
>;

const viDayNames = [
  'Thứ Hai',
  'Thứ Ba',
  'Thứ Tư',
  'Thứ Năm',
  'Thứ Sáu',
  'Thứ Bảy',
  'Chủ Nhật',
];

const days = Array.from({ length: 7 }, (_, i) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const jsDay = today.getDay();
  const currentWeekDay = (jsDay + 6) % 7;

  const dayDate = new Date(today);
  dayDate.setDate(today.getDate() - currentWeekDay + i);

  return {
    id: dayDate.toISOString().slice(0, 10),
    name: viDayNames[i],
    date: dayDate.toISOString().slice(0, 10),
  };
});

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const isToday = (date: string) => {
    const now = new Date();
    const localIsoDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    )
      .toISOString()
      .slice(0, 10);
    return date === localIsoDate;
  };

  const weekTasks = useQuery(WorkTask, (collection) => collection);

  const getDayStats = (date: string) => {
    const dayTasks = weekTasks.filter((t) => t.day === date);
    const completed = dayTasks.filter((t) => t.completed).length;
    return { total: dayTasks.length, completed };
  };

  return (
    <ImageBackground
      style={styles.imageBackground}
      source={require('../image/background.jpeg')}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#2563eb', '#0f172a']}
        style={styles.linearGradient}
      >
        <Text style={styles.title}>Lịch làm việc</Text>
      </LinearGradient>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {days.map((day, index) => (
          <View
            key={`${day.id}-${index}`}
            style={{
              minWidth: (Dimensions.get('window').width - 100) / 2,
              height: (Dimensions.get('window').width - 100) / 2,
              justifyContent: 'center',
              flex: 1,
            }}
          >
            <TouchableOpacity
              onPress={() => navigation.navigate('Detail', { day })}
              style={[
                styles.dayButton,
                {
                  borderBottomColor: isToday(day.date) ? '#2563eb' : '#E2E8F0',
                  borderColor: isToday(day.date) ? '#2563eb' : 'gray',
                },
              ]}
            >
              <View
                style={{
                  ...StyleSheet.flatten([
                    StyleSheet.absoluteFillObject,
                    {
                      backgroundColor: isToday(day.date) ? '#2563eb' : 'transparent',
                      opacity: isToday(day.date) ? 0.5 : 1,
                      zIndex: 0,
                    },
                  ]),
                }}
                pointerEvents="none"
              />
              <Text style={[styles.dayButtonText, { fontSize: 24, fontWeight: '600' }]}>{day.name}</Text>
              <Text style={[styles.dayButtonText, { fontSize: 14, fontStyle: 'italic' }]}>{day.date}</Text>
              <Text style={[styles.dayButtonTextCompleted, { fontStyle: 'italic' , color: getDayStats(day.date).total > 0 ? '#00EE00' : 'red'}]}>
              {getDayStats(day.date).total > 0 ? 'Công việc hoàn thành' : 'Chưa có công việc nào'}
              </Text>
              <Text style={[styles.dayButtonTextCompleted]}>
                {getDayStats(day.date).total > 0 ? `(${getDayStats(day.date).completed} / ${getDayStats(day.date).total})` : ''}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      <LinearGradient
        colors={['#2563eb', '#0f172a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.historyButton}
      >
        <TouchableOpacity  style={{ width: '100%',  justifyContent: 'center', alignItems: 'center' }} onPress={() => navigation.navigate('History')}>
          <Text style={styles.buttonText}>Lịch sử làm việc</Text>
        </TouchableOpacity>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
    position: 'relative',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0f172a',
    opacity: 0.6, // Tăng opacity để làm mờ ảnh nền
    zIndex: 1,
  },
  scrollView: {
    flex: 1,
    position: 'relative',
    zIndex: 2,
  },
  content: {
    paddingHorizontal: 12,
    paddingVertical: 24,
    paddingBottom: 100,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 40,
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 8,
  },
  count: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#2563eb',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextOutline: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: '600',
  },
  linearGradient: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    zIndex: 2,
  },
  historyButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    position: 'relative',
    bottom: 20,
    left: 0,
    right: 0,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    borderRadius: 30,
  },
  dayButton: {
    borderRadius: 8,
    marginBottom: 10,
    minWidth: (Dimensions.get('window').width - 100) / 2,
    maxWidth: (Dimensions.get('window').width - 40) / 2,
    height: (Dimensions.get('window').width - 100) / 2,
    justifyContent: 'center',
    flex: 1,
    alignItems: 'center',
    borderBottomWidth: 8,
    borderWidth: 1,
    borderColor: 'gray',
  },
  dayButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  dayButtonTextCompleted: {
    color: '#00EE00',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    zIndex: 100,
    fontStyle: 'italic',
  },
});
