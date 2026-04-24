import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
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
        placeholder="Min 8 characters"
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

export default function SignUpScreen() {
  const navigation = useNavigation<Nav>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  const canSubmit =
    !!name.trim() && !!email.trim() && password.length >= 8 && agreed;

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
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={20}
            color={Colors.textPrimary}
          />
        </TouchableOpacity>
        <Text style={s.heading}>Create Account</Text>
        <Text style={s.sub}>
          Fill your information below or register with your social account.
        </Text>
        <View style={s.form}>
          <View>
            <Text style={s.label}>Name</Text>
            <TextInput
              style={s.input}
              value={name}
              onChangeText={setName}
              placeholder="John Doe"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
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
          </View>
          <TouchableOpacity
            style={s.checkRow}
            onPress={() => setAgreed(v => !v)}
          >
            <View style={[s.checkbox, agreed && s.checkboxOn]}>
              {agreed && (
                <MaterialCommunityIcons
                  name="check"
                  size={12}
                  color={Colors.white}
                />
              )}
            </View>
            <Text style={s.checkLbl}>
              Agree with{' '}
              <Text
                style={{
                  color: Colors.primary,
                  fontWeight: FontWeight.semibold,
                }}
              >
                Terms & Condition
              </Text>
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[s.cta, !canSubmit && s.ctaDis]}
            onPress={() =>
              canSubmit &&
              navigation.navigate('Verify', {
                next: 'Main',
                email: email.trim(),
              })
            }
            disabled={!canSubmit}
            activeOpacity={0.85}
          >
            <Text style={s.ctaTxt}>Sign Up</Text>
          </TouchableOpacity>
        </View>
        <View style={s.divider}>
          <View style={s.divLine} />
          <Text style={s.divTxt}>Or sign up with</Text>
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
          <Text style={s.footerTxt}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text style={s.footerLink}>Sign In</Text>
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
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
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
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  checkLbl: { fontSize: FontSize.xs, color: Colors.textSecondary, flex: 1 },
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
