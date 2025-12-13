# ChiaroPA - Sistema di Semplificazione degli Atti Amministrativi tramite Intelligenza Artificiale

> Piattaforma prototipale per la trasformazione digitale della comunicazione tra Pubblica Amministrazione e cittadini mediante Natural Language Processing.

![Landing Page](public/demo/landing.png)

## Contesto e Motivazione

Gli atti amministrativi italiani presentano caratteristiche linguistiche che ne limitano significativamente l'accessibilità: terminologia specialistica, strutture sintattiche complesse e riferimenti normativi impliciti. ChiaroPA propone un approccio basato su Large Language Models per generare versioni semplificate mantenendo la conformità normativa e tracciabilità delle elaborazioni.

## Architettura Funzionale

### Modulo Cittadino

- Acquisizione documenti multi-formato (PDF, immagini, testo libero)
- Pipeline di semplificazione automatizzata con supervisione AI
- Interfaccia conforme a linee guida WCAG 2.1 AA
- Elaborazione locale senza persistenza di dati sensibili

### Modulo Amministrativo

- Integrazione con sistemi di protocollo informatico (layer simulato)
- Workflow di elaborazione batch per volumi elevati (50+ documenti)
- Sistema di validazione umana obbligatoria (human-in-the-loop)
- Registrazione operazioni per audit e compliance
- Pubblicazione multi-canale verso portali istituzionali

![Risultato Semplificazione](public/demo/citizen-result.png)

## Stack Tecnologico

**Frontend**: React 18 con Vite  
**Styling**: Tailwind CSS 3.x  
**Icons**: Lucide React  
**AI Backend**: Claude API (Anthropic) - ambiente simulato  
**Compliance Framework**: GDPR, AI Act EU, requisiti PNRR

## Installazione e Configurazione
```bash
# Clonazione repository
git clone https://github.com/marcoraina/chiaropa.git

# Installazione dipendenze
cd chiaropa
npm install

# Avvio ambiente di sviluppo
npm run dev
```

L'applicazione sarà disponibile su `http://localhost:5173`

## Roadmap di Sviluppo

### Versione 1.0 (Attuale)
- Interfaccia utente completa per entrambi i profili
- Design system responsive e accessibile
- Simulazione completa dei workflow principali
- Sistema di elaborazione batch
- Meccanismo di validazione umana

### Versione 1.1 (Q2 2025)
- Backend Node.js con Express
- Integrazione effettiva Claude API
- Database relazionale per audit trail
- Ambiente di test con autenticazione SPID

### Versione 2.0 (Q4 2025)
- Engine OCR per documenti scannerizzati
- Supporto multilingua (tedesco, francese)
- Dashboard analytics con metriche di performance
- Applicazione mobile (iOS/Android)

![Admin Dashboard](public/demo/admin-dashboard.png)

## Razionale del Progetto

ChiaroPA nasce dall'esigenza di esplorare l'applicazione pratica dei Large Language Models nel contesto della Pubblica Amministrazione italiana, con particolare attenzione a:

- **Governance AI**: Definizione di meccanismi di controllo umano su sistemi automatizzati
- **Privacy by Design**: Progettazione di interfacce conformi a GDPR e AI Act europeo
- **Sostenibilità Economica**: Analisi costi/benefici di sistemi AI-assisted nella PA
- **User Experience**: Semplificazione dell'interazione cittadino-amministrazione

## Limitazioni e Disclaimer

Il presente progetto costituisce un **prototipo funzionale** a scopo dimostrativo:

- Le elaborazioni AI sono simulate tramite template predefiniti
- Non è presente un backend persistente
- L'autenticazione SPID è mockup
- Non è stato sottoposto a testing in ambiente di produzione
- Non sostituisce consulenza legale o amministrativa

## Conformità Normativa

Il sistema è stato progettato tenendo conto di:

- Regolamento UE 2016/679 (GDPR)
- Linee guida AgID per l'accessibilità
- Proposta di regolamento AI Act (EU 2021/0106)
- Requisiti PNRR per la digitalizzazione della PA

## Licenza

Rilasciato sotto licenza MIT. Consultare il file LICENSE per i dettagli.

## Contributi

Il progetto accoglie contributi secondo le seguenti modalità:

- **Issue tracking**: Segnalazione bug e richieste di funzionalità
- **Pull requests**: Miglioramenti codice previa discussione
- **Documentazione**: Proposte di integrazione della documentazione tecnica

## Contatti

Progetto sviluppato a titolo personale, non affiliato con enti pubblici o istituzioni.

---

**Nota**: Questo è un progetto di ricerca personale finalizzato all'esplorazione di tecnologie emergenti nel contesto della trasformazione digitale della Pubblica Amministrazione.
