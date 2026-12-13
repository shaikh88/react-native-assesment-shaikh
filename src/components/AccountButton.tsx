import { Image, Pressable, StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

type AccountButtonProps = {
  avatarUrl: string | null;
  disabled?: boolean;
  onPress?: () => void;
};

export function AccountButton({
  avatarUrl,
  disabled = false,
  onPress,
}: AccountButtonProps) {
  return (
    <Pressable
      accessibilityLabel="My account"
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={styles.button}
    >
      {avatarUrl ? (
        <Image
          accessible={false}
          source={{ uri: avatarUrl }}
          style={styles.avatar}
          testID="account-avatar-image"
        />
      ) : (
        <Svg height={28} viewBox="0 0 24 24" width={28}>
          <Circle
            cx={12}
            cy={12}
            fill="none"
            r={10}
            stroke="#222222"
            strokeWidth={1.6}
          />
          <Circle cx={12} cy={8.5} fill="#222222" r={3} />
          <Path
            d="M5.5 19c.7-3.1 3-5 6.5-5s5.8 1.9 6.5 5"
            fill="none"
            stroke="#222222"
            strokeLinecap="round"
            strokeWidth={1.6}
          />
        </Svg>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  avatar: {
    borderRadius: 16,
    height: 32,
    width: 32,
  },
});
