# NitroSample

Простейшее приложение на [NitroUI](https://github.com/margelo/nitro-ui): один экран со счётчиком.

- «+» и «−» меняют значение;
- «Сбросить» возвращает ноль;
- светлая и тёмная темы подхватываются из системы (`useColorScheme`);
- учтены безопасные отступы экрана (`useSafeAreaInsets`);
- кнопки нажимаются через нативный `TapGestureRecognizer`.

Почти весь код приложения — в `src/App.tsx`. В `src/index.tsx` только регистрация корневого компонента:

```tsx
import { registerApp } from 'nitro-ui-renderer'
import { App } from './App'

registerApp(App)
```

## Запуск

Проект создан через `create-nitro-ui@0.8.0`.

```sh
bun install
bun run start
```

В запущенном dev-сервере нажмите `a` для Android или `i` для iOS.

Можно запускать сборку и без dev-сервера:

```sh
bun run android --device <adb-serial>
bun run ios --device <simulator-UDID>
```

### Что нужно для сборки

- **Bun** — https://bun.sh
- **Android**: JDK 17, Android SDK 36, NDK 29.0.14206865, CMake 3.22.1, Ninja, Python 3; эмулятор или устройство с API 26+. Нужно выставить `ANDROID_HOME`.
- **iOS**: только на Apple Silicon Mac с Xcode 27.

## Проверки

```sh
bun run typecheck
bun run nitro-ui bundle --output /tmp/NitroSample.js --platform android
```

Обе команды проходят. Нативная сборка APK/IPA в этом окружении не запускалась: здесь Linux без JDK и Android SDK.

## Структура

```
src/App.tsx      экран со счётчиком
src/index.tsx    registerApp(App)
app.json         имя приложения и настройки
android/         нативный Android-проект (Gradle)
ios/             нативный iOS-проект (Xcode)
AGENTS.md        инструкции для coding-агентов
```

`node_modules/`, `.nitro/`, `android/**/build/` и подобные артефакты перечислены в `.gitignore`.
