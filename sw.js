// The app's service worker, see docs/adr/0007-offline-service-worker.md. A template: swPlugin.ts
// fills in the version and the file list at build time and writes dist/sw.js.

// The origin may hold other apps (GitHub Pages): only caches with this prefix are ours.
const PREFIX = 'pha-';
const CACHE = PREFIX + '5d576d41b0bd92e7';
/** Every file of the build: [path relative to the scope, integrity]. */
const FILES = [["README.md","sha256-o7f4emOOTpvN6WpWRLTeRCRm1Q8lo4OFFRjUpcWCTx4="],["assets/AdviceGrid-C6g8Pd3d.css","sha256-62RKNxqdF5LERVvkciILXiOHc9ZwlQ8R7X2+FIPzWZo="],["assets/AdviceGrid-DD38Xmf0.js","sha256-KAmHABAr+9Wfa2CtNNySEtSr+KGP79UY7X6hmGXiyKQ="],["assets/AnalyzerPage-BIExvCmb.css","sha256-GbWEb6kxsq5bYQtL6BMxOunzc1U156Q6/1/OSUbDxIU="],["assets/AnalyzerPage-aGjeBlV5.js","sha256-kL8RmInTiVGYiBmLzxFCy5YMFApxB+Mmrr4yC74qlJc="],["assets/BbResult-B90XNKhq.js","sha256-HgDLAg5qCdyzQhyuKS3LtGzRFT9EjRpmtXnNH+SAtgg="],["assets/BbResult-DYkHczhH.css","sha256-UgONoympQPgvYTj/tLn93Ud+KguMMPKTyPsMMo3Ibo8="],["assets/CalculatorsPage-DjlTYXYJ.js","sha256-uCQ0vnFScu89o3CJWQpuYioGSGMPlP1KkmJjqAvFomo="],["assets/CardInput-CX8xc9a-.css","sha256-Q18BPkl7g8boQ0prsj/8E6Ba+hKenBML9iaRNWrOS+I="],["assets/CardInput-DBTNCx-L.js","sha256-vwp430CBOBUkvHSu80W7IN2n8t6en/lyXppnfA3KTeg="],["assets/CardPicker-BoRl3YHn.css","sha256-J+Q/dKVBuEmlADVobFuLgd4bnJr2HMH81YArw7YSoZw="],["assets/CardPicker-DI8FqVyI.js","sha256-Ffwl1vZtUW8W9ORSgICCmqpryZIgZuouGQaaBdZOHeA="],["assets/CommandPalette-DKb8UOI1.css","sha256-vPTNx0kHwrlTGdDlQw5Cl5noeNPo0TY7XVr0Pk+m7uU="],["assets/CommandPalette-DvIUwrm4.js","sha256-a7RlJ/bIVzTB4TM6j1znog+8km/UhkGKJzX1T3RtVYY="],["assets/Dialog-Do4lTqta.css","sha256-qsymI0gQbIUVXaeT9b5gvpN7Rub5je3KC4MQzC777DE="],["assets/Dialog-UZ7VktyB.js","sha256-J0Mia+V6Qq6CSOICJkZs1l2W9HX5VuBVJAlDkle9BKg="],["assets/EquityPage-2ESMxL18.css","sha256-GTee9TDeixfGwwqAJ37ked4r3BokXT+PVZ6gqnAAMPw="],["assets/EquityPage-DUKoHlSZ.js","sha256-K4XdXKIFyXa0CkFZf8XlxaW7+WYMLkC0Eqoymq0avTg="],["assets/HandGrid-BfAp4Rfe.css","sha256-uQ/QT2VdSiUSqEDQ15w/U+X6iKP1PhP6LXgJmsSd5VU="],["assets/HandGrid-CUpnHTr9.js","sha256-LO/LGFlXpJ8q9YhAzw/R5NqfHVo/WU6fHs+edZp4xmo="],["assets/HomePage-CZS1gKHj.css","sha256-Uqbro7kRHBoKEucBUWVimwTB0Ilz+t7oDS5Bnp0PYEI="],["assets/HomePage-Cf3xZils.js","sha256-Fn/rvJkWPxvYY7Sq+t8cIDd75HLwnFUov0KWK8SPzZc="],["assets/LearnPage-Y3GANFHL.js","sha256-q7eVRT3d7n5pmHfjyb9Ww0JsoeYPmrL6I5JAkWkCy3U="],["assets/LearnPage-l9JC4Aj2.css","sha256-HfvCF57C7E7gHLeD5/ztE0WjiU/pyEh1YqpWU/c7QbA="],["assets/Legend-B9RF3PnG.css","sha256-zgjerglmwfgXpLXXYa50REEbVo/wrEPGigOIzzOsk3Y="],["assets/Legend-D2Kh3c6q.js","sha256-rav/2Jw7oJHFlti41C09WTUTpc19qhBZVSwD4j36Q0c="],["assets/LineChart-CRgMotmj.css","sha256-Sug+2T/ewPbpQqQqRYsmr0PIrxGAyAAkDCPTvlYmeFg="],["assets/LineChart-DmW0CtJ1.js","sha256-u8uL9hLRA955xbvTDgaa72TnMf//06T2Tu71xTw/trE="],["assets/LoadHandButton--Ugjt3Lq.css","sha256-6TC0ftrB6qAr7U2G2YeBMqpylm0vAI7Yszet3PbpGrc="],["assets/LoadHandButton-B6sbkw3T.js","sha256-h/4dR+bz82wBmRoW8KrViMtLvLwvoUZ+KG3CGh2gsC0="],["assets/NumberField-QaN-CFiz.js","sha256-ujNxOidD4qZQqRKmZUFEyxj2zITy45LTn7WTbIYj0fY="],["assets/PageHeader-B1ePbYLc.js","sha256-MzASt0szNCmsOX3/tCbB9T5KCPAazuoHqSXspRXwtBw="],["assets/PageHeader-B8aDMClV.css","sha256-kcnfUoWcKADm/2bCE6vIwkwrJiSDUzYckrtBm7PoIB8="],["assets/Panel-DnXnYkPg.js","sha256-q1A1XWXGDfz2CidBrXCZI81fiPC8rJvDxOqiW1J1rwE="],["assets/Panel-LyEyU9PF.css","sha256-KZrtbPaMPkTh19dcJo/t1ifUk2YDnIRmMRU4weTT0/4="],["assets/PlayingCard-C2iydxEW.js","sha256-vYT1rL+cSAMEzZRIeey5/iUH0gpa6nSyHmXnCNCGB6Q="],["assets/PlayingCard-DyKpUjP9.css","sha256-fcAy1hMxK8nhJLzA8VHHXpef+nKLeTmfdWbL2/YJZKM="],["assets/PreflopPage-BeW1KyR-.js","sha256-/t+EVHZk8AlIWSXL2/CHeA+6QE9GRTsoHVh/lBQItl0="],["assets/PreflopPage-Txc5S_5b.css","sha256-qhp9neeyHEENEW6e/Yp8nTZp9KCa6hChanmb9B9cX9o="],["assets/RangeEditor-BZvcaP26.css","sha256-qoy8scHR9w6L/CfLWC44k7UvEHs3IsV+cWMOi15ai1M="],["assets/RangeEditor-BcwZoFt0.js","sha256-g2lHlsCl0CVYdd531eJ9kA1pV91zF9hzScapdg5tpvI="],["assets/RangeField-BLWExXl2.js","sha256-RCpS8UxbI+6xoSuGL/bTd2lSWVYHUEKEHc0BxTaapnc="],["assets/RangeField-T_Q7OiXX.css","sha256-/aZyyQS5Abjjqu0QWGeNuXCJLj7OQVkLFlzGOMNDsBQ="],["assets/RangeText-CcqKtlm5.js","sha256-KBFBXA3CXshJGjuu5AOxbbATtlv1K2iRrzOQ9R/gUPU="],["assets/RangeText-DFfGAMx6.css","sha256-pfG9mgVIKGrG7nI/wBXn4IMiqZ9MZDBKYlk1rPjdD9A="],["assets/RangesPage-B4NDt3WJ.css","sha256-VYFoQU1BNCiFZ0CXBluh/wvUTPpVr5zh5GrN7UUArT8="],["assets/RangesPage-SltG59IS.js","sha256-bw5vSV3hUsaFIYywZXb0ssVUGcR8OfOQc1ZBdkIyflE="],["assets/SelectField-DS974qA3.js","sha256-pMeXS70Da+memIEgmniZQ56w537ATEbIz5qYPf617FM="],["assets/SettingsPage-CrSHdsfJ.js","sha256-OGSvvYifquMvc03gNLvNCrgHRKpXzhsV83+hwTAoJbY="],["assets/SettingsPage-DvBoDWeK.css","sha256-wJ82JbUO2dn+9vxjfbvrtQO58TZvK0DJyxKXcEtZ7n4="],["assets/SolverPage-CRg-Rm0g.js","sha256-UIOJ+AW5bMh6ebAch0D0vyXzdNAcxTfY6DHyFzOzytM="],["assets/StackedBar-DmPqI1-l.js","sha256-Ni+lfZ7BPO7U5c+3oQ14a9xgTSwhCkDYB+m5wRoNOoc="],["assets/StackedBar-bMpSKXNQ.css","sha256-yh8l+cwR0e6B2GOavWLbd8RVfH4Z51K52RBGu9/AHR4="],["assets/StatTile-BKBDg2Mc.css","sha256-AIgfu4bY7E6pAmkoOqSuTFzFnAWDlUHNzFA/aIWUzGg="],["assets/StatTile-DwHi9yzb.js","sha256-imlZy+VPiUnPcz1ruX7jEGd27SNiua67R8a8BKHS+UA="],["assets/StrategyGrid-BUVknA-J.css","sha256-O5TY49FUy+yDxGmqMbjkRFepchOJ7g+TgUZvv5athRw="],["assets/StrategyGrid-Ca2oJ2g0.js","sha256-8VDkuOleoVGdqimM7FN+Q5/grnEirB/QADjS3UATlAE="],["assets/Tabs-BID6oD0I.css","sha256-IUHLSznAHFBrhnoi+PyXS3gHw9PbTXZ/GDu3/aEGM+s="],["assets/Tabs-Cl-WlV8f.js","sha256-kfYdxCPRES4v+pofoYD76XKw7kagD3TXrP3GkyVIQCQ="],["assets/TournamentPage-BTv-Qc9w.css","sha256-RvYyQmEC0uk3e/Ykk6p7dQooj0g+B4FX/G7WgrFtP6s="],["assets/TournamentPage-sUeX8phN.js","sha256-jCdmPmTKIUAv+3AdTyCsjsaI9RHHkjJ6LTKmSXc678U="],["assets/TrackerPage-B7pb_m1W.js","sha256-c6Kus6r6YLD3FSvswzh0Og0NmRrvpTBx7LvSq4mLN8s="],["assets/TrackerPage-C4YOTvvf.css","sha256-MYoQkMY34d7JiWxOoMp/geiZSpuEOYyan6SsZGGTEKE="],["assets/TrainerPage-BH5zZM6q.js","sha256-e79ZB2oCt+15WAwNnJxlVKEniwPxVgrGe6MrL0GDIvE="],["assets/TrainerPage-CNXYrJiz.css","sha256-bW9QOJRBjLQjKvMDmRcFxMePOUeDTH1Vcb0LUXLSL1k="],["assets/boardClass-5pVvp_RK.js","sha256-+lgfBeZMDicwNd52Dd+akSkZDQR8+z/BFsKwovxBQzM="],["assets/boardTexture-B5He0ixL.js","sha256-PjV1QaBtH75sD8ZYgagcEQJQYhJ/TnbZWQTB/8DB0Wg="],["assets/calculators-BwG0CnQL.css","sha256-hecE4rayWLUExLzScb6ATc6W8J0RDypnyx3qsIthZp8="],["assets/calculators-vw0Owyp8.js","sha256-R1vwhE5sbekN8uD8SHuLmOwE02mpyle4vcZAuxENtiY="],["assets/calls-2vxiYY4f.js","sha256-is2XrUlAnP04lpwV1KtXUj+KgLdIH5KN59/cDwMf9+s="],["assets/chartOverrides-DHiIGcXP.js","sha256-3yOuRO64BY9iYQRi9605R6LRGrUs+A47YFp+hYTeNsY="],["assets/cores-Dw3dwu-S.js","sha256-n8szUhcPIUyGUHvnZrrOeA83p9CFaAb2CwntaG8wOY8="],["assets/course-0JXuxrI2.js","sha256-6iyVIbLl5JBb3v1BFTsJaDWKWyO+BeYR2WVviHN7JnM="],["assets/drillIds-C6p5-bVk.js","sha256-O2x4yAuzQqAQJnsio675+wGxmI2M0VmrHRBnfwgzrto="],["assets/engine-Chobemzs.js","sha256-JeLvrJKvljH5SQMlS5gGdKhqAYBeBTndRvIFKIzl8Bs="],["assets/estimatedType-Bsl7ww6s.css","sha256-tc2X/fZ/4Fz7cd7o//kNrmFgdexgI2zbjkm0RZroGJA="],["assets/estimatedType-D4HUrFzA.js","sha256-cPnxzvx9mZV8iVCx2PEicyyXs16WlgsZfCd3jlLT1ug="],["assets/field-DIC27z7R.css","sha256-nNQG7SsdJtzo8RcBUGaBDD22DPcgoz2zvtWyo+uvz04="],["assets/field.module-BHukmyCp.js","sha256-G50rwwXIecXQ9USfUdBQAEs4XymiDXh8+rriS/jyitM="],["assets/glossary-BzCARfTo.js","sha256-gAqZxUq/adCLnW1DyiUxfOHuA18d4xCTQyxE+whmvfs="],["assets/grid13-CHLKxH5R.css","sha256-/zYkeodMCElSKvuu2bTuCjEcUcsBPFi1Zbfi9g36RXg="],["assets/grid13.module-BzyPHpNv.js","sha256-CM6mqL4DDhtU7/aTViHGXxdn0enotTBRSaX6u8LD7XM="],["assets/hand-DYv710uv.js","sha256-xAR1IlfQgawIGko0+nVqJjKp507UkqDQwFZNpVVVfp8="],["assets/handDocs-Bjbf4Q3y.js","sha256-fnjXZXtnch4eSiROkSQHcbZOoAGfpLfYVeplmiJNxSM="],["assets/handHref-Bz1sb7tb.js","sha256-lkvDl+i/Hxi3BBVk1ChfhLpdwyJMPAVfi+DJgIuBQ20="],["assets/howToDoc-BHTjJB0y.js","sha256-MlgiN5BNJKnyfi9eM6TaqEZQxENmBiITP1FDEYSrgCE="],["assets/index-BvmlIOoI.css","sha256-jgIhzUbSfByg2cPw8grztGC6z1xsP1RNEtqlXCnixWw="],["assets/index-DJNR9xUU.js","sha256-9Nq2IJWGEvMdeWdIZK081IAQsYPN+YU0CvMAiMfPNSA="],["assets/links-CbKBADDg.js","sha256-3krArSQYpncuFLLZvL6zaydAxUaPJb+JZZ2bwAuM1s0="],["assets/links-Gj5j4lsF.js","sha256-sirX4isLQTOd0qTpW+SrAYL1nsD/Nlr8aUQKbz8/UCQ="],["assets/mistakeProgress-Ds3dkraU.js","sha256-hBQxUr21PUbo5LK+8/XMZHLTvcgJzaCkuecIwamaJGM="],["assets/noteDraft-DVYpMWzA.js","sha256-DezdVNZi3NfvaamJK3iKubTIv3LzorrhjaOXcTVjVXs="],["assets/persist-BUan-8Uq.js","sha256-stgbAGu7rhoN3F4R8ME3VnvLykoQ2NIfT/kFdBpcCjE="],["assets/progress-BC-piFxQ.js","sha256-sxHTDK0FpY0X5FOlzxdOirE0fqIdxDZ1EV+zwEbIGCU="],["assets/pushFold-DiCSaDYH.js","sha256-tdTrG/DVI+1RZyBlGgfKTpJqUdH5wyVSgzKPB0T+9pA="],["assets/rangeNotation-DBjLa577.js","sha256-H0A093ynL/chKUq9JGfnr4XoCkgpzYmynj0elHR+sSM="],["assets/rangesBefore-BkPKUlNc.js","sha256-ADsfHo6IgZXMPPrtmWbhnACvWupnqwrVR4ZW0tuvqAU="],["assets/reviewDoc-c7utDD8F.js","sha256-kbuvxZNKhFAoggDAFvBXS5AAX/7Yu2xMhp0n/47kvEU="],["assets/riverWorker-BVQlPW3a.js","sha256-8tTAIkVA/R7WtoCWlSCVABYPNmwFysxqYUJKKW0vKVU="],["assets/runJob-1_xfgb-a.js","sha256-CR+3l718N0+QTeA/WTGQkogvczT80qrGQzILaRjjXWI="],["assets/savedRanges-BKPNw9_G.js","sha256-vnH3g1CiPxVYrzDGWf91rMLtW1Tx95SJ2hJbw7jpLSU="],["assets/session-yenC7jMP.js","sha256-s0ar1TxUszpwPE3HF+TtBYdcvpjUQjzYR3OiG1Wx2Eg="],["assets/shortStackData-CNQYHY5U.js","sha256-U5gETCayqr+TG8zL0YVDOQOwrSSc5Fquwh7Rz0ThF+Y="],["assets/sizeChoice-D8LIRV6-.css","sha256-JTvG5g0irGckEjkBYWBv3Exe6h67gur2gF3z+mVsZZQ="],["assets/sizeChoice-DOBV2puJ.js","sha256-DutmuXmJkOq8yT1A8ftzbSyTwZuY3o6Y5o2XHh5Bc8w="],["assets/solverPart-kve_vxeK.js","sha256-TM/SlnSS7KUuH9OuaBbRVUXpL28PBJLoZyKyJF3izq8="],["assets/stackDepth-BEUjI0qZ.js","sha256-rHVYB4Y17u5HQOFvZ1r5ExShVvBckgnLiqz1Tu49Elg="],["assets/tone-BfvA1qlu.css","sha256-31OFJJ1v18pX/ilC8yW4DGX6YcKs/DXiUdC7bqYhtgk="],["assets/tone.module-ZE6Hfy3g.js","sha256-PHUtottU5i8QIztfK68hGxqUUFcrLt1RbCe4jftAPNA="],["assets/useDraft-DSsijT8a.js","sha256-BfZXUmUF0INkHDBug1TxOR0usxh5x2UClou6FQyRgOY="],["assets/useHands-DYMb_9TE.js","sha256-yPMtWWdxoB2VvOX/83e1alws5VEgWgYP0E+3oNA5DYM="],["assets/useJob-Cq_Mc6cz.js","sha256-Te5unpNDXUuM35j+9jsxjilBhXqxpuil6mDqubXmHLk="],["assets/usePostflopMistakes-B2wOpaSY.js","sha256-rF5cdXTAWrvvgyimGcKPNdtiz5ljTrgfIWnv/otu8g4="],["assets/useSavedRanges-C1KazMNb.js","sha256-HDnXBQtxaQ3VP5/2yzrPrzluhtpv/DD4vBd1hkHv128="],["assets/worker-DKuWTK4j.js","sha256-EjYsCLRdOFCzQdZ3X8FBIWbu2rHmwOz9FJMH8XF6tSU="],["icon-192.png","sha256-jeayFiJh3R5I4bHdbDBJ3tIE5gi/XyHDcCQDZRwZTiU="],["icon-512.png","sha256-qrToAlOdDTjxW/pW/usmm0Ln9wxa/rUTtaYWBj7+W6E="],["icon.svg","sha256-pxzPn4xtDHkC4x7nOJH2uH19pOd5pR4Nvr0Gbti/ud8="],["index.html","sha256-eVtHPwBgdx+bvLmFTQhxQMCzPoJ3Y9LILAaRjTiiyPY="],["licenses.md","sha256-cRIA7Qkdw6JxS/6VvYAwl/AErBq3HBzWyLEiZGau9gk="],["manifest.webmanifest","sha256-pxsXsVijOBgs/zDdJF5pkvh+UCLDDyADtVO2oep22X4="]];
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
