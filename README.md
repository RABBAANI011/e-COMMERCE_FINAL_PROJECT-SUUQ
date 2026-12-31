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

- Alaabta, qiimaha, tirada: `src/data/products.js`
- Sawirrada: `public/products/`
- Magaca dukaanka iyo kharashka gaarsiinta, iyo mawduucyada cabashada: `src/data/store.js`
- Midabka: `--color-accent` ee `src/index.css` (sawirka hero-ga waa `public/hero.jpg`)

Cart-ka iyo dalabaadka waxay ku kaydsan yihiin localStorage ee browser-ka. Alaabta la dalbado waxaa laga jaraa tirada taalla. Si aad wax walba dib ugu bilowdo, tirtir xogta bogga ee browser-ka.

## Cabashada macaamiisha

- `/support`: foomka macmiilku cabashada ku soo diro.
- `/complaints`: liiska cabashooyinka, oo lagu calaamadeeyo in la xalliyey.

Cabashooyinkuna waxay ku kaydsan yihiin localStorage, markaa waxaa laga arkaa oo keliya browser-ka laga diray. Si dukaanluhu uga arko dhammaan macaamiisha, waxaa loo baahan yahay server iyo database.

## Sawirrada

Sawirradu waa Unsplash (https://unsplash.com/license): bilaash, ganacsina waa loo isticmaali karaa. Waa tusaale. Markaad alaab dhab ah iibinayso, geli sawirrada alaabtaada.
