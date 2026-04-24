import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation';
import {
  Colors,
  FontFamily,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
} from '../../theme/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;
// type Route = { params: { next: string; email?: string } };

const DEMO_OTP = '2840';

export default function VerifyScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<any>();
  const { next = 'NewPassword', email = 'your email' } = route.params ?? {};

  const [digits, setDigits] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const refs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  const handleChange = (val: string, i: number) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const next2 = [...digits];
    next2[i] = digit;
    setDigits(next2);
    setError('');
    if (digit && i < 3) refs[i + 1].current?.focus();
  };

  const handleKeyPress = (key: string, i: number) => {
    if (key === 'Backspace' && !digits[i] && i > 0)
      refs[i - 1].current?.focus();
  };

  const handleVerify = () => {
    if (digits.join('') === DEMO_OTP) {
      navigation.navigate(next as any);
    } else {
      setError(`Invalid code. Demo OTP is ${DEMO_OTP}`);
    }
  };

  const isComplete = digits.every(d => d !== '');

  return (
    <ScrollView
      contentContainerStyle={s.page}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
        <MaterialCommunityIcons
          name="arrow-left"
          size={20}
          color={Colors.textPrimary}
        />
      </TouchableOpacity>

      <Text style={s.heading}>Verify Code</Text>
      <Text style={s.sub}>
        Please enter the code we just sent to{'\n'}
        <Text
          style={{ fontWeight: FontWeight.bold, color: Colors.textPrimary }}
        >
          {email}
        </Text>
      </Text>

      <View style={s.hint}>
        <Text style={s.hintTxt}>Demo OTP: {DEMO_OTP}</Text>
      </View>


      <View style={s.otpRow}>
        {digits.map((d, i) => (
          <TextInput
            key={i}
            ref={refs[i]}
            style={[s.otpBox, d && s.otpBoxFilled]}
            value={d}
            onChangeText={v => handleChange(v, i)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
            keyboardType="number-pad"
            maxLength={1}
            textAlign="center"
            selectTextOnFocus
          />
        ))}
      </View>

      {!!error && (
        <View style={s.errBox}>
          <Text style={s.errTxt}>{error}</Text>
        </View>
      )}

      <TouchableOpacity
        style={s.resend}
        onPress={() => setDigits(['', '', '', ''])}
      >
        <Text style={s.resendTxt}>
          Didn't receive OTP?{' '}
          <Text
            style={{ color: Colors.primary, fontWeight: FontWeight.semibold }}
          >
            Resend code
          </Text>
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[s.cta, !isComplete && s.ctaDis]}
        onPress={handleVerify}
        disabled={!isComplete}
        activeOpacity={0.85}
      >
        <Text style={s.ctaTxt}>Verify</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: {
    flexGrow: 1,
    padding: APP_PADDING,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
    backgroundColor: Colors.bg,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
    ...Shadow.card,
  },
  heading: {
    fontFamily: FontFamily.display,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  sub: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  hint: {
    backgroundColor: 'rgba(201,168,130,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(201,168,130,0.35)',
    borderRadius: Radius.md,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
    alignItems: 'center',
  },
  hintTxt: {
    fontSize: FontSize.xs,
    color: Colors.primaryLight,
    fontWeight: FontWeight.medium,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
    marginVertical: Spacing.xl,
  },
  otpBox: {
    width: 60,
    height: 66,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    backgroundColor: Colors.white,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  otpBoxFilled: { borderColor: Colors.primary },
  errBox: {
    backgroundColor: '#FFF0EE',
    borderWidth: 1,
    borderColor: 'rgba(232,93,74,0.3)',
    borderRadius: Radius.md,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
  },
  errTxt: {
    fontSize: FontSize.xs,
    color: Colors.danger,
    fontWeight: FontWeight.medium,
  },
  resend: { alignItems: 'center', marginBottom: Spacing.xl },
  resendTxt: { fontSize: FontSize.xs, color: Colors.textMuted },
  cta: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingVertical: 17,
    alignItems: 'center',
    ...Shadow.button,
  },
  ctaDis: { opacity: 0.5 },
  ctaTxt: {
    color: Colors.white,
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
  },
});
