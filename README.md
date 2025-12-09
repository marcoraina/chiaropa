# 🏛️ ChiaroPA - AI per la Trasparenza Amministrativa

> Prototipo di piattaforma per la semplificazione degli atti della Pubblica Amministrazione italiana tramite IA.

![Landing Page](public/demo/landing.png)

## 🎯 Il Problema

Gli atti amministrativi italiani sono scritti in "burocratese" incomprensibile. ChiaroPA usa l'IA per tradurli in linguaggio semplice, mantenendo la compliance normativa.

## ✨ Caratteristiche

### Per i Cittadini
- 📤 Upload documenti (PDF, foto, testo)
- 🤖 Semplificazione automatica con AI
- ♿ Accessibile (modalità alto contrasto)
- 🔒 Privacy-first (no storage dati sensibili)

### Per la PA
- 🔌 Integrazione Protocollo (simulato)
- 📦 Elaborazione in blocco (50+ atti)
- ✅ Validazione umana obbligatoria
- 📊 Metriche e audit trail
- 🌐 Pubblicazione multi-canale

![Risultato](public/demo/citizen-result.png)

## 🛠️ Tecnologie

- **Frontend**: React 18
- **UI**: Tailwind CSS + Lucide Icons
- **AI**: Claude API (simulato)
- **Compliance**: GDPR, AI Act EU, PNRR

## 🚀 Avvio Rapido
```bash
# Clona il repository
git clone https://github.com/TUOUSERNAME/chiaropa.git

# Installa
cd chiaropa
npm install

# Avvia
npm run dev
```

Apri http://localhost:5173

## 🗺️ Roadmap

### ✅ v1.0 - Completato
- [x] Interfaccia doppia (Cittadino/Admin)
- [x] UI responsive e accessibile
- [x] Workflow completo simulato
- [x] Elaborazione in blocco
- [x] Validazione umana

### 🚧 v1.1 - Prossimamente
- [ ] Backend Node.js reale
- [ ] Integrazione Claude API vera
- [ ] Database per audit trail
- [ ] Autenticazione SPID test

### 🔮 v2.0 - Futuro
- [ ] OCR reale
- [ ] Multi-lingua (DE, FR)
- [ ] Dashboard analytics
- [ ] App mobile

## 💡 Perché Questo Progetto?

Ho creato ChiaroPA per esplorare l'applicazione pratica dell'IA nella PA italiana. 

Mi interessava:
- Bilanciare automazione e controllo umano
- Progettare UX che rispettino GDPR e AI Act
- Stimare costi/benefici di un sistema AI-assisted

![Admin Dashboard](public/demo/admin-dashboard.png)

## ⚠️ Limitazioni

Questo è un **prototipo**:
- Le risposte AI sono simulate
- Nessun backend reale
- SPID mockato
- Non testato in produzione

## 📄 Licenza

MIT License

## 🤝 Contributi

Progetto personale, ma accetto:
- 🐛 Segnalazioni bug
- 💡 Suggerimenti UX
- 🔧 Pull requests

---

*Progetto personale, non affiliato con enti pubblici*
```

6. **Incolla** tutto nel file (click dentro il file + `Ctrl+V`)
7. **IMPORTANTE**: Trova questa riga (circa riga 47):
```
   git clone https://github.com/marcoraina/chiaropa.git