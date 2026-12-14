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
<img src="capturas/captura1.jpg" width="250" alt="captura1">
<img src="capturas/captura2.jpg" width="250" alt="captura2">
<img src="capturas/captura3.jpg" width="250" alt="captura3">

## Descarga del APK (enlace o QR de EAS)
https://expo.dev/accounts/will_141107/projects/ecotrack-mobile/builds/fd9601ec-7b40-4ec1-8ee0-a89a69e65240
<img src="capturas/codigoqr.png" width="250" alt="codigoqr">

## Integrantes
Willfred Enrique Campos Vargas
