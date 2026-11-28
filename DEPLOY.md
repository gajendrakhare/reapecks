# Deploy: GitHub → cPanel (reapecks.com)

Ye site Next.js (Node.js) app hai, isliye ise cPanel ke **"Setup Node.js App"** se chalaya jaata hai.
Sirf `public_html` me files daalne se ye nahi chalegi.

## Kaise kaam karta hai

```
aap: git push (main)
      │
      ▼
GitHub Actions ── site build karta hai ──► `cpanel` branch (ready-to-run files)
                                                 │
cPanel → Git Version Control → Update + Deploy ◄─┘
      │   (.cpanel.yml files ko ~/reapecks-app me copy karke app restart karta hai)
      ▼
https://reapecks.com
```

Build GitHub pe hota hai, cPanel pe nahi. Shared hosting pe `next build` RAM kam hone se aksar fail ho jaata hai.
Workflow: `.github/workflows/build-cpanel.yml`. cPanel tasks: `deploy-cpanel.yml`, jo `cpanel` branch me `.cpanel.yml` ban jaata hai.

---

## Terminal se deploy (WHM → Terminal, root)

Server pe **doosri live sites** bhi hain, isliye har command sirf `reapecks` account ke andar chalta hai.
Apache restart, EasyApache ya server-wide setting kuch nahi chhuta.

**Layout:** `~/reapecks-app/server.js` ek chhoti file hai jo `require("./app/server.js")` karti hai, aur build `~/reapecks-app/app/` me rehta hai.
Wajah: CloudLinux app ke main folder me asli `node_modules` allow nahi karta.

```bash
SEL=/usr/sbin/cloudlinux-selector

# 1) Check (sirf padhta hai)
$SEL get --json --interpreter=nodejs --user=reapecks

# 2) Node.js app banao (sirf reapecks.com ki .htaccess badalti hai)
$SEL create --json --interpreter=nodejs --user=reapecks --app-root=reapecks-app \
  --app-uri=/ --version=22 --app-mode=production --startup-file=server.js --domain=reapecks.com

# 3) GitHub se build laao aur deploy karo (reapecks user ke roop me)
runuser -u reapecks -- bash -lc 'git clone -q -b cpanel --single-branch https://github.com/gajendrakhare/reapecks.git ~/repositories/reapecks && bash ~/repositories/reapecks/server-deploy.sh'

# 4) Email settings (SMTP_PASS me naya app password)
$SEL set --json --interpreter=nodejs --user=reapecks --app-root=reapecks-app --env-vars='{"NODE_ENV":"production","SITE_URL":"https://reapecks.com","SMTP_HOST":"smtp.gmail.com","SMTP_PORT":"465","SMTP_USER":"info@reapecks.com","SMTP_PASS":"NAYA_APP_PASSWORD","MAIL_FROM":"Reapecks <info@reapecks.com>","MAIL_TO":"info@reapecks.com"}'

# 5) Restart (sirf ye app)
$SEL restart --json --interpreter=nodejs --user=reapecks --app-root=reapecks-app

# 6) SSL (sirf reapecks account) + https redirect
/usr/local/cpanel/bin/autossl_check --user=reapecks
uapi --user=reapecks SSL toggle_ssl_redirect_for_domains domains=reapecks.com state=1
```

**Har update** (GitHub Actions ✅ hone ke baad):
```bash
runuser -u reapecks -- bash -lc 'cd ~/repositories/reapecks && git fetch -q origin cpanel && git reset -q --hard origin/cpanel && bash server-deploy.sh'
```
`cpanel` branch har build pe naye sire se banti hai, isliye `git pull` ki jagah `fetch` + `reset --hard` use hota hai.

---

## WHM server hai? Pehle Node.js support on karo

cPanel me **Software** section dekho:
- **"Setup Node.js App"** dikhta hai (CloudLinux): neeche "Pehli baar ka setup" seedha follow karo.
- **"Application Manager"** dikhta hai, ya dono me se kuch nahi: pehle WHM me ye karo.

**WHM → Software → EasyApache 4 → Currently Installed Packages → Customize**
1. **Apache Modules** me `mod_passenger` (ea-ruby27-mod_passenger / ea-apache24-mod-passenger) **on** karo.
2. **Additional Packages** me **`ea-nodejs22`** **on** karo. 22 na mile to 20.
3. **Review → Provision.** 2-5 minute lagte hain.

Ya WHM → **Terminal** me (AlmaLinux / Rocky / CloudLinux 8-9):
```bash
dnf install -y ea-apache24-mod-passenger ea-nodejs22
/opt/cpanel/ea-nodejs22/bin/node -v     # v22.x aana chahiye
```

Phir **WHM → Feature Manager** me jis package pe reapecks.com account hai, usme **Application Manager** feature on ho.

Application Manager wale server pe "Step 1" ki jagah ye karo, baaki steps (2-8) same hain:

**cPanel → Software → Application Manager → Register Application**

| Field | Value |
|---|---|
| Application Name | `reapecks` |
| Deployment Domain | **reapecks.com** |
| Base Application URL | `/` |
| Application Path | `reapecks-app` |
| Deployment Environment | **Production** |
| Environment Variables | Step 2 wali 8 variables yahin "Add Variable" se daalo |

**Deploy** dabao. Startup file ke liye build me `app.js` hai, Passenger use apne-aap chalata hai.
Restart: `reapecks-app/tmp/restart.txt` touch hota hai, jo deploy (Step 5) khud karta hai. Ya Application Manager me app disable karke dobara enable karo.

> Agar Passenger purane Node (10/16) se chalaye aur site na khule, to `reapecks-app/.htaccess` me ye line daalo:
> `PassengerNodejs /opt/cpanel/ea-nodejs22/bin/node`

---

## 0. Pehle ye check kar lo

- [ ] cPanel me **Software → Setup Node.js App** (ya **Application Manager**, upar dekho) aur **Files → Git™ Version Control** options hon.
- [ ] Node.js **20.9 ya usse naya** available ho (22 best).
- [ ] Domain **reapecks.com** isi hosting pe point ho raha ho.
- [ ] GitHub repo me **Actions** tab me "Build for cPanel" ✅ green ho, aur branch list me **`cpanel`** branch dikhe.
  Ye har `main` push ke baad 2-3 minute me apne-aap banta hai. Actions → *Build for cPanel* → **Run workflow** se haath se bhi chala sakte ho.

---

## Pehli baar ka setup (sirf ek baar)

### Step 1: Node.js app banao

**cPanel → Setup Node.js App → + Create Application**

| Field | Value |
|---|---|
| Node.js version | **22.x** (ya 20.9+ / 24.x) |
| Application mode | **Production** |
| Application root | `reapecks-app` |
| Application URL | **reapecks.com** (path khaali) |
| Application startup file | **`server.js`** |

**Create** dabao.

### Step 2: Environment variables (email settings)

Usi screen pe **Environment variables → Add Variable**. Values apni `.env.local` se copy karo:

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

**Save** dabao. Ye nahi daale to har form pe "message couldn't be sent" aayega.

> Startup file `server.js` hi rakho. Deploy ek chhoti `server.js` banata hai jo `app/server.js` (asli build) chalati hai.

### Step 3: App folder khaali karo

**File Manager → `reapecks-app`**. Settings → *Show Hidden Files* on karo.
cPanel ki banayi default files (`app.js`, `package.json`, `public` wagairah) **delete** kar do. Folder khaali chhodo.

### Step 4: GitHub repo cPanel me clone karo

**cPanel → Files → Git™ Version Control → Create**

| Field | Value |
|---|---|
| Clone a Repository | ✅ on |
| Clone URL | `https://github.com/gajendrakhare/reapecks.git` |
| Repository Path | `repositories/reapecks` |
| Repository Name | `reapecks` |

**Create** dabao.

Ab branch badlo: **Manage** → **Basic Information** → **Checked-Out Branch** me **`cpanel`** chuno → **Update**.

> `main` branch me sirf source code hai, wo seedha nahi chalta. cPanel pe hamesha **`cpanel`** branch checked-out rehni chahiye.

> Repository Path aur `reapecks-app` alag folders hain. Clone `repositories/reapecks` me rehta hai, aur deploy files ko `reapecks-app` me copy karta hai.

### Step 5: Deploy karo

**Git Version Control → reapecks → Manage → Pull or Deploy** tab:
1. **Update from Remote**: GitHub se latest build laata hai.
2. **Deploy HEAD Commit**: files `~/reapecks-app` me copy karke app restart karta hai.

"Last Deployment Information" me time aa jaaye to deploy ho gaya.

### Step 6: App start karo

**Setup Node.js App → reapecks.com → Start App** (ya **Restart**).

> "Run NPM Install" button **mat** dabana. Zaroori `node_modules` build me pehle se hain.

### Step 7: SSL (https)

- **SSL/TLS Status → Run AutoSSL.**
- **Domains → reapecks.com → Force HTTPS Redirect** on karo.

### Step 8: Test

- [ ] Saare pages khulte hain: Home, About, Music, Services, Podcast, Contact.
- [ ] Contact form, newsletter aur podcast pitch bhejo. Mail `info@reapecks.com` pe aaye, aur sender ko auto-reply.
- [ ] WhatsApp button aur music player chalte hain.

---

## Har update (roz ka kaam)

1. Code badlo aur push karo:
   ```bash
   git add -A
   git commit -m "kya badla"
   git push
   ```
2. GitHub → **Actions** me "Build for cPanel" ✅ hone tak ruko (2-3 min).
3. cPanel → **Git Version Control → reapecks → Manage → Pull or Deploy**:
   **Update from Remote** → **Deploy HEAD Commit**.
   App apne-aap restart ho jaata hai (`tmp/restart.txt`).

Email settings dobara daalne ki zarurat nahi. Wo Node.js App me save rehti hain.

---

## Backup tareeka: zip upload (GitHub ke bina)

1. Apne computer pe `npm run build:cpanel` chalao. `deploy/reapecks-cpanel.zip` banegi.
2. File Manager → `reapecks-app` ki purani files delete karo → zip upload karo → **Extract**.
   `server.js` seedha `reapecks-app/` me hona chahiye.
3. Setup Node.js App → **Restart**.

---

## Dikkat aaye to

| Problem | Kya karein |
|---|---|
| Actions ❌ red | Actions → failed run kholo, error padho. Aksar `npm ci` ya build ka error hota hai. Wahi error local `npm run build` me bhi aayega. |
| "Deploy HEAD Commit" button grey / disabled | Checked-out branch **`cpanel`** honi chahiye, aur pehle **Update from Remote** karo. Repo me `.cpanel.yml` hona zaroori hai; wo `cpanel` branch me hota hai. |
| Deploy log me `rsync: not found` | `deploy-cpanel.yml` me rsync line ki jagah `/bin/cp -R ./. $APPDIR/` likho, commit karke push karo. Ya hosting se rsync enable karwao. |
| Site pe **503 / "Incorrect application"** | Node 20.9+ hai? `reapecks-app/server.js` maujood hai? Log: `reapecks-app/stderr.log`. |
| Purani site ya "Index of /" dikh raha hai | `public_html` ki purani `index.html` / `.htaccess` hatao. Application URL `reapecks.com` hi ho. |
| Form pe "couldn't be sent" | Step 2 ke variables check karo. `SMTP_PORT=587` try karo. Phir bhi na chale to hosting se kaho: *"allow outgoing SMTP to smtp.gmail.com on 465/587"*. |
| Email Spam me | Google Workspace Admin → Gmail → Authenticate email: reapecks.com ke liye **SPF** + **DKIM** on karo. |
| Change ke baad bhi purani site | Actions ✅ hua? cPanel me **Update from Remote** + **Deploy HEAD Commit** dono kiye? Phir Ctrl+Shift+R. |
