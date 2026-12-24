import { useCallback, useMemo, useState } from 'react'
import {
  TapGestureRecognizer,
  Text,
  useColorScheme,
  useSafeAreaInsets,
  View,
} from 'nitro-ui-renderer'

type Colors = {
  background: number
  card: number
  border: number
  text: number
  muted: number
  primary: number
  onPrimary: number
  secondary: number
}

const lightColors: Colors = {
  background: 0xf5f6f8ff,
  card: 0xffffffff,
  border: 0xe2e5ebff,
  text: 0x111827ff,
  muted: 0x6b7280ff,
  primary: 0x2563ebff,
  onPrimary: 0xffffffff,
  secondary: 0xe5e7ebff,
}

const darkColors: Colors = {
  background: 0x0b0d12ff,
  card: 0x161a22ff,
  border: 0x2c3444ff,
  text: 0xf3f4f6ff,
  muted: 0x9ca3afff,
  primary: 0x3b82f6ff,
  onPrimary: 0xffffffff,
  secondary: 0x262c38ff,
}

type ButtonProps = {
  label: string
  onPress: () => void
  colors: Colors
  primary?: boolean
  wide?: boolean
}

function Button({ label, onPress, colors, primary = false, wide = false }: ButtonProps) {
  const tap = useMemo(() => {
    const recognizer = new TapGestureRecognizer()
    recognizer.onTap = onPress
    return recognizer
  }, [onPress])

  return (
    <View
      layout={{
        paddingVertical: 16,
        paddingHorizontal: 24,
        minWidth: 120,
        alignItems: 'center',
        justifyContent: 'center',
        ...(wide ? { width: '100%' } : {}),
        ...(primary ? {} : { borderWidth: 1 }),
      }}
      style={{
        background: primary ? colors.primary : colors.secondary,
        borderColor: colors.border,
        cornerRadius: 16,
      }}
      gestureRecognizers={[tap]}
    >
      <Text
        fontSize={18}
        fontWeight="semibold"
        color={primary ? colors.onPrimary : colors.text}
        numberOfLines={1}
        iosRenderer="core-text"
      >
        {label}
      </Text>
    </View>
  )
}

export function App() {
  const [count, setCount] = useState(0)
  const insets = useSafeAreaInsets()
  const colors = useColorScheme() === 'dark' ? darkColors : lightColors

  const increment = useCallback(() => setCount((value) => value + 1), [])
  const decrement = useCallback(() => setCount((value) => Math.max(0, value - 1)), [])
  const reset = useCallback(() => setCount(0), [])

  return (
    <View
      layout={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: insets.top + 24,
        paddingBottom: insets.bottom + 24,
        paddingHorizontal: 24,
      }}
      style={{ background: colors.background }}
    >
      <Text
        fontSize={15}
        fontWeight="semibold"
        color={colors.muted}
        textAlign="center"
        numberOfLines={1}
        iosRenderer="core-text"
      >
        NitroUI demo
      </Text>
      <Text
        fontSize={34}
        fontWeight="bold"
        color={colors.text}
        textAlign="center"
        layout={{ marginTop: 6 }}
      >
        Счётчик
      </Text>
      <Text
        fontSize={16}
        color={colors.muted}
        textAlign="center"
        layout={{ marginTop: 8, maxWidth: 320 }}
      >
        Простейший пример: состояние, стили, тёмная тема и нативные жесты.
      </Text>

      <View
        layout={{
          marginTop: 32,
          paddingVertical: 28,
          paddingHorizontal: 40,
          minWidth: 240,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
        }}
        style={{ background: colors.card, borderColor: colors.border, cornerRadius: 28 }}
      >
        <Text
          fontSize={88}
          fontWeight="bold"
          color={colors.text}
          numberOfLines={1}
          iosRenderer="core-text"
        >
          {String(count)}
        </Text>
      </View>

      <View layout={{ flexDirection: 'row', gap: 16, marginTop: 24 }}>
        <Button label="−" onPress={decrement} colors={colors} />
        <Button label="+" onPress={increment} colors={colors} primary />
      </View>

      <View layout={{ width: '100%', maxWidth: 320, marginTop: 16 }}>
        <Button label="Сбросить" onPress={reset} colors={colors} wide />
      </View>
    </View>
  )
}
