# Deploy: GitHub → cPanel (reapecks.com)

Ye site Next.js (Node.js) app hai, isliye ise cPanel ke **"Setup Node.js App"** se chalaya jaata hai.
Sirf `public_html` me files daalne se ye nahi chalegi.

Short me:
1. Apne computer pe build karo, ek zip banegi.
2. cPanel me Node.js app banao.
3. Zip upload karke extract karo.
4. Email settings daalo.
5. Restart karo.

---

## 0. Pehle ye check kar lo

- [ ] cPanel me **Software → Setup Node.js App** option hona chahiye. Agar nahi hai to hosting company se Node.js support maango.
- [ ] Usme **Node.js 20.9 ya usse naya** version hona chahiye. 22 ya 24 best hai. Next.js 16 purane version pe nahi chalta.
- [ ] Domain **reapecks.com** isi hosting pe point ho raha ho (nameservers / A record).
- [ ] Apne computer pe Node.js 20+ installed ho, aur project ki `.env.local` file (email settings) aapke paas safe ho.
  `.env.local` GitHub pe **nahi** jaati, kyunki usme password hai.

---

## 1. Apne computer pe build banao

Project folder me terminal kholo:

```bash
npm install
npm run build:cpanel
```

Isse ye zip banegi: **`deploy/reapecks-cpanel.zip`** (~6 MB).
Isme sab kuch hai: `server.js`, zaroori `node_modules`, images aur CSS. Server pe `npm install` ki zarurat nahi padti.

> Build server pe mat chalana. Shared hosting pe RAM kam hoti hai, aur `next build` wahan aksar fail ho jaata hai.

---

## 2. cPanel me Node.js app banao

**cPanel → Software → Setup Node.js App → + Create Application**

| Field | Value |
|---|---|
| Node.js version | **22.x** (ya 20.9+ / 24.x jo bhi available ho) |
| Application mode | **Production** |
| Application root | `reapecks-app` (server pe folder ka naam, `public_html` ke bahar) |
| Application URL | **reapecks.com** (path khaali chhodo) |
| Application startup file | **`server.js`** |

**Create** dabao. Phir app ko **Stop** kar do; files daalne ke baad start karenge.

---

## 3. Environment variables (email settings)

Usi app screen pe **Environment variables → Add Variable** se ye daalo.
Values apni `.env.local` se copy karo:

| Name | Value |
|---|---|
| `NODE_ENV` | `production` |
| `SITE_URL` | `https://reapecks.com` |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `info@reapecks.com` |
| `SMTP_PASS` | *(Google app password, bina spaces ke)* |
| `MAIL_FROM` | `Reapecks <info@reapecks.com>` |
| `MAIL_TO` | `info@reapecks.com` |

**Save** dabao.

> Ye nahi daale to har form pe error aayega: "message couldn't be sent".

---

## 4. Zip upload karke extract karo

1. **cPanel → Files → File Manager** kholo.
2. Home folder me `reapecks-app` folder kholo (`/home/<cpanel-user>/reapecks-app`).
3. cPanel ne yahan khud se `app.js`, `package.json`, `public` jaisi files banayi hongi. Folder me jo bhi hai, sab **delete** kar do.
   `tmp`, `.htaccess` jaisi hidden cheezein dikhane ke liye *Settings → Show Hidden Files* on karo.
4. **Upload** → `deploy/reapecks-cpanel.zip` chuno.
5. Zip pe right-click → **Extract** → `/reapecks-app` me extract karo.
6. Check karo: `server.js` seedha `reapecks-app/` ke andar hona chahiye, kisi subfolder me nahi. Saath me `.next/`, `node_modules/`, `public/` aur `package.json` bhi hone chahiye.
7. Zip file delete kar do.

> "Run NPM Install" button **mat** dabana. `node_modules` pehle se zip me hai.

---

## 5. Start karo

**Setup Node.js App → reapecks.com → Start** (ya **Restart**). Phir browser me **https://reapecks.com** kholo.

---

## 6. SSL (https) aur redirect

- **cPanel → Security → SSL/TLS Status → Run AutoSSL.** Free SSL ke liye.
- **cPanel → Domains → reapecks.com → Force HTTPS Redirect** on karo.

---

## 7. Final test

- [ ] Saare pages khulte hain: Home, About, Music, Services, Podcast, Contact.
- [ ] Contact form bhejo. `info@reapecks.com` pe inquiry aaye, aur bhejne wale ko auto-reply.
- [ ] Footer ka newsletter aur Podcast page ka pitch form bhi test karo.
- [ ] WhatsApp button se chat khulti hai.
- [ ] Music player preview chalata hai.

---

## Baad me update kaise karein

1. Code badlo. Phir GitHub pe push karo:
   ```bash
   git add -A
   git commit -m "kya badla"
   git push
   ```
2. `npm run build:cpanel` chalao.
3. File Manager me `reapecks-app` ki purani files delete karo (ya overwrite karo), nayi zip upload karke extract karo.
4. **Setup Node.js App → Restart.**

---

## Dikkat aaye to

| Problem | Kya karein |
|---|---|
| Site pe **503 / "Incorrect application"** | Node version 20.9+ hai? `server.js` folder ke root me hai? App ki log file dekho: `reapecks-app/stderr.log`, ya Node.js App screen pe log path. |
| Purani site ya "Index of /" dikh raha hai | Domain ke `public_html` me purani `index.html` ya `.htaccess` ho sakti hai. Unhe hata do, aur check karo ki Application URL `reapecks.com` hi hai. |
| Form pe "couldn't be sent" error | Environment variables check karo (step 3). Bahut se hosting providers Gmail SMTP (port 465/587) ko **block** karte hain. Pehle `SMTP_PORT=587` try karo. Phir bhi na chale to hosting support se bolo: *"please allow outgoing SMTP to smtp.gmail.com on port 465/587"*. |
| Email Spam me jaa raha hai | Google Workspace me reapecks.com ke liye **SPF** aur **DKIM** on karo: Admin console → Apps → Gmail → Authenticate email. |
| Images / CSS nahi dikh rahe | Zip `npm run build:cpanel` se hi bani ho. `.next/static` aur `public` folder `reapecks-app` me hone chahiye. |
| Change ke baad bhi purani site dikh rahi hai | **Restart** dabao, phir browser me Ctrl+Shift+R. |
