# EcoTrack Mobile

App Android para que los brigadistas documenten residuos, vertimientos, poda y ruido con foto y GPS.

## Arquitectura
- `App.js`: pantalla principal y FlatList
- `src/hooks/useEcoSensors.js`: permisos, cámara, galería y GPS
- `src/components/`: CategorySelector e IncidentCard (React.memo)
- `app.json`, `eas.json`: configuración nativa y de compilación

## Ejecución local
    npm install
    npx expo start

## Compilar el APK
    npm install -g eas-cli
    eas login
    eas build:configure
    eas build -p android --profile preview

## Capturas (desde el APK instalado)
Pendiente.

## Descarga del APK (enlace o QR de EAS)
Pendiente.

## Integrantes
Pendiente.
