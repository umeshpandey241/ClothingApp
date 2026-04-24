import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
} from '../../theme/theme';
import PageHeader from '../../components/PageHeader';

export default function PasswordManagerScreen() {
  const navigation = useNavigation<any>();

  const [current, setCurrent] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirm, setConfirm] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const canSubmit =
    current.length > 0 && newPass.length > 0 && confirm.length > 0;

  const handleChange = () => {
    if (newPass !== confirm) {
      Alert.alert('Error', 'New passwords do not match.');
      return;
    }
    Alert.alert('Success', 'Password changed successfully.');
    navigation.goBack();
  };

  return (
    <View style={s.page}>
      <PageHeader title="Password Manager" />

      <View style={s.body}>
        {/* Current Password */}
        <Text style={s.label}>Current Password</Text>
        <View style={s.inputRow}>
          <TextInput
            style={s.input}
            value={current}
            onChangeText={setCurrent}
            placeholder="****************"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!showCurrent}
            autoCapitalize="none"
          />
          <TouchableOpacity
            onPress={() => setShowCurrent(v => !v)}
            style={s.eyeBtn}
          >
            <Text style={s.eyeIcon}>{showCurrent ? '👁' : '🚫'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={s.forgotRow}>
          <Text style={s.forgotTxt}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* New Password */}
        <Text style={s.label}>New Password</Text>
        <View style={s.inputRow}>
          <TextInput
            style={s.input}
            value={newPass}
            onChangeText={setNewPass}
            placeholder="****************"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!showNew}
            autoCapitalize="none"
          />
          <TouchableOpacity
            onPress={() => setShowNew(v => !v)}
            style={s.eyeBtn}
          >
            <Text style={s.eyeIcon}>{showNew ? '👁' : '🚫'}</Text>
          </TouchableOpacity>
        </View>

        {/* Confirm New Password */}
        <Text style={s.label}>Confirm New Password</Text>
        <View style={s.inputRow}>
          <TextInput
            style={s.input}
            value={confirm}
            onChangeText={setConfirm}
            placeholder="****************"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!showConfirm}
            autoCapitalize="none"
          />
          <TouchableOpacity
            onPress={() => setShowConfirm(v => !v)}
            style={s.eyeBtn}
          >
            <Text style={s.eyeIcon}>{showConfirm ? '👁' : '🚫'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer */}
      <View style={s.footer}>
        <TouchableOpacity
          style={[s.submitBtn, !canSubmit && s.submitBtnDis]}
          onPress={handleChange}
          disabled={!canSubmit}
          activeOpacity={0.85}
        >
          <Text style={s.submitTxt}>Change Password</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },

  body: {
    flex: 1,
    paddingHorizontal: APP_PADDING,
    paddingTop: Spacing.lg,
  },

  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    height: 52,
  },

  input: {
    flex: 1,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
    letterSpacing: 2,
  },

  eyeBtn: {
    padding: 4,
  },

  eyeIcon: {
    fontSize: 18,
    opacity: 0.5,
  },

  forgotRow: {
    alignSelf: 'flex-end',
    marginTop: Spacing.sm,
  },

  forgotTxt: {
    fontSize: FontSize.sm,
    color: Colors.primary,
    fontWeight: FontWeight.semibold,
    textDecorationLine: 'underline',
  },

  footer: {
    padding: APP_PADDING,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },

  submitBtn: {
    paddingVertical: 16,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    ...Shadow.button,
  },

  submitBtnDis: { opacity: 0.45 },

  submitTxt: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },
});
