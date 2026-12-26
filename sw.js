// The app's service worker, see docs/adr/0007-offline-service-worker.md. A template: swPlugin.ts
// fills in the version and the file list at build time and writes dist/sw.js.

// The origin may hold other apps (GitHub Pages): only caches with this prefix are ours.
const PREFIX = 'pha-';
const CACHE = PREFIX + 'f4a948c2b3251e2f';
/** Every file of the build: [path relative to the scope, integrity]. */
const FILES = [["README.md","sha256-o7f4emOOTpvN6WpWRLTeRCRm1Q8lo4OFFRjUpcWCTx4="],["assets/AdviceGrid-BPmJ61lS.js","sha256-IYxKxoz/RqdVkN1z/Fwkhn+89ObaRPyuhMdfyDbqrIg="],["assets/AdviceGrid-C6g8Pd3d.css","sha256-62RKNxqdF5LERVvkciILXiOHc9ZwlQ8R7X2+FIPzWZo="],["assets/AnalyzerPage-D-NCm3zi.css","sha256-dmiYpOs03jlflJlGN1ZVBllXq2lYq+nJsGf4tUjcQ5o="],["assets/AnalyzerPage-D4ONPxGc.js","sha256-5Y6Mii12pk2Ch51SlIA10FsVrKdePkgm41/tRIpS4p8="],["assets/BbResult-DYkHczhH.css","sha256-UgONoympQPgvYTj/tLn93Ud+KguMMPKTyPsMMo3Ibo8="],["assets/BbResult-rv8dDLEx.js","sha256-+TWYRmOFPFvlNS5wkRyu6iVhqjZajQA8wMls1cOTwVo="],["assets/CalculatorsPage-BvcOBZMz.js","sha256-mwKxIC1FKffP+i+0FZprAr2dMCD+EKUAiRibGt9Iadk="],["assets/CardInput-CX8xc9a-.css","sha256-Q18BPkl7g8boQ0prsj/8E6Ba+hKenBML9iaRNWrOS+I="],["assets/CardInput-DKKB4NND.js","sha256-12Qk+aZQ0bIwDZRgdcSA1J1VTDpRpkYa4V2EYVjYCxg="],["assets/CardPicker-BnEbqfLZ.js","sha256-qKT+VEMt6hdt9usEr5VCH4lieUxJmdc3769B79vNiFA="],["assets/CardPicker-BoRl3YHn.css","sha256-J+Q/dKVBuEmlADVobFuLgd4bnJr2HMH81YArw7YSoZw="],["assets/CommandPalette-DKb8UOI1.css","sha256-vPTNx0kHwrlTGdDlQw5Cl5noeNPo0TY7XVr0Pk+m7uU="],["assets/CommandPalette-lmOJ7mhs.js","sha256-3Rp5ESm6Q6bMs3voz7StJPZKvkBL9CMrCxzA5UDF3pE="],["assets/Dialog-Do4lTqta.css","sha256-qsymI0gQbIUVXaeT9b5gvpN7Rub5je3KC4MQzC777DE="],["assets/Dialog-HK_th6oh.js","sha256-CMd19LszltZ8yoRtjqLRTvYiD4lvj0+7RQxVsziKjKM="],["assets/EquityPage-2ESMxL18.css","sha256-GTee9TDeixfGwwqAJ37ked4r3BokXT+PVZ6gqnAAMPw="],["assets/EquityPage-Agfq0hS2.js","sha256-fDJZ/MNNMeBt1hWCCmP3MW2yHhscxeV3l0936/s4QT4="],["assets/HandGrid-BfAp4Rfe.css","sha256-uQ/QT2VdSiUSqEDQ15w/U+X6iKP1PhP6LXgJmsSd5VU="],["assets/HandGrid-CLzhxlUr.js","sha256-ptOo7Gt4+1Bg7mibAHhkXK+UnFINCoNLRLjP2C+m9KI="],["assets/HomePage-BFazcbqB.js","sha256-9DfUM8c+iBY3ygLDEez5jTJ0Ti60xtb7jjMd5d90FAs="],["assets/HomePage-CZS1gKHj.css","sha256-Uqbro7kRHBoKEucBUWVimwTB0Ilz+t7oDS5Bnp0PYEI="],["assets/HowTo-C5Eth07j.js","sha256-WMu4FNOViRbLMat6AnKTvitM2ymG5WfTU7XeZ8dYj8c="],["assets/HowTo-D8LIRV6-.css","sha256-JTvG5g0irGckEjkBYWBv3Exe6h67gur2gF3z+mVsZZQ="],["assets/LearnPage-C7FtX5ls.js","sha256-vubRCkabSe33qsJbyW+WCnDXgB3QSbX9hayayvP3FDk="],["assets/LearnPage-l9JC4Aj2.css","sha256-HfvCF57C7E7gHLeD5/ztE0WjiU/pyEh1YqpWU/c7QbA="],["assets/Legend-B9RF3PnG.css","sha256-zgjerglmwfgXpLXXYa50REEbVo/wrEPGigOIzzOsk3Y="],["assets/Legend-Dz45BFr5.js","sha256-mIGKgMgRu2/rLXg8M0x92qtlBwA89epxYLkcU/Rxp1g="],["assets/LineChart-BySwG4cx.js","sha256-tNmqRYvO2toE5V//08iYQ9FY24rkgpWqFOJPwXQfSYw="],["assets/LineChart-CRgMotmj.css","sha256-Sug+2T/ewPbpQqQqRYsmr0PIrxGAyAAkDCPTvlYmeFg="],["assets/LoadHandButton--Ugjt3Lq.css","sha256-6TC0ftrB6qAr7U2G2YeBMqpylm0vAI7Yszet3PbpGrc="],["assets/LoadHandButton-XCQ2d_MO.js","sha256-GZios2ltlLgfH5k1md5iI1xsJUaTmDdsJQKB9fPs3vA="],["assets/NumberField-CqpraYQU.js","sha256-A3cnrRR1TYDGwHOu4n4BJ1niCNiPMdwAfKy5TQXY0VQ="],["assets/PageHeader-B8aDMClV.css","sha256-kcnfUoWcKADm/2bCE6vIwkwrJiSDUzYckrtBm7PoIB8="],["assets/PageHeader-CGWDI9Uv.js","sha256-vr5Md0VK8j0VioRgUsL5wWC+IKesfg1/Ut9+ZLyTXis="],["assets/Panel-BVIQvmBU.js","sha256-y8IJ1EYrJN2UDBsjB84SGtz1/UBOBXxFE/T/FBPteCc="],["assets/Panel-LyEyU9PF.css","sha256-KZrtbPaMPkTh19dcJo/t1ifUk2YDnIRmMRU4weTT0/4="],["assets/PlayingCard-DyKpUjP9.css","sha256-fcAy1hMxK8nhJLzA8VHHXpef+nKLeTmfdWbL2/YJZKM="],["assets/PlayingCard-QAPPBEPC.js","sha256-jU0iGUv4SQ/KkiwRObO/UTAzQ/syXpasT6xqOM3q81A="],["assets/PreflopPage-Txc5S_5b.css","sha256-qhp9neeyHEENEW6e/Yp8nTZp9KCa6hChanmb9B9cX9o="],["assets/PreflopPage-gk0_UTRY.js","sha256-tPjrGtJ/rfvbsu+wzw/iRpxoeUxNThxbZceNRHS5IUE="],["assets/RangeEditor-5I5ka57S.js","sha256-/6KwntK91BpQs/2agIOBWunvJXQVT0Fq6U4WKUYRZWE="],["assets/RangeEditor-BZvcaP26.css","sha256-qoy8scHR9w6L/CfLWC44k7UvEHs3IsV+cWMOi15ai1M="],["assets/RangeField-2pakIXGJ.js","sha256-PdF62ItYoUvXhYeJuY0xa0M8lcG5gP5D9eQaSHjSVsM="],["assets/RangeField-T_Q7OiXX.css","sha256-/aZyyQS5Abjjqu0QWGeNuXCJLj7OQVkLFlzGOMNDsBQ="],["assets/RangeText-ChDP0dw4.js","sha256-JQwoATPSWHIatjHebkydtK31+hePDYYePAAxWMSEWj4="],["assets/RangeText-DFfGAMx6.css","sha256-pfG9mgVIKGrG7nI/wBXn4IMiqZ9MZDBKYlk1rPjdD9A="],["assets/RangesPage-B4NDt3WJ.css","sha256-VYFoQU1BNCiFZ0CXBluh/wvUTPpVr5zh5GrN7UUArT8="],["assets/RangesPage-CbS3udol.js","sha256-fuLyTGU74ZjZJXL3XJPMUEkDDDsxww7cdBHwsyjHcKc="],["assets/SelectField-MPUawahO.js","sha256-k4CIHLVcj5tOikIi2FGRceOL+IxG0RKKP817m2UtnC4="],["assets/SettingsPage-DP5Hj0qv.js","sha256-2M0BIIjgW3Anp55lL75AVBl+ic8iWzNhVv59uhAVeDU="],["assets/SettingsPage-DvBoDWeK.css","sha256-wJ82JbUO2dn+9vxjfbvrtQO58TZvK0DJyxKXcEtZ7n4="],["assets/SolverPage-BQ-lR9vj.js","sha256-TmokB/rDXK0yq0uRwLfwCZB8r6q2tBwv0Wefv/IefVc="],["assets/StackedBar-Dz8J9BCM.js","sha256-E4o/OhlUKXJih12YYGlvrUpT4hyKeGEmoR42+4ZL8Qw="],["assets/StackedBar-bMpSKXNQ.css","sha256-yh8l+cwR0e6B2GOavWLbd8RVfH4Z51K52RBGu9/AHR4="],["assets/StatTile-BKBDg2Mc.css","sha256-AIgfu4bY7E6pAmkoOqSuTFzFnAWDlUHNzFA/aIWUzGg="],["assets/StatTile-DogR5zAJ.js","sha256-F3/v4uDF6TbwF0JUQr23vtTFTrke9up98wS+Iv4RHXw="],["assets/StrategyGrid-BLdhUGzQ.css","sha256-hZ0tBsrZGlCS7Eio+UI+n+zwYUPDl1EXxoEQlAFE35E="],["assets/StrategyGrid-D-UcLIDl.js","sha256-0wVVhOno3sFMc6sL331riWT/CkeDKdpgYT9KDCOoXdg="],["assets/Tabs-BID6oD0I.css","sha256-IUHLSznAHFBrhnoi+PyXS3gHw9PbTXZ/GDu3/aEGM+s="],["assets/Tabs-Cl4LzeiU.js","sha256-EndNaL8VveEW/pQCaIv+rep9I7qr6u92RgdQhCfO/FY="],["assets/TournamentPage-BTv-Qc9w.css","sha256-RvYyQmEC0uk3e/Ykk6p7dQooj0g+B4FX/G7WgrFtP6s="],["assets/TournamentPage-DyM9JpIn.js","sha256-G15brUP0Ge5focAp0mM6ftk4nFFkuJWeQbWYKZUPwtw="],["assets/TrackerPage-ClaEDIRO.js","sha256-8SJk2g1v5kTS3McdyOguNk/IytqZ9CD8Z5oPxhfMRqA="],["assets/TrackerPage-DxCQDTCO.css","sha256-Qw0uhOw/sYvibkZs4lFi23eHM9+001HkY9zu/3Fh18o="],["assets/TrainerPage-CNXYrJiz.css","sha256-bW9QOJRBjLQjKvMDmRcFxMePOUeDTH1Vcb0LUXLSL1k="],["assets/TrainerPage-Dk4f7sfF.js","sha256-YvjeMwbO7nnT3Q6pUyZrcLZRAbhsZ6EIu0ldRSFhBSo="],["assets/boardClass-CmYx22B_.js","sha256-ATs9glQtUTS2vMRQUdpVi5ifSrDgZMDf38jfK9bkU7Q="],["assets/calculators-B2gk2g76.js","sha256-jIidn+gvYWbEs5VlWSA7abTrCIQgkuRHwwyE4LpkkXY="],["assets/calculators-BwG0CnQL.css","sha256-hecE4rayWLUExLzScb6ATc6W8J0RDypnyx3qsIthZp8="],["assets/calls-BKl5RG8u.js","sha256-gCovYHMaMC3EdSJ8mKqzP7DCLLgoE3Wg6dkSmW6Sz+U="],["assets/chartOverrides-DGmHCqsM.js","sha256-vsYVst/hhlQOgbpKaTMprTa85kYUtaWlpD12eAJj1Xg="],["assets/course-0JXuxrI2.js","sha256-6iyVIbLl5JBb3v1BFTsJaDWKWyO+BeYR2WVviHN7JnM="],["assets/drillIds-C6p5-bVk.js","sha256-O2x4yAuzQqAQJnsio675+wGxmI2M0VmrHRBnfwgzrto="],["assets/engine-BQYWyOVE.js","sha256-dYslN6ssGHxYiAK0jSGhdtNIonV2ToEhBCwHeqQT93k="],["assets/estimatedType-Bsl7ww6s.css","sha256-tc2X/fZ/4Fz7cd7o//kNrmFgdexgI2zbjkm0RZroGJA="],["assets/estimatedType-CjM6UPtU.js","sha256-TOKcVwRMUsgjb0BmuTxOqGRKZy9H9QIM1hCxmMqYM7w="],["assets/glossary-TE_k8rVp.js","sha256-+cvZxx52+Asc8DVFlm2MbmMzoWhTjoZBTv/tPcJ9K8Q="],["assets/grid13-CHLKxH5R.css","sha256-/zYkeodMCElSKvuu2bTuCjEcUcsBPFi1Zbfi9g36RXg="],["assets/grid13.module-BrjEKZM1.js","sha256-4k1XxSHAqnRrMFbfrqSa5m5aDiKoWCpXpk7XB/zz/A0="],["assets/hand-CqAWFqi_.js","sha256-i+JcSFFciposRS0dIjd9aOMYUZrqdfpBgwuMtYy66Yg="],["assets/handDocs-ve1OG7Ey.js","sha256-VAqcgdoVmNI1qS9aNINM3z9EkxSYeQtQsIV7fpfqGN4="],["assets/handHref-B2ne3lmb.js","sha256-xeOmP4DE77AmEaOBevsjgFZt/3gf0Z1s5TjCMyt56qw="],["assets/howToDoc-BHTjJB0y.js","sha256-MlgiN5BNJKnyfi9eM6TaqEZQxENmBiITP1FDEYSrgCE="],["assets/index-BvmlIOoI.css","sha256-jgIhzUbSfByg2cPw8grztGC6z1xsP1RNEtqlXCnixWw="],["assets/index-CCtvpbYZ.js","sha256-7Us7nqtvUBDIUHWuI0fT+mCh2anw6D/FTtIfVjD+fjE="],["assets/links-CbKBADDg.js","sha256-3krArSQYpncuFLLZvL6zaydAxUaPJb+JZZ2bwAuM1s0="],["assets/links-Cdd4MsGv.js","sha256-DIzEMICyN6LFQhHGYsTwPs11XLGCSat9NPWPCwxK8eM="],["assets/mistakeProgress-DCP7zIcb.js","sha256-BgNx3ilPcCF8u7hJRuTqWkopJZAYiomdHsLzW/cYWl4="],["assets/noteDraft-hZv6IvOV.js","sha256-W3jeiMAmcxoFxbQzbaWdQzQAKQXH8VC9+01CLQ1DEFI="],["assets/persist-BUan-8Uq.js","sha256-stgbAGu7rhoN3F4R8ME3VnvLykoQ2NIfT/kFdBpcCjE="],["assets/progress-CVuiLiIR.js","sha256-hfKGs1F9gULrC8Mhjw5nc7X3k9bQy28ntOP2N1kTqeU="],["assets/pushFold-ww5TNTbq.js","sha256-/n8FWFU1fguvEERTBDDVFaK3C3OUA/MGHQp2tn3UMQ4="],["assets/rangeNotation-DBjLa577.js","sha256-H0A093ynL/chKUq9JGfnr4XoCkgpzYmynj0elHR+sSM="],["assets/rangesBefore-CCkMAgtx.js","sha256-mTyGNoGg7/65ecuqiAg0B4ppJbw+T6V7eXsJ1G/E0So="],["assets/reviewDoc-BWmESy7Z.js","sha256-eI1YrYypUbVJL6DQGWzEdK6xZHUbigCdpm4nlvkqgfw="],["assets/runJob-B4kUO-f7.js","sha256-NQv96f4I86D1vtLPywUFl9AYpn3I3KxjGY97LSvIquA="],["assets/savedRanges-mEGWBgYN.js","sha256-CDMoGHUIKyMBqaqUR2Ok7qDnf/3r1CePQA9vBIpnkRw="],["assets/session-yenC7jMP.js","sha256-s0ar1TxUszpwPE3HF+TtBYdcvpjUQjzYR3OiG1Wx2Eg="],["assets/shortStackData-CNQYHY5U.js","sha256-U5gETCayqr+TG8zL0YVDOQOwrSSc5Fquwh7Rz0ThF+Y="],["assets/solverPart-BCHeoEwr.js","sha256-JhDTjv0GLLxPDRMllXduB28OXsT6DukK8vl7218p8BU="],["assets/stackDepth-BEUjI0qZ.js","sha256-rHVYB4Y17u5HQOFvZ1r5ExShVvBckgnLiqz1Tu49Elg="],["assets/tone-Du4UMCsb.css","sha256-dD0t+MmLRH8JA57xEW3w2ex7gMzjU9nJFNQR9bvAfjs="],["assets/tone.module-DJscJf2x.js","sha256-1UeSUYAEjF7a5TqqWZ9NpPRDqiehrJUcT3GZ32QK/58="],["assets/useDraft-D-ensYwF.js","sha256-Qbxy1wTveD5hNrRv5Dr3/MSivC9xYAy9GvgJgUKLafg="],["assets/useHands-D6DbxM0y.js","sha256-fiAmuLFQEZ+i4BG8pyAaNuY2HTvy8n61guTOsUNJeOc="],["assets/useJob-DJDwWQtb.js","sha256-4co1YwjJXZ3xe43GJTB6zBhtdAc00jUkMUulfcI8c0o="],["assets/usePostflopMistakes-D_8SdSfo.js","sha256-gu1dJjSTsQF7z7AwMqyaiKV9nEnbsaBmBx9uW5gNS5k="],["assets/useSavedRanges-DHQBaor9.js","sha256-N3r+TJeRnq/lsiHLDHJa1WsPjPbyb21gDkfBOgcC7Gk="],["assets/worker-COflWMsj.js","sha256-/cq0mbD90oWrx3SmZOTkE8ApwE54qGr+1bCSsWkkVMA="],["icon-192.png","sha256-jeayFiJh3R5I4bHdbDBJ3tIE5gi/XyHDcCQDZRwZTiU="],["icon-512.png","sha256-qrToAlOdDTjxW/pW/usmm0Ln9wxa/rUTtaYWBj7+W6E="],["icon.svg","sha256-pxzPn4xtDHkC4x7nOJH2uH19pOd5pR4Nvr0Gbti/ud8="],["index.html","sha256-hLFNaaLML/zUtLFk/mmFkzKOpGMiQ74kB4rRASDADP0="],["licenses.md","sha256-cRIA7Qkdw6JxS/6VvYAwl/AErBq3HBzWyLEiZGau9gk="],["manifest.webmanifest","sha256-pxsXsVijOBgs/zDdJF5pkvh+UCLDDyADtVO2oep22X4="]];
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
