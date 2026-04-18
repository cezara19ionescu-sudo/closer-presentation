# 🚀 CLOSER — "I Need Help Now" — Ghid Integrare Rapidă

## 📦 CE PRIMEȘTI

1. **`PROMPT_GEMINI.md`** — Prompt detaliat pentru Gemini 3.1 (sau orice AI). Dă-i direct ca input și va genera/modifica codul pentru tine.

2. **`HelpNowFeature.jsx`** — Componentă React completă, **gata de drop-in** în aplicația ta.

---

## ⚡ INSTALARE RAPIDĂ (3 pași)

### PASUL 1: Instalează dependencies

Dacă nu le ai deja:

```bash
npm install lucide-react
```

(Tailwind CSS trebuie să fie deja configurat în proiect.)

### PASUL 2: Copiază fișierul

Salvează `HelpNowFeature.jsx` în:

```
src/components/HelpNow/HelpNowFeature.jsx
```

### PASUL 3: Importă în App.tsx

Deschide `App.tsx` și adaugă:

```jsx
import HelpNowFeature from './components/HelpNow/HelpNowFeature';

function App() {
  return (
    <div>
      {/* Restul aplicației tale existente */}
      <Header>
        {/* Logo, nav, etc. */}
        
        {/* ▼ Aici adaugi componenta — va randa butonul + modal-ul */}
        <HelpNowFeature />
      </Header>
      
      {/* Restul... */}
    </div>
  );
}
```

**ATÂT!** Componenta gestionează singură:
- ✅ Butonul "I NEED HELP NOW" din header
- ✅ Modal-ul bottom sheet cu 4 pași
- ✅ State management intern
- ✅ Animații, Escape key, backdrop click
- ✅ Lista de meșteri după matching

---

## 🧪 TESTARE

Deschide aplicația și:

1. Apasă butonul **"I NEED HELP NOW"** din header → se deschide bottom sheet-ul
2. **Step 1:** Alege o categorie (ex: Plumbing)
3. **Step 2:** Scrie o descriere sau apasă pe un "Common Issue"
4. **Step 3:** Confirmă location-ul + radius + on-site/schedule
5. **Step 4:** Review Priority Fee → apasă "PAY £19.99"
6. Vezi **loading matching** (2.5s)
7. Lista finală cu 4 meșteri, ETA diferit, total estimate

---

## 🎨 CUSTOMIZARE RAPIDĂ

### Schimbă Priority Fee

În `HelpNowFeature.jsx`, linia 27:
```javascript
const PRIORITY_FEE = 19.99; // Schimbă aici
```

### Schimbă categoriile emergency

Liniile 29-37:
```javascript
const EMERGENCY_CATEGORIES = [
  { id: 'plumbing', name: 'Plumbing', icon: Wrench, available: 8, color: 'blue' },
  // Adaugă/elimină categorii aici
];
```

### Înlocuiește mock data cu API real

Înlocuiește `MOCK_PROS` (linia ~50) cu un fetch către backend-ul tău:

```javascript
const handlePayment = async () => {
  setMatchingState('matching');
  
  // În loc de mock:
  const response = await fetch('/api/emergency-match', {
    method: 'POST',
    body: JSON.stringify({
      category: selectedCategory.id,
      description,
      location
    })
  });
  const pros = await response.json();
  setMatchedPros(pros);
  setMatchingState('matched');
};
```

### Schimbă culorile

Componenta folosește Tailwind. Principalele clase de înlocuit:
- `bg-orange-500` → culoarea ta accent
- `border-orange-500` → border accent
- `text-orange-600` → text accent
- `bg-green-500` → green dot availability

---

## 🔌 INTEGRARE CU BACKEND (când e gata)

### Endpoints necesare:

```javascript
// 1. Get available pros count (pentru counter în buton)
GET /api/emergency/availability
Response: { total: 31, byCategory: { plumbing: 8, ... } }

// 2. Create Priority Fee payment intent (Stripe)
POST /api/emergency/payment-intent
Body: { category, amount: 19.99 }
Response: { clientSecret: "pi_..." }

// 3. Match with pros after payment
POST /api/emergency/match
Body: { category, description, location, radius }
Response: { pros: [...] }

// 4. Accept a pro
POST /api/emergency/accept
Body: { proId, jobDetails }
Response: { bookingId, trackingUrl }
```

---

## 🐛 TROUBLESHOOTING

### "lucide-react module not found"
```bash
npm install lucide-react
```

### Iconițele nu apar
Verifică că ai salvat exact cu numele `HelpNowFeature.jsx` (case-sensitive pe Linux/Mac).

### Modal-ul nu apare
Verifică dacă ai `z-50` peste alte elemente. Dacă ai alte modale, crește z-index la `z-[100]`.

### Tailwind classes nu funcționează
Asigură-te că ai Tailwind configurat și că `HelpNowFeature.jsx` e inclus în `tailwind.config.js` content paths:
```javascript
content: [
  "./src/**/*.{js,jsx,ts,tsx}",
]
```

---

## 📝 NEXT STEPS DUPĂ INTEGRARE

1. **Backend integration** — Înlocuiește mock data cu API calls reale
2. **Payment processing** — Integrează Stripe/Revolut pentru Priority Fee
3. **Real-time pro availability** — WebSocket pentru live counter
4. **Push notifications** — Pentru clienți când pro-ul acceptă/pleacă
5. **Live tracking** — Map cu pro-ul apropiindu-se (ca Uber)
6. **Review system post-job** — Forțat pentru emergency bookings
7. **Legal pages** — Terms & Conditions pentru Emergency Service

---

## 💬 DACĂ FOLOSEȘTI GEMINI 3.1

Dă-i direct `PROMPT_GEMINI.md` ca input + atașează `HelpNowFeature.jsx` ca referință.

Poți spune lui Gemini:
> "Implementează asta în aplicația mea Closer. Iată prompt-ul complet și un cod de referință funcțional. Adaptează-l la structura mea existentă și creează și componentele auxiliare din prompt (hook-uri, context, etc.)."

---

## ✅ CHECKLIST FINAL

- [ ] Instalat `lucide-react`
- [ ] Copiat `HelpNowFeature.jsx` în proiect
- [ ] Importat în `App.tsx`
- [ ] Testat flow-ul complet (4 pași → matching → lista)
- [ ] Verificat pe mobile viewport (375px)
- [ ] Customizat culorile/textele dacă e nevoie
- [ ] Configurat backend endpoints (next sprint)

---

**Succes cu Closer! 🚀**
