import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Easing, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppPreferences, useThemedStyles } from '@/context/app-preferences';
import type { AppColors } from '@/constants/app-theme';
import { authenticatedApi } from '@/services/authenticated-api';
import { clp } from '@/components/payment-modal';

// Recarga SIMULADA del saldo ServiciosYa: no cobra dinero real. Los montos son
// los mismos que acepta el backend.
const AMOUNTS = [10000, 20000, 50000];

type TopUpResult = { amount: number; balance: number };

export function TopUpModal({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  const { t, colors } = useAppPreferences();
  const styles = useThemedStyles(createStyles);
  const [amount, setAmount] = useState(AMOUNTS[1]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<TopUpResult | null>(null);
  const scale = useRef(new Animated.Value(0)).current;
  const counter = useRef(new Animated.Value(0)).current;
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const id = counter.addListener(({ value }) => setShown(value));
    return () => counter.removeListener(id);
  }, [counter]);

  async function topUp() {
    if (busy) return;
    setBusy(true);
    try {
      const r = await authenticatedApi<TopUpResult>('/pagos/recarga', 'POST', { monto: amount });
      setResult(r);
      scale.setValue(0); counter.setValue(0);
      Animated.sequence([
        Animated.spring(scale, { toValue: 1, friction: 4, tension: 80, useNativeDriver: true }),
        Animated.timing(counter, { toValue: r.amount, duration: 1000, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]).start();
    } catch (error) {
      Alert.alert(t('No se pudo recargar el saldo'), error instanceof Error ? t(error.message) : t('Error de conexión'));
    } finally { setBusy(false); }
  }

  const close = () => {
    if (busy) return;
    if (result) onDone();
    else onClose();
  };

  return <Modal transparent animationType="fade" onRequestClose={close}>
    <View style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          {result ? <>
            <Animated.View style={[styles.okCircle, { transform: [{ scale }] }]}>
              <Ionicons name="checkmark" size={56} color={colors.onColor} />
            </Animated.View>
            <Text style={styles.title}>{t('¡Saldo recargado!')}</Text>
            <Text style={styles.big}>+{clp(shown)}</Text>
            <Text style={styles.text}>{t('Nuevo saldo: {amount}', { amount: clp(result.balance) })}</Text>
            <TouchableOpacity style={styles.primary} onPress={onDone}><Text style={styles.primaryText}>{t('Listo')}</Text></TouchableOpacity>
          </> : <>
            <Ionicons name="wallet-outline" size={40} color={colors.accent} style={styles.icon} />
            <Text style={styles.title}>{t('Recargar saldo')}</Text>
            <Text style={styles.text}>{t('Elige cuánto quieres agregar a tu saldo ServiciosYa.')}</Text>
            <View style={styles.amounts}>
              {AMOUNTS.map(a => <TouchableOpacity key={a} style={[styles.amount, a === amount && styles.amountActive]} disabled={busy} onPress={() => setAmount(a)} accessibilityRole="button" accessibilityState={{ selected: a === amount }}>
                <Text style={[styles.amountText, a === amount && styles.amountTextActive]}>{clp(a)}</Text>
              </TouchableOpacity>)}
            </View>
            <Text style={styles.note}>{t('Demostración: la recarga es simulada y no cobra dinero real.')}</Text>
            <TouchableOpacity style={styles.primary} disabled={busy} onPress={topUp}>
              {busy ? <ActivityIndicator color={colors.onPrimary} /> : <Text style={styles.primaryText}>{t('Recargar {amount}', { amount: clp(amount) })}</Text>}
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondary} disabled={busy} onPress={onClose}><Text style={styles.secondaryText}>{t('Cancelar')}</Text></TouchableOpacity>
          </>}
        </View>
      </ScrollView>
    </View>
  </Modal>;
}

const createStyles = (c: AppColors) => StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(2, 6, 23, 0.78)' },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  card: { backgroundColor: c.surface, borderRadius: 24, borderWidth: 1, borderColor: c.border, padding: 22, alignItems: 'stretch' },
  icon: { alignSelf: 'center', marginBottom: 6 },
  title: { color: c.text, fontSize: 22, fontWeight: '800', textAlign: 'center', marginBottom: 6 },
  text: { color: c.secondary, fontSize: 15, textAlign: 'center', marginBottom: 6 },
  big: { color: c.accent, fontSize: 38, fontWeight: '800', textAlign: 'center', marginVertical: 8 },
  note: { color: c.muted, fontSize: 13, textAlign: 'center', marginVertical: 10 },
  amounts: { flexDirection: 'row', gap: 10, marginTop: 12 },
  amount: { flex: 1, backgroundColor: c.elevated, borderRadius: 16, borderWidth: 1, borderColor: c.border, paddingVertical: 16, alignItems: 'center' },
  amountActive: { borderColor: c.accent, backgroundColor: c.accentSoft },
  amountText: { color: c.text, fontSize: 16, fontWeight: '700' },
  amountTextActive: { color: c.accent, fontWeight: '800' },
  primary: { backgroundColor: c.accent, borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginTop: 14 },
  primaryText: { color: c.onPrimary, fontSize: 16, fontWeight: '800' },
  secondary: { paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  secondaryText: { color: c.muted, fontSize: 15, fontWeight: '600' },
  okCircle: { alignSelf: 'center', width: 96, height: 96, borderRadius: 48, backgroundColor: c.success, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
});
