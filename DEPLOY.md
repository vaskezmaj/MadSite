# Deploy vodič — Madd Enterprise LLC

Sve komande pokrećeš u **Terminal** aplikaciji na svom Macu.
Otvori Terminal i prvo uđi u folder sajta (kopiraj ceo red zajedno sa navodnicima):

```bash
cd "/Users/aleksandarvasic/Sajt 3 LLC/Webiste 3 za klijente"
```

---

## 1) Git — napravi repo iznova i napravi commit

Sandbox je ostavio zaključane fajlove u `.git`, pa ga brišemo i pravimo čist repo:

```bash
rm -rf .git
git init
git add -A
git commit -m "Initial commit: Madd Enterprise LLC website"
git branch -M main
```

## 2) Napravi prazan repo na GitHub-u

1. Idi na https://github.com/new
2. **Repository name:** `madd-enterprise` (ili kako želiš)
3. Ostavi **Public** ili **Private** — svejedno
4. **NE** štikliraj "Add a README", ".gitignore" ni "license" (mora biti prazan)
5. Klikni **Create repository**
6. Kopiraj URL repozitorijuma (izgleda ovako: `https://github.com/TVOJ-USERNAME/madd-enterprise.git`)

## 3) Poveži i pošalji kod na GitHub

Zameni `TVOJ-USERNAME` (i ime repoa ako si menjao):

```bash
git remote add origin https://github.com/TVOJ-USERNAME/madd-enterprise.git
git push -u origin main
```

> Ako te traži lozinku pri `push`: GitHub više ne prima običnu lozinku.
> Kao lozinku nalepi **Personal Access Token** — napraviš ga na
> https://github.com/settings/tokens (Generate new token → classic → štikliraj `repo`).
> Ili, ako imaš GitHub CLI: pokreni `gh auth login` jednom i push radi sam.

---

## 4) Vercel — deploy

1. Idi na https://vercel.com/new
2. Klikni **Import** pored svog `madd-enterprise` repozitorijuma
   (ako ne vidiš repo, klikni "Adjust GitHub App Permissions" i dozvoli pristup)
3. **Framework Preset:** izaberi **Other**
4. Build command, Output directory — **ostavi prazno** (ovo je statički sajt)
5. Klikni **Deploy**
6. Za ~1 min dobićeš live link tipa `madd-enterprise.vercel.app` — proveri da sve radi

> Od sada, svaki put kad uradiš `git push`, Vercel automatski ažurira sajt.

---

## 5) Poveži GoDaddy domen (madd-enterprise.site)

### a) U Vercel-u dodaj domen
1. Otvori svoj projekat na Vercel → **Settings** → **Domains**
2. Ukucaj `madd-enterprise.site` → **Add**
3. Dodaj i `www.madd-enterprise.site` → **Add**
4. Vercel će ti prikazati tačne DNS vrednosti. Obično su:
   - **A** zapis →  `76.76.21.21`
   - **CNAME** zapis (za `www`) →  `cname.vercel-dns.com`
   - ⚠️ Koristi tačno one vrednosti koje Vercel prikaže TEBI (mogu se razlikovati po projektu).

### b) U GoDaddy-u podesi DNS
1. Prijavi se na https://godaddy.com → **My Products** → kod domena `madd-enterprise.site` klikni **DNS** (ili "Manage DNS")
2. Pod **DNS Records**:
   - **A** zapis: **Name** = `@`, **Value** = `76.76.21.21`, **TTL** = 1 hour
     (ako već postoji `@` A zapis koji GoDaddy parkira, izmeni ga na ovu vrednost)
   - **CNAME** zapis: **Name** = `www`, **Value** = `cname.vercel-dns.com`, **TTL** = 1 hour
3. **Obriši** sve postojeće suvišne zapise koji se kose (npr. GoDaddy "Parked" A zapis, ili Forwarding na domenu)
4. Ako je uključen **Domain Forwarding** na GoDaddy — isključi ga (kosi se sa Vercel-om)
5. Sačuvaj

### c) Sačekaj
- DNS promene se obično primene za nekoliko minuta, ponekad do 24–48h.
- Vercel automatski izdaje besplatan SSL (https) čim domen proradi — ne moraš ništa.
- Status pratiš u Vercel → Settings → Domains (treba da piše "Valid Configuration").

---

## Kasnije: povezivanje forme sa CRM-om

Forma trenutno čuva podatke lokalno i prikazuje "Thank You" stranicu.
Kad budeš spreman za pravi CRM, u `assets/script.js` zameni označeni blok
(`localStorage...`) sa `fetch()` POST pozivom na svoj CRM/webhook endpoint.
Sve ostalo (validacija, redirect na thank-you.html) ostaje isto.
