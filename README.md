# Suuqa

Dukaan online ah oo tijaabo ah (React, Vite, Tailwind CSS). Lacag dhab ah ma qaado.

## Sida loo shido

1. Ka soo deji oo ku rakib Node.js (22.12 ama ka cusub): https://nodejs.org
2. Terminal ku fur galka mashruuca (kan `package.json` ku jiro), kadibna qor:

   ```
   npm install
   npm run dev
   ```

3. Browser-ku keligiis ayuu furmayaa. Haddii kale fur http://localhost:5173

`npm run build` wuxuu galka `dist` ku sameeyaa nuqulka internet-ka la geliyo.

## Meesha wax laga beddelo

- Alaabta, qiimaha, tirada iyo sawirrada: bogga `/admin/products`, adigoo admin ah
- Alaabta tusaalaha ah ee dukaanku ku bilaabmo: `src/data/products.js`
- Magaca dukaanka iyo kharashka gaarsiinta, iyo mawduucyada cabashada: `src/data/store.js`
- Midabka: `--color-accent` ee `src/index.css` (sawirka hero-ga waa `public/hero.jpg`)

## Akoonnada

- **Macmiil:** `/login` ayuu akoon ka samaystaa. Dalabka iyo cabashada waa in la soo galaa. `/account` wuxuu ka arkaa dalabaadkiisa, xaaladdooda iyo cabashooyinkiisa.
- **Admin:** `/admin` wuxuu ka maamulaa dalabaadka, alaabta, macaamiisha iyo cabashooyinka. Dalab la joojiyo (Cancelled) alaabtiisu waxay ku noqotaa tirada taalla.

## Labada hab ee dukaanku u shaqeeyo

1. **Demo (sida hadda):** `src/data/firebase.js` waa `null`. Wax walba waxay ku kaydsan yihiin browser-kan oo keliya. Bogga login-ka waxaa ku yaal badhanka "Open as demo admin". Ammaan dhab ah ma laha, ee ha u isticmaalin dukaan dhab ah.
2. **Firebase (dukaan dhab ah):** akoonnada iyo xogta waxay ku jiraan database la wadaago, admin-kuna wuxuu arkaa dalabaadka dhammaan macaamiisha.

## Sida loo shido Firebase

1. https://console.firebase.google.com ka samee mashruuc cusub (qorshaha bilaashka ah ee Spark ayaa ku filan).
2. **Authentication** fur, kadibna **Sign-in method** ka shid **Email/Password**.
3. **Firestore Database** ka samee database (production mode). Qaybta **Rules** ku dheji faylka `firestore.rules` oo dhan, kadibna **Publish**.
4. **Project settings** ka samee Web app, kadibna `firebaseConfig` ku dheji `src/data/firebase.js` halka `null` ku taal. Qiimayaashani sir ma aha, xogta waxaa ilaaliya `firestore.rules`.
5. Dukaanka akoon ka samayso, kadibna fur `/#/admin`. Bogga ayaa ku tusaya "Your account ID".
6. Firestore ka samee collection la yiraahdo `admins`, Document ID-na ka dhig ID-gaas (waa ay madhnaan kartaa inta kale). Dukaanka dib u fur: hadda admin ayaad tahay.
7. `/admin/products` riix "Add 12 sample products", ama alaabtaada ku dar.

Xaddid: `firestore.rules` waxay hubisaa qofka dalbaday iyo in tirada la jarayo ay la mid tahay dalabka, laakiin qiimaha kuma xisaabiso server-ka. Lacagta la qaadayo ka hubi qiimaha alaabta ka hor inta aanad dirin.

## Sawirrada

Sawirradu waa Unsplash (https://unsplash.com/license): bilaash, ganacsina waa loo isticmaali karaa. Waa tusaale. Markaad alaab dhab ah iibinayso, geli sawirrada alaabtaada.
