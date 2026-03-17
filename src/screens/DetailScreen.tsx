/**
 * Màn hình chi tiết công việc theo ngày
 */

import { useRealm, useQuery } from '@realm/react';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/types';
import {
  Image,
  Modal,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Realm from 'realm';
import { WorkTask } from '../realm';
import { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;

export default function DetailScreen() {
  const route = useRoute<DetailScreenRouteProp>();
  const { day } = route.params;
  const navigation = useNavigation();
  const realm = useRealm();

  const tasks = useQuery(WorkTask, (collection) =>
    collection.filtered('day == $0', day.date).sorted('_id')
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [inputTitle, setInputTitle] = useState('');
  const [editingTask, setEditingTask] = useState<WorkTask | null>(null);

  const openAddModal = () => {
    setEditingTask(null);
    setInputTitle('');
    setModalVisible(true);
  };

  const openEditModal = (task: WorkTask) => {
    setEditingTask(task);
    setInputTitle(task.title);
    setModalVisible(true);
  };

  const addTask = () => {
    const title = inputTitle.trim();
    if (!title) return;
    if (editingTask) {
      realm.write(() => {
        editingTask.title = title;
      });
    } else {
      realm.write(() => {
        realm.create(WorkTask, {
          _id: new Realm.BSON.ObjectId(),
          day: day.date,
          title,
          completed: false,
        });
      });
    }
    setInputTitle('');
    setEditingTask(null);
    setModalVisible(false);
  };

  const deleteTask = (task: WorkTask) => {
    realm.write(() => {
      realm.delete(task);
    });
  };

  const toggleCompleted = (task: WorkTask) => {
    realm.write(() => {
      task.completed = !task.completed;
    });
  };

  const completedCount = tasks.filter((t) => t.completed).length;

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
        <Text style={styles.title}>Chi tiết công việc</Text>
      </View>
      <Text style={styles.label}>
        Danh sách công việc ({completedCount}/{tasks.length})
      </Text>
      <Text style={styles.description}>"Hãy tạo công việc vào đầu ngày của bạn và cuối ngày cập nhật trạng thái của công việc"</Text>

      {tasks && tasks.length > 0 ? (
        <View style={styles.list}>
        {tasks.map((task) => (
          <View key={task._id.toHexString()} style={styles.taskRow}>
            <TouchableOpacity
              style={styles.taskContent}
              onPress={() => toggleCompleted(task)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.checkbox,
                  task.completed && styles.checkboxChecked,
                ]}
              >
                {task.completed && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text
                style={[
                  styles.taskTitle,
                  task.completed && styles.taskTitleCompleted,
                ]}
                numberOfLines={2}
              >
                {task.title}
              </Text>
            </TouchableOpacity>
            <View style={styles.taskActions}>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => openEditModal(task)}
              >
                <Text style={styles.actionBtnText}>Sửa</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, styles.actionBtnDelete]}
                onPress={() => deleteTask(task)}
              >
                <Text style={styles.actionBtnDeleteText}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
      ) : (
        <View style={styles.emptyBlock}>
          <Text style={styles.emptyText}>Không có công việc nào</Text>
        </View>
      )}

      <LinearGradient
        colors={['#2563eb', '#0f172a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.addButton}
      >
        <TouchableOpacity
          onPress={openAddModal}
          activeOpacity={0.8}
          style={{ width: '100%', height: 45, justifyContent: 'center', alignItems: 'center' }}
        >
          <Text style={styles.addButtonText}>+ Thêm công việc mới</Text>
        </TouchableOpacity>
      </LinearGradient>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => {
          setModalVisible(false);
          setEditingTask(null);
        }}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
                  onPress={() => {
            setModalVisible(false);
            setEditingTask(null);
          }}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
            style={styles.modalContent}
          >
            <Text style={styles.modalTitle}>
              {editingTask ? 'Sửa công việc' : 'Thêm công việc mới'}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập tên công việc..."
              placeholderTextColor="#94a3b8"
              value={inputTitle}
              onChangeText={setInputTitle}
              autoFocus
              numberOfLines={4}
              multiline
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.modalBtnCancel]}
                onPress={() => {
                  setInputTitle('');
                  setEditingTask(null);
                  setModalVisible(false);
                }}
              >
                <Text style={styles.modalBtnCancelText}>Hủy</Text>
              </TouchableOpacity>
             <LinearGradient
              colors={['#2563eb', '#0f172a']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.modalBtn}
             >
             <TouchableOpacity
                onPress={addTask}
                style={{ width: '100%',height: 40, justifyContent: 'center', alignItems: 'center'}}
              >
                <Text style={styles.modalBtnSaveText}>Lưu</Text>
              </TouchableOpacity>
             </LinearGradient>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    width: '100%',
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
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
  list: {
    flex: 1,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  taskContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  taskActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#e2e8f0',
  },
  actionBtnDelete: {
    backgroundColor: '#fee2e2',
  },
  actionBtnText: {
    fontSize: 14,
    color: '#2563eb',
    fontWeight: '600',
  },
  actionBtnDeleteText: {
    fontSize: 14,
    color: '#dc2626',
    fontWeight: '600',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#94a3b8',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  taskTitle: {
    flex: 1,
    marginRight: 8,
    fontSize: 16,
    color: '#0f172a',
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#94a3b8',
  },
  addButton: {
    height: 45,
    borderRadius: 100,
    alignItems: 'center',
    marginTop: 16,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0f172a',
    height: 100,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },
  modalBtn: {
    flex: 1,
    borderRadius: 100,
    alignItems: 'center',
    height: 40,
    justifyContent: 'center',
  },
  modalBtnCancel: {
    backgroundColor: '#CCCCCC',
    maxHeight: 40,
  },
  modalBtnSave: {
    backgroundColor: '#2563eb',
    maxHeight: 40,
  },
  modalBtnCancelText: {
    color: 'black',
    fontWeight: '600',
  },
  modalBtnSaveText: {
    color: '#fff',
    fontWeight: '600',
  },
  description: {
    fontSize: 18,
    color: '#00c300',
    fontStyle: 'italic',
    textAlign: 'center',
    fontWeight: '600',
  },
  emptyBlock: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: 'black',
    fontSize: 18,
  },
});
