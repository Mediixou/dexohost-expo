# DexoHost – Application iOS (Expo, IPA non signé)

Application React Native (Expo) qui encapsule https://dexohost.com dans une WebView plein écran. Ce projet génère un .ipa non signé pour sideload avec Sideloadly (sans compte Apple Developer payant).

## Prérequis
- Node.js 20+
- Git et un dépôt GitHub (public pour minutes macOS gratuites)
- Sideloadly et iTunes (version site Apple) sur Windows

## Installation locale
```bash
cd expo-dexohost
npm install
```

## Tester avec Expo Go
```bash
npx expo start
```
Scannez le QR code. La caméra et le micro nécessitent un build natif.

## Pousser sur GitHub
1. Créez un dépôt GitHub (public recommandé).
2. Poussez le projet :
```bash
git init
git add .
git commit -m "Initial Expo project"
git branch -M main
git remote add origin https://github.com/VOTRE_USER/VOTRE_REPO.git
git push -u origin main
```

## Générer le .ipa non signé
1. Sur GitHub, allez dans Actions → "Build unsigned IPA".
2. Cliquez sur "Run workflow" (workflow_dispatch).
3. Attendez la fin du job.
4. Téléchargez l'artifact `DexoHost-ipa` (fichier `DexoHost.ipa`).

## Installer le .ipa avec Sideloadly (Windows)
1. Installez iTunes (version du site Apple) et Sideloadly.
2. Connectez l'iPhone en USB.
3. Ouvrez Sideloadly, sélectionnez `DexoHost.ipa`.
4. Entrez votre Apple ID gratuit et le mot de passe.
5. Lancez l'installation.

## Limitations
- L'application expire après 7 jours : il faut la réinstaller.
- Les notifications push ne sont pas disponibles dans cette version.
- Il peut être nécessaire d'activer le Mode développeur sur l'iPhone (Réglages → Confidentialité et sécurité → Mode développeur).

## Vérifications effectuées
- `npm install` : OK
- `npx tsc --noEmit` : OK
- `npx expo-doctor` : OK
- `npx expo prebuild --platform ios` : à exécuter sur macOS/Linux (CI)