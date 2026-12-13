import { StyleSheet, Text } from 'react-native';

export function StoreLogo() {
  return (
    <Text accessibilityRole="header" style={styles.logo}>
      LOGO
    </Text>
  );
}

const styles = StyleSheet.create({
  logo: {
    alignSelf: 'center',
    color: '#050505',
    fontSize: 61,
    fontWeight: '900',
    letterSpacing: -3,
    lineHeight: 76,
    marginBottom: 22,
    marginTop: 10,
  },
});
