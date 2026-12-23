# Manara Properties — UI Rebuilt (Preview Design)

Nanba, indha version-la **colour mattum illa — ella screen oda layout-um** approve panna preview design maariye rebuild pannirukken. Backend (Supabase, repositories, stores, auth, RLS) appadiye dhaan, touch pannala.

## Enna rebuild panninen
- **Design:** Light ivory (`#FAF9F6`) background, white cards (radius 20-24), plum (`#352F44`/`#2A2438`), muted plum (`#5C5470`), lavender (`#DBD8E3`), gold (`#C8A24A`). Floating chips / animated shapes / glass decoration ellaam remove — neat and clean.
- **Welcome:** Plum hero + property names, white sheet, headline, Get Started, Log in.
- **Get Started:** Clean slides, dots, Skip/Next, Tamil/English.
- **Login:** Plain white, brand, Welcome back, Admin/Manager/Tenant chinna role switch, labelled fields, Forgot password, plum Log in, Create account.
- **Admin (25 screens):** Dashboard preview screenshot maariye exact — menu + 'Hi <name> / Welcome back!' + bell badge, Search bar, '<MONTH> COLLECTION' plum hero + gold progress ring %, Occupied/Vacant/Pending 3 stat cards, Collect/Tenants/Repairs/Reports quick tiles, 'Needs attention' overdue/pending tenant cards (initials, property · unit, amount, OVERDUE/PENDING pill). Ella numbers-um real data-la irundhu calculate aagum. Ella list/detail/form screen-um search + filter chips + white cards layout.
- **Manager (25 screens):** Assigned-properties dashboard, dues/payments/maintenance/requests, approval-request flow appadiye, grouped More menu.
- **Tenant (25 screens):** Rent-due hero + Pay Rent, quick actions, My Home/Agreement cards, payment history, maintenance, profile + Tamil/English toggle perusa.
- **Drawer + bottom nav:** Light drawer (profile header, grouped menu, language toggle), clean white bottom tab bar.

- **Properties alignment fix (24 Dec):** Property photo card-kulla mattum dhaan (photo header + white content keezha) — name/stats photo mela dark-on-dark varadhu, 'Rent / month' label-um progress bar-um clip aagadhu, list kadaisi card bottom nav-ku mela clear-aa scroll aagum. Welcome/Get Started photo-vum adhe maari contain panniyachu.

## Epdi run pannanum
1. Zip extract panni puthu folder-la vechukkonga (pazhaya project backup-aa irukatum).
2. Pazhaya project-la irundhu **`.env`** file copy panni indha folder-la podunga (package.json irukura edathula). `.env.example`-la real keys podadhinga, GitHub push pannadhinga.
3. Terminal:
```powershell
npm install
npx expo start --tunnel -c
```
4. Phone-la Expo Go QR scan pannunga. Admin, Manager, Tenant moonu login-um test pannunga.

## Verify panninadhu
- `npx tsc --noEmit` — pass, error illa.
- `npx expo export --platform web` (dummy Supabase env + mock) — pass, ella screen-um bundle aachu.
- Web export render panni phone width-la screenshot check: Welcome, Login, Admin dashboard, Admin Properties, Manager dashboard, Tenant home — alignment clean, overflow illa, pazhaya layout illa. (Mock data empty-naala sila dashboard-la ₹0 theriyum; unga real data vandha numbers varum.)

## Verify pannadhadhu (honest-aa)
- Real Supabase login/database unga keys vechu test pannala — `.env` set panni neenga login panni paakanum.
- Android/iOS native build (APK/TestFlight) innum build pannala.
- Welcome hero photo illa, clean plum gradient dhaan (local property photo asset illa); venum-na apram photo podalam.

## Exact-match alignment (preview names / content / features)

Nanba, approve panna preview oda **screen names, content order, labels, features** ellaame exact-aa align pannirukken:

- **Brand & properties exact:** `Manara Properties`, `Manara Homes`, `Manara Center`, `Grandeur Gold` — pazhaya `RentEase`, periya ezhuthu `MANARA HOMES` maari wrong names ellaam UI-la irundhu remove. Receipt/PDF/WhatsApp share text-um `Manara Properties` dhaan.
- **Welcome:** "Your properties, beautifully managed" + rent/tenants/agreements/maintenance for Manara Homes, Manara Center and Grandeur Gold, `Get Started`, "Already have an account? Log in".
- **Get Started → Language → Login:** Get Started slides mudiyum bodhu **Language** step varum — English / தமிழ் select panna app language udane maarum (தமிழ் · EN). Apram Login: "Welcome back", Admin/Manager/Tenant switch, **Mobile number**, Password, Forgot password, Log in, Create account.
- **Admin:** Dashboard, Properties, Property Detail, Add/Edit Property, Tenants, Tenant Detail, Add/Edit Tenant, Managers, Manager Detail & Assign, Payments, Record Payment, Receipt, Agreements, Agreement Detail, Approvals, Approval Detail, Maintenance, Maintenance Detail, Reports & Audit, Settings. Dashboard order: greeting → Collected hero (month + progress) → Properties/Units/Occupied/Pending stats → Quick Actions → Properties (occupancy) → Recent Payments → Maintenance.
- **Manager:** Dashboard, Properties, Property Detail, Tenants, Tenant Detail, Payments, Record Payment, Dues, Maintenance, Maintenance Detail, New Maintenance, Agreements, My Requests, Request Detail, New Request, Notifications, Notifications & Profile, Profile, Settings, Help. Assigned properties mattum dhaan; approvals-la Approve/Reject illa, request status dhaan.
- **Tenant:** Home, My Property, My Agreement, Pay Rent, Payment History, Receipts, Receipt, Maintenance, Maintenance Detail, New Maintenance Request, Notifications, Notices, Documents, Contact, Edit Contact, Emergency Contacts, Profile, Settings, Language, Help. Home: rent due hero + Pay Rent → quick actions → My Home/My Agreement → Maintenance. Own data mattum.
- **Drawer:** ovvoru role-kum profile header + grouped menu, menu names screen names exact-aa, ulla Language (தமிழ் · EN) switch. Bottom nav short labels appadiye (Home/Properties/People/Payments/More, Home/Tenants/Requests/Maintenance/More, Home/Rent/Maintenance/Profile).
- **Tamil:** ella pudhu labels-kum Tamil translation serthirukken (முகப்பு, நிலுவைகள், அனுமதிகள், புதிய பராமரிப்பு, கைபேசி எண்...).

### Innum gap (honest-aa)
- **OTP login screen illa:** preview flow-la Login apram OTP irukku, aana app-la real OTP auth route kedayadhu. Fake OTP login create pannala — real SMS/OTP backend vandha dhaan andha screen add panna mudiyum. (Tenant Edit Contact-la irukura demo OTP pazhayadhu dhaan.)
- Preview link direct-aa paaka mudiyala, adhanaala approve panna preview spec vechu dhaan align panninen; bottom-nav short labels-um sila section subtitle-um andha spec-la irundhu reconstruct panninadhu.
- Demo login names (quick demo accounts) pazhayadhu dhaan — real Supabase data vandha unga real names varum. Mock data empty-naala dashboard-la ₹0 / 0 theriyum.

### Run panna
1. Zip extract panni **puthu folder**-la vechukkonga.
2. Pazhaya project-la irundhu **`.env`** copy panni indha folder-la podunga.
3. Terminal:
```powershell
npm install
npx expo start --tunnel -c
```
4. Expo Go QR scan panni Admin, Manager, Tenant moonu login-um test pannunga.

### Verify panninadhu (indha round)
- `npx tsc --noEmit` — pass.
- `npx expo export --platform web` dummy Supabase env + mock — pass.
- 390×844 screenshot check: Welcome, Login, Admin Dashboard, Admin Properties, Manager Dashboard, Tenant Home — overflow illa.
- Real Supabase login / native build innum test pannala.

## Exact preview match (2026-12-24)
- Source of truth: user-uploaded `Manara_Properties_UI_Screens.html`. Ella 75 screens-um (Admin 25 + Manager 25 + Tenant 25) preview layout, names, labels, sections, order, sample names/amounts/counts/statuses exact-aa match panniyachu.
- Ippo display aaguradhu PREVIEW SAMPLE DATA (temporary) — real backend values innum display-la wire pannala; backend/auth/logic appadiye irukku, apram real data connect pannalam.
- Welcome/Get Started/property photos preview HTML-la irundhe extract panni `assets/images/preview-*.jpg` vechurukken.
- OTP screen preview maari irukku; OTP backend illa, verify panna role home pogum.
