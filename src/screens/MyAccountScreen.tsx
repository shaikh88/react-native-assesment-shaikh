import { useEffect } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootStackParamList';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectAccountError,
  selectAccountProfile,
  selectAccountStatus,
  selectCartCount,
} from '../store/selectors';
import { fetchAccount } from '../store/accountSlice';
import { MyAccountView } from './MyAccountView';

type MyAccountScreenProps = NativeStackScreenProps<RootStackParamList, 'MyAccount'>;

export function MyAccountScreen({ navigation }: MyAccountScreenProps) {
  const dispatch = useAppDispatch();
  const profile = useAppSelector(selectAccountProfile);
  const status = useAppSelector(selectAccountStatus);
  const error = useAppSelector(selectAccountError);
  const cartCount = useAppSelector(selectCartCount);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchAccount());
    }
  }, [dispatch, status]);

  return (
    <MyAccountView
      cartCount={cartCount}
      error={error}
      onBack={() => navigation.goBack()}
      onOpenCart={() => navigation.navigate('Cart')}
      onRetry={() => dispatch(fetchAccount())}
      profile={profile}
      status={status}
    />
  );
}
