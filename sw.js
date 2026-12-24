// The app's service worker, see docs/adr/0007-offline-service-worker.md. A template: swPlugin.ts
// fills in the version and the file list at build time and writes dist/sw.js.

// The origin may hold other apps (GitHub Pages): only caches with this prefix are ours.
const PREFIX = 'pha-';
const CACHE = PREFIX + '1383d155294eae19';
/** Every file of the build: [path relative to the scope, integrity]. */
const FILES = [["README.md","sha256-jakJRrdgzOIeyf98w2PY75OQZ9s9jwL1ICUMHc66wxw="],["assets/AnalyzerPage-C25L5g-h.css","sha256-1DW7ULANm7Yhp6lcgCmY20WZ437d1v2tZVBfc6JsZK4="],["assets/AnalyzerPage-CtxWWdjH.js","sha256-XFEmwnDrS3xAK17aiFKyURtAhVxxUMKAaaFdCl0VAzg="],["assets/BbResult-DSHQ6xP6.js","sha256-+7R6Nn9xenwd5mu0tv3Ipf2n1/n3Pzo58PDYPr7GZiM="],["assets/BbResult-DYkHczhH.css","sha256-UgONoympQPgvYTj/tLn93Ud+KguMMPKTyPsMMo3Ibo8="],["assets/CalculatorsPage-BLpLUEpF.js","sha256-NLp4FbbKWbz3oFLIYoZcDSe2QqXK2nRt3MWIMh0fWXY="],["assets/CardInput-19Zci0zk.js","sha256-Dgbmx5lgU4Jy8WGNck9uuAM0YF7js3GZXss+ST30S9Y="],["assets/CardInput-CX8xc9a-.css","sha256-Q18BPkl7g8boQ0prsj/8E6Ba+hKenBML9iaRNWrOS+I="],["assets/CardPicker-0xLu725m.js","sha256-ywsPfwHZh89NVUtYKzIZ42/q8Lp629TMmITWFBHlOys="],["assets/CardPicker-BoRl3YHn.css","sha256-J+Q/dKVBuEmlADVobFuLgd4bnJr2HMH81YArw7YSoZw="],["assets/CommandPalette-C_9OZbFA.js","sha256-DD5vt0tS6on+nqvMeecRuPSFoCppvKNrHBHvozt8L8w="],["assets/CommandPalette-DKb8UOI1.css","sha256-vPTNx0kHwrlTGdDlQw5Cl5noeNPo0TY7XVr0Pk+m7uU="],["assets/Dialog-Bgn7Rj53.js","sha256-jguxB6YkqriWs+Ba6cjmf4Q/56/tujg/ZkbLomAXlFM="],["assets/Dialog-Do4lTqta.css","sha256-qsymI0gQbIUVXaeT9b5gvpN7Rub5je3KC4MQzC777DE="],["assets/EquityPage-2ESMxL18.css","sha256-GTee9TDeixfGwwqAJ37ked4r3BokXT+PVZ6gqnAAMPw="],["assets/EquityPage-9VDTC0oQ.js","sha256-iy+If54IXDeZ826bUx/62n7PBKS/VeuYH/80EE/H9Og="],["assets/HandGrid-BfAp4Rfe.css","sha256-uQ/QT2VdSiUSqEDQ15w/U+X6iKP1PhP6LXgJmsSd5VU="],["assets/HandGrid-Cym1u6sO.js","sha256-6tsDlz4/OMY7Ywj4fhccID6j48ZXEDvg6OK6/AvuWEY="],["assets/HomePage-CZS1gKHj.css","sha256-Uqbro7kRHBoKEucBUWVimwTB0Ilz+t7oDS5Bnp0PYEI="],["assets/HomePage-CmPMaIl_.js","sha256-cr0LPLLBl2HJfJZHaIJicoQJzmBXqKWPDcN67K5lh4o="],["assets/LearnPage-DXfcy8rd.js","sha256-TAi5OH/jUESV/GVc3sAApwnFp2MYI1Lbku7TGI7v51E="],["assets/LearnPage-l9JC4Aj2.css","sha256-HfvCF57C7E7gHLeD5/ztE0WjiU/pyEh1YqpWU/c7QbA="],["assets/Legend-B9RF3PnG.css","sha256-zgjerglmwfgXpLXXYa50REEbVo/wrEPGigOIzzOsk3Y="],["assets/Legend-BwHp6Sd2.js","sha256-p6YiXd0dnKdg81uO2OwHDAoyz1abW3nerycTCAcpi4I="],["assets/LineChart-Bcrx2czP.js","sha256-SgVCu07QdA4X4BEE18xbzYvJJkuqpwUv1JhJfjKmbhQ="],["assets/LineChart-CRgMotmj.css","sha256-Sug+2T/ewPbpQqQqRYsmr0PIrxGAyAAkDCPTvlYmeFg="],["assets/LoadHandButton--Ugjt3Lq.css","sha256-6TC0ftrB6qAr7U2G2YeBMqpylm0vAI7Yszet3PbpGrc="],["assets/LoadHandButton-Bh1XkH6e.js","sha256-pBH2JjTS+rMmLZyz00Tcc2ss95yMxR+paI4sCNTeKVo="],["assets/NumberField-BWJ06rAe.js","sha256-RkD+aBf2AhLOU9+e+HMvDGSDWUDh+etmPH8pIXTSuoQ="],["assets/PageHeader-B8aDMClV.css","sha256-kcnfUoWcKADm/2bCE6vIwkwrJiSDUzYckrtBm7PoIB8="],["assets/PageHeader-DMsSL487.js","sha256-dzv8GKwYCyTSJMkQeujqRUbZP9IKLujEHigspoFjWgw="],["assets/Panel-BCzxEpLt.js","sha256-Fp+dXEtIoS53BXSq6LDz1IRiSJ7g8IbFfDnl/1ShjA4="],["assets/Panel-LyEyU9PF.css","sha256-KZrtbPaMPkTh19dcJo/t1ifUk2YDnIRmMRU4weTT0/4="],["assets/PlayingCard-DyKpUjP9.css","sha256-fcAy1hMxK8nhJLzA8VHHXpef+nKLeTmfdWbL2/YJZKM="],["assets/PlayingCard-KRthJfmd.js","sha256-91zoizaJNhdhHbHHMUACAXcAwEPBWwj2BxcbHcfnOjI="],["assets/PreflopPage-Txc5S_5b.css","sha256-qhp9neeyHEENEW6e/Yp8nTZp9KCa6hChanmb9B9cX9o="],["assets/PreflopPage-oWeWs3-c.js","sha256-Mub/uid89566435E7Zy3jGqwSXWUgi3kzsOtTbqg9aM="],["assets/RangeEditor-BZvcaP26.css","sha256-qoy8scHR9w6L/CfLWC44k7UvEHs3IsV+cWMOi15ai1M="],["assets/RangeEditor-CC_HXpNo.js","sha256-RUzZXdWZnCN3fh9VbqkTzU7QQ52spXUGSYQ7KkzblVk="],["assets/RangeField-CWwUiir5.js","sha256-J2ihg15ilyEwNk+WUf1UIvveHCw8YLjxyAJGUids14c="],["assets/RangeField-T_Q7OiXX.css","sha256-/aZyyQS5Abjjqu0QWGeNuXCJLj7OQVkLFlzGOMNDsBQ="],["assets/RangeText-DFfGAMx6.css","sha256-pfG9mgVIKGrG7nI/wBXn4IMiqZ9MZDBKYlk1rPjdD9A="],["assets/RangeText-EAKNj3IL.js","sha256-ZvdWmr+IWD33j6gPw3nyGR4kdOhqyOxB9HGPkUudeF4="],["assets/RangesPage-B4NDt3WJ.css","sha256-VYFoQU1BNCiFZ0CXBluh/wvUTPpVr5zh5GrN7UUArT8="],["assets/RangesPage-BhbSJiie.js","sha256-mDOTbIMvucjyOOO4BKIzXqgpqi3xXleijRP3NVs4He8="],["assets/SelectField-Bh3aMMTu.js","sha256-K2rydX5XR73RQJAheVrOkZWF35FNO/VOXJ23sSFE+Sg="],["assets/SettingsPage-DHv2A2Xq.js","sha256-cFFwpSdU/4KJxnWliQO3R12+2lckNl5pWW0ooi6QFuc="],["assets/SettingsPage-DvBoDWeK.css","sha256-wJ82JbUO2dn+9vxjfbvrtQO58TZvK0DJyxKXcEtZ7n4="],["assets/SolverPage-8Ei2ylb8.js","sha256-trXMGNn1r8Ie9lBSS44/KPyM+xD/tiOFVlk/Ejcknrw="],["assets/SolverPage-DgSBwE0a.css","sha256-kdBz5Xq2YN2FtQdaffUfGM8RKC/CAQDLo5sdm1Ow7qI="],["assets/StackedBar-bMpSKXNQ.css","sha256-yh8l+cwR0e6B2GOavWLbd8RVfH4Z51K52RBGu9/AHR4="],["assets/StackedBar-wCflRiGz.js","sha256-kYGLiVyetZQyNwh56zS4fOtr7fmbVftdtUSHvZD1j78="],["assets/StatTile-BKBDg2Mc.css","sha256-AIgfu4bY7E6pAmkoOqSuTFzFnAWDlUHNzFA/aIWUzGg="],["assets/StatTile-CEgVcLv6.js","sha256-Iq9fYf6UvQ2d9V+IfDOk6imw/CNNPoqD7s7vH/XYVgA="],["assets/Tabs-BID6oD0I.css","sha256-IUHLSznAHFBrhnoi+PyXS3gHw9PbTXZ/GDu3/aEGM+s="],["assets/Tabs-d8g0IRch.js","sha256-QeKQbfjhIH5HdUNIO6zg3bQPinAAj1xoZrupcfW5VZU="],["assets/TournamentPage-BTv-Qc9w.css","sha256-RvYyQmEC0uk3e/Ykk6p7dQooj0g+B4FX/G7WgrFtP6s="],["assets/TournamentPage-CNTFHoVx.js","sha256-IaUG7zaTA2zaw1hLwrWwTDce9+/dyTVdtLxewKOnq8k="],["assets/TrackerPage-DOmYR07-.js","sha256-unAtJ43dykGg/dw35ctLyXzn5DJUTqRh4fEXpDvhb4A="],["assets/TrackerPage-PNgVmZLb.css","sha256-BelfrYttxO7anCD80vLKgHYOaPBfLBBEVoMsC6rOqnQ="],["assets/TrainerPage-CNXYrJiz.css","sha256-bW9QOJRBjLQjKvMDmRcFxMePOUeDTH1Vcb0LUXLSL1k="],["assets/TrainerPage-CcnkQD1K.js","sha256-svjwQebCef2iw5tCZZFidNFwWnwPO7qdu5dpWubGfyA="],["assets/anteCharts-DwZieISn.js","sha256-fUzudDq4LWh/VKzV5r97zMJAbdZ+BO3KRsbL+m7v3EA="],["assets/boardClass-Dxn67tbT.js","sha256-cLKriRL5lFzYv7YlEx26YF4bzaAVLcPb5LjAMHPEsHk="],["assets/calculators-BwG0CnQL.css","sha256-hecE4rayWLUExLzScb6ATc6W8J0RDypnyx3qsIthZp8="],["assets/calculators-DL-A_rVv.js","sha256-d4JMp1b2a2y6A664K2CKoUaepBJ/Xahw5EjZLqlffUk="],["assets/calls-C5TgQQaf.js","sha256-gON855NwECdMT6CviTXPKurlEm81TQ9DG+oW722A/RM="],["assets/chartOverrides-BvEHM2EV.js","sha256-H2YtBEnASvAxZ63pCmIKliaMj9C9+yE2dTyIyzlRAQE="],["assets/course-0JXuxrI2.js","sha256-6iyVIbLl5JBb3v1BFTsJaDWKWyO+BeYR2WVviHN7JnM="],["assets/drillIds-C6p5-bVk.js","sha256-O2x4yAuzQqAQJnsio675+wGxmI2M0VmrHRBnfwgzrto="],["assets/engine-BQYWyOVE.js","sha256-dYslN6ssGHxYiAK0jSGhdtNIonV2ToEhBCwHeqQT93k="],["assets/field-DYdUdEMV.css","sha256-RJBTDXQAaWU4R3p7PgntiktmX/5rlHphD7Uv1n6Xcgw="],["assets/field.module-QK07lk4F.js","sha256-We2QKiyZtQGv8nYKGjvKkkZIVF0EWMYWZEFpmhQKu+Q="],["assets/formatShare-CNhbEJwM.js","sha256-5kVe54WVCDV9FEchZkuru1DPn2scOMFL3r/AgWqOpPQ="],["assets/formatShare-DMDXfAY7.css","sha256-fEu3Nod48pRy7nJEeAvSwOKzkagpnrgE5r7XX8T05CA="],["assets/glossary-TE_k8rVp.js","sha256-+cvZxx52+Asc8DVFlm2MbmMzoWhTjoZBTv/tPcJ9K8Q="],["assets/grid13-CHLKxH5R.css","sha256-/zYkeodMCElSKvuu2bTuCjEcUcsBPFi1Zbfi9g36RXg="],["assets/grid13.module-COuTASGs.js","sha256-NotMqHmrhYFRmfMUvybOHgl/fsRxkdEZ8Jr5qsDsjSU="],["assets/hand-Bqz_eIt1.js","sha256-p3f3A3QdXfT5gzK0Di4/PQy4KE2diHL+5OkgxByS4aY="],["assets/handDocs-B_u_xTH0.js","sha256-ldfQdy17T6BbBN5VghQTER24pZNZCx2Yholc3poX8I0="],["assets/handHref-HH8r6zIu.js","sha256-KWtSdeXDRRHsa5bSBHIsq/BWK+UzeYXYmX3TlupiQ9Q="],["assets/index-BvmlIOoI.css","sha256-jgIhzUbSfByg2cPw8grztGC6z1xsP1RNEtqlXCnixWw="],["assets/index-CntwBPeO.js","sha256-11uBk4/u5Zst1R26ziCpfg1AvfEclOVDH1yC3cZMxn4="],["assets/links-BBf2paAO.js","sha256-4FfT/U2FIf9R2RxIPN0AfyajHEVpqfX+0aixZ+70P78="],["assets/links-CbKBADDg.js","sha256-3krArSQYpncuFLLZvL6zaydAxUaPJb+JZZ2bwAuM1s0="],["assets/mistakeProgress-BsBZWg9P.js","sha256-Zph1E+YU6KXFjT69PwPly4iHLth+FEq9AXv7hVs21aA="],["assets/noteDraft-WP6JGFHW.js","sha256-tgpzmVCWsLc1FMwPcmRAMoahBcg1RPKng8U7pBdAcyU="],["assets/persist-BUan-8Uq.js","sha256-stgbAGu7rhoN3F4R8ME3VnvLykoQ2NIfT/kFdBpcCjE="],["assets/position-BJgZpw2x.js","sha256-kCfVzd4dWIFEcC2quxSxDaXBitheTBPP7oGQV49DBr4="],["assets/progress-ByTQBZdt.js","sha256-qJcCTq+tOcnSOeqFHZ1O37P6ej3/sYN7wA/1aAO5OKU="],["assets/pushFold-BpGoPs0E.js","sha256-7NB74PqAHoOx49di/WbW4GK6WzKhKqf2Mql1lHVsNAs="],["assets/rangeNotation-DBjLa577.js","sha256-H0A093ynL/chKUq9JGfnr4XoCkgpzYmynj0elHR+sSM="],["assets/rangesBefore-XJjjKeQh.js","sha256-tS8lf2D7lorIhIM5xi6LRCNZWq7GAM8F7DtII6JOqAs="],["assets/reviewDoc-C4XkH3gA.js","sha256-BCAnHg1HexGH6c+e8PgVH09wb+IN8CQ/SGKifEZIndo="],["assets/runJob-Brfj1DLW.js","sha256-jDnBOZWiECWcohkEl0S00rcIITW8yl1Ze2+CkucInuE="],["assets/savedRanges-CYAipSSG.js","sha256-KsYf1AuenywmnoXl8If2QpasSbv+PO8gQBJG5hizpbA="],["assets/session-yenC7jMP.js","sha256-s0ar1TxUszpwPE3HF+TtBYdcvpjUQjzYR3OiG1Wx2Eg="],["assets/shortStackData-CNQYHY5U.js","sha256-U5gETCayqr+TG8zL0YVDOQOwrSSc5Fquwh7Rz0ThF+Y="],["assets/solverPart-Ckcp_ibQ.js","sha256-UGQ2GJcEHQbhjV6p9zCSFZ9kX04DjStdFYW0oKaaUjQ="],["assets/toolSpot-Bsl7ww6s.css","sha256-tc2X/fZ/4Fz7cd7o//kNrmFgdexgI2zbjkm0RZroGJA="],["assets/toolSpot-DOzBgTJ3.js","sha256-3yl59trc++9zqVOtFbEp+TaajW221JbxsJ5epmJCoaM="],["assets/useDraft-CpiWB-Ss.js","sha256-w2YlJVGg/o8eYfQ3oBIvEcbS++ULbUZRho4ZIOITsVY="],["assets/useHands-DFlTjmty.js","sha256-bEXkKx2WvH9wL8WE6uzwIgk4S6weR/gTjyUs28ae3E4="],["assets/useJob-CWReiNOr.js","sha256-ToJV/4K+vcvV8kEGzigcyFgEn8ciF0LFHt1xVMpv+1s="],["assets/usePostflopMistakes-CbhVGc78.js","sha256-z9mpq9t5GOwlY0Hlcn+2Yu6aie4Pptp8Z0hLKdwC3cI="],["assets/useSavedRanges-BbVKiLR-.js","sha256-uX/29Lqt1rAp5+7D1u/ITtfbf4EG/WvggJIfQwuvSZY="],["assets/worker-DKZWFw2S.js","sha256-xc90gEwtO/UtWdUTEJQc/Yv50ODyZtC4Z3S+yYmfmj4="],["icon-192.png","sha256-jeayFiJh3R5I4bHdbDBJ3tIE5gi/XyHDcCQDZRwZTiU="],["icon-512.png","sha256-qrToAlOdDTjxW/pW/usmm0Ln9wxa/rUTtaYWBj7+W6E="],["icon.svg","sha256-pxzPn4xtDHkC4x7nOJH2uH19pOd5pR4Nvr0Gbti/ud8="],["index.html","sha256-nkKs0R/2vhLTt7Uy5ySnRbN4WJ7N6FvKCBrFAjNdNJk="],["licenses.md","sha256-cRIA7Qkdw6JxS/6VvYAwl/AErBq3HBzWyLEiZGau9gk="],["manifest.webmanifest","sha256-pxsXsVijOBgs/zDdJF5pkvh+UCLDDyADtVO2oep22X4="]];
/** An entry that says when the version of a cache was last activated. */
const MARK = 'sw-activated';

const inScope = (path) => new URL(path, self.registration.scope).href;

/** All or nothing: on any failure the version that runs now stays. */
async function precache() {
  const existed = await caches.has(CACHE);
  try {
    const entries = await Promise.all(
      FILES.map(async ([path, integrity]) => {
        const url = inScope(path);
        // The integrity keeps out cut off files and files of another version (a stale CDN).
        const response = await fetch(url, { cache: 'reload', integrity });
        if (response.status !== 200 || response.redirected) {
          throw new Error(`${response.status} ${url}`);
        }
        return [url, response];
      }),
    );
    const cache = await caches.open(CACHE);
    await Promise.all(entries.map(([url, response]) => cache.put(url, response)));
  } catch (error) {
    if (!existed) await caches.delete(CACHE);
    throw error;
  }
}

async function activatedAt(name) {
  const mark = await caches.match(inScope(MARK), { cacheName: name });
  return mark ? Number(await mark.text()) : 0;
}

/**
 * Keeps this version's cache and the one that was active before, for tabs still on it. Caches
 * created after this one belong to a newer worker that is installing or waiting.
 */
async function tidy() {
  const cache = await caches.open(CACHE);
  await cache.put(inScope(MARK), new Response(String(Date.now())));
  const names = (await caches.keys()).filter((name) => name.startsWith(PREFIX));
  let previous;
  let latest = 0;
  for (const name of names) {
    const at = name === CACHE ? 0 : await activatedAt(name);
    if (at > latest) [previous, latest] = [name, at];
  }
  const older = names.slice(0, names.indexOf(CACHE));
  await Promise.all(older.filter((name) => name !== previous).map((name) => caches.delete(name)));
}

/** Own cache, then (not for the page itself) a cache of an earlier version, then the network. */
async function respond(request) {
  let key = request.url;
  const page = request.mode === 'navigate';
  if (page) {
    const url = new URL(request.url);
    const plain = url.origin + url.pathname;
    key = plain === inScope('./') ? inScope('index.html') : plain;
  }
  const own = await caches.match(key, { cacheName: CACHE, ignoreVary: true });
  if (own) return own;
  if (!page) {
    for (const name of await caches.keys()) {
      if (!name.startsWith(PREFIX)) continue;
      const old = await caches.match(key, { cacheName: name, ignoreVary: true });
      if (old) return old;
    }
  }
  // Nothing is added to a cache here.
  return fetch(request);
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache());
});

self.addEventListener('activate', (event) => {
  // Take over the open pages even when tidying up fails.
  event.waitUntil(tidy().finally(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  // Other origins, other paths and everything that is not a read go past the worker.
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(respond(request));
});

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});
