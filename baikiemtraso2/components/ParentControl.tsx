import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Alert,
  Platform,
} from 'react-native';
import LightControl from './LightControl';

export default function ParentControl() {
  // 1. Quản lý State của Đèn
  const [isOn, setIsOn] = useState<boolean>(false);
  const [brightness, setBrightness] = useState<number>(50); // Mặc định độ sáng là 50%

  // 2. Các hàm Callback xử lý nghiệp vụ
  
  // Bật / Tắt đèn
  const toggleLight = () => {
    setIsOn((prev) => !prev);
  };

  // Tăng độ sáng (+10)
  const increaseBrightness = () => {
    if (!isOn) {
      Alert.alert('Thông báo', 'Không thể điều chỉnh độ sáng khi đèn đang tắt!');
      return;
    }

    setBrightness((prev) => {
      if (prev >= 100) {
        Alert.alert('Thông báo', 'Độ sáng đã đạt mức tối đa (100%)!');
        return 100;
      }
      return prev + 10;
    });
  };

  // Giảm độ sáng (-10)
  const decreaseBrightness = () => {
    if (!isOn) {
      Alert.alert('Thông báo', 'Không thể điều chỉnh độ sáng khi đèn đang tắt!');
      return;
    }

    setBrightness((prev) => {
      if (prev <= 0) {
        Alert.alert('Thông báo', 'Độ sáng đã ở mức tối thiểu (0%)!');
        return 0;
      }
      return prev - 10;
    });
  };

  // Tính toán độ mờ (opacity) và bán kính phát sáng của vòng hào quang
  const bulbGlowOpacity = isOn ? (brightness / 100) : 0;

  // Hào quang lõi (Core Glow) và Hào quang lan tỏa (Ambient Glow) phình to ra theo độ sáng
  const coreGlowSize = isOn ? (80 + brightness * 0.9) : 80;
  const coreGlowRadius = coreGlowSize / 2;

  const ambientGlowSize = isOn ? (120 + brightness * 1.8) : 0;
  const ambientGlowRadius = ambientGlowSize / 2;
  const ambientGlowOpacity = isOn ? (brightness / 100) * 0.15 : 0;

  // 3. Warm Dimming: Chuyển màu thực tế từ Cam Ấm sang Vàng Rực và Trắng Sáng
  const getBulbColor = () => {
    if (!isOn || brightness === 0) return '#475569'; // Xám khi tắt hoặc 0%
    
    if (brightness < 50) {
      const ratio = brightness / 50;
      const r = Math.round(245 + (251 - 245) * ratio);
      const g = Math.round(158 + (191 - 158) * ratio);
      const b = Math.round(11 + (36 - 11) * ratio);
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      const ratio = (brightness - 50) / 50;
      const r = Math.round(251 + (255 - 251) * ratio);
      const g = Math.round(191 + (255 - 191) * ratio);
      const b = Math.round(36 + (255 - 36) * ratio);
      return `rgb(${r}, ${g}, ${b})`;
    }
  };
  const bulbColor = getBulbColor();

  // 4. Dynamic Glow cho toàn bộ khung Component Cha
  const cardBorderColor = isOn && brightness > 0
    ? `rgba(251, 191, 36, ${0.2 + (brightness / 100) * 0.5})`
    : 'rgba(51, 65, 85, 0.7)';

  const cardShadowColor = isOn && brightness > 0 ? '#FBBF24' : '#000000';
  const cardShadowRadius = isOn && brightness > 0 ? (brightness * 0.35) + 12 : 12;
  const cardShadowOpacity = isOn && brightness > 0 ? (brightness / 100) * 0.35 : 0.1;
  const cardElevation = isOn && brightness > 0 ? Math.floor(brightness / 10) + 4 : 2;
  
  const cardBackgroundColor = isOn && brightness > 0
    ? `rgba(45, 42, 60, ${0.65 + (brightness / 100) * 0.1})`
    : 'rgba(30, 41, 59, 0.6)';

  return (
    <View style={styles.container}>
      {/* ===== COMPONENT CHA ===== */}
      <View
        style={[
          styles.card,
          {
            borderColor: cardBorderColor,
            shadowColor: cardShadowColor,
            shadowRadius: cardShadowRadius,
            shadowOpacity: cardShadowOpacity,
            elevation: cardElevation,
            backgroundColor: cardBackgroundColor,
          },
        ]}
      >
        {/* Header Badge */}
        <Text style={styles.headerText}>===== COMPONENT CHA =====</Text>

        {/* Large Premium Percentage Indicator */}
        <Text style={[styles.percentageDisplay, { color: isOn ? '#FBBF24' : '#475569' }]}>
          {isOn ? `${brightness}%` : 'Tắt'}
        </Text>

        {/* Custom Visual Bulb Illustration matching the reference photo! */}
        <View style={styles.bulbSection}>
          {/* Ambient Glow (Hào quang lan tỏa rộng phía sau) */}
          {isOn && brightness > 0 && (
            <View
              style={[
                styles.ambientGlow,
                {
                  width: ambientGlowSize,
                  height: ambientGlowSize,
                  borderRadius: ambientGlowRadius,
                  opacity: ambientGlowOpacity,
                  backgroundColor: '#FBBF24',
                  shadowColor: '#F59E0B',
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.8,
                  shadowRadius: brightness * 0.8,
                },
              ]}
            />
          )}

          {/* Core Glow (Hào quang lõi phía sau) */}
          {isOn && brightness > 0 && (
            <View
              style={[
                styles.glowEffect,
                {
                  opacity: bulbGlowOpacity * 0.8,
                  width: coreGlowSize,
                  height: coreGlowSize,
                  borderRadius: coreGlowRadius,
                  backgroundColor: '#FBBF24',
                  shadowColor: '#FBBF24',
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.9,
                  shadowRadius: (brightness * 0.6) + 15,
                  elevation: Math.floor(brightness / 8) + 2,
                },
              ]}
            />
          )}

          {/* Custom Built Vector Bulb Shape */}
          <View style={styles.customBulbContainer}>
            {/* 1. Bulb Dome (Bầu tròn phía trên) */}
            <View
              style={[
                styles.bulbDome,
                {
                  backgroundColor: bulbColor,
                },
              ]}
            />
            
            {/* 2. Bulb Neck (Cổ thắt thon dần phía dưới) */}
            <View
              style={[
                styles.bulbNeck,
                {
                  backgroundColor: bulbColor,
                },
              ]}
            />
            
            {/* 3. Base Threads (Các đường ren đen của đui đèn) */}
            <View style={styles.baseContainer}>
              <View style={styles.baseThread1} />
              <View style={styles.baseThread2} />
              <View style={styles.baseThread3} />
            </View>
          </View>
        </View>

        {/* Status Tag Row */}
        <View style={styles.infoRow}>
          <View style={styles.infoTag}>
            <Text style={styles.tagLabel}>Đèn:</Text>
            <Text style={[styles.tagValue, { color: isOn ? '#10B981' : '#EF4444' }]}>
              {isOn ? 'BẬT' : 'TẮT'}
            </Text>
          </View>
          <View style={styles.verticalDivider} />
          <View style={styles.infoTag}>
            <Text style={styles.tagLabel}>Độ sáng:</Text>
            <Text style={[styles.tagValue, styles.brightnessText]}>
              {brightness}%
            </Text>
          </View>
        </View>
      </View>

      {/* ===== COMPONENT CON ===== */}
      <LightControl
        isOn={isOn}
        brightness={brightness}
        onToggle={toggleLight}
        onIncrease={increaseBrightness}
        onDecrease={decreaseBrightness}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'rgba(30, 41, 59, 0.6)', // Glassmorphism slate card tint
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
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  percentageDisplay: {
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  bulbSection: {
    height: 180,
    width: 180,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  glowEffect: {
    position: 'absolute',
    zIndex: -1,
  },
  ambientGlow: {
    position: 'absolute',
    zIndex: -2,
  },
  customBulbContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    width: 140,
    height: 180,
  },
  bulbDome: {
    width: 120,
    height: 120,
    borderRadius: 60,
    zIndex: 2,
  },
  bulbNeck: {
    width: 82,
    height: 60,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginTop: -50,
    zIndex: 1,
  },
  baseContainer: {
    alignItems: 'center',
    marginTop: -6,
    zIndex: 3,
  },
  baseThread1: {
    width: 58,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0A0E29', // Đồng bộ với màu nền tối của App.tsx để tạo vết cắt
    marginVertical: 2,
  },
  baseThread2: {
    width: 48,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0A0E29',
    marginVertical: 2,
  },
  baseThread3: {
    width: 32,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0A0E29',
    marginVertical: 2,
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
    marginTop: 6,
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
  brightnessText: {
    color: '#3B82F6', // Sleek blue highlight
  },
  verticalDivider: {
    width: 1,
    height: 14,
    backgroundColor: 'rgba(71, 85, 105, 0.5)',
    marginHorizontal: 16,
  },
});
