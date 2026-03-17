import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useQuery } from '@realm/react';
import { WorkTask } from '../realm/WorkTask';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

export default function HistoryScreen() {
  const navigation = useNavigation();
  const allTasks = useQuery(WorkTask, (collection) =>
    collection.sorted('_id', true)
  );

  const [activeTab, setActiveTab] = useState<'all' | 'incomplete' | 'completed'>('all');

  const filteredTasks = useMemo(() => {
    if (activeTab === 'completed') {
      return allTasks.filtered('completed == true');
    }
    if (activeTab === 'incomplete') {
      return allTasks.filtered('completed == false');
    }
    return allTasks;
  }, [allTasks, activeTab]);

  const renderItem = ({ item }: { item: WorkTask }) => (
    <View style={[styles.taskItem, { borderColor: item.completed ? '#00EE00' : '#dc2626' }]}>
      <View style={{ width: Dimensions.get('window').width - 150}}>
        <Text style={[styles.taskTitle, item.completed && styles.taskTitleCompleted]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.taskDay}>{item.day}</Text>
        <Text style={[styles.taskStatus, item.completed && {color: '#00EE00'}]}>
          {item.completed ? 'Đã hoàn thành' : 'Chưa hoàn thành'}
        </Text>
      </View>
      <TouchableOpacity style={{width: 150, justifyContent: 'flex-end', marginLeft: 10}} onPress={() => navigation.navigate('Detail', { day: { id: item._id.toHexString(), name: item.title, date: item.day } })}>
        <Text style={{ color: '#2563eb', marginTop: 8, fontWeight: '600' }}>Xem chi tiết</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButtonContainer}
        >
          <Image
            source={require('../image/Heart.png')}
            style={styles.backButton}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.title}>Lịch sử công việc</Text>
      </View>

      <View style={styles.tabsContainer}>
        <LinearGradient
          colors={[activeTab === 'all' ? '#2563eb' : 'transparent', activeTab === 'all' ? '#0f172a' : 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.tabItem}
        >
           <TouchableOpacity style={{ width: '100%', justifyContent: 'center', alignItems: 'center'}} onPress={() => setActiveTab('all')}>
            <Text style={[styles.tabText, activeTab === 'all' && styles.tabTextActive]}>Tất cả</Text>
          </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          colors={[activeTab === 'completed' ? '#2563eb' : 'transparent', activeTab === 'completed' ? '#0f172a' : 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.tabItem}
        >
          <TouchableOpacity style={{ width: '100%', justifyContent: 'center', alignItems: 'center'}} onPress={() => setActiveTab('completed')}>
            <Text style={[styles.tabText, activeTab === 'completed' && styles.tabTextActive]}>Đã hoàn thành</Text>
          </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          colors={[activeTab === 'incomplete' ? '#2563eb' : 'transparent', activeTab === 'incomplete' ? '#0f172a' : 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.tabItem}
        >
          <TouchableOpacity style={{ width: '100%', justifyContent: 'center', alignItems: 'center'}} onPress={() => setActiveTab('incomplete')}>
            <Text style={[styles.tabText, activeTab === 'incomplete' && styles.tabTextActive]}>Chưa hoàn thành</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>

      <Text style={styles.label}>
        Danh sách công việc ({filteredTasks.length})
      </Text>
      <FlatList
        data={filteredTasks}
        renderItem={renderItem}
        keyExtractor={item => item._id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={filteredTasks.length === 0 ? styles.emptyBlock : undefined}
        ListEmptyComponent={<Text style={styles.emptyText}>Không có công việc nào trong lịch sử.</Text>}
      />
      <Text style={styles.description}>* Hãy theo dõi hằng ngày để biết được công việc của bạn</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    width: '100%',
    marginTop: 30,
  },
  taskItem: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 6,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#94a3b8',
  },
  taskDay: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 2,
    fontStyle: 'italic',
  },
  taskStatus: {
    fontSize: 14,
    color: '#dc2626',
    fontWeight: '500',
    fontStyle: 'italic',
  },
  emptyBlock: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#64748b',
    fontSize: 16,
    marginTop: 80,
  },
  backButtonContainer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  tabsContainer: {
    flexDirection: 'row',
    marginTop: 4,
    marginBottom: 12,
    backgroundColor: '#e2e8f0',
    borderRadius: 999,
    padding: 4,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0f172a',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  description: {
    fontSize: 18,
    color: 'red',
    marginBottom: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingTop: 16,
  },
});