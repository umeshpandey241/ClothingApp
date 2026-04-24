import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../../context/AuthContext';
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

function PasswordInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <View style={s.pwWrap}>
      <TextInput
        style={s.pwInput}
        value={value}
        onChangeText={onChange}
        placeholder="••••••••••••••••"
        placeholderTextColor={Colors.textMuted}
        secureTextEntry={!visible}
        autoCapitalize="none"
      />
      <TouchableOpacity onPress={() => setVisible(v => !v)} style={s.eyeBtn}>
        <MaterialCommunityIcons
          name={visible ? 'eye-outline' : 'eye-off-outline'}
          size={18}
          color={Colors.textMuted}
        />
      </TouchableOpacity>
    </View>
  );
}

export default function SignInScreen() {
  const navigation = useNavigation<Nav>();
  const { signIn, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = async () => {
    setError('');
    const result = await signIn(email, password);

    if (!result.success) {
      setError(result.error ?? 'Sign in failed');
      return;
    }

    setEmail('');
    setPassword('');


  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: Colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={s.page}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={s.heading}>Sign In</Text>
        <Text style={s.sub}>Hi! Welcome back, you've been missed</Text>
        <View style={s.hint}>
          <Text style={s.hintTxt}>Demo: demo@fashion.com / demo1234</Text>
        </View>
        <View style={s.form}>
          <View>
            <Text style={s.label}>Email</Text>
            <TextInput
              style={s.input}
              value={email}
              onChangeText={setEmail}
              placeholder="example@gmail.com"
              placeholderTextColor={Colors.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          <View>
            <Text style={s.label}>Password</Text>
            <PasswordInput value={password} onChange={setPassword} />
            <TouchableOpacity
              style={{ alignSelf: 'flex-end', marginTop: 6 }}
              onPress={() =>
                navigation.navigate('Verify', {
                  next: 'NewPassword',
                  email: email.trim() || 'your email',
                })
              }
            >
              <Text style={s.forgot}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>
          {!!error && (
            <View style={s.errBox}>
              <Text style={s.errTxt}>{error}</Text>
            </View>
          )}
          <TouchableOpacity
            style={[s.cta, (!email || !password || isLoading) && s.ctaDis]}
            onPress={handleSignIn}
            disabled={!email || !password || isLoading}
            activeOpacity={0.85}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              <Text style={s.ctaTxt}>Sign In</Text>
            )}
          </TouchableOpacity>
        </View>
        <View style={s.divider}>
          <View style={s.divLine} />
          <Text style={s.divTxt}>Or sign in with</Text>
          <View style={s.divLine} />
        </View>
        <View style={s.social}>
          {[
            { n: 'apple', c: '#000' },
            { n: 'google', c: '#EA4335' },
            { n: 'facebook', c: '#1877F2' },
          ].map(i => (
            <TouchableOpacity key={i.n} style={s.socialBtn}>
              <MaterialCommunityIcons name={i.n as any} size={22} color={i.c} />
            </TouchableOpacity>
          ))}
        </View>
        <View style={s.footer}>
          <Text style={s.footerTxt}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={s.footerLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  page: {
    flexGrow: 1,
    padding: APP_PADDING,
    paddingTop: 60,
    paddingBottom: Spacing.xl,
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
    marginBottom: Spacing.lg,
  },
  hintTxt: {
    fontSize: FontSize.xs,
    color: Colors.primaryLight,
    fontWeight: FontWeight.medium,
  },
  form: { gap: Spacing.md, marginBottom: Spacing.lg },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  pwWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    backgroundColor: Colors.white,
  },
  pwInput: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  eyeBtn: { paddingHorizontal: 12 },
  forgot: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
  errBox: {
    backgroundColor: '#FFF0EE',
    borderWidth: 1,
    borderColor: 'rgba(232,93,74,0.3)',
    borderRadius: Radius.md,
    padding: Spacing.sm,
  },
  errTxt: {
    fontSize: FontSize.xs,
    color: Colors.danger,
    fontWeight: FontWeight.medium,
  },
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
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  divLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  divTxt: { fontSize: FontSize.xs, color: Colors.textMuted },
  social: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  socialBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: Spacing.lg,
  },
  footerTxt: { fontSize: FontSize.xs, color: Colors.textMuted },
  footerLink: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
});
