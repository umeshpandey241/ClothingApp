import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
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
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <View>
      <Text style={s.label}>{label}</Text>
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
    </View>
  );
}

export default function NewPasswordScreen() {
  const navigation = useNavigation<Nav>();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const isValid = password.length >= 8 && password === confirm;

  const handleSubmit = () => {
    if (!isValid) {
      setError('Passwords do not match or are too short.');
      return;
    }
    navigation.navigate('SignIn');
  };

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

      <Text style={s.heading}>New Password</Text>
      <Text style={s.sub}>
        Your new password must be different from previously used passwords.
      </Text>

      <View style={s.form}>
        <PasswordInput
          label="Password"
          value={password}
          onChange={v => {
            setPassword(v);
            setError('');
          }}
        />
        <PasswordInput
          label="Confirm Password"
          value={confirm}
          onChange={v => {
            setConfirm(v);
            setError('');
          }}
        />

        {!!error && (
          <View style={s.errBox}>
            <Text style={s.errTxt}>{error}</Text>
          </View>
        )}

        <TouchableOpacity
          style={[s.cta, !isValid && s.ctaDis]}
          onPress={handleSubmit}
          disabled={!isValid}
          activeOpacity={0.85}
        >
          <Text style={s.ctaTxt}>Create New Password</Text>
        </TouchableOpacity>
      </View>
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
  form: { gap: Spacing.md },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
    marginBottom: 6,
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
});
