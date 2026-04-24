import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  // Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import type { CheckoutNavProp } from '../../types/types';
import { useCheckout } from '../../context/CheckOutContext';
// import { DEMO_CARDS, formatCardNumber } from '../../data/mockData';

const PRIMARY = '#3D2010';
const BORDER = '#E8E0D8';
const GREY = '#888';

interface Props {
  navigation: CheckoutNavProp<'AddCard'>;
}

interface CardForm {
  holderName: string;
  number: string;
  expiry: string;
  cvv: string;
  saveCard: boolean;
}

interface Errors {
  holderName?: string;
  number?: string;
  expiry?: string;
  cvv?: string;
}

function validate(form: CardForm): Errors {
  const errors: Errors = {};
  const digits = form.number.replace(/\D/g, '');
  const expiryRe = /^(0[1-9]|1[0-2])\/\d{2}$/;

  if (!form.holderName.trim())
    errors.holderName = 'Card holder name is required';
  if (digits.length < 16) errors.number = 'Enter a valid 16-digit card number';
  if (!expiryRe.test(form.expiry)) errors.expiry = 'Enter expiry as MM/YY';
  if (form.cvv.length < 3) errors.cvv = 'CVV must be 3 digits';
  return errors;
}

function maskDisplay(raw: string) {
  const digits = raw.replace(/\D/g, '');
  const padded = digits.padEnd(16, '•');
  return [
    padded.slice(0, 4),
    padded.slice(4, 8),
    padded.slice(8, 12),
    padded.slice(12, 16),
  ].join(' ');
}

export default function AddCardScreen({ navigation }: Props) {
  const { setSavedCardId } = useCheckout();

  const [form, setForm] = useState<CardForm>({
    holderName: '',
    number: '',
    expiry: '',
    cvv: '',
    saveCard: true,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [showCvv, setShowCvv] = useState(false);

  const update = (field: keyof CardForm, value: string | boolean) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handleNumberChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
    update('number', formatted);
  };

  const handleExpiryChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 4);
    const formatted =
      digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
    update('expiry', formatted);
  };

  const handleAddCard = () => {
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const newCard = {
      id: `card-${Date.now()}`,
      holderName: form.holderName,
      number: form.number.replace(/\s/g, ''),
      expiry: form.expiry,
      cvv: form.cvv,
      network: 'visa' as const,
    };

    if (form.saveCard) {
      setSavedCardId(newCard.id);
    }

    navigation.navigate('PaymentSuccess');
  };

  // Card display values
  const displayNumber = maskDisplay(form.number.replace(/\s/g, ''));
  const displayName = form.holderName || 'Card holder name';
  const displayExpiry = form.expiry || '00/00';

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Card</Text>
          <View style={{ width: 36 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Card Preview */}
          <View style={styles.cardPreview}>
            {/* Card background circles */}
            <View style={styles.cardCircle1} />
            <View style={styles.cardCircle2} />

            {/* Visa logo */}
            <View style={styles.cardTop}>
              <View />
              <Text style={styles.visaText}>VISA</Text>
            </View>

            {/* Card number */}
            <Text style={styles.cardNumber}>{displayNumber}</Text>

            {/* Card bottom */}
            <View style={styles.cardBottom}>
              <View>
                <Text style={styles.cardFieldLabel}>Card holder name</Text>
                <Text style={styles.cardFieldValue}>{displayName}</Text>
              </View>
              <View style={styles.cardExpirySection}>
                <View>
                  <Text style={styles.cardFieldLabel}>Expiry date</Text>
                  <Text style={styles.cardFieldValue}>{displayExpiry}</Text>
                </View>
                <View style={styles.chipIcon}>
                  <View style={styles.chipInner} />
                </View>
              </View>
            </View>
          </View>

          {/* Form */}
          <View style={styles.formCard}>
            <InputField
              label="Card Holder Name"
              placeholder="Esther Howard"
              value={form.holderName}
              onChangeText={t => update('holderName', t)}
              error={errors.holderName}
              autoCapitalize="words"
            />
            <InputField
              label="Card Number"
              placeholder="4716 9627 1635 8047"
              value={form.number}
              onChangeText={handleNumberChange}
              error={errors.number}
              keyboardType="numeric"
              maxLength={19}
            />
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <InputField
                  label="Expiry Date"
                  placeholder="02/30"
                  value={form.expiry}
                  onChangeText={handleExpiryChange}
                  error={errors.expiry}
                  keyboardType="numeric"
                  maxLength={5}
                />
              </View>
              <View style={{ flex: 1 }}>
                <InputField
                  label="CVV"
                  placeholder="000"
                  value={form.cvv}
                  onChangeText={t =>
                    update('cvv', t.replace(/\D/g, '').slice(0, 3))
                  }
                  error={errors.cvv}
                  keyboardType="numeric"
                  secureTextEntry={!showCvv}
                  maxLength={3}
                  rightIcon={
                    <TouchableOpacity onPress={() => setShowCvv(v => !v)}>
                      <Text style={{ fontSize: 14, color: GREY }}>
                        {showCvv ? '🙈' : '👁'}
                      </Text>
                    </TouchableOpacity>
                  }
                />
              </View>
            </View>

            {/* Save card checkbox */}
            <TouchableOpacity
              style={styles.saveRow}
              onPress={() => update('saveCard', !form.saveCard)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.checkbox,
                  form.saveCard && styles.checkboxChecked,
                ]}
              >
                {form.saveCard && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.saveLabel}>Save Card</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Add Card CTA */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.cta}
            activeOpacity={0.85}
            onPress={handleAddCard}
          >
            <Text style={styles.ctaText}>Add Card</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

interface InputFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (t: string) => void;
  error?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address';
  secureTextEntry?: boolean;
  maxLength?: number;
  autoCapitalize?: 'none' | 'words' | 'sentences';
  rightIcon?: React.ReactNode;
}

function InputField({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  keyboardType = 'default',
  secureTextEntry,
  maxLength,
  autoCapitalize,
  rightIcon,
}: InputFieldProps) {
  return (
    <View style={inputStyles.wrapper}>
      <Text style={inputStyles.label}>{label}</Text>
      <View
        style={[inputStyles.inputBox, !!error && inputStyles.inputBoxError]}
      >
        <TextInput
          style={inputStyles.input}
          placeholder={placeholder}
          placeholderTextColor="#C0B0A0"
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          maxLength={maxLength}
          autoCapitalize={autoCapitalize}
        />
        {rightIcon && <View style={inputStyles.rightIcon}>{rightIcon}</View>}
      </View>
      {!!error && <Text style={inputStyles.errorText}>{error}</Text>}
    </View>
  );
}

const inputStyles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { fontSize: 12, fontWeight: '600', color: '#888', marginBottom: 6 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E8E0D8',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FAFAFA',
    height: 48,
  },
  inputBoxError: { borderColor: '#E05252' },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
    padding: 0,
  },
  rightIcon: { marginLeft: 8 },
  errorText: { fontSize: 11, color: '#E05252', marginTop: 4 },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F3EF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#1A1A1A' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  scroll: { padding: 16 },
  // Card preview
  cardPreview: {
    backgroundColor: '#8B6845',
    borderRadius: 20,
    padding: 22,
    height: 190,
    marginBottom: 20,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  cardCircle1: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  cardCircle2: {
    position: 'absolute',
    bottom: -30,
    right: 40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  visaText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  cardNumber: {
    color: '#fff',
    fontSize: 17,
    letterSpacing: 3,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    marginVertical: 8,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardFieldLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    marginBottom: 2,
  },
  cardFieldValue: { color: '#fff', fontSize: 13, fontWeight: '600' },
  cardExpirySection: { flexDirection: 'row', alignItems: 'flex-end', gap: 12 },
  chipIcon: {
    width: 36,
    height: 26,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipInner: {
    width: 20,
    height: 14,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  // Form
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  row: { flexDirection: 'row', gap: 12 },
  saveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#D0C8C0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: PRIMARY,
    borderColor: PRIMARY,
  },
  checkmark: { color: '#fff', fontSize: 12, fontWeight: '800' },
  saveLabel: { fontSize: 13, fontWeight: '600', color: '#1A1A1A' },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 32,
    paddingTop: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },
  cta: {
    backgroundColor: PRIMARY,
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
