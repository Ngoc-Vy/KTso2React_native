import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface LightControlProps {
  isOn: boolean;
  brightness: number;
  onToggle: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function LightControl({
  isOn,
  brightness,
  onToggle,
  onIncrease,
  onDecrease,
}: LightControlProps) {
  return (
    <View style={styles.card}>
      {/* Area Badge Header */}
      <Text style={styles.headerText}>===== COMPONENT CON =====</Text>

      {/* Hàng hiển thị thông tin  */}
      <View style={styles.infoRow}>
        <View style={styles.infoTag}>
          <Text style={styles.tagLabel}>Nhận:</Text>
          <Text style={[styles.tagValue, { color: isOn ? '#10B981' : '#EF4444' }]}>
            {isOn ? 'BẬT' : 'TẮT'}
          </Text>
        </View>
        <View style={styles.verticalDivider} />
        <View style={styles.infoTag}>
          <Text style={styles.tagLabel}>Độ sáng:</Text>
          <Text style={[styles.tagValue, { color: isOn ? '#FBBF24' : '#64748B' }]}>
            {brightness}%
          </Text>
        </View>
      </View>

      {/* Điều khiển thông minh */}
      <View style={styles.controlRow}>
        {/* Nút giảm (-) */}
        <TouchableOpacity
          style={[
            styles.roundBtn,
            styles.adjustBtn,
            !isOn && styles.disabledBtn,
          ]}
          onPress={onDecrease}
          disabled={!isOn}
          activeOpacity={0.7}
        >
          <Ionicons
            name="remove"
            size={24}
            color={isOn ? '#F8FAFC' : '#475569'}
          />
        </TouchableOpacity>

        {/* Nút chuyển đổi nguồn trung tâm*/}
        <TouchableOpacity
          style={[
            styles.powerBtn,
            isOn ? styles.powerBtnOn : styles.powerBtnOff,
          ]}
          onPress={onToggle}
          activeOpacity={0.85}
        >
          <Ionicons
            name="power"
            size={30}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        {/* Nút tăng (+) */}
        <TouchableOpacity
          style={[
            styles.roundBtn,
            styles.adjustBtn,
            !isOn && styles.disabledBtn,
          ]}
          onPress={onIncrease}
          disabled={!isOn}
          activeOpacity={0.7}
        >
          <Ionicons
            name="add"
            size={24}
            color={isOn ? '#F8FAFC' : '#475569'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(30, 41, 59, 0.6)', // Glassmorphism-style slate tint
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: 'rgba(51, 65, 85, 0.7)',
    paddingVertical: 20,
    paddingHorizontal: 24,
    marginVertical: 10,
    width: '100%',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  headerText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#475569',
    letterSpacing: 2,
    marginBottom: 14,
    textTransform: 'uppercase',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(51, 65, 85, 0.4)',
    marginBottom: 20,
  },
  infoTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tagLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  tagValue: {
    fontSize: 13,
    fontWeight: '800',
  },
  verticalDivider: {
    width: 1,
    height: 14,
    backgroundColor: 'rgba(71, 85, 105, 0.5)',
    marginHorizontal: 16,
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
  },
  roundBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  adjustBtn: {
    backgroundColor: '#334155',
    borderWidth: 1,
    borderColor: '#475569',
  },
  disabledBtn: {
    backgroundColor: '#1E293B',
    borderColor: 'transparent',
    opacity: 0.3,
  },
  powerBtn: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  powerBtnOn: {
    backgroundColor: '#10B981', // Emerald green
    shadowColor: '#10B981',
  },
  powerBtnOff: {
    backgroundColor: '#EF4444', // Crimson red
    shadowColor: '#EF4444',
  },
});
