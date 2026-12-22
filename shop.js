// Edit this file to change the shop's details, sarees and prices. Then run: node check.js
const SHOP = {
  whatsapp: "",   // digits with country code, e.g. "91XXXXXXXXXX". Empty: the customer picks the chat.
  phone: "",      // shown only when filled in
  instagram: "",  // full link, shown only when filled in
  address: { en: "Sample address: your shop, street and town, Kerala", ml: "സാമ്പിൾ വിലാസം: നിങ്ങളുടെ കട, റോഡ്, ടൗൺ, കേരളം" },
  hours: { en: "Sample hours: Monday to Saturday, 10 am to 8 pm", ml: "സാമ്പിൾ സമയം: തിങ്കൾ മുതൽ ശനി വരെ, രാവിലെ 10 മുതൽ രാത്രി 8 വരെ" },
  map: "Kerala"   // the address to show on the map
};
const SIZES = [34, 36, 38, 40, 42];
const TAGS = ["kasavu", "silk", "cotton", "bridal", "onam", "vishu", "wedding"];

// shortcut: the pictures are 12 fixed cells in s_*.webp, matched by position; add photo support when real photos arrive.
const SAREES = [
  { n: "Ponnu", p: 2450, t: ["kasavu", "cotton", "onam", "vishu", "wedding"], c: "Cream and gold kasavu",
    d: "The classic Kerala kasavu: soft cream cotton with a broad gold border and a full gold pallu.", f: "Handloom cotton with zari border. Hand wash cold on its own; dry in shade.",
    ml: { n: "പൊന്ന്", c: "ക്രീം, സ്വർണ്ണ കസവ്", d: "തനത് കേരള കസവ്: മൃദുവായ ക്രീം കോട്ടണിൽ വീതിയുള്ള സ്വർണ്ണക്കരയും കസവ് മുന്താണിയും.", f: "സരി കരയുള്ള കൈത്തറി കോട്ടൺ. തണുത്ത വെള്ളത്തിൽ തനിയെ കൈകൊണ്ട് കഴുകുക; തണലിൽ ഉണക്കുക." } },
  { n: "Neelambari", p: 2850, t: ["kasavu", "cotton", "onam"], c: "Cream and temple blue",
    d: "Cream kasavu cotton edged in deep blue, with small gold mango motifs across the body.", f: "Cotton with zari motifs. Hand wash cold; iron on the reverse.",
    ml: { n: "നീലാംബരി", c: "ക്രീം, കടും നീല", d: "കടും നീലക്കരയുള്ള ക്രീം കസവ് കോട്ടൺ; ഉടലിൽ ചെറിയ സ്വർണ്ണ മാങ്ങാ ഡിസൈൻ.", f: "സരി ഡിസൈനുള്ള കോട്ടൺ. തണുത്ത വെള്ളത്തിൽ കൈകൊണ്ട് കഴുകുക; മറുവശത്ത് ഇസ്തിരിയിടുക." } },
  { n: "Thamara", p: 3200, t: ["kasavu", "cotton", "onam", "vishu"], c: "Cream and lotus pink",
    d: "Named for the lotus. A cream saree with a flower-worked pink border, light enough to wear all day.", f: "Cotton with a woven border. Hand wash cold; dry in shade.",
    ml: { n: "താമര", c: "ക്രീം, താമരപ്പിങ്ക്", d: "താമരയുടെ പേരുള്ള സാരി. പൂക്കളുള്ള പിങ്ക് കര; ദിവസം മുഴുവൻ ഉടുക്കാൻ ഭാരക്കുറവ്.", f: "നെയ്ത കരയുള്ള കോട്ടൺ. തണുത്ത വെള്ളത്തിൽ കൈകൊണ്ട് കഴുകുക; തണലിൽ ഉണക്കുക." } },
  { n: "Swarna", p: 5400, t: ["bridal", "wedding"], c: "Gold tissue",
    d: "Gold tissue from end to end with a warm copper border. It needs very little jewellery.", f: "Tissue weave with zari. Dry clean only; store folded in cotton.",
    ml: { n: "സ്വർണ്ണ", c: "ഗോൾഡ് ടിഷ്യൂ", d: "മുഴുവനും സ്വർണ്ണ ടിഷ്യൂ, ചെമ്പുനിറമുള്ള കര. അധികം ആഭരണങ്ങൾ വേണ്ട.", f: "സരി ടിഷ്യൂ നെയ്ത്ത്. ഡ്രൈ ക്ലീൻ മാത്രം; കോട്ടൺ തുണിയിൽ മടക്കി സൂക്ഷിക്കുക." } },
  { n: "Kumkumam", p: 8900, t: ["silk", "bridal", "wedding"], c: "Vermilion silk",
    d: "Deep red silk with a temple border and scattered gold flowers, made for the wedding day.", f: "Silk with zari. Dry clean only; refold every few months.",
    ml: { n: "കുങ്കുമം", c: "കുങ്കുമച്ചുവപ്പ് സിൽക്ക്", d: "ടെമ്പിൾ കരയും സ്വർണ്ണപ്പൂക്കളുമുള്ള കടും ചുവപ്പ് സിൽക്ക്; വിവാഹദിനത്തിനായി.", f: "സരിയുള്ള സിൽക്ക്. ഡ്രൈ ക്ലീൻ മാത്രം; ഏതാനും മാസം കൂടുമ്പോൾ മടക്ക് മാറ്റുക." } },
  { n: "Marathakam", p: 8400, t: ["silk", "bridal", "wedding"], c: "Emerald silk",
    d: "Emerald silk against a maroon temple border, with gold mango motifs through the pleats.", f: "Silk with zari. Dry clean only; refold every few months.",
    ml: { n: "മരതകം", c: "മരതകപ്പച്ച സിൽക്ക്", d: "മെറൂൺ ടെമ്പിൾ കരയുള്ള മരതകപ്പച്ച സിൽക്ക്; ഞൊറികളിൽ സ്വർണ്ണ മാങ്ങാ ഡിസൈൻ.", f: "സരിയുള്ള സിൽക്ക്. ഡ്രൈ ക്ലീൻ മാത്രം; ഏതാനും മാസം കൂടുമ്പോൾ മടക്ക് മാറ്റുക." } },
  { n: "Kanmashi", p: 2650, t: ["kasavu", "cotton"], c: "Cream and kohl black",
    d: "Cream cotton with a sharp black border, like a line of kohl. Simple, graphic and easy to repeat.", f: "Handloom cotton. Wash separately in cold water.",
    ml: { n: "കൺമഷി", c: "ക്രീം, കറുപ്പ്", d: "കണ്ണെഴുതിയ പോലെ കറുത്ത കരയുള്ള ക്രീം കോട്ടൺ. ലളിതം, പലതവണ ഉടുക്കാം.", f: "കൈത്തറി കോട്ടൺ. തണുത്ത വെള്ളത്തിൽ വേറെ കഴുകുക." } },
  { n: "Mayil", p: 8700, t: ["silk", "wedding"], c: "Peacock silk",
    d: "Peacock teal and violet silk with gold motifs that catch the light as you move.", f: "Silk with zari. Dry clean only; keep away from perfume.",
    ml: { n: "മയിൽ", c: "മയിൽനീല സിൽക്ക്", d: "മയിൽനീലയും വയലറ്റും; നടക്കുമ്പോൾ തിളങ്ങുന്ന സ്വർണ്ണ ഡിസൈൻ.", f: "സരിയുള്ള സിൽക്ക്. ഡ്രൈ ക്ലീൻ മാത്രം; പെർഫ്യൂം തട്ടാതെ സൂക്ഷിക്കുക." } },
  { n: "Manjal", p: 7600, t: ["silk", "wedding", "vishu"], c: "Turmeric silk",
    d: "Turmeric yellow with a maroon temple border. A natural choice for haldi mornings.", f: "Silk with zari. Dry clean only.",
    ml: { n: "മഞ്ഞൾ", c: "മഞ്ഞൾ നിറമുള്ള സിൽക്ക്", d: "മെറൂൺ ടെമ്പിൾ കരയുള്ള മഞ്ഞൾ സിൽക്ക്. ഹൽദി ചടങ്ങിന് ഇണങ്ങും.", f: "സരിയുള്ള സിൽക്ക്. ഡ്രൈ ക്ലീൻ മാത്രം." } },
  { n: "Chembarathi", p: 7900, t: ["silk", "wedding"], c: "Hibiscus silk",
    d: "Hibiscus pink silk under a fine gold check, finished with a berry border.", f: "Silk with zari checks. Dry clean only.",
    ml: { n: "ചെമ്പരത്തി", c: "ചെമ്പരത്തിപ്പിങ്ക് സിൽക്ക്", d: "നേർത്ത സ്വർണ്ണക്കള്ളികളുള്ള ചെമ്പരത്തിപ്പിങ്ക് സിൽക്ക്, കടും പിങ്ക് കര.", f: "സരിക്കള്ളികളുള്ള സിൽക്ക്. ഡ്രൈ ക്ലീൻ മാത്രം." } },
  { n: "Nilavu", p: 3600, t: ["cotton"], c: "Moonlight and silver",
    d: "Off-white with silver flowers and a dusk-blue border. Quiet by day, luminous by lamplight.", f: "Cotton blend with silver zari. Hand wash cold; dry in shade.",
    ml: { n: "നിലാവ്", c: "നിലാവെള്ള, വെള്ളി", d: "വെള്ളിപ്പൂക്കളും സന്ധ്യാനീല കരയുമുള്ള ഓഫ്‌വൈറ്റ് സാരി. വിളക്കുവെളിച്ചത്തിൽ തിളങ്ങും.", f: "വെള്ളി സരിയുള്ള കോട്ടൺ ബ്ലെൻഡ്. തണുത്ത വെള്ളത്തിൽ കൈകൊണ്ട് കഴുകുക; തണലിൽ ഉണക്കുക." } },
  { n: "Vayal", p: 1950, t: ["cotton", "vishu"], c: "Paddy green cotton",
    d: "Soft paddy-green cotton in an open cream check, for workdays and long train rides.", f: "Handloom cotton. Machine wash gentle in a net bag.",
    ml: { n: "വയൽ", c: "വയൽപ്പച്ച കോട്ടൺ", d: "ക്രീം കള്ളികളുള്ള വയൽപ്പച്ച കോട്ടൺ; ജോലിക്കും യാത്രയ്ക്കും.", f: "കൈത്തറി കോട്ടൺ. നെറ്റ് ബാഗിലിട്ട് മെഷീനിൽ മൃദുവായി കഴുകാം." } }
];
if (typeof module !== "undefined") module.exports = { SHOP, SIZES, TAGS, SAREES };
