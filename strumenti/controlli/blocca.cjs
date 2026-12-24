// impedisce ai test di spedire messaggi veri
const pw=require('playwright'),l=pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch=async o=>{const b=await l(o),np=b.newPage.bind(b);b.newPage=async x=>{const p=await np(x);await p.route('https://submit-form.com/**',r=>{console.log('BLOCCATO');r.abort()});return p};return b};
