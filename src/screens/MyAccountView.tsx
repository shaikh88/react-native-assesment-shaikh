import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { AccountProfile, AccountStatus } from '../constants/accountProfile';
import { BackButton } from '../components/BackButton';
import { StoreHeader } from '../components/StoreHeader';

type MyAccountViewProps = {
  cartCount: number;
  error: string | null;
  onBack: () => void;
  onOpenCart: () => void;
  onRetry: () => void;
  profile: AccountProfile | null;
  status: AccountStatus;
};

export function MyAccountView({
  cartCount,
  error,
  onBack,
  onOpenCart,
  onRetry,
  profile,
  status,
}: MyAccountViewProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.page}>
          <StoreHeader
            accountAvatarUrl={profile?.imageUrl ?? null}
            cartCount={cartCount}
            isAccountActive
            onOpenCart={onOpenCart}
          />
          <View style={styles.content}>
            <BackButton
              accessibilityLabel="Back to previous screen"
              label="Back"
              onPress={onBack}
            />
            <Text accessibilityRole="header" style={styles.heading}>
              MY ACCOUNT
            </Text>
            {status === 'failed' ? (
              <View style={styles.message}>
                <Text accessibilityRole="alert" style={styles.messageText}>
                  {error ?? 'Unable to load account details.'}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={onRetry}
                  style={styles.retryButton}
                >
                  <Text style={styles.retryLabel}>TRY AGAIN</Text>
                </Pressable>
              </View>
            ) : status === 'succeeded' && profile ? (
              <View style={styles.profile}>
                <Image
                  accessibilityLabel={`${profile.name} profile photo`}
                  accessible
                  source={{ uri: profile.imageUrl }}
                  style={styles.avatar}
                />
                <Text accessibilityRole="header" style={styles.name}>
                  {profile.name}
                </Text>
                <View style={styles.details}>
                  <ProfileDetail label="Status" value={profile.status} />
                  <ProfileDetail label="Species" value={profile.species} />
                  <ProfileDetail label="Gender" value={profile.gender} />
                  <ProfileDetail label="Origin" value={profile.origin} />
                  <ProfileDetail label="Location" value={profile.location} />
                </View>
              </View>
            ) : (
              <View accessibilityRole="progressbar" style={styles.message}>
                <ActivityIndicator color="#444444" />
                <Text style={styles.messageText}>Loading account...</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type ProfileDetailProps = {
  label: string;
  value: string;
};

function ProfileDetail({ label, value }: ProfileDetailProps) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  page: {
    alignSelf: 'center',
    maxWidth: 480,
    paddingBottom: 24,
    width: '100%',
  },
  content: {
    paddingHorizontal: 20,
  },
  heading: {
    color: '#555555',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 20,
    marginTop: 4,
  },
  message: {
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 24,
    paddingVertical: 36,
  },
  messageText: {
    color: '#777777',
    fontSize: 14,
    textAlign: 'center',
  },
  retryButton: {
    justifyContent: 'center',
    minHeight: 40,
    paddingHorizontal: 16,
  },
  retryLabel: {
    color: '#333333',
    fontSize: 12,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  profile: {
    alignItems: 'center',
    paddingTop: 8,
  },
  avatar: {
    backgroundColor: '#eeeeee',
    borderRadius: 72,
    height: 144,
    width: 144,
  },
  name: {
    color: '#333333',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 16,
  },
  details: {
    alignSelf: 'stretch',
    borderTopColor: '#eeeeee',
    borderTopWidth: 1,
    marginTop: 20,
  },
  detailRow: {
    borderBottomColor: '#eeeeee',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  detailLabel: {
    color: '#777777',
    fontSize: 14,
    fontWeight: '600',
  },
  detailValue: {
    color: '#444444',
    flexShrink: 1,
    fontSize: 14,
    marginLeft: 16,
    textAlign: 'right',
  },
});
