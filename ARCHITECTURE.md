# 🏗️ Architettura ChiaroPA

## Come Funziona

ChiaroPA ha due interfacce separate: una per i cittadini e una per i dipendenti PA.
```
┌──────────────────────────────────────────────┐
│          FRONTEND (React)                    │
│  ┌───────────────┐   ┌──────────────┐        │
│  │  Cittadino    │   │  Admin PA    │        │
│  │  - Carica doc │   │  - Protocollo│        │
│  │  - Legge      │   │  - Batch     │        │
│  └───────────────┘   └──────────────┘        │
└──────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────┐
│          API (Futuro)                        │
│  - Autenticazione SPID                       │
│  - Elaborazione documenti                    │
│  - Chiamate AI                               │
└──────────────────────────────────────────────┘
         │                    │
         ▼                    ▼
┌──────────────┐    ┌──────────────┐
│  AI Claude   │    │  Database    │
│  - Sintesi   │    │  - Audit log │
└──────────────┘    └──────────────┘
```

## 🔄 Processo Cittadino

1. **Carica documento** (PDF o foto)
2. **Anonimizzazione automatica** (nomi, codici fiscali → rimossi)
3. **Invio all'AI** (solo testo anonimizzato)
4. **Sintesi semplificata** (3 secondi)
5. **Mostra risultato** + link documento originale

**Dati salvati**: NESSUNO (tutto temporaneo)

## 🔄 Processo Admin PA

1. **Login SPID**
2. **Importa da Protocollo** o carica file
3. **AI analizza** (sintesi + verifica leggi)
4. **Dipendente controlla** e corregge
5. **Pubblica** su Albo Pretorio + App IO
6. **Salva log** (chi, quando, cosa)

**Tempo**: 2-5 minuti per atto  
**Elaborazione blocco**: 50 atti in ~10 minuti

## 🛡️ Privacy (GDPR)

| Cosa | Come |
|------|------|
| **Dati sensibili** | Rimossi automaticamente |
| **Server** | Solo Europa (Parigi) |
| **Conservazione** | 30 giorni, poi cancellati |
| **AI Training** | I dati NON vengono usati |

## 📊 Performance

- **Velocità**: < 3 secondi per atto
- **Costo**: ~0.05€ per atto
- **Accuratezza**: 100% controllati da umani

## 🔧 Tecnologie

### Attuale (v1.0)
- React 18
- Tailwind CSS
- Lucide Icons

### Futuro (v1.1)
- Node.js + Express
- PostgreSQL
- Claude API reale
- Redis (cache)

## 🚨 Gestione Errori

### Se l'AI non funziona
1. Riprova 3 volte
2. Usa AI di backup
3. Se ancora fallisce → messaggio utente
4. Notifica amministratore

### Se il documento è illeggibile
1. OCR con confidenza < 80%?
2. Manda a revisione manuale
3. NON pubblicare automaticamente

## 📈 Scalabilità (Futuro v3.0)

**Obiettivo**: 50.000 atti/mese per Comune medio

- Load balancer
- 3+ server in parallelo
- Database replicato
- Monitoraggio 24/7

---

*Ultimo aggiornamento: Dicembre 2024*