# App Meditazione - React Native + Expo

Un'applicazione mobile completa per la meditazione guidata, sviluppata con React Native ed Expo.

## Caratteristiche

### 🧘 Funzionalità Principali
- **Login/Registrazione**: Sistema di autenticazione con persistenza utente
- **Home**: Catalogo meditazioni con ricerca e filtri per categoria
- **Player Audio**: Riproduzione meditazioni con timer e controlli
- **Progressi**: Statistiche dettagliate e tracciamento obiettivi
- **Preferiti**: Salvataggio meditazioni preferite
- **Profilo**: Gestione account e impostazioni

### 📱 Caratteristiche Tecniche
- Completamente in italiano
- Navigazione con React Navigation (Stack + Bottom Tabs)
- Persistenza dati con AsyncStorage
- UI moderna con gradienti e immagini
- Compatibile con Expo Go
- Safe Area per iPhone e Android

## Installazione

1. Estrai il file ZIP del progetto
2. Apri il terminale nella cartella del progetto
3. Installa le dipendenze:
```bash
npm install
```

4. Avvia l'app:
```bash
npx expo start
```

5. Scansiona il QR code con:
   - **iOS**: App Camera
   - **Android**: App Expo Go

## Struttura Progetto

```
MeditazioneApp/
├── App.js                          # Entry point con navigazione
├── screens/
│   ├── LoginScreen.js              # Schermata login/registrazione
│   ├── HomeScreen.js               # Home con catalogo meditazioni
│   ├── MeditationDetailScreen.js   # Dettaglio meditazione
│   ├── MeditationPlayerScreen.js   # Player audio con timer
│   ├── ProgressScreen.js           # Statistiche e progressi
│   ├── FavoritesScreen.js          # Meditazioni preferite
│   └── ProfileScreen.js            # Profilo e impostazioni
├── package.json
├── app.json
└── README.md
```

## Funzionalità Extra Implementate

1. **Sistema di Streak**: Tracciamento giorni consecutivi di meditazione
2. **Obiettivi e Traguardi**: Badge di completamento con percentuali
3. **Cronologia Sessioni**: Storico delle meditazioni completate
4. **Statistiche Avanzate**: Filtri per periodo (mese, settimana, giorno)
5. **Notifiche e Audio**: Toggle per personalizzazione esperienza
6. **Centro Assistenza**: Sezioni supporto e info nell'app

## Personalizzazione

### Aggiungere nuove meditazioni
Modifica l'array `meditationsData` in `screens/HomeScreen.js`:

```javascript
{
  id: 7,
  title: 'Nuova Meditazione',
  category: 'RELAX',
  duration: '10 min',
  image: 'URL_IMMAGINE',
  description: 'Descrizione...',
}
```

### Modificare i colori
Cerca e sostituisci i colori nei file degli screen:
- Primario: `#8B7AB8` (viola chiaro)
- Secondario: `#B8A7D8` (lilla)
- Accento: `#FF6B6B` (rosso)

## Compatibilità

- ✅ iOS (iPhone/iPad)
- ✅ Android
- ✅ Expo Go
- ✅ React Native 0.76.3
- ✅ Expo SDK 52

## Note

- Le immagini utilizzano URL di Unsplash come placeholder
- L'audio è simulato (nessun file audio reale)
- L'autenticazione è simulata (nessun backend)
- I dati sono salvati localmente con AsyncStorage

## Sviluppo Futuro

Possibili miglioramenti:
- Integrazione con backend reale
- File audio per meditazioni
- Social sharing
- Modalità offline
- Multilingua
- Tema scuro completo

## Licenza

Questo progetto è stato creato come esempio educativo.

---

Sviluppato con ❤️ usando React Native + Expo
