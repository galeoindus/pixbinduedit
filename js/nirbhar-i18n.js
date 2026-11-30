/* PixbinduEdit — Nirbhar manual, translated.
 * Each language keeps the same @@SECTION markers as the English source, so the
 * panel can render any of them with one code path. Generated with the Sarvam
 * translation model; edit the English strings in docs/NIRBHAR_MANUAL.md and
 * re-run the section list if you add a tool.
 */
window.PSNirbharI18N = {
  order: ["en", "hi", "bn", "ta", "te", "mr", "gu", "kn", "ml", "pa"],
  names: {"en": "English", "hi": "हिन्दी", "bn": "বাংলা", "ta": "தமிழ்", "te": "తెలుగు", "mr": "मराठी", "gu": "ગુજરાતી", "kn": "ಕನ್ನಡ", "ml": "മലയാളം", "pa": "ਪੰਜਾਬੀ"},
  langs: {
    "en": {
      ui: {
              "title": "Nirbhar tools",
              "subtitle": "Offline tools — no upload, no account, no network",
              "manual": "Manual",
              "manualtitle": "Nirbhar manual",
              "footnote": "Every tool runs inside this page. Results are added as a new layer, so your original stays untouched.",
              "source": "Source",
              "design": "Whole design",
              "layer": "Active layer",
              "close": "Close",
              "newdoc": "Open as new document",
              "download": "Download",
              "apply": "Add as new layer",
              "usepalette": "Use as palette",
              "fromimage": "From the image",
              "harmony": "Harmony",
              "useharmony": "Use the harmony as palette",
              "paletteset": "Palette replaced",
              "nosource": "Nothing to work with yet — draw something first",
              "pickfiles": "Choose at least one image first",
              "pickcollage": "Add at least two photos to build a grid",
              "working": "Working…"
      },
      tools: {
              "cut": {
                      "desc": "Removes the background from a photo, logo or scan and keeps the subject.",
                      "how": "Choose Auto to sample the four corners, or pick a colour to knock out. Raise Tolerance when leftovers remain, and lower it when the subject is being eaten. Edge soften keeps hair and antialiased edges clean, and Clean colour fringes removes the coloured halo. Remove specks and fill holes tidies the result by dropping stray dots and painting over gaps inside the subject. Set New background to a colour or a gradient, and switch on Soft shadow for a product-photo look."
              },
              "clear": {
                      "desc": "Improves a photo: white balance, levels, noise, haze, clarity and sharpening.",
                      "how": "Leave Automatic recipe on for a one-press fix that reads the photo and chooses the strength itself. Turn it off to set each step by hand. Use Clarity for punch and Sharpen last."
              },
              "zoom": {
                      "desc": "Enlarges the design two, three, four or eight times without blurring the edges.",
                      "how": "Use Lanczos for photos, Bicubic for smooth graphics and EPX for pixel art, because EPX keeps diagonal steps sharp. Sharpen after adds a little crispness to the enlarged result."
              },
              "tone": {
                      "desc": "Gives the artwork a printed or graphic look: halftone dots, duotone, gradient map, pencil sketch, and a colour-blindness check.",
                      "how": "Halftone turns the picture into dots for posters and zines. Duotone and gradient map recolour it with two colours. Pencil sketch draws the edges. The colour-blindness check shows how the palette reads to a colour-blind viewer."
              },
              "tile": {
                      "desc": "Makes the image seamless, so it repeats without a visible join.",
                      "how": "Leave Seam blend at zero for automatic strength. Apply the result, then use it as a pattern background, a game texture or a wallpaper."
              },
              "pal": {
                      "desc": "Extracts the colours of an image and builds matching colour harmonies.",
                      "how": "Set how many colours to pull out and the tool reads the picture. Pick a base colour and a harmony to get a ready set. Tap any swatch to make it the primary colour, or replace the palette with the harmony in one press."
              },
              "paper": {
                      "desc": "Builds a real PDF file, with no library and no print dialog.",
                      "how": "Choose the page size, orientation and margin, and add extra images as more pages. Press Download and the PDF is written on your device. Text and images stay sharp because the page is embedded as a high-quality JPEG."
              },
              "sheet": {
                      "desc": "Exports an app icon set as a single .ico file, or a sprite sheet built from your visible layers.",
                      "how": "The icon mode writes 16, 32, 48, 64, 128 and 256 pixel images into one favicon.ico. The sprite mode lays every visible layer side by side on one PNG, ready for a game engine."
              },
              "vector": {
                      "desc": "Exports the design as SVG, so text and shapes stay editable vectors.",
                      "how": "Keep Include painted layers on to place the pixel work as a background image inside the SVG, or turn it off for a pure vector file. Open the SVG in any browser, Inkscape or Illustrator."
              },
              "art": {
                      "desc": "Generates original artwork from a written description.",
                      "how": "Type what you want and pick a style: colour mesh, waves, Bauhaus shapes, rings or a grain gradient. Change Variation for a different picture from the same words. This is procedural composition made from your words, not a downloaded AI model."
              },
              "id": {
                      "desc": "Crops a photo to passport size and lays many copies on one print sheet.",
                      "how": "Pick the size your country asks for, the print DPI and how many copies fit on the sheet. Download the PNG and print it at the stated DPI for a correctly sized photo."
              },
              "collage": {
                      "desc": "Lays several photos on one grid, cropped to the same cells.",
                      "how": "Add the photos, choose how many columns, the cell size and the gap, then pick Fill the cell for a tidy grid or Whole photo to keep every edge. The result opens as a new document, ready to export or to turn into a PDF with Nirbhar Paper."
              },
              "seal": {
                      "desc": "Adds a tiled watermark or stamp across the artwork.",
                      "how": "Type your name or brand, then set the size, angle, spacing and opacity. Keep the opacity low so the picture stays readable. Apply it to a copy of the design, not the only copy."
              },
              "batch": {
                      "desc": "Converts and resizes many images at once, all on this device.",
                      "how": "Choose the files, set the longest side, the format and the quality, then press Add as new layer. Each converted file is saved separately, so a whole folder can be prepared in one go."
              }
      },
      manual: "@@TITLE\nNirbhar manual\n@@INTRO\nNirbhar means self-reliant. It is the offline toolbox built into PixbinduEdit: eighteen tools that remove a background, put a new one behind it, lift photo quality, upscale, make a PDF, build an app icon, lay out a photo grid, draw generative art and more. Everything is computed by this page on your own device. There is no upload, no account, no API key, no model download and no internet connection involved.\n@@START_H\nStart in four steps\n@@START\n- Open the Nirbhar tab on the right (on a phone, tap the bottom sheet).\n- Pick a tool. A dialog opens with a preview and its own settings.\n- Change the settings until the preview looks right; the preview is a scaled copy, the real work happens at full size.\n- Press Add as new layer. Your original stays exactly as it was, and the result becomes a new layer you can keep editing.\n@@TOOLS_H\nThe eighteen tools\n@@TOOL_CUT\nRemoves the background from a photo, logo or scan and keeps the subject.\n@@HOW_CUT\nChoose Auto to sample the four corners, or pick a colour to knock out. Raise Tolerance when leftovers remain, and lower it when the subject is being eaten. Edge soften keeps hair and antialiased edges clean, and Clean colour fringes removes the coloured halo. Remove specks and fill holes tidies the result by dropping stray dots and painting over gaps inside the subject. Set New background to a colour or a gradient, and switch on Soft shadow for a product-photo look.\n@@TOOL_CLEAR\nImproves a photo: white balance, levels, noise, haze, clarity and sharpening.\n@@HOW_CLEAR\nLeave Automatic recipe on for a one-press fix that reads the photo and chooses the strength itself. Turn it off to set each step by hand. Use Clarity for punch and Sharpen last.\n@@TOOL_ZOOM\nEnlarges the design two, three, four or eight times without blurring the edges.\n@@HOW_ZOOM\nUse Lanczos for photos, Bicubic for smooth graphics and EPX for pixel art, because EPX keeps diagonal steps sharp. Sharpen after adds a little crispness to the enlarged result.\n@@TOOL_TONE\nGives the artwork a printed or graphic look: halftone dots, duotone, gradient map, pencil sketch, and a colour-blindness check.\n@@HOW_TONE\nHalftone turns the picture into dots for posters and zines. Duotone and gradient map recolour it with two colours. Pencil sketch draws the edges. The colour-blindness check shows how the palette reads to a colour-blind viewer.\n@@TOOL_TILE\nMakes the image seamless, so it repeats without a visible join.\n@@HOW_TILE\nLeave Seam blend at zero for automatic strength. Apply the result, then use it as a pattern background, a game texture or a wallpaper.\n@@TOOL_PAL\nExtracts the colours of an image and builds matching colour harmonies.\n@@HOW_PAL\nSet how many colours to pull out and the tool reads the picture. Pick a base colour and a harmony to get a ready set. Tap any swatch to make it the primary colour, or replace the palette with the harmony in one press.\n@@TOOL_PAPER\nBuilds a real PDF file, with no library and no print dialog.\n@@HOW_PAPER\nChoose the page size, orientation and margin, and add extra images as more pages. Press Download and the PDF is written on your device. Text and images stay sharp because the page is embedded as a high-quality JPEG.\n@@TOOL_SHEET\nExports an app icon set as a single .ico file, or a sprite sheet built from your visible layers.\n@@HOW_SHEET\nThe icon mode writes 16, 32, 48, 64, 128 and 256 pixel images into one favicon.ico. The sprite mode lays every visible layer side by side on one PNG, ready for a game engine.\n@@TOOL_VECTOR\nExports the design as SVG, so text and shapes stay editable vectors.\n@@HOW_VECTOR\nKeep Include painted layers on to place the pixel work as a background image inside the SVG, or turn it off for a pure vector file. Open the SVG in any browser, Inkscape or Illustrator.\n@@TOOL_ART\nGenerates original artwork from a written description.\n@@HOW_ART\nType what you want and pick a style: colour mesh, waves, Bauhaus shapes, rings or a grain gradient. Change Variation for a different picture from the same words. This is procedural composition made from your words, not a downloaded AI model.\n@@TOOL_ID\nCrops a photo to passport size and lays many copies on one print sheet.\n@@HOW_ID\nPick the size your country asks for, the print DPI and how many copies fit on the sheet. Download the PNG and print it at the stated DPI for a correctly sized photo.\n@@TOOL_COLLAGE\nLays several photos on one grid, cropped to the same cells.\n@@HOW_COLLAGE\nAdd the photos, choose how many columns, the cell size and the gap, then pick Fill the cell for a tidy grid or Whole photo to keep every edge. The result opens as a new document, ready to export or to turn into a PDF with Nirbhar Paper.\n@@TOOL_SEAL\nAdds a tiled watermark or stamp across the artwork.\n@@HOW_SEAL\nType your name or brand, then set the size, angle, spacing and opacity. Keep the opacity low so the picture stays readable. Apply it to a copy of the design, not the only copy.\n@@TOOL_BATCH\nConverts and resizes many images at once, all on this device.\n@@HOW_BATCH\nChoose the files, set the longest side, the format and the quality, then press Add as new layer. Each converted file is saved separately, so a whole folder can be prepared in one go.\n@@TIPS_H\nTips\n@@TIPS\n- Every tool adds a new layer, so you can compare it with the original by hiding the layer.\n- The preview is a scaled copy for speed; the result you apply is always full resolution.\n- Cut, Clear, Zoom and ID can produce a different size. Use Open as new document for those.\n- If a tool feels slow on a huge canvas, run it on the active layer instead of the whole design; the heavy tools also run in a background thread so the editor stays usable.\n- Everything here works with the internet switched off, including the manual.\n@@OFFLINE\nNothing in this panel uses the internet. Fonts, icons, tools and the manual are all stored with the app, so it keeps working on a train, in a village or during an outage."
    },
    "hi": {
      ui: {
              "title": "Nirbhar टूल्स",
              "subtitle": "ऑफलाइन टूल्स — कोई अपलोड नहीं, कोई अकाउंट नहीं, कोई नेटवर्क नहीं",
              "manual": "मैनुअल",
              "manualtitle": "Nirbhar मैनुअल",
              "footnote": "हर टूल इसी पेज के अंदर चलता है। रिज़ल्ट्स को एक नए लेयर के रूप में जोड़ा जाता है, इसलिए आपकी ओरिजिनल लेयर सुरक्षित रहती है।",
              "source": "सोर्स",
              "design": "पूरा डिज़ाइन",
              "layer": "एक्टिव लेयर",
              "close": "बंद करें",
              "newdoc": "नई डॉक्यूमेंट के रूप में खोलें",
              "download": "डाउनलोड करें",
              "apply": "नए लेयर के रूप में जोड़ें",
              "usepalette": "पैलट के रूप में इस्तेमाल करें",
              "fromimage": "इमेज से",
              "harmony": "हार्मनी",
              "useharmony": "हार्मनी को पैलट के रूप में इस्तेमाल करें",
              "paletteset": "पैलट रिप्लेस हो गया",
              "nosource": "अभी काम करने के लिए कुछ नहीं है — पहले कुछ ड्रॉ करें",
              "pickfiles": "पहले कम से कम एक इमेज चुनें",
              "pickcollage": "ग्रिड बनाने के लिए कम से कम दो फोटो जोड़ें",
              "working": "काम हो रहा है…"
      },
      tools: {
              "cut": {
                      "desc": "फोटो, लोगो या स्कैन से बैकग्राउंड हटाता है और सब्जेक्ट को सुरक्षित रखता है।",
                      "how": "चारों कोनों को सैंपल करने के लिए Auto चुनें, या हटाने के लिए कोई रंग चुनें। जब कुछ हिस्से छूट जाएं तो Tolerance बढ़ाएं, और जब सब्जेक्ट कट रहा हो तो इसे कम करें। Edge soften बालों और एंटी-अलियास्ड किनारों को साफ रखता है, और Clean colour fringes रंगीन घेरे को हटाता है। Remove specks and fill holes सब्जेक्ट के अंदर के फालतू डॉट्स को हटाकर और खाली जगहों को भरकर रिज़ल्ट को साफ करता है। New background को किसी रंग या ग्रेडिएंट पर सेट करें, और प्रोडक्ट-फोटो लुक के लिए Soft shadow ऑन करें।"
              },
              "clear": {
                      "desc": "फोटो को सुधारता है: व्हाइट बैलेंस, लेवल्स, नॉइज़, हेज़, क्लैरिटी और शार्पनिंग।",
                      "how": "एक-प्रेस फिक्स के लिए Automatic recipe को चालू छोड़ दें जो फोटो को पढ़ता है और खुद ताकत चुनता है। हर स्टेप को हाथ से सेट करने के लिए इसे बंद कर दें। पंच के लिए Clarity का इस्तेमाल करें और अंत में Sharpen का।"
              },
              "zoom": {
                      "desc": "किनारों को धुंधला किए बिना डिज़ाइन को दो, तीन, चार या आठ गुना बड़ा करता है।",
                      "how": "फोटो के लिए Lanczos, स्मूथ ग्राफिक्स के लिए Bicubic और पिक्सेल आर्ट के लिए EPX का इस्तेमाल करें, क्योंकि EPX डायगोनल स्टेप्स को शार्प रखता है। Sharpen after बड़े किए गए रिज़ल्ट में थोड़ी क्रिस्पनेस जोड़ता है।"
              },
              "tone": {
                      "desc": "आर्टवर्क को प्रिंटेड या ग्राफिक लुक देता है: हाफटोन डॉट्स, डुओटोन, ग्रेडिएंट मैप, पेंसिल स्केच, और कलर-ब्लाइंडनेस चेक।",
                      "how": "Halftone पोस्टर और ज़ीन्स के लिए तस्वीर को डॉट्स में बदल देता है। Duotone और gradient map इसे दो रंगों से रीकलर करते हैं। Pencil sketch किनारे ड्रॉ करता है। कलर-ब्लाइंडनेस चेक दिखाता है कि पैलट एक कलर-ब्लाइंड देखने वाले को कैसा दिखता है।"
              },
              "tile": {
                      "desc": "इमेज को सीमलेस बनाता है, ताकि यह बिना किसी दिखने वाले जोड़ के रिपीट हो।",
                      "how": "ऑटोमैटिक ताकत के लिए Seam blend को ज़ीरो पर छोड़ दें। रिज़ल्ट अप्लाई करें, फिर इसे पैटर्न बैकग्राउंड, गेम टेक्सचर या वॉलपेपर के रूप में इस्तेमाल करें।"
              },
              "pal": {
                      "desc": "किसी इमेज के रंग निकालता है और मैचिंग कलर हार्मनी बनाता है।",
                      "how": "सेट करें कि कितने रंग निकालने हैं और टूल तस्वीर को पढ़ता है। एक रेडी सेट पाने के लिए एक बेस कलर और एक हार्मनी चुनें। किसी भी स्वैच पर टैप करके उसे प्राइमरी कलर बनाएं, या एक प्रेस में पैलट को हार्मनी से रिप्लेस करें।"
              },
              "paper": {
                      "desc": "बिना किसी लाइब्रेरी और प्रिंट डायलॉग के एक असली PDF फाइल बनाता है।",
                      "how": "पेज का साइज़, ओरिएंटेशन और मार्जिन चुनें, और ज़्यादा पेजों के रूप में अतिरिक्त इमेज जोड़ें। Download दबाएं और PDF आपके डिवाइस पर सेव हो जाएगी। टेक्स्ट और इमेज शार्प रहते हैं क्योंकि पेज को हाई-क्वालिटी JPEG के रूप में एम्बेड किया जाता है।"
              },
              "sheet": {
                      "desc": "एक ऐप आइकन सेट को सिंगल .ico फाइल के रूप में एक्सपोर्ट करता है, या आपकी दिखने वाली लेयर्स से बनी एक स्प्राइट शीट बनाता है।",
                      "how": "आइकन मोड 16, 32, 48, 64, 128 और 256 पिक्सेल इमेज को एक favicon.ico में लिखता है। स्प्राइट मोड हर दिखने वाली लेयर को एक PNG पर अगल-बगल रखता है, जो गेम इंजन के लिए तैयार है।"
              },
              "vector": {
                      "desc": "डिज़ाइन को SVG के रूप में एक्सपोर्ट करता है, ताकि टेक्स्ट और शेप्स एडिट करने लायक वेक्टर्स बने रहें।",
                      "how": "SVG के अंदर पिक्सेल वर्क को बैकग्राउंड इमेज के रूप में रखने के लिए Include painted layers को चालू रखें, या प्योर वेक्टर फाइल के लिए इसे बंद कर दें। SVG को किसी भी ब्राउज़र, Inkscape या Illustrator में खोलें।"
              },
              "art": {
                      "desc": "लिखे गए डिस्क्रिप्शन से ओरिजिनल आर्टवर्क जनरेट करता है।",
                      "how": "जो आप चाहते हैं उसे टाइप करें और एक स्टाइल चुनें: कलर मेश, वेव्स, बाउहॉस शेप्स, रिंग्स या ग्रेन ग्रेडिएंट। उन्हीं शब्दों से एक अलग तस्वीर पाने के लिए Variation बदलें। यह आपके शब्दों से बनी प्रोसीजरल कंपोज़िशन है, कोई डाउनलोड किया हुआ AI मॉडल नहीं।"
              },
              "id": {
                      "desc": "फोटो को पासपोर्ट साइज़ में क्रॉप करता है और एक प्रिंट शीट पर कई कॉपियां रखता है।",
                      "how": "अपने देश द्वारा मांगे गए साइज़, प्रिंट DPI और शीट पर कितनी कॉपियां फिट होंगी, यह चुनें। PNG डाउनलोड करें और सही साइज़ की फोटो के लिए बताए गए DPI पर इसे प्रिंट करें।"
              },
              "collage": {
                      "desc": "एक ग्रिड पर कई फोटो लगाता है, जिन्हें एक ही सेल में क्रॉप किया जाता है।",
                      "how": "फोटो जोड़ें, चुनें कि कितने कॉलम बनाने हैं, सेल का साइज़ और गैप कितना रखना है, फिर साफ ग्रिड के लिए Fill the cell या हर किनारे को बनाए रखने के लिए Whole photo चुनें। रिज़ल्ट एक नए डॉक्यूमेंट के रूप में खुलता है, जो एक्सपोर्ट करने या निभर पेपर के साथ PDF में बदलने के लिए तैयार होता है।"
              },
              "seal": {
                      "desc": "आर्टवर्क पर एक टाइल्ड वॉटरमार्क या स्टैम्प जोड़ता है।",
                      "how": "अपना नाम या ब्रांड टाइप करें, फिर साइज़, एंगल, स्पेसिंग और ओपेसिटी सेट करें। ओपेसिटी को कम रखें ताकि तस्वीर पढ़ी जा सके। इसे डिज़ाइन की एक कॉपी पर अप्लाई करें, न कि इकलौती कॉपी पर।"
              },
              "batch": {
                      "desc": "एक साथ कई इमेजेस को कन्वर्ट और रीसाइज़ करता है, वो भी इसी डिवाइस पर।",
                      "how": "फाइलें चुनें, सबसे लंबा साइड, फॉर्मेट और क्वालिटी सेट करें, फिर Add as new layer दबाएं। हर कन्वर्ट की गई फाइल अलग से सेव होती है, इसलिए एक पूरे फोल्डर को एक ही बार में तैयार किया जा सकता है।"
              }
      },
      manual: "@@TITLE\nNirbhar मैनुअल\n@@INTRO\nनिभर का मतलब है आत्मNirbhar। यह PixbinduEdit में बना एक ऑफलाइन टूलबॉक्स है: अठारह टूल्स जो बैकग्राउंड हटाते हैं, उसके पीछे नया बैकग्राउंड लगाते हैं, फोटो की क्वालिटी सुधारते हैं, अपस्केल करते हैं, PDF बनाते हैं, ऐप आइकन बनाते हैं, फोटो ग्रिड सेट करते हैं, जनरेटिव आर्ट बनाते हैं और भी बहुत कुछ। इस पेज पर सब कुछ आपके अपने डिवाइस पर ही प्रोसेस होता है। इसमें कोई अपलोड, कोई अकाउंट, कोई API की, कोई मॉडल डाउनलोड और कोई इंटरनेट कनेक्शन शामिल नहीं है।\n@@START_H\nचार स्टेप्स में शुरू करें\n@@START\n- दाईं ओर Nirbhar टैब खोलें (फोन पर, नीचे की शीट पर टैप करें)।\n- एक टूल चुनें। एक डायलॉग खुलेगा जिसमें प्रीव्यू और उसकी अपनी सेटिंग्स होंगी।\n- सेटिंग्स तब तक बदलें जब तक प्रीव्यू सही न दिखने लगे; प्रीव्यू एक स्केल की गई कॉपी है, असली काम फुल साइज़ में होता है।\n- Add as new layer दबाएं। आपकी ओरिजिनल लेयर बिल्कुल वैसी ही रहेगी, और रिज़ल्ट एक नया लेयर बन जाएगा जिसे आप एडिट करते रह सकते हैं।\n@@TOOLS_H\nअठारह टूल्स\n@@TOOL_CUT\nफोटो, लोगो या स्कैन से बैकग्राउंड हटाता है और सब्जेक्ट को सुरक्षित रखता है।\n@@HOW_CUT\nचारों कोनों को सैंपल करने के लिए Auto चुनें, या हटाने के लिए कोई रंग चुनें। जब कुछ हिस्से छूट जाएं तो Tolerance बढ़ाएं, और जब सब्जेक्ट कट रहा हो तो इसे कम करें। Edge soften बालों और एंटी-अलियास्ड किनारों को साफ रखता है, और Clean colour fringes रंगीन घेरे को हटाता है। Remove specks and fill holes सब्जेक्ट के अंदर के फालतू डॉट्स को हटाकर और खाली जगहों को भरकर रिज़ल्ट को साफ करता है। New background को किसी रंग या ग्रेडिएंट पर सेट करें, और प्रोडक्ट-फोटो लुक के लिए Soft shadow ऑन करें।\n@@TOOL_CLEAR\nफोटो को सुधारता है: व्हाइट बैलेंस, लेवल्स, नॉइज़, हेज़, क्लैरिटी और शार्पनिंग।\n@@HOW_CLEAR\nएक-प्रेस फिक्स के लिए Automatic recipe को चालू छोड़ दें जो फोटो को पढ़ता है और खुद ताकत चुनता है। हर स्टेप को हाथ से सेट करने के लिए इसे बंद कर दें। पंच के लिए Clarity का इस्तेमाल करें और अंत में Sharpen का।\n@@TOOL_ZOOM\nकिनारों को धुंधला किए बिना डिज़ाइन को दो, तीन, चार या आठ गुना बड़ा करता है।\n@@HOW_ZOOM\nफोटो के लिए Lanczos, स्मूथ ग्राफिक्स के लिए Bicubic और पिक्सेल आर्ट के लिए EPX का इस्तेमाल करें, क्योंकि EPX डायगोनल स्टेप्स को शार्प रखता है। Sharpen after बड़े किए गए रिज़ल्ट में थोड़ी क्रिस्पनेस जोड़ता है।\n@@TOOL_TONE\nआर्टवर्क को प्रिंटेड या ग्राफिक लुक देता है: हाफटोन डॉट्स, डुओटोन, ग्रेडिएंट मैप, पेंसिल स्केच, और कलर-ब्लाइंडनेस चेक।\n@@HOW_TONE\nHalftone पोस्टर और ज़ीन्स के लिए तस्वीर को डॉट्स में बदल देता है। Duotone और gradient map इसे दो रंगों से रीकलर करते हैं। Pencil sketch किनारे ड्रॉ करता है। कलर-ब्लाइंडनेस चेक दिखाता है कि पैलट एक कलर-ब्लाइंड देखने वाले को कैसा दिखता है।\n@@TOOL_TILE\nइमेज को सीमलेस बनाता है, ताकि यह बिना किसी दिखने वाले जोड़ के रिपीट हो।\n@@HOW_TILE\nऑटोमैटिक ताकत के लिए Seam blend को ज़ीरो पर छोड़ दें। रिज़ल्ट अप्लाई करें, फिर इसे पैटर्न बैकग्राउंड, गेम टेक्सचर या वॉलपेपर के रूप में इस्तेमाल करें।\n@@TOOL_PAL\nकिसी इमेज के रंग निकालता है और मैचिंग कलर हार्मनी बनाता है।\n@@HOW_PAL\nसेट करें कि कितने रंग निकालने हैं और टूल तस्वीर को पढ़ता है। एक रेडी सेट पाने के लिए एक बेस कलर और एक हार्मनी चुनें। किसी भी स्वैच पर टैप करके उसे प्राइमरी कलर बनाएं, या एक प्रेस में पैलट को हार्मनी से रिप्लेस करें।\n@@TOOL_PAPER\nबिना किसी लाइब्रेरी और प्रिंट डायलॉग के एक असली PDF फाइल बनाता है।\n@@HOW_PAPER\nपेज का साइज़, ओरिएंटेशन और मार्जिन चुनें, और ज़्यादा पेजों के रूप में अतिरिक्त इमेज जोड़ें। Download दबाएं और PDF आपके डिवाइस पर सेव हो जाएगी। टेक्स्ट और इमेज शार्प रहते हैं क्योंकि पेज को हाई-क्वालिटी JPEG के रूप में एम्बेड किया जाता है।\n@@TOOL_SHEET\nएक ऐप आइकन सेट को सिंगल .ico फाइल के रूप में एक्सपोर्ट करता है, या आपकी दिखने वाली लेयर्स से बनी एक स्प्राइट शीट बनाता है।\n@@HOW_SHEET\nआइकन मोड 16, 32, 48, 64, 128 और 256 पिक्सेल इमेज को एक favicon.ico में लिखता है। स्प्राइट मोड हर दिखने वाली लेयर को एक PNG पर अगल-बगल रखता है, जो गेम इंजन के लिए तैयार है।\n@@TOOL_VECTOR\nडिज़ाइन को SVG के रूप में एक्सपोर्ट करता है, ताकि टेक्स्ट और शेप्स एडिट करने लायक वेक्टर्स बने रहें।\n@@HOW_VECTOR\nSVG के अंदर पिक्सेल वर्क को बैकग्राउंड इमेज के रूप में रखने के लिए Include painted layers को चालू रखें, या प्योर वेक्टर फाइल के लिए इसे बंद कर दें। SVG को किसी भी ब्राउज़र, Inkscape या Illustrator में खोलें।\n@@TOOL_ART\nलिखे गए डिस्क्रिप्शन से ओरिजिनल आर्टवर्क जनरेट करता है।\n@@HOW_ART\nजो आप चाहते हैं उसे टाइप करें और एक स्टाइल चुनें: कलर मेश, वेव्स, बाउहॉस शेप्स, रिंग्स या ग्रेन ग्रेडिएंट। उन्हीं शब्दों से एक अलग तस्वीर पाने के लिए Variation बदलें। यह आपके शब्दों से बनी प्रोसीजरल कंपोज़िशन है, कोई डाउनलोड किया हुआ AI मॉडल नहीं।\n@@TOOL_ID\nफोटो को पासपोर्ट साइज़ में क्रॉप करता है और एक प्रिंट शीट पर कई कॉपियां रखता है।\n@@HOW_ID\nअपने देश द्वारा मांगे गए साइज़, प्रिंट DPI और शीट पर कितनी कॉपियां फिट होंगी, यह चुनें। PNG डाउनलोड करें और सही साइज़ की फोटो के लिए बताए गए DPI पर इसे प्रिंट करें।\n@@TOOL_COLLAGE\nएक ग्रिड पर कई फोटो लगाता है, जिन्हें एक ही सेल में क्रॉप किया जाता है।\n@@HOW_COLLAGE\nफोटो जोड़ें, चुनें कि कितने कॉलम बनाने हैं, सेल का साइज़ और गैप कितना रखना है, फिर साफ ग्रिड के लिए Fill the cell या हर किनारे को बनाए रखने के लिए Whole photo चुनें। रिज़ल्ट एक नए डॉक्यूमेंट के रूप में खुलता है, जो एक्सपोर्ट करने या निभर पेपर के साथ PDF में बदलने के लिए तैयार होता है।\n@@TOOL_SEAL\nआर्टवर्क पर एक टाइल्ड वॉटरमार्क या स्टैम्प जोड़ता है।\n@@HOW_SEAL\nअपना नाम या ब्रांड टाइप करें, फिर साइज़, एंगल, स्पेसिंग और ओपेसिटी सेट करें। ओपेसिटी को कम रखें ताकि तस्वीर पढ़ी जा सके। इसे डिज़ाइन की एक कॉपी पर अप्लाई करें, न कि इकलौती कॉपी पर।\n@@TOOL_BATCH\nएक साथ कई इमेजेस को कन्वर्ट और रीसाइज़ करता है, वो भी इसी डिवाइस पर।\n@@HOW_BATCH\nफाइलें चुनें, सबसे लंबा साइड, फॉर्मेट और क्वालिटी सेट करें, फिर Add as new layer दबाएं। हर कन्वर्ट की गई फाइल अलग से सेव होती है, इसलिए एक पूरे फोल्डर को एक ही बार में तैयार किया जा सकता है।\n@@TIPS_H\nटिप्स\n@@TIPS\n- हर टूल एक नई लेयर जोड़ता है, इसलिए आप लेयर को छिपाकर इसे ओरिजिनल के साथ तुलना कर सकते हैं।\n- स्पीड के लिए प्रीव्यू एक छोटी कॉपी होती है; आप जो रिज़ल्ट अप्लाई करते हैं वह हमेशा फुल रिज़ॉल्यूशन का होता है।\n- Cut, Clear, Zoom और ID अलग साइज़ बना सकते हैं। इनके लिए Open as new document का इस्तेमाल करें।\n- अगर कोई टूल बड़े कैनवस पर धीमा लगे, तो इसे पूरे डिज़ाइन के बजाय एक्टिव लेयर पर चलाएं; भारी टूल्स बैकग्राउंड थ्रेड में भी चलते हैं ताकि एडिटर इस्तेमाल करने लायक बना रहे।\n- यहाँ सब कुछ इंटरनेट बंद होने पर भी काम करता है, जिसमें मैनुअल भी शामिल है।\n@@OFFLINE\nइस पैनल में कुछ भी इंटरनेट का इस्तेमाल नहीं करता है। फोंट्स, आइकन, टूल्स और मैनुअल सभी ऐप के साथ स्टोर होते हैं, इसलिए यह ट्रेन में, गाँव में या आउटेज के दौरान भी काम करता रहता है।"
    },
    "bn": {
      ui: {
              "title": "Nirbhar টুলস",
              "subtitle": "অফলাইন টুলস — কোনো আপলোড নয়, কোনো অ্যাকাউন্ট নয়, কোনো নেটওয়ার্ক নেই",
              "manual": "ম্যানুয়াল",
              "manualtitle": "Nirbhar ম্যানুয়াল",
              "footnote": "প্রতিটি টুল এই পেজের ভেতরেই চলে। ফলাফলগুলো একটি নতুন লেয়ার হিসেবে যোগ হয়, তাই আপনার আসল ছবিটি অক্ষতই থাকে।",
              "source": "সোর্স",
              "design": "পুরো ডিজাইন",
              "layer": "অ্যাক্টিভ লেয়ার",
              "close": "বন্ধ করুন",
              "newdoc": "নতুন ডকুমেন্ট হিসেবে খুলুন",
              "download": "ডাউনলোড",
              "apply": "নতুন লেয়ার হিসেবে যোগ করুন",
              "usepalette": "প্যালেট হিসেবে ব্যবহার করুন",
              "fromimage": "ছবি থেকে",
              "harmony": "হারমনি",
              "useharmony": "হারমনিকে প্যালেট হিসেবে ব্যবহার করুন",
              "paletteset": "প্যালেট প্রতিস্থাপিত হয়েছে",
              "nosource": "এখনো কাজ করার মতো কিছু নেই — আগে কিছু আঁকুন",
              "pickfiles": "প্রথমে অন্তত একটি ছবি বেছে নিন",
              "pickcollage": "একটি গ্রিড তৈরি করতে অন্তত দুটি ছবি যোগ করুন",
              "working": "কাজ চলছে…"
      },
      tools: {
              "cut": {
                      "desc": "ছবি, লোগো বা স্ক্যান থেকে ব্যাকগ্রাউন্ড মুছে ফেলে এবং মূল বিষয়বস্তু ঠিক রাখে।",
                      "how": "চারটি কোণা স্যাম্পল করতে Auto বেছে নিন, অথবা বাদ দেওয়ার জন্য কোনো রঙ বেছে নিন। কিছু অংশ থেকে গেলে Tolerance বাড়ান, আর সাবজেক্ট কেটে গেলে এটি কমিয়ে দিন। Edge soften চুল এবং অ্যান্টি-এলিয়াসড (antialiased) প্রান্তগুলোকে পরিষ্কার রাখে, আর Clean colour fringes রঙিন হ্যালো দূর করে। Remove specks and fill holes সাবজেক্টের ভেতরের ফাঁকা জায়গাগুলো পূরণ করে এবং ছড়ানো দাগগুলো মুছে দিয়ে রেজাল্ট সুন্দর করে। New background-কে কোনো রঙ বা গ্রেডিয়েন্টে সেট করুন, আর প্রোডাক্ট-ফটো লুক পেতে Soft shadow চালু করুন।"
              },
              "clear": {
                      "desc": "একটি ছবির উন্নতি করে: হোয়াইট ব্যালেন্স, লেভেল, নয়েজ, হেজ, ক্ল্যারিটি এবং শার্পেনিং।",
                      "how": "এক-ক্লিকে সমাধানের জন্য অটোমেটিক রেসিপি চালু রাখুন যা ছবিটি পড়ে নিজে থেকেই শক্তি বেছে নেয়। প্রতিটি ধাপ নিজে সেট করতে এটি বন্ধ করুন। পাঞ্চের জন্য ক্ল্যারিটি এবং শেষে শার্পেন ব্যবহার করুন।"
              },
              "zoom": {
                      "desc": "প্রান্তগুলো ঝাপসা না করেই ডিজাইনকে দুই, তিন, চার বা আট গুণ বড় করে।",
                      "how": "ছবির জন্য ল্যান্সজোস, মসৃণ গ্রাফিক্সের জন্য বাইকিউবিক এবং পিক্সেল আর্টের জন্য ইপেক্স ব্যবহার করুন, কারণ ইপেক্স ডায়াগোনাল ধাপগুলোকে তীক্ষ্ণ রাখে। শার্পেন আফটার বড় করা ফলাফলে কিছুটা ক্রিস্পনেস যোগ করে।"
              },
              "tone": {
                      "desc": "আর্টওয়ার্ককে একটি প্রিন্টেড বা গ্রাফিক লুক দেয়: হাফটোন ডট, ডুওটোন, গ্রেডিয়েন্ট ম্যাপ, পেন্সিল স্কেচ এবং কালার-ব্লাইন্ডনেস চেক।",
                      "how": "হাফটোন পোস্টার এবং জাইনের জন্য ছবিটিকে ডটে পরিণত করে। ডুওটোন এবং গ্রেডিয়েন্ট ম্যাপ এটিকে দুটি রঙে রিক্যালার করে। পেন্সিল স্কেচ প্রান্তগুলো আঁকে। কালার-ব্লাইন্ডনেস চেক দেখায় যে একজন কালার-ব্লাইন্ড দর্শকের কাছে প্যালেটটি কেমন দেখায়।"
              },
              "tile": {
                      "desc": "ছবিটিকে সিমলেস করে, যাতে এটি কোনো দৃশ্যমান জোড় ছাড়াই পুনরাবৃত্তি হয়।",
                      "how": "অটোমেটিক শক্তির জন্য সিম ব্লেন্ড শূন্যে রাখুন। ফলাফলটি অ্যাপ্লাই করুন, তারপর এটিকে প্যাটার্ন ব্যাকগ্রাউন্ড, গেম টেক্সচার বা ওয়ালপেপার হিসেবে ব্যবহার করুন।"
              },
              "pal": {
                      "desc": "একটি ছবির রঙগুলো বের করে এবং মানানসই কালার হারমনি তৈরি করে।",
                      "how": "কতগুলো রঙ বের করতে হবে তা সেট করুন এবং টুলটি ছবিটি পড়ে। একটি রেডি সেট পেতে একটি বেস রঙ এবং একটি হারমনি বেছে নিন। যেকোনো সোয়াচে ট্যাপ করে এটিকে প্রাইমারি রঙ করুন, অথবা এক ক্লিকেই হারমনি দিয়ে প্যালেটটি প্রতিস্থাপন করুন।"
              },
              "paper": {
                      "desc": "কোনো লাইব্রেরি এবং কোনো প্রিন্ট ডায়ালগ ছাড়াই একটি আসল পিডিএফ ফাইল তৈরি করে।",
                      "how": "পৃষ্ঠার আকার, ওরিয়েন্টেশন এবং মার্জিন বেছে নিন, এবং অতিরিক্ত ছবিগুলোকে আরও পৃষ্ঠা হিসেবে যোগ করুন। ডাউনলোড-এ চাপ দিন এবং পিডিএফটি আপনার ডিভাইসে লেখা হবে। টেক্সট এবং ছবিগুলো তীক্ষ্ণ থাকে কারণ পৃষ্ঠাটি একটি উচ্চ-মানের JPEG হিসেবে এম্বেড করা থাকে।"
              },
              "sheet": {
                      "desc": "একটি অ্যাপ আইকন সেটকে একটি সিঙ্গেল .ico ফাইল হিসেবে এক্সপোর্ট করে, অথবা আপনার দৃশ্যমান লেয়ারগুলো থেকে তৈরি একটি স্প্রাইট শিট।",
                      "how": "আইকন মোড 16, 32, 48, 64, 128 এবং 256 পিক্সেলের ছবিগুলোকে একটি favicon.ico-তে লেখে। স্প্রাইট মোড প্রতিটি দৃশ্যমান লেয়ারকে একটি PNG-তে পাশাপাশি রাখে, যা একটি গেম ইঞ্জিনের জন্য প্রস্তুত।"
              },
              "vector": {
                      "desc": "ডিজাইনটিকে SVG হিসেবে এক্সপোর্ট করে, যাতে টেক্সট এবং আকারগুলো এডিটেবল ভেক্টর হিসেবে থাকে।",
                      "how": "SVG-এর ভেতরে পিক্সেল কাজটিকে ব্যাকগ্রাউন্ড ইমেজ হিসেবে রাখার জন্য Include painted layers চালু রাখুন, অথবা একটি পিওর ভেক্টর ফাইলের জন্য এটি বন্ধ করুন। যেকোনো ব্রাউজার, Inkscape বা Illustrator-এ SVG খুলুন।"
              },
              "art": {
                      "desc": "একটি লিখিত বর্ণনা থেকে আসল আর্টওয়ার্ক তৈরি করে।",
                      "how": "আপনি যা চান তা টাইপ করুন এবং একটি স্টাইল বেছে নিন: কালার মেশ, ওয়েভস, বাউহাউস শেপস, রিং বা গ্রেইন গ্রেডিয়েন্ট। একই শব্দ থেকে ভিন্ন ছবি পেতে ভ্যারিয়েশন পরিবর্তন করুন। এটি আপনার শব্দ থেকে তৈরি প্রসিডিউরাল কম্পোজিশন, কোনো ডাউনলোড করা AI মডেল নয়।"
              },
              "id": {
                      "desc": "একটি ছবিকে পাসপোর্ট সাইজে ক্রপ করে এবং একটি প্রিন্ট শিটে অনেক কপি সাজায়।",
                      "how": "আপনার দেশের চাওয়া সাইজ, প্রিন্ট DPI এবং শিটে কতগুলো কপি ধরবে তা বেছে নিন। PNG ডাউনলোড করুন এবং সঠিকভাবে সাইজের ছবির জন্য বলা DPI-তে এটি প্রিন্ট করুন।"
              },
              "collage": {
                      "desc": "বেশ কয়েকটি ছবিকে একটি গ্রিডে সাজায়, যেগুলো একই সেলে ক্রপ করা থাকে।",
                      "how": "ছবিগুলো যোগ করুন, কয়টি কলাম হবে, সেলের সাইজ এবং গ্যাপ কত হবে তা বেছে নিন, তারপর সুন্দর গ্রিডের জন্য Fill the cell অথবা প্রতিটি প্রান্ত ঠিক রাখতে Whole photo বেছে নিন। রেজাল্টটি একটি নতুন ডকুমেন্ট হিসেবে খুলবে, যা এক্সপোর্ট করতে বা Nirbhar পেপার (Nirbhar Paper) দিয়ে পিডিএফ বানাতে প্রস্তুত।"
              },
              "seal": {
                      "desc": "আর্টওয়ার্কের ওপর একটি টাইলড ওয়াটারমার্ক বা স্ট্যাম্প যোগ করে।",
                      "how": "আপনার নাম বা ব্র্যান্ড টাইপ করুন, তারপর সাইজ, অ্যাঙ্গেল, স্পেসিং এবং অপাসিটি সেট করুন। অপাসিটি কম রাখুন যাতে ছবিটি পড়া যায়। এটি ডিজাইনের একটি কপিতে অ্যাপ্লাই করুন, একমাত্র কপিতে নয়।"
              },
              "batch": {
                      "desc": "একসাথে অনেক ছবি কনভার্ট এবং রিসাইজ করে, সবই এই ডিভাইসে।",
                      "how": "ফাইলগুলো বেছে নিন, সবচেয়ে লম্বা সাইড, ফরম্যাট এবং কোয়ালিটি সেট করুন, তারপর নতুন লেয়ার হিসেবে যোগ করুন-এ চাপ দিন। প্রতিটি কনভার্ট করা ফাইল আলাদাভাবে সেভ হয়, তাই একবারে পুরো একটি ফোল্ডার প্রস্তুত করা যায়।"
              }
      },
      manual: "@@TITLE\nNirbhar ম্যানুয়াল\n@@INTRO\nNirbhar মানে স্বNirbhar। এটি PixbinduEdit ভেতরে থাকা একটি অফলাইন টুলবক্স: চৌদ্দটি টুল যা ব্যাকগ্রাউন্ড মুছে ফেলে, এর পেছনে নতুন ব্যাকগ্রাউন্ড বসায়, ছবির কোয়ালিটি বাড়ায়, আপস্কেল করে, পিডিএফ তৈরি করে, অ্যাপ আইকন বানায়, ফটো গ্রিড সাজায়, জেনারেটিভ আর্ট আঁকে এবং আরও অনেক কিছু করে। সবকিছু এই পেজ আপনার নিজের ডিভাইসেই প্রসেস করে। এখানে কোনো আপলোড, অ্যাকাউন্ট, API কি, মডেল ডাউনলোড বা ইন্টারনেট কানেকশনের দরকার নেই।\n@@START_H\nচার ধাপে শুরু করুন\n@@START\n- ডানদিকে Nirbhar ট্যাবটি খুলুন (ফোনে, নিচের শিটটিতে ট্যাপ করুন)।\n- একটি টুল বেছে নিন। একটি প্রিভিউ এবং এর নিজস্ব সেটিংসসহ একটি ডায়ালগ খুলবে।\n- প্রিভিউ ঠিক না হওয়া পর্যন্ত সেটিংস পরিবর্তন করুন; প্রিভিউটি একটি স্কেল করা কপি, আসল কাজ ফুল সাইজে হয়।\n- নতুন লেয়ার হিসেবে যোগ করুন-এ চাপ দিন। আপনার আসল ছবিটি ঠিক যেমন ছিল তেমনই থাকবে, আর ফলাফলটি একটি নতুন লেয়ার হয়ে যাবে যা আপনি এডিট করতে পারবেন।\n@@TOOLS_H\nচৌদ্দটি টুল\n@@TOOL_CUT\nছবি, লোগো বা স্ক্যান থেকে ব্যাকগ্রাউন্ড মুছে ফেলে এবং মূল বিষয়বস্তু ঠিক রাখে।\n@@HOW_CUT\nচারটি কোণা স্যাম্পল করতে Auto বেছে নিন, অথবা বাদ দেওয়ার জন্য কোনো রঙ বেছে নিন। কিছু অংশ থেকে গেলে Tolerance বাড়ান, আর সাবজেক্ট কেটে গেলে এটি কমিয়ে দিন। Edge soften চুল এবং অ্যান্টি-এলিয়াসড (antialiased) প্রান্তগুলোকে পরিষ্কার রাখে, আর Clean colour fringes রঙিন হ্যালো দূর করে। Remove specks and fill holes সাবজেক্টের ভেতরের ফাঁকা জায়গাগুলো পূরণ করে এবং ছড়ানো দাগগুলো মুছে দিয়ে রেজাল্ট সুন্দর করে। New background-কে কোনো রঙ বা গ্রেডিয়েন্টে সেট করুন, আর প্রোডাক্ট-ফটো লুক পেতে Soft shadow চালু করুন।\n@@TOOL_CLEAR\nএকটি ছবির উন্নতি করে: হোয়াইট ব্যালেন্স, লেভেল, নয়েজ, হেজ, ক্ল্যারিটি এবং শার্পেনিং।\n@@HOW_CLEAR\nএক-ক্লিকে সমাধানের জন্য অটোমেটিক রেসিপি চালু রাখুন যা ছবিটি পড়ে নিজে থেকেই শক্তি বেছে নেয়। প্রতিটি ধাপ নিজে সেট করতে এটি বন্ধ করুন। পাঞ্চের জন্য ক্ল্যারিটি এবং শেষে শার্পেন ব্যবহার করুন।\n@@TOOL_ZOOM\nপ্রান্তগুলো ঝাপসা না করেই ডিজাইনকে দুই, তিন, চার বা আট গুণ বড় করে।\n@@HOW_ZOOM\nছবির জন্য ল্যান্সজোস, মসৃণ গ্রাফিক্সের জন্য বাইকিউবিক এবং পিক্সেল আর্টের জন্য ইপেক্স ব্যবহার করুন, কারণ ইপেক্স ডায়াগোনাল ধাপগুলোকে তীক্ষ্ণ রাখে। শার্পেন আফটার বড় করা ফলাফলে কিছুটা ক্রিস্পনেস যোগ করে।\n@@TOOL_TONE\nআর্টওয়ার্ককে একটি প্রিন্টেড বা গ্রাফিক লুক দেয়: হাফটোন ডট, ডুওটোন, গ্রেডিয়েন্ট ম্যাপ, পেন্সিল স্কেচ এবং কালার-ব্লাইন্ডনেস চেক।\n@@HOW_TONE\nহাফটোন পোস্টার এবং জাইনের জন্য ছবিটিকে ডটে পরিণত করে। ডুওটোন এবং গ্রেডিয়েন্ট ম্যাপ এটিকে দুটি রঙে রিক্যালার করে। পেন্সিল স্কেচ প্রান্তগুলো আঁকে। কালার-ব্লাইন্ডনেস চেক দেখায় যে একজন কালার-ব্লাইন্ড দর্শকের কাছে প্যালেটটি কেমন দেখায়।\n@@TOOL_TILE\nছবিটিকে সিমলেস করে, যাতে এটি কোনো দৃশ্যমান জোড় ছাড়াই পুনরাবৃত্তি হয়।\n@@HOW_TILE\nঅটোমেটিক শক্তির জন্য সিম ব্লেন্ড শূন্যে রাখুন। ফলাফলটি অ্যাপ্লাই করুন, তারপর এটিকে প্যাটার্ন ব্যাকগ্রাউন্ড, গেম টেক্সচার বা ওয়ালপেপার হিসেবে ব্যবহার করুন।\n@@TOOL_PAL\nএকটি ছবির রঙগুলো বের করে এবং মানানসই কালার হারমনি তৈরি করে।\n@@HOW_PAL\nকতগুলো রঙ বের করতে হবে তা সেট করুন এবং টুলটি ছবিটি পড়ে। একটি রেডি সেট পেতে একটি বেস রঙ এবং একটি হারমনি বেছে নিন। যেকোনো সোয়াচে ট্যাপ করে এটিকে প্রাইমারি রঙ করুন, অথবা এক ক্লিকেই হারমনি দিয়ে প্যালেটটি প্রতিস্থাপন করুন।\n@@TOOL_PAPER\nকোনো লাইব্রেরি এবং কোনো প্রিন্ট ডায়ালগ ছাড়াই একটি আসল পিডিএফ ফাইল তৈরি করে।\n@@HOW_PAPER\nপৃষ্ঠার আকার, ওরিয়েন্টেশন এবং মার্জিন বেছে নিন, এবং অতিরিক্ত ছবিগুলোকে আরও পৃষ্ঠা হিসেবে যোগ করুন। ডাউনলোড-এ চাপ দিন এবং পিডিএফটি আপনার ডিভাইসে লেখা হবে। টেক্সট এবং ছবিগুলো তীক্ষ্ণ থাকে কারণ পৃষ্ঠাটি একটি উচ্চ-মানের JPEG হিসেবে এম্বেড করা থাকে।\n@@TOOL_SHEET\nএকটি অ্যাপ আইকন সেটকে একটি সিঙ্গেল .ico ফাইল হিসেবে এক্সপোর্ট করে, অথবা আপনার দৃশ্যমান লেয়ারগুলো থেকে তৈরি একটি স্প্রাইট শিট।\n@@HOW_SHEET\nআইকন মোড 16, 32, 48, 64, 128 এবং 256 পিক্সেলের ছবিগুলোকে একটি favicon.ico-তে লেখে। স্প্রাইট মোড প্রতিটি দৃশ্যমান লেয়ারকে একটি PNG-তে পাশাপাশি রাখে, যা একটি গেম ইঞ্জিনের জন্য প্রস্তুত।\n@@TOOL_VECTOR\nডিজাইনটিকে SVG হিসেবে এক্সপোর্ট করে, যাতে টেক্সট এবং আকারগুলো এডিটেবল ভেক্টর হিসেবে থাকে।\n@@HOW_VECTOR\nSVG-এর ভেতরে পিক্সেল কাজটিকে ব্যাকগ্রাউন্ড ইমেজ হিসেবে রাখার জন্য Include painted layers চালু রাখুন, অথবা একটি পিওর ভেক্টর ফাইলের জন্য এটি বন্ধ করুন। যেকোনো ব্রাউজার, Inkscape বা Illustrator-এ SVG খুলুন।\n@@TOOL_ART\nএকটি লিখিত বর্ণনা থেকে আসল আর্টওয়ার্ক তৈরি করে।\n@@HOW_ART\nআপনি যা চান তা টাইপ করুন এবং একটি স্টাইল বেছে নিন: কালার মেশ, ওয়েভস, বাউহাউস শেপস, রিং বা গ্রেইন গ্রেডিয়েন্ট। একই শব্দ থেকে ভিন্ন ছবি পেতে ভ্যারিয়েশন পরিবর্তন করুন। এটি আপনার শব্দ থেকে তৈরি প্রসিডিউরাল কম্পোজিশন, কোনো ডাউনলোড করা AI মডেল নয়।\n@@TOOL_ID\nএকটি ছবিকে পাসপোর্ট সাইজে ক্রপ করে এবং একটি প্রিন্ট শিটে অনেক কপি সাজায়।\n@@HOW_ID\nআপনার দেশের চাওয়া সাইজ, প্রিন্ট DPI এবং শিটে কতগুলো কপি ধরবে তা বেছে নিন। PNG ডাউনলোড করুন এবং সঠিকভাবে সাইজের ছবির জন্য বলা DPI-তে এটি প্রিন্ট করুন।\n@@TOOL_COLLAGE\nবেশ কয়েকটি ছবিকে একটি গ্রিডে সাজায়, যেগুলো একই সেলে ক্রপ করা থাকে।\n@@HOW_COLLAGE\nছবিগুলো যোগ করুন, কয়টি কলাম হবে, সেলের সাইজ এবং গ্যাপ কত হবে তা বেছে নিন, তারপর সুন্দর গ্রিডের জন্য Fill the cell অথবা প্রতিটি প্রান্ত ঠিক রাখতে Whole photo বেছে নিন। রেজাল্টটি একটি নতুন ডকুমেন্ট হিসেবে খুলবে, যা এক্সপোর্ট করতে বা Nirbhar পেপার (Nirbhar Paper) দিয়ে পিডিএফ বানাতে প্রস্তুত।\n@@TOOL_SEAL\nআর্টওয়ার্কের ওপর একটি টাইলড ওয়াটারমার্ক বা স্ট্যাম্প যোগ করে।\n@@HOW_SEAL\nআপনার নাম বা ব্র্যান্ড টাইপ করুন, তারপর সাইজ, অ্যাঙ্গেল, স্পেসিং এবং অপাসিটি সেট করুন। অপাসিটি কম রাখুন যাতে ছবিটি পড়া যায়। এটি ডিজাইনের একটি কপিতে অ্যাপ্লাই করুন, একমাত্র কপিতে নয়।\n@@TOOL_BATCH\nএকসাথে অনেক ছবি কনভার্ট এবং রিসাইজ করে, সবই এই ডিভাইসে।\n@@HOW_BATCH\nফাইলগুলো বেছে নিন, সবচেয়ে লম্বা সাইড, ফরম্যাট এবং কোয়ালিটি সেট করুন, তারপর নতুন লেয়ার হিসেবে যোগ করুন-এ চাপ দিন। প্রতিটি কনভার্ট করা ফাইল আলাদাভাবে সেভ হয়, তাই একবারে পুরো একটি ফোল্ডার প্রস্তুত করা যায়।\n@@TIPS_H\nটিপস\n@@TIPS\n- প্রতিটি টুল একটি নতুন লেয়ার যোগ করে, তাই লেয়ারটি লুকিয়ে আপনি আসল ছবির সাথে এর তুলনা করতে পারবেন।\n- স্পিডের জন্য প্রিভিউটি একটি স্কেলড কপি; আপনি যে রেজাল্ট অ্যাপ্লাই করবেন তা সবসময় ফুল রেজোলিউশনের হয়।\n- Cut, Clear, Zoom এবং ID-এর কারণে ছবির সাইজ ভিন্ন হতে পারে। এগুলোর জন্য Open as new document ব্যবহার করুন।\n- বিশাল ক্যানভাসে কোনো টুল ধীর মনে হলে, পুরো ডিজাইনের বদলে অ্যাক্টিভ লেয়ারে এটি রান করুন; ভারী টুলগুলো ব্যাকগ্রাউন্ড থ্রেডেও রান করে যাতে এডিটরটি ব্যবহারযোগ্য থাকে।\n- ম্যানুয়াল সহ এখানকার সবকিছুই ইন্টারনেট বন্ধ অবস্থায় কাজ করে।\n@@OFFLINE\nএই প্যানেলের কোনোটিই ইন্টারনেট ব্যবহার করে না। ফন্ট, আইকন, টুল এবং ম্যানুয়াল সবই অ্যাপের সাথে স্টোর করা থাকে, তাই এটি ট্রেনে, গ্রামে বা ইন্টারনেট না থাকলেও কাজ করতে থাকে।"
    },
    "ta": {
      ui: {
              "title": "Nirbhar டூல்ஸ்",
              "subtitle": "ஆஃப்லைன் டூல்ஸ் — அப்லோட் இல்லை, அக்கவுண்ட் இல்லை, நெட்வொர்க் இல்லை",
              "manual": "மேனுவல்",
              "manualtitle": "Nirbhar மேனுவல்",
              "footnote": "ஒவ்வொரு டூலும் இந்தப் பக்கத்திற்குள்ளேயே வேலை செய்யும். முடிவுகள் ஒரு புதிய லேயராக சேர்க்கப்படும், எனவே உங்கள் ஒரிஜினல் அப்படியே இருக்கும்.",
              "source": "சோர்ஸ்",
              "design": "முழு டிசைன்",
              "layer": "ஆக்டிவ் லேயர்",
              "close": "மூடு",
              "newdoc": "புதிய டாக்குமெண்டாக திற",
              "download": "டவுன்லோட்",
              "apply": "புதிய லேயராக சேர்",
              "usepalette": "பேலட்டாக பயன்படுத்து",
              "fromimage": "படத்திலிருந்து",
              "harmony": "ஹார்மனி",
              "useharmony": "ஹார்மனியை பேலட்டாக பயன்படுத்து",
              "paletteset": "பேலட் மாற்றப்பட்டது",
              "nosource": "இன்னும் வேலை செய்ய எதுவும் இல்லை — முதலில் ஏதாவது வரையவும்",
              "pickfiles": "முதலில் குறைந்தது ஒரு படத்தையாவது தேர்ந்தெடுக்கவும்",
              "pickcollage": "கிரிட்டை உருவாக்க குறைந்தது இரண்டு புகைப்படங்களைச் சேர்க்கவும்",
              "working": "வேலை செய்கிறது…"
      },
      tools: {
              "cut": {
                      "desc": "புகைப்படம், லோகோ அல்லது ஸ்கேனில் இருந்து பின்னணியை நீக்கி, மையப் பகுதியை அப்படியே வைத்திருக்கும்.",
                      "how": "நான்கு மூலைகளையும் சாம்பிள் செய்ய Auto-வைத் தேர்ந்தெடுக்கவும், அல்லது நீக்க வேண்டிய நிறத்தைத் தேர்ந்தெடுக்கவும். மீதங்கள் இருந்தால் Tolerance-ஐ அதிகரிக்கவும், பொருள் வெட்டப்பட்டால் அதைக் குறைக்கவும். Edge soften முடியையும் ஆன்டி-ஏலியாஸ்டு விளிம்புகளையும் சுத்தமாக வைத்திருக்கும், மேலும் Clean colour fringes நிற வளையத்தை அகற்றும். Remove specks and fill holes தேவையற்ற புள்ளிகளை அகற்றி, பொருளுக்குள் உள்ள இடைவெளிகளை நிரப்புவதன் மூலம் முடிவைச் சுத்தப்படுத்துகிறது. New background-ஐ ஒரு நிறம் அல்லது கிரேடியன்ட்டாக அமைக்கவும், மற்றும் ப்ராடக்ட்-போட்டோ லுக்கிற்காக Soft shadow-ஐ ஆன் செய்யவும்."
              },
              "clear": {
                      "desc": "புகைப்படத்தை மேம்படுத்துகிறது: ஒயிட் பேலன்ஸ், லெவல்ஸ், நாய்ஸ், ஹேஸ், கிளாரிட்டி மற்றும் ஷார்பனிங்.",
                      "how": "புகைப்படத்தைப் படித்து தானாகவே ஸ்ட்ரெந்தை தேர்ந்தெடுக்கும் ஒன்-பிரஸ் ஃபிக்ஸிற்கு ஆட்டோமேட்டிக் ரெசிபியை ஆன்-லேயே வைக்கவும். ஒவ்வொரு படியையும் நீங்களே அமைக்க அதை ஆஃப் செய்யவும். பஞ்ச்-க்கு கிளாரிட்டியையும், கடைசியாக ஷார்பனையும் பயன்படுத்தவும்."
              },
              "zoom": {
                      "desc": "விளிம்புகளை மங்கலாக்காமல் டிசைனை இரண்டு, மூன்று, நான்கு அல்லது எட்டு மடங்கு பெரிதாக்குகிறது.",
                      "how": "புகைப்படங்களுக்கு Lanczos, மென்மையான கிராஃபிக்ஸுக்கு Bicubic மற்றும் பிக்சல் ஆர்ட்டுக்கு EPX-ஐ பயன்படுத்தவும், ஏனெனில் EPX மூலைவிட்ட படிகளை கூர்மையாக வைத்திருக்கும். ஷார்பன் ஆஃப்டர் பெரிதாக்கப்பட்ட முடிவில் கொஞ்சம் கிரிஸ்பினெஸை சேர்க்கும்."
              },
              "tone": {
                      "desc": "ஆர்ட்வொர்க்கிற்கு பிரிண்ட் செய்யப்பட்ட அல்லது கிராஃபிக் தோற்றத்தை அளிக்கிறது: ஹாஃப்டோன் டாட்ஸ், டுடோன், கிரேடியன்ட் மேப், பென்சில் ஸ்கெட்ச் மற்றும் கலர்-பிளைண்ட்னஸ் செக்.",
                      "how": "ஹாஃப்டோன் போஸ்டர்கள் மற்றும் ஜைன்களுக்காக படத்தை டாட்ஸாக மாற்றுகிறது. டுடோன் மற்றும் கிரேடியன்ட் மேப் அதை இரண்டு நிறங்களில் ரீகலர் செய்கிறது. பென்சில் ஸ்கெட்ச் விளிம்புகளை வரைகிறது. கலர்-பிளைண்ட்னஸ் செக், ஒரு கலர்-பிளைண்ட் பார்வையாளருக்கு பேலட் எப்படித் தெரிகிறது என்பதைக் காட்டுகிறது."
              },
              "tile": {
                      "desc": "படத்தை தடையின்றி மாற்றுகிறது, எனவே அது கண்ணுக்குத் தெரியும் இணைப்பு இல்லாமல் திரும்பத் திரும்ப வரும்.",
                      "how": "ஆட்டோமேட்டிக் ஸ்ட்ரெந்திற்கு சீம் பிளெண்டை பூஜ்யத்தில் வைக்கவும். முடிவை அப்ளை செய்து, பின்னர் அதை ஒரு பேட்டர்ன் பேக்ரவுண்ட், கேம் டெக்ஸ்சர் அல்லது வால்பேப்பர் ஆகப் பயன்படுத்தவும்."
              },
              "pal": {
                      "desc": "ஒரு படத்தின் நிறங்களை எடுத்து, அதற்கேற்ற கலர் ஹார்மனிகளை உருவாக்குகிறது.",
                      "how": "எத்தனை நிறங்களை எடுக்க வேண்டும் என்பதை அமைத்து, டூல் படத்தை படிக்கும். ஒரு ரெடி செட்டைப் பெற ஒரு பேஸ் கலர் மற்றும் ஒரு ஹார்மனியைத் தேர்ந்தெடுக்கவும். எந்த ஸ்வாட்சையும் தட்டி அதை பிரைமரி கலராக மாற்றவும், அல்லது ஒரே பிரஸில் ஹார்மனியைக் கொண்டு பேலட்டை மாற்றவும்."
              },
              "paper": {
                      "desc": "எந்த லைப்ரரியும் பிரிண்ட் டயலாக்கும் இல்லாமல், ஒரு உண்மையான PDF ஃபைலை உருவாக்குகிறது.",
                      "how": "பக்கத்தின் அளவு, ஓரியண்டேஷன் மற்றும் மார்ஜினைத் தேர்ந்தெடுத்து, கூடுதல் படங்களை கூடுதல் பக்கங்களாகச் சேர்க்கவும். டவுன்லோட் என்பதை அழுத்தவும், PDF உங்கள் டிவைஸில் எழுதப்படும். பக்கம் உயர்தர JPEG ஆக உட்பொதிக்கப்படுவதால் உரை மற்றும் படங்கள் கூர்மையாக இருக்கும்."
              },
              "sheet": {
                      "desc": "ஒரு ஆப் ஐகான் செட்டை ஒற்றை .ico ஃபைலாக எக்ஸ்போர்ட் செய்கிறது, அல்லது உங்கள் விசிபிள் லேயர்களில் இருந்து உருவாக்கப்பட்ட ஸ்ப்ரைட் ஷீட்டை எக்ஸ்போர்ட் செய்கிறது.",
                      "how": "ஐகான் மோட் 16, 32, 48, 64, 128 மற்றும் 256 பிக்சல் படங்களை ஒரு favicon.ico-வில் எழுதுகிறது. ஸ்ப்ரைட் மோட் ஒவ்வொரு விசிபிள் லேயரையும் ஒரு PNG-யில் அருகருகே வைத்து, கேம் என்ஜினுக்கு தயார் செய்கிறது."
              },
              "vector": {
                      "desc": "டிசைனை SVG ஆக எக்ஸ்போர்ட் செய்கிறது, எனவே உரையும் வடிவங்களும் எடிட் செய்யக்கூடிய வெக்டர்களாக இருக்கும்.",
                      "how": "SVG-க்கு உள்ளே பிக்சல் வேலையை பேக்ரவுண்ட் இமேஜாக வைக்க Include painted layers என்பதை ஆன்-லேயே வைக்கவும், அல்லது சுத்தமான வெக்டர் ஃபைலுக்கு அதை ஆஃப் செய்யவும். எந்த பிரவுசர், Inkscape அல்லது Illustrator-லும் SVG-ஐ திறக்கவும்."
              },
              "art": {
                      "desc": "எழுதப்பட்ட விளக்கத்திலிருந்து ஒரிஜினல் ஆர்ட்வொர்க்கை உருவாக்குகிறது.",
                      "how": "நீங்கள் விரும்புவதை டைப் செய்து ஒரு ஸ்டைலைத் தேர்ந்தெடுக்கவும்: கலர் மெஷ், அலைகள், பௌஹாஸ் வடிவங்கள், வளையங்கள் அல்லது கிரெய்ன் கிரேடியன்ட். அதே வார்த்தைகளிலிருந்து வேறுபட்ட படத்திற்கு வேரியேஷனை மாற்றவும். இது உங்கள் வார்த்தைகளிலிருந்து உருவாக்கப்பட்ட ப்ரொசீஜரல் காம்போசிஷன், டவுன்லோட் செய்யப்பட்ட AI மாடல் அல்ல."
              },
              "id": {
                      "desc": "ஒரு புகைப்படத்தை பாஸ்போர்ட் அளவிற்கு கட் செய்து, பல காப்பிகளை ஒரு பிரிண்ட் ஷீட்டில் வைக்கிறது.",
                      "how": "உங்கள் நாடு கேட்கும் அளவை, பிரிண்ட் DPI மற்றும் ஷீட்டில் எத்தனை காப்பிகள் பொருந்தும் என்பதைத் தேர்ந்தெடுக்கவும். சரியான அளவிலான புகைப்படத்திற்கு குறிப்பிட்ட DPI-யில் PNG-ஐ டவுன்லோட் செய்து பிரிண்ட் செய்யவும்."
              },
              "collage": {
                      "desc": "பல புகைப்படங்களை ஒரே கிரிட்டில், ஒரே செல்களுக்குப் பொருந்தும் வகையில் அமைக்கிறது.",
                      "how": "புகைப்படங்களைச் சேர்க்கவும், எத்தனை நெடுவரிசைகள், செல்லின் அளவு மற்றும் இடைவெளியைத் தேர்ந்தெடுக்கவும், பின்னர் சுத்தமான கிரிட்டிற்கு Fill the cell அல்லது ஒவ்வொரு விளிம்பையும் அப்படியே வைத்திருக்க Whole photo-வைத் தேர்ந்தெடுக்கவும். இதன் முடிவு ஒரு புதிய டாக்குமெண்ட்டாகத் திறக்கும், இது எக்ஸ்போர்ட் செய்யவோ அல்லது Nirbhar Paper மூலம் PDF-ஆக மாற்றவோ தயாராக இருக்கும்."
              },
              "seal": {
                      "desc": "ஆர்ட்வொர்க் முழுவதும் ஒரு டைல்டு வாட்டர்மார்க் அல்லது ஸ்டாம்பை சேர்க்கிறது.",
                      "how": "உங்கள் பெயர் அல்லது பிராண்டை டைப் செய்து, பின்னர் அளவு, கோணம், இடைவெளி மற்றும் ஓபசிட்டியை அமைக்கவும். படம் படிக்கும்படி இருக்க ஓபசிட்டியை குறைவாக வைக்கவும். இதை டிசைனின் ஒரு காப்பியில் அப்ளை செய்யவும், ஒரே காப்பியில் அல்ல."
              },
              "batch": {
                      "desc": "பல படங்களை ஒரே நேரத்தில் கன்வெர்ட் செய்து ரீசைஸ் செய்கிறது, எல்லாமே இந்த டிவைஸிலேயே நடக்கும்.",
                      "how": "ஃபைல்களைத் தேர்ந்தெடுத்து, நீண்ட பக்கம், ஃபார்மேட் மற்றும் தரத்தை அமைத்து, பின்னர் புதிய லேயராக சேர் என்பதை அழுத்தவும். ஒவ்வொரு கன்வெர்ட் செய்யப்பட்ட ஃபைலும் தனித்தனியாக சேவ் செய்யப்படும், எனவே ஒரு முழு ஃபோல்டரையும் ஒரே முறையில் தயார் செய்யலாம்."
              }
      },
      manual: "@@TITLE\nNirbhar மேனுவல்\n@@INTRO\nNirbhar என்றால் தன்னிறைவு என்பது பொருள். இது PixbinduEdit-வில் உள்ள ஆஃப்லைன் டூல்பாக்ஸ். பின்னணியை அகற்றுவது, அதற்குப் பின்னால் புதியதை வைப்பது, புகைப்படத்தின் தரத்தை மேம்படுத்துவது, அளவை அதிகரிப்பது, PDF உருவாக்குவது, ஆப் ஐகானை உருவாக்குவது, போட்டோ கிரிட்டை அமைப்பது, ஜெனரேட்டிவ் ஆர்ட்டை வரைவது என 14 கருவிகள் இதில் உள்ளன. இவை அனைத்தும் உங்கள் சொந்த சாதனத்திலேயே இந்த பக்கத்தால் கணக்கிடப்படுகின்றன. இதில் எந்த அப்லோடும், கணக்கும், API key-யும், மாடல் டவுன்லோடும், இன்டர்நெட் கனெக்‌ஷனும் தேவையில்லை.\n@@START_H\nநான்கு படிகளில் தொடங்குங்கள்\n@@START\n- வலதுபுறம் உள்ள Nirbhar டேப்பை திறக்கவும் (போனில், கீழ் தட்டினை தட்டவும்).\n- ஒரு டூலை தேர்ந்தெடுக்கவும். ப்ரிவியூ மற்றும் அதற்கான செட்டிங்ஸுடன் ஒரு டயலாக் திறக்கும்.\n- ப்ரிவியூ சரியாகத் தெரியும் வரை செட்டிங்ஸை மாற்றவும்; ப்ரிவியூ என்பது அளவிடப்பட்ட காப்பி மட்டுமே, உண்மையான வேலை முழு அளவில் நடக்கும்.\n- புதிய லேயராக சேர் என்பதை அழுத்தவும். உங்கள் ஒரிஜினல் அப்படியே இருக்கும், மற்றும் முடிவு நீங்கள் தொடர்ந்து எடிட் செய்யக்கூடிய புதிய லேயராக மாறும்.\n@@TOOLS_H\n14 கருவிகள்\n@@TOOL_CUT\nபுகைப்படம், லோகோ அல்லது ஸ்கேனில் இருந்து பின்னணியை நீக்கி, மையப் பகுதியை அப்படியே வைத்திருக்கும்.\n@@HOW_CUT\nநான்கு மூலைகளையும் சாம்பிள் செய்ய Auto-வைத் தேர்ந்தெடுக்கவும், அல்லது நீக்க வேண்டிய நிறத்தைத் தேர்ந்தெடுக்கவும். மீதங்கள் இருந்தால் Tolerance-ஐ அதிகரிக்கவும், பொருள் வெட்டப்பட்டால் அதைக் குறைக்கவும். Edge soften முடியையும் ஆன்டி-ஏலியாஸ்டு விளிம்புகளையும் சுத்தமாக வைத்திருக்கும், மேலும் Clean colour fringes நிற வளையத்தை அகற்றும். Remove specks and fill holes தேவையற்ற புள்ளிகளை அகற்றி, பொருளுக்குள் உள்ள இடைவெளிகளை நிரப்புவதன் மூலம் முடிவைச் சுத்தப்படுத்துகிறது. New background-ஐ ஒரு நிறம் அல்லது கிரேடியன்ட்டாக அமைக்கவும், மற்றும் ப்ராடக்ட்-போட்டோ லுக்கிற்காக Soft shadow-ஐ ஆன் செய்யவும்.\n@@TOOL_CLEAR\nபுகைப்படத்தை மேம்படுத்துகிறது: ஒயிட் பேலன்ஸ், லெவல்ஸ், நாய்ஸ், ஹேஸ், கிளாரிட்டி மற்றும் ஷார்பனிங்.\n@@HOW_CLEAR\nபுகைப்படத்தைப் படித்து தானாகவே ஸ்ட்ரெந்தை தேர்ந்தெடுக்கும் ஒன்-பிரஸ் ஃபிக்ஸிற்கு ஆட்டோமேட்டிக் ரெசிபியை ஆன்-லேயே வைக்கவும். ஒவ்வொரு படியையும் நீங்களே அமைக்க அதை ஆஃப் செய்யவும். பஞ்ச்-க்கு கிளாரிட்டியையும், கடைசியாக ஷார்பனையும் பயன்படுத்தவும்.\n@@TOOL_ZOOM\nவிளிம்புகளை மங்கலாக்காமல் டிசைனை இரண்டு, மூன்று, நான்கு அல்லது எட்டு மடங்கு பெரிதாக்குகிறது.\n@@HOW_ZOOM\nபுகைப்படங்களுக்கு Lanczos, மென்மையான கிராஃபிக்ஸுக்கு Bicubic மற்றும் பிக்சல் ஆர்ட்டுக்கு EPX-ஐ பயன்படுத்தவும், ஏனெனில் EPX மூலைவிட்ட படிகளை கூர்மையாக வைத்திருக்கும். ஷார்பன் ஆஃப்டர் பெரிதாக்கப்பட்ட முடிவில் கொஞ்சம் கிரிஸ்பினெஸை சேர்க்கும்.\n@@TOOL_TONE\nஆர்ட்வொர்க்கிற்கு பிரிண்ட் செய்யப்பட்ட அல்லது கிராஃபிக் தோற்றத்தை அளிக்கிறது: ஹாஃப்டோன் டாட்ஸ், டுடோன், கிரேடியன்ட் மேப், பென்சில் ஸ்கெட்ச் மற்றும் கலர்-பிளைண்ட்னஸ் செக்.\n@@HOW_TONE\nஹாஃப்டோன் போஸ்டர்கள் மற்றும் ஜைன்களுக்காக படத்தை டாட்ஸாக மாற்றுகிறது. டுடோன் மற்றும் கிரேடியன்ட் மேப் அதை இரண்டு நிறங்களில் ரீகலர் செய்கிறது. பென்சில் ஸ்கெட்ச் விளிம்புகளை வரைகிறது. கலர்-பிளைண்ட்னஸ் செக், ஒரு கலர்-பிளைண்ட் பார்வையாளருக்கு பேலட் எப்படித் தெரிகிறது என்பதைக் காட்டுகிறது.\n@@TOOL_TILE\nபடத்தை தடையின்றி மாற்றுகிறது, எனவே அது கண்ணுக்குத் தெரியும் இணைப்பு இல்லாமல் திரும்பத் திரும்ப வரும்.\n@@HOW_TILE\nஆட்டோமேட்டிக் ஸ்ட்ரெந்திற்கு சீம் பிளெண்டை பூஜ்யத்தில் வைக்கவும். முடிவை அப்ளை செய்து, பின்னர் அதை ஒரு பேட்டர்ன் பேக்ரவுண்ட், கேம் டெக்ஸ்சர் அல்லது வால்பேப்பர் ஆகப் பயன்படுத்தவும்.\n@@TOOL_PAL\nஒரு படத்தின் நிறங்களை எடுத்து, அதற்கேற்ற கலர் ஹார்மனிகளை உருவாக்குகிறது.\n@@HOW_PAL\nஎத்தனை நிறங்களை எடுக்க வேண்டும் என்பதை அமைத்து, டூல் படத்தை படிக்கும். ஒரு ரெடி செட்டைப் பெற ஒரு பேஸ் கலர் மற்றும் ஒரு ஹார்மனியைத் தேர்ந்தெடுக்கவும். எந்த ஸ்வாட்சையும் தட்டி அதை பிரைமரி கலராக மாற்றவும், அல்லது ஒரே பிரஸில் ஹார்மனியைக் கொண்டு பேலட்டை மாற்றவும்.\n@@TOOL_PAPER\nஎந்த லைப்ரரியும் பிரிண்ட் டயலாக்கும் இல்லாமல், ஒரு உண்மையான PDF ஃபைலை உருவாக்குகிறது.\n@@HOW_PAPER\nபக்கத்தின் அளவு, ஓரியண்டேஷன் மற்றும் மார்ஜினைத் தேர்ந்தெடுத்து, கூடுதல் படங்களை கூடுதல் பக்கங்களாகச் சேர்க்கவும். டவுன்லோட் என்பதை அழுத்தவும், PDF உங்கள் டிவைஸில் எழுதப்படும். பக்கம் உயர்தர JPEG ஆக உட்பொதிக்கப்படுவதால் உரை மற்றும் படங்கள் கூர்மையாக இருக்கும்.\n@@TOOL_SHEET\nஒரு ஆப் ஐகான் செட்டை ஒற்றை .ico ஃபைலாக எக்ஸ்போர்ட் செய்கிறது, அல்லது உங்கள் விசிபிள் லேயர்களில் இருந்து உருவாக்கப்பட்ட ஸ்ப்ரைட் ஷீட்டை எக்ஸ்போர்ட் செய்கிறது.\n@@HOW_SHEET\nஐகான் மோட் 16, 32, 48, 64, 128 மற்றும் 256 பிக்சல் படங்களை ஒரு favicon.ico-வில் எழுதுகிறது. ஸ்ப்ரைட் மோட் ஒவ்வொரு விசிபிள் லேயரையும் ஒரு PNG-யில் அருகருகே வைத்து, கேம் என்ஜினுக்கு தயார் செய்கிறது.\n@@TOOL_VECTOR\nடிசைனை SVG ஆக எக்ஸ்போர்ட் செய்கிறது, எனவே உரையும் வடிவங்களும் எடிட் செய்யக்கூடிய வெக்டர்களாக இருக்கும்.\n@@HOW_VECTOR\nSVG-க்கு உள்ளே பிக்சல் வேலையை பேக்ரவுண்ட் இமேஜாக வைக்க Include painted layers என்பதை ஆன்-லேயே வைக்கவும், அல்லது சுத்தமான வெக்டர் ஃபைலுக்கு அதை ஆஃப் செய்யவும். எந்த பிரவுசர், Inkscape அல்லது Illustrator-லும் SVG-ஐ திறக்கவும்.\n@@TOOL_ART\nஎழுதப்பட்ட விளக்கத்திலிருந்து ஒரிஜினல் ஆர்ட்வொர்க்கை உருவாக்குகிறது.\n@@HOW_ART\nநீங்கள் விரும்புவதை டைப் செய்து ஒரு ஸ்டைலைத் தேர்ந்தெடுக்கவும்: கலர் மெஷ், அலைகள், பௌஹாஸ் வடிவங்கள், வளையங்கள் அல்லது கிரெய்ன் கிரேடியன்ட். அதே வார்த்தைகளிலிருந்து வேறுபட்ட படத்திற்கு வேரியேஷனை மாற்றவும். இது உங்கள் வார்த்தைகளிலிருந்து உருவாக்கப்பட்ட ப்ரொசீஜரல் காம்போசிஷன், டவுன்லோட் செய்யப்பட்ட AI மாடல் அல்ல.\n@@TOOL_ID\nஒரு புகைப்படத்தை பாஸ்போர்ட் அளவிற்கு கட் செய்து, பல காப்பிகளை ஒரு பிரிண்ட் ஷீட்டில் வைக்கிறது.\n@@HOW_ID\nஉங்கள் நாடு கேட்கும் அளவை, பிரிண்ட் DPI மற்றும் ஷீட்டில் எத்தனை காப்பிகள் பொருந்தும் என்பதைத் தேர்ந்தெடுக்கவும். சரியான அளவிலான புகைப்படத்திற்கு குறிப்பிட்ட DPI-யில் PNG-ஐ டவுன்லோட் செய்து பிரிண்ட் செய்யவும்.\n@@TOOL_COLLAGE\nபல புகைப்படங்களை ஒரே கிரிட்டில், ஒரே செல்களுக்குப் பொருந்தும் வகையில் அமைக்கிறது.\n@@HOW_COLLAGE\nபுகைப்படங்களைச் சேர்க்கவும், எத்தனை நெடுவரிசைகள், செல்லின் அளவு மற்றும் இடைவெளியைத் தேர்ந்தெடுக்கவும், பின்னர் சுத்தமான கிரிட்டிற்கு Fill the cell அல்லது ஒவ்வொரு விளிம்பையும் அப்படியே வைத்திருக்க Whole photo-வைத் தேர்ந்தெடுக்கவும். இதன் முடிவு ஒரு புதிய டாக்குமெண்ட்டாகத் திறக்கும், இது எக்ஸ்போர்ட் செய்யவோ அல்லது Nirbhar Paper மூலம் PDF-ஆக மாற்றவோ தயாராக இருக்கும்.\n@@TOOL_SEAL\nஆர்ட்வொர்க் முழுவதும் ஒரு டைல்டு வாட்டர்மார்க் அல்லது ஸ்டாம்பை சேர்க்கிறது.\n@@HOW_SEAL\nஉங்கள் பெயர் அல்லது பிராண்டை டைப் செய்து, பின்னர் அளவு, கோணம், இடைவெளி மற்றும் ஓபசிட்டியை அமைக்கவும். படம் படிக்கும்படி இருக்க ஓபசிட்டியை குறைவாக வைக்கவும். இதை டிசைனின் ஒரு காப்பியில் அப்ளை செய்யவும், ஒரே காப்பியில் அல்ல.\n@@TOOL_BATCH\nபல படங்களை ஒரே நேரத்தில் கன்வெர்ட் செய்து ரீசைஸ் செய்கிறது, எல்லாமே இந்த டிவைஸிலேயே நடக்கும்.\n@@HOW_BATCH\nஃபைல்களைத் தேர்ந்தெடுத்து, நீண்ட பக்கம், ஃபார்மேட் மற்றும் தரத்தை அமைத்து, பின்னர் புதிய லேயராக சேர் என்பதை அழுத்தவும். ஒவ்வொரு கன்வெர்ட் செய்யப்பட்ட ஃபைலும் தனித்தனியாக சேவ் செய்யப்படும், எனவே ஒரு முழு ஃபோல்டரையும் ஒரே முறையில் தயார் செய்யலாம்.\n@@TIPS_H\nடிப்ஸ்\n@@TIPS\n- ஒவ்வொரு கருவியும் ஒரு புதிய லேயரைச் சேர்க்கிறது, எனவே லேயரை மறைப்பதன் மூலம் அதை அசல் படத்துடன் ஒப்பிடலாம்.\n- வேகம் கருதி ப்ரிவியூ ஒரு ஸ்கேல் செய்யப்பட்ட நகலாகும்; நீங்கள் பயன்படுத்தும் முடிவு எப்போதும் முழு ரெசல்யூஷனிலேயே இருக்கும்.\n- Cut, Clear, Zoom மற்றும் ID ஆகியவை வேறு அளவை உருவாக்கலாம். அவற்றிற்கு Open as new document-ஐப் பயன்படுத்தவும்.\n- ஒரு பெரிய கேன்வாஸில் ஒரு கருவி மெதுவாக இயங்குவது போல் தோன்றினால், முழு டிசைனுக்கும் பதிலாக ஆக்டிவ் லேயரில் அதை இயக்கவும்; கனமான கருவிகள் பின்னணி திரெட்டிலும் இயங்கும், எனவே எடிட்டர் தொடர்ந்து பயன்படுத்தக்கூடியதாக இருக்கும்.\n- மேனுவல் உட்பட இங்குள்ள அனைத்தும் இன்டர்நெட் ஆஃப் செய்யப்பட்ட நிலையிலும் வேலை செய்யும்.\n@@OFFLINE\nஇந்த பேனலில் எதுவும் இன்டர்நெட்டைப் பயன்படுத்தாது. ஃபான்ட்கள், ஐகான்கள், டூல்ஸ் மற்றும் மேனுவல் அனைத்தும் ஆப்பிலேயே ஸ்டோர் செய்யப்பட்டுள்ளன, எனவே இது ரயிலில், கிராமத்தில் அல்லது நெட்வொர்க் இல்லாத நேரத்திலும் வேலை செய்யும்."
    },
    "te": {
      ui: {
              "title": "Nirbhar టూల్స్",
              "subtitle": "ఆఫ్‌లైన్ టూల్స్ — అప్‌లోడ్ లేదు, అకౌంట్ లేదు, నెట్‌వర్క్ అవసరం లేదు",
              "manual": "మాన్యువల్",
              "manualtitle": "Nirbhar మాన్యువల్",
              "footnote": "ప్రతి టూల్ ఈ పేజీలోనే రన్ అవుతుంది. రిజల్ట్స్ ఒక కొత్త లేయర్‌గా యాడ్ అవుతాయి, కాబట్టి మీ ఒరిజినల్ అలాగే ఉంటుంది.",
              "source": "సోర్స్",
              "design": "మొత్తం డిజైన్",
              "layer": "యాక్టివ్ లేయర్",
              "close": "మూసివేయండి",
              "newdoc": "కొత్త డాక్యుమెంట్‌గా ఓపెన్ చేయండి",
              "download": "డౌన్‌లోడ్",
              "apply": "కొత్త లేయర్‌గా యాడ్ చేయండి",
              "usepalette": "ప్యాలెట్‌గా వాడండి",
              "fromimage": "ఇమేజ్ నుండి",
              "harmony": "హార్మొనీ",
              "useharmony": "హార్మొనీని ప్యాలెట్‌గా వాడండి",
              "paletteset": "ప్యాలెట్ రీప్లేస్ చేయబడింది",
              "nosource": "ఇంకా పనిచేయడానికి ఏమీ లేదు — ముందుగా ఏదైనా గీయండి",
              "pickfiles": "ముందుగా కనీసం ఒక ఇమేజ్‌ని ఎంచుకోండి",
              "pickcollage": "గ్రిడ్‌ను తయారు చేయడానికి కనీసం రెండు ఫోటోలను యాడ్ చేయండి",
              "working": "పని జరుగుతోంది…"
      },
      tools: {
              "cut": {
                      "desc": "ఫోటో, లోగో లేదా స్కాన్ నుండి బ్యాక్‌గ్రౌండ్‌ను తీసేసి, సబ్జెక్ట్‌ను ఉంచుతుంది.",
                      "how": "నాలుగు మూలలను శాంపిల్ చేయడానికి ఆటో (Auto) ఎంచుకోండి, లేదా తీసేయాల్సిన రంగును ఎంచుకోండి. మిగిలిపోయినవి ఉంటే టాలరెన్స్ (Tolerance) పెంచండి, సబ్జెక్ట్ కట్ అవుతుంటే దాన్ని తగ్గించండి. ఎడ్జ్ సాఫ్టెన్ (Edge soften) హెయిర్ మరియు యాంటీఅలియాస్డ్ ఎడ్జ్‌లను క్లీన్‌గా ఉంచుతుంది, అలాగే క్లీన్ కలర్ ఫ్రింజెస్ (Clean colour fringes) రంగు వలయాన్ని తొలగిస్తుంది. రిమూవ్ స్పెక్కస్ అండ్ ఫిల్ హోల్స్ (Remove specks and fill holes) సబ్జెక్ట్ లోపల ఉన్న ఖాళీలను పూరించి, అవాంఛిత చుక్కలను తీసేసి రిజల్ట్‌ను చక్కగా చేస్తుంది. న్యూ బ్యాక్‌గ్రౌండ్ (New background) ను ఒక రంగు లేదా గ్రేడియంట్‌కు సెట్ చేయండి, మరియు ప్రొడక్ట్-ఫోటో లుక్ కోసం సాఫ్ట్ షాడో (Soft shadow) ఆన్ చేయండి."
              },
              "clear": {
                      "desc": "ఫోటోను మెరుగుపరుస్తుంది: వైట్ బ్యాలెన్స్, లెవెల్స్, నాయిస్, హేజ్, క్లారిటీ మరియు షార్పెనింగ్.",
                      "how": "ఫోటోను చదివి దానంతట అదే బలాన్ని ఎంచుకునే వన్-ప్రెస్ ఫిక్స్ కోసం Automatic recipe ని ఆన్ ఉంచండి. ప్రతి స్టెప్‌ను మీరే సెట్ చేయడానికి దాన్ని ఆఫ్ చేయండి. పంచ్‌ కోసం Clarity ని మరియు చివరగా Sharpen ని వాడండి."
              },
              "zoom": {
                      "desc": "అంచులు బ్లర్ అవ్వకుండా డిజైన్‌ను రెండు, మూడు, నాలుగు లేదా ఎనిమిది రెట్లు పెద్దది చేస్తుంది.",
                      "how": "ఫోటోల కోసం Lanczos ని, స్మూత్ గ్రాఫిక్స్ కోసం Bicubic ని మరియు పిక్సెల్ ఆర్ట్ కోసం EPX ని వాడండి, ఎందుకంటే EPX డయాగోనల్ స్టెప్స్‌ను షార్ప్ గా ఉంచుతుంది. Sharpen after అనేది పెద్దది చేసిన రిజల్ట్‌కు కొంచెం క్రిస్ప్‌నెస్‌ను జోడిస్తుంది."
              },
              "tone": {
                      "desc": "ఆర్ట్‌వర్క్‌కు ప్రింటెడ్ లేదా గ్రాఫిక్ లుక్‌ను ఇస్తుంది: హాఫ్‌టోన్ డాట్స్, డ్యూటోన్, గ్రేడియంట్ మ్యాప్, పెన్సిల్ స్కెచ్ మరియు కలర్-బ్లైండ్‌నెస్ చెక్.",
                      "how": "హాఫ్‌టోన్ పోస్టర్లు మరియు జైన్స్ కోసం చిత్రాన్ని డాట్స్‌గా మారుస్తుంది. డ్యూటోన్ మరియు గ్రేడియంట్ మ్యాప్ దాన్ని రెండు రంగులతో రీకలర్ చేస్తాయి. పెన్సిల్ స్కెచ్ అంచులను గీస్తుంది. కలర్-బ్లైండ్‌నెస్ చెక్ అనేది కలర్-బ్లైండ్ వ్యక్తికి ప్యాలెట్ ఎలా కనిపిస్తుందో చూపిస్తుంది."
              },
              "tile": {
                      "desc": "ఇమేజ్‌ను సీమ్‌లెస్ గా చేస్తుంది, కాబట్టి అది కనిపించే జాయింట్ లేకుండా రిపీట్ అవుతుంది.",
                      "how": "ఆటోమేటిక్ బలం కోసం Seam blend ని సున్నా వద్ద ఉంచండి. రిజల్ట్‌ను అప్లై చేయండి, ఆపై దాన్ని ప్యాటర్న్ బ్యాక్‌గ్రౌండ్, గేమ్ టెక్స్చర్ లేదా వాల్‌పేపర్‌గా వాడండి."
              },
              "pal": {
                      "desc": "ఇమేజ్ రంగులను ఎక్స్‌ట్రాక్ట్ చేసి, దానికి సరిపోయే కలర్ హార్మొనీలను తయారు చేస్తుంది.",
                      "how": "ఎన్ని రంగులను బయటకు తీయాలో సెట్ చేయండి మరియు టూల్ చిత్రాన్ని చదువుతుంది. రెడీ సెట్‌ను పొందడానికి బేస్ కలర్ మరియు హార్మొనీని ఎంచుకోండి. ఏదైనా స్వాచ్‌ను ప్రైమరీ కలర్‌గా చేయడానికి ట్యాప్ చేయండి, లేదా ఒకే ప్రెస్‌తో హార్మొనీతో ప్యాలెట్‌ను రీప్లేస్ చేయండి."
              },
              "paper": {
                      "desc": "ఏ లైబ్రరీ మరియు ప్రింట్ డైలాగ్ లేకుండా, నిజమైన PDF ఫైల్‌ను తయారు చేస్తుంది.",
                      "how": "పేజీ సైజు, ఓరియంటేషన్ మరియు మార్జిన్‌ను ఎంచుకోండి, మరియు అదనపు ఇమేజ్‌లను మరిన్ని పేజీలుగా యాడ్ చేయండి. Download నొక్కండి మరియు PDF మీ డివైజ్‌లో సేవ్ అవుతుంది. పేజీ హై-క్వాలిటీ JPEG గా ఎంబెడ్ చేయబడినందున టెక్స్ట్ మరియు ఇమేజ్‌లు షార్ప్‌గా ఉంటాయి."
              },
              "sheet": {
                      "desc": "యాప్ ఐకాన్ సెట్‌ను ఒకే .ico ఫైల్‌గా ఎక్స్‌పోర్ట్ చేస్తుంది, లేదా మీ విజిబుల్ లేయర్ల నుండి తయారు చేసిన స్ప్రైట్ షీట్‌ను ఎక్స్‌పోర్ట్ చేస్తుంది.",
                      "how": "ఐకాన్ మోడ్ 16, 32, 48, 64, 128 మరియు 256 పిక్సెల్ ఇమేజ్‌లను ఒకే favicon.ico లోకి రాస్తుంది. స్ప్రైట్ మోడ్ ప్రతి విజిబుల్ లేయర్‌ను ఒకదాని పక్కన ఒకటి ఒకే PNG పై ఉంచుతుంది, ఇది గేమ్ ఇంజిన్ కోసం రెడీగా ఉంటుంది."
              },
              "vector": {
                      "desc": "డిజైన్‌ను SVG గా ఎక్స్‌పోర్ట్ చేస్తుంది, కాబట్టి టెక్స్ట్ మరియు షేప్స్ ఎడిట్ చేయగల వెక్టర్స్‌గా ఉంటాయి.",
                      "how": "SVG లోపల పిక్సెల్ వర్క్‌ను బ్యాక్‌గ్రౌండ్ ఇమేజ్‌గా ఉంచడానికి Include painted layers ని ఆన్ ఉంచండి, లేదా ప్యూర్ వెక్టర్ ఫైల్ కోసం దాన్ని ఆఫ్ చేయండి. SVG ని ఏదైనా బ్రౌజర్, Inkscape లేదా Illustrator లో ఓపెన్ చేయండి."
              },
              "art": {
                      "desc": "రాసిన వివరణ నుండి ఒరిజినల్ ఆర్ట్‌వర్క్‌ను జనరేట్ చేస్తుంది.",
                      "how": "మీకు కావాల్సినదాన్ని టైప్ చేసి, ఒక స్టైల్‌ను ఎంచుకోండి: కలర్ మెష్, వేవ్స్, బౌహాస్ షేప్స్, రింగ్స్ లేదా గ్రెయిన్ గ్రేడియంట్. అదే పదాల నుండి వేరే చిత్రం కోసం Variation ని మార్చండి. ఇది మీ పదాల నుండి తయారు చేయబడిన ప్రొసీజరల్ కంపోజిషన్, డౌన్‌లోడ్ చేసిన AI మోడల్ కాదు."
              },
              "id": {
                      "desc": "పాస్‌పోర్ట్ సైజుకు ఫోటోను క్రాప్ చేసి, ఒక ప్రింట్ షీట్‌పై అనేక కాపీలను ఉంచుతుంది.",
                      "how": "మీ దేశం అడిగే సైజును, ప్రింట్ DPI ని మరియు షీట్‌పై ఎన్ని కాపీలు సరిపోతాయో ఎంచుకోండి. సరైన సైజులో ఫోటో కోసం PNG ని డౌన్‌లోడ్ చేసి, చెప్పిన DPI వద్ద ప్రింట్ చేయండి."
              },
              "collage": {
                      "desc": "చాలా ఫోటోలను ఒకే గ్రిడ్‌పై, ఒకే సెల్స్‌కు క్రాప్ చేసి సెట్ చేస్తుంది.",
                      "how": "ఫోటోలను యాడ్ చేయండి, ఎన్ని కాలమ్స్, సెల్ సైజు మరియు గ్యాప్ కావాలో ఎంచుకోండి, ఆపై నీట్‌గా ఉండే గ్రిడ్ కోసం ఫిల్ ది సెల్ (Fill the cell) లేదా ప్రతి అంచును ఉంచడానికి హోల్ ఫోటో (Whole photo) ఎంచుకోండి. రిజల్ట్ కొత్త డాక్యుమెంట్‌గా ఓపెన్ అవుతుంది, ఎక్స్‌పోర్ట్ చేయడానికి లేదా Nirbhar పేపర్ (Nirbhar Paper) తో PDF గా మార్చుకోవడానికి సిద్ధంగా ఉంటుంది."
              },
              "seal": {
                      "desc": "ఆర్ట్‌వర్క్ అంతటా టైల్డ్ వాటర్‌మార్క్ లేదా స్టాంప్‌ను యాడ్ చేస్తుంది.",
                      "how": "మీ పేరు లేదా బ్రాండ్‌ను టైప్ చేయండి, ఆపై సైజు, యాంగిల్, స్పేసింగ్ మరియు ఓపాసిటీని సెట్ చేయండి. చిత్రం చదవడానికి వీలుగా ఉండేలా ఓపాసిటీని తక్కువగా ఉంచండి. డిజైన్‌పై ఉన్న ఒకే కాపీకి కాకుండా, దాని కాపీకి దీన్ని అప్లై చేయండి."
              },
              "batch": {
                      "desc": "ఒకేసారి అనేక ఇమేజ్‌లను కన్వర్ట్ చేసి రీసైజ్ చేస్తుంది, అన్నీ ఈ డివైజ్‌లోనే జరుగుతాయి.",
                      "how": "ఫైల్‌లను ఎంచుకోండి, పొడవైన వైపు, ఫార్మాట్ మరియు క్వాలిటీని సెట్ చేయండి, ఆపై Add as new layer నొక్కండి. ప్రతి కన్వర్ట్ చేయబడిన ఫైల్ విడిగా సేవ్ అవుతుంది, కాబట్టి ఒకేసారి ఒక ఫోల్డర్‌ను తయారు చేయవచ్చు."
              }
      },
      manual: "@@TITLE\nNirbhar మాన్యువల్\n@@INTRO\nNirbhar అంటే స్వయం సమృద్ధి. ఇది పిక్స్‍బిందు (PixbinduEdit) లో ఉన్న ఆఫ్‌లైన్ టూల్‌బాక్స్: బ్యాక్‌గ్రౌండ్‌ను తీసేయడం, దాని వెనుక కొత్తదాన్ని పెట్టడం, ఫోటో క్వాలిటీని పెంచడం, అప్‌స్కేల్ చేయడం, PDF చేయడం, యాప్ ఐకాన్‌ను తయారు చేయడం, ఫోటో గ్రిడ్‌ను సెట్ చేయడం, జనరేటివ్ ఆర్ట్ గీయడం లాంటి పద్నాలుగు టూల్స్ ఇందులో ఉన్నాయి. ఇదంతా మీ డివైజ్‌లోనే ఈ పేజీ ద్వారా ప్రాసెస్ అవుతుంది. ఇందులో అప్‌లోడ్ ఉండదు, అకౌంట్, API కీ, మోడల్ డౌన్‌లోడ్ లేదా ఇంటర్నెట్ కనెక్షన్ లాంటివి ఏవీ అవసరం లేదు.\n@@START_H\nనాలుగు దశల్లో స్టార్ట్ చేయండి\n@@START\n- కుడివైపున ఉన్న Nirbhar ట్యాబ్‌ను ఓపెన్ చేయండి (ఫోన్‌లో, కింద ఉన్న షీట్‌పై ట్యాప్ చేయండి).\n- ఒక టూల్‌ని ఎంచుకోండి. ప్రివ్యూ మరియు దాని స్వంత సెట్టింగ్‌లతో ఒక డైలాగ్ ఓపెన్ అవుతుంది.\n- ప్రివ్యూ సరిగ్గా కనిపించే వరకు సెట్టింగ్‌లను మార్చండి; ప్రివ్యూ అనేది కేవలం ఒక స్కేల్డ్ కాపీ మాత్రమే, అసలు పని పూర్తి సైజులో జరుగుతుంది.\n- Add as new layer నొక్కండి. మీ ఒరిజినల్ అలాగే ఉంటుంది, మరియు రిజల్ట్ మీరు ఎడిట్ చేస్తూ ఉండటానికి ఒక కొత్త లేయర్‌గా మారుతుంది.\n@@TOOLS_H\nపద్నాలుగు టూల్స్\n@@TOOL_CUT\nఫోటో, లోగో లేదా స్కాన్ నుండి బ్యాక్‌గ్రౌండ్‌ను తీసేసి, సబ్జెక్ట్‌ను ఉంచుతుంది.\n@@HOW_CUT\nనాలుగు మూలలను శాంపిల్ చేయడానికి ఆటో (Auto) ఎంచుకోండి, లేదా తీసేయాల్సిన రంగును ఎంచుకోండి. మిగిలిపోయినవి ఉంటే టాలరెన్స్ (Tolerance) పెంచండి, సబ్జెక్ట్ కట్ అవుతుంటే దాన్ని తగ్గించండి. ఎడ్జ్ సాఫ్టెన్ (Edge soften) హెయిర్ మరియు యాంటీఅలియాస్డ్ ఎడ్జ్‌లను క్లీన్‌గా ఉంచుతుంది, అలాగే క్లీన్ కలర్ ఫ్రింజెస్ (Clean colour fringes) రంగు వలయాన్ని తొలగిస్తుంది. రిమూవ్ స్పెక్కస్ అండ్ ఫిల్ హోల్స్ (Remove specks and fill holes) సబ్జెక్ట్ లోపల ఉన్న ఖాళీలను పూరించి, అవాంఛిత చుక్కలను తీసేసి రిజల్ట్‌ను చక్కగా చేస్తుంది. న్యూ బ్యాక్‌గ్రౌండ్ (New background) ను ఒక రంగు లేదా గ్రేడియంట్‌కు సెట్ చేయండి, మరియు ప్రొడక్ట్-ఫోటో లుక్ కోసం సాఫ్ట్ షాడో (Soft shadow) ఆన్ చేయండి.\n@@TOOL_CLEAR\nఫోటోను మెరుగుపరుస్తుంది: వైట్ బ్యాలెన్స్, లెవెల్స్, నాయిస్, హేజ్, క్లారిటీ మరియు షార్పెనింగ్.\n@@HOW_CLEAR\nఫోటోను చదివి దానంతట అదే బలాన్ని ఎంచుకునే వన్-ప్రెస్ ఫిక్స్ కోసం Automatic recipe ని ఆన్ ఉంచండి. ప్రతి స్టెప్‌ను మీరే సెట్ చేయడానికి దాన్ని ఆఫ్ చేయండి. పంచ్‌ కోసం Clarity ని మరియు చివరగా Sharpen ని వాడండి.\n@@TOOL_ZOOM\nఅంచులు బ్లర్ అవ్వకుండా డిజైన్‌ను రెండు, మూడు, నాలుగు లేదా ఎనిమిది రెట్లు పెద్దది చేస్తుంది.\n@@HOW_ZOOM\nఫోటోల కోసం Lanczos ని, స్మూత్ గ్రాఫిక్స్ కోసం Bicubic ని మరియు పిక్సెల్ ఆర్ట్ కోసం EPX ని వాడండి, ఎందుకంటే EPX డయాగోనల్ స్టెప్స్‌ను షార్ప్ గా ఉంచుతుంది. Sharpen after అనేది పెద్దది చేసిన రిజల్ట్‌కు కొంచెం క్రిస్ప్‌నెస్‌ను జోడిస్తుంది.\n@@TOOL_TONE\nఆర్ట్‌వర్క్‌కు ప్రింటెడ్ లేదా గ్రాఫిక్ లుక్‌ను ఇస్తుంది: హాఫ్‌టోన్ డాట్స్, డ్యూటోన్, గ్రేడియంట్ మ్యాప్, పెన్సిల్ స్కెచ్ మరియు కలర్-బ్లైండ్‌నెస్ చెక్.\n@@HOW_TONE\nహాఫ్‌టోన్ పోస్టర్లు మరియు జైన్స్ కోసం చిత్రాన్ని డాట్స్‌గా మారుస్తుంది. డ్యూటోన్ మరియు గ్రేడియంట్ మ్యాప్ దాన్ని రెండు రంగులతో రీకలర్ చేస్తాయి. పెన్సిల్ స్కెచ్ అంచులను గీస్తుంది. కలర్-బ్లైండ్‌నెస్ చెక్ అనేది కలర్-బ్లైండ్ వ్యక్తికి ప్యాలెట్ ఎలా కనిపిస్తుందో చూపిస్తుంది.\n@@TOOL_TILE\nఇమేజ్‌ను సీమ్‌లెస్ గా చేస్తుంది, కాబట్టి అది కనిపించే జాయింట్ లేకుండా రిపీట్ అవుతుంది.\n@@HOW_TILE\nఆటోమేటిక్ బలం కోసం Seam blend ని సున్నా వద్ద ఉంచండి. రిజల్ట్‌ను అప్లై చేయండి, ఆపై దాన్ని ప్యాటర్న్ బ్యాక్‌గ్రౌండ్, గేమ్ టెక్స్చర్ లేదా వాల్‌పేపర్‌గా వాడండి.\n@@TOOL_PAL\nఇమేజ్ రంగులను ఎక్స్‌ట్రాక్ట్ చేసి, దానికి సరిపోయే కలర్ హార్మొనీలను తయారు చేస్తుంది.\n@@HOW_PAL\nఎన్ని రంగులను బయటకు తీయాలో సెట్ చేయండి మరియు టూల్ చిత్రాన్ని చదువుతుంది. రెడీ సెట్‌ను పొందడానికి బేస్ కలర్ మరియు హార్మొనీని ఎంచుకోండి. ఏదైనా స్వాచ్‌ను ప్రైమరీ కలర్‌గా చేయడానికి ట్యాప్ చేయండి, లేదా ఒకే ప్రెస్‌తో హార్మొనీతో ప్యాలెట్‌ను రీప్లేస్ చేయండి.\n@@TOOL_PAPER\nఏ లైబ్రరీ మరియు ప్రింట్ డైలాగ్ లేకుండా, నిజమైన PDF ఫైల్‌ను తయారు చేస్తుంది.\n@@HOW_PAPER\nపేజీ సైజు, ఓరియంటేషన్ మరియు మార్జిన్‌ను ఎంచుకోండి, మరియు అదనపు ఇమేజ్‌లను మరిన్ని పేజీలుగా యాడ్ చేయండి. Download నొక్కండి మరియు PDF మీ డివైజ్‌లో సేవ్ అవుతుంది. పేజీ హై-క్వాలిటీ JPEG గా ఎంబెడ్ చేయబడినందున టెక్స్ట్ మరియు ఇమేజ్‌లు షార్ప్‌గా ఉంటాయి.\n@@TOOL_SHEET\nయాప్ ఐకాన్ సెట్‌ను ఒకే .ico ఫైల్‌గా ఎక్స్‌పోర్ట్ చేస్తుంది, లేదా మీ విజిబుల్ లేయర్ల నుండి తయారు చేసిన స్ప్రైట్ షీట్‌ను ఎక్స్‌పోర్ట్ చేస్తుంది.\n@@HOW_SHEET\nఐకాన్ మోడ్ 16, 32, 48, 64, 128 మరియు 256 పిక్సెల్ ఇమేజ్‌లను ఒకే favicon.ico లోకి రాస్తుంది. స్ప్రైట్ మోడ్ ప్రతి విజిబుల్ లేయర్‌ను ఒకదాని పక్కన ఒకటి ఒకే PNG పై ఉంచుతుంది, ఇది గేమ్ ఇంజిన్ కోసం రెడీగా ఉంటుంది.\n@@TOOL_VECTOR\nడిజైన్‌ను SVG గా ఎక్స్‌పోర్ట్ చేస్తుంది, కాబట్టి టెక్స్ట్ మరియు షేప్స్ ఎడిట్ చేయగల వెక్టర్స్‌గా ఉంటాయి.\n@@HOW_VECTOR\nSVG లోపల పిక్సెల్ వర్క్‌ను బ్యాక్‌గ్రౌండ్ ఇమేజ్‌గా ఉంచడానికి Include painted layers ని ఆన్ ఉంచండి, లేదా ప్యూర్ వెక్టర్ ఫైల్ కోసం దాన్ని ఆఫ్ చేయండి. SVG ని ఏదైనా బ్రౌజర్, Inkscape లేదా Illustrator లో ఓపెన్ చేయండి.\n@@TOOL_ART\nరాసిన వివరణ నుండి ఒరిజినల్ ఆర్ట్‌వర్క్‌ను జనరేట్ చేస్తుంది.\n@@HOW_ART\nమీకు కావాల్సినదాన్ని టైప్ చేసి, ఒక స్టైల్‌ను ఎంచుకోండి: కలర్ మెష్, వేవ్స్, బౌహాస్ షేప్స్, రింగ్స్ లేదా గ్రెయిన్ గ్రేడియంట్. అదే పదాల నుండి వేరే చిత్రం కోసం Variation ని మార్చండి. ఇది మీ పదాల నుండి తయారు చేయబడిన ప్రొసీజరల్ కంపోజిషన్, డౌన్‌లోడ్ చేసిన AI మోడల్ కాదు.\n@@TOOL_ID\nపాస్‌పోర్ట్ సైజుకు ఫోటోను క్రాప్ చేసి, ఒక ప్రింట్ షీట్‌పై అనేక కాపీలను ఉంచుతుంది.\n@@HOW_ID\nమీ దేశం అడిగే సైజును, ప్రింట్ DPI ని మరియు షీట్‌పై ఎన్ని కాపీలు సరిపోతాయో ఎంచుకోండి. సరైన సైజులో ఫోటో కోసం PNG ని డౌన్‌లోడ్ చేసి, చెప్పిన DPI వద్ద ప్రింట్ చేయండి.\n@@TOOL_COLLAGE\nచాలా ఫోటోలను ఒకే గ్రిడ్‌పై, ఒకే సెల్స్‌కు క్రాప్ చేసి సెట్ చేస్తుంది.\n@@HOW_COLLAGE\nఫోటోలను యాడ్ చేయండి, ఎన్ని కాలమ్స్, సెల్ సైజు మరియు గ్యాప్ కావాలో ఎంచుకోండి, ఆపై నీట్‌గా ఉండే గ్రిడ్ కోసం ఫిల్ ది సెల్ (Fill the cell) లేదా ప్రతి అంచును ఉంచడానికి హోల్ ఫోటో (Whole photo) ఎంచుకోండి. రిజల్ట్ కొత్త డాక్యుమెంట్‌గా ఓపెన్ అవుతుంది, ఎక్స్‌పోర్ట్ చేయడానికి లేదా Nirbhar పేపర్ (Nirbhar Paper) తో PDF గా మార్చుకోవడానికి సిద్ధంగా ఉంటుంది.\n@@TOOL_SEAL\nఆర్ట్‌వర్క్ అంతటా టైల్డ్ వాటర్‌మార్క్ లేదా స్టాంప్‌ను యాడ్ చేస్తుంది.\n@@HOW_SEAL\nమీ పేరు లేదా బ్రాండ్‌ను టైప్ చేయండి, ఆపై సైజు, యాంగిల్, స్పేసింగ్ మరియు ఓపాసిటీని సెట్ చేయండి. చిత్రం చదవడానికి వీలుగా ఉండేలా ఓపాసిటీని తక్కువగా ఉంచండి. డిజైన్‌పై ఉన్న ఒకే కాపీకి కాకుండా, దాని కాపీకి దీన్ని అప్లై చేయండి.\n@@TOOL_BATCH\nఒకేసారి అనేక ఇమేజ్‌లను కన్వర్ట్ చేసి రీసైజ్ చేస్తుంది, అన్నీ ఈ డివైజ్‌లోనే జరుగుతాయి.\n@@HOW_BATCH\nఫైల్‌లను ఎంచుకోండి, పొడవైన వైపు, ఫార్మాట్ మరియు క్వాలిటీని సెట్ చేయండి, ఆపై Add as new layer నొక్కండి. ప్రతి కన్వర్ట్ చేయబడిన ఫైల్ విడిగా సేవ్ అవుతుంది, కాబట్టి ఒకేసారి ఒక ఫోల్డర్‌ను తయారు చేయవచ్చు.\n@@TIPS_H\nచిట్కాలు\n@@TIPS\n- ప్రతి టూల్ కొత్త లేయర్‌ను యాడ్ చేస్తుంది, కాబట్టి మీరు లేయర్‌ను హైడ్ చేయడం ద్వారా దాన్ని ఒరిజినల్‌తో పోల్చి చూసుకోవచ్చు.\n- స్పీడ్ కోసం ప్రివ్యూ అనేది స్కేల్ చేసిన కాపీ; మీరు అప్లై చేసే రిజల్ట్ ఎప్పుడూ ఫుల్ రిజల్యూషన్‌లోనే ఉంటుంది.\n- కట్, క్లియర్, జూమ్ మరియు ఐడి (ID) వేరే సైజును ఇవ్వవచ్చు. వాటి కోసం ఓపెన్ యాజ్ న్యూ డాక్యుమెంట్ (Open as new document) వాడండి.\n- పెద్ద కాన్వాస్‌పై ఒక టూల్ స్లోగా అనిపిస్తే, మొత్తం డిజైన్‌పై కాకుండా యాక్టివ్ లేయర్‌పై రన్ చేయండి; హెవీ టూల్స్ బ్యాక్‌గ్రౌండ్ థ్రెడ్‌లో కూడా రన్ అవుతాయి కాబట్టి ఎడిటర్ వాడటానికి వీలుగా ఉంటుంది.\n- మాన్యువల్‌తో సహా ఇక్కడ అన్నీ ఇంటర్నెట్ ఆఫ్ చేసి ఉన్నా పనిచేస్తాయి.\n@@OFFLINE\nఈ ప్యానెల్‌లో ఏదీ ఇంటర్నెట్‌ను వాడదు. ఫాంట్‌లు, ఐకాన్‌లు, టూల్స్ మరియు మాన్యువల్ అన్నీ యాప్‌తో పాటే స్టోర్ చేయబడతాయి, కాబట్టి ఇది రైలులో, గ్రామంలో లేదా ఇంటర్నెట్ లేనప్పుడు కూడా పనిచేస్తుంది."
    },
    "mr": {
      ui: {
              "title": "Nirbhar टूल्स",
              "subtitle": "ऑफलाइन टूल्स — अपलोड नाही, अकाउंट नाही, नेटवर्क नाही",
              "manual": "मॅन्युअल",
              "manualtitle": "Nirbhar मॅन्युअल",
              "footnote": "प्रत्येक टूल या पेजमध्येच चालते. निकाल एक नवीन लेयर म्हणून जोडले जातात, त्यामुळे तुमचा मूळ फोटो तसाच राहतो.",
              "source": "सोर्स",
              "design": "संपूर्ण डिझाईन",
              "layer": "अॅक्टिव्ह लेयर",
              "close": "बंद करा",
              "newdoc": "नवीन डॉक्युमेंट म्हणून उघडा",
              "download": "डाउनलोड",
              "apply": "नवीन लेयर म्हणून जोडा",
              "usepalette": "पॅलेट म्हणून वापरा",
              "fromimage": "इमेजमधून",
              "harmony": "हार्मनी",
              "useharmony": "हार्मनी पॅलेट म्हणून वापरा",
              "paletteset": "पॅलेट बदलले",
              "nosource": "अजून काम करण्यासाठी काही नाही — आधी काहीतरी काढा",
              "pickfiles": "आधी किमान एक इमेज निवडा",
              "pickcollage": "ग्रिड बनवण्यासाठी किमान दोन फोटो ॲड करा",
              "working": "काम चालू आहे..."
      },
      tools: {
              "cut": {
                      "desc": "फोटो, लोगो किंवा स्कॅनमधून बॅकग्राउंड काढते आणि मुख्य विषय तसाच ठेवते.",
                      "how": "चार कोपऱ्यांचे सॅम्पल घेण्यासाठी Auto निवडा, किंवा बॅकग्राउंड काढण्यासाठी एखादा रंग निवडा. जर काही भाग राहिला असेल तर Tolerance वाढवा, आणि जर मुख्य विषय (subject) कापला जात असेल तर तो कमी करा. Edge soften मुळे केस आणि अँटी-अलियास्ड कडा स्वच्छ राहतात, आणि Clean colour fringes मुळे रंगाचा वलय (halo) निघून जातो. Remove specks and fill holes मुळे विखुरलेले ठिपके काढून आणि आतील रिकाम्या जागा भरून रिझल्ट अधिक स्वच्छ होतो. New background ला एखादा रंग किंवा ग्रेडियंट सेट करा, आणि प्रॉडक्ट-फोटो लूकसाठी Soft shadow चालू करा."
              },
              "clear": {
                      "desc": "फोटो सुधारते: व्हाईट बॅलन्स, लेव्हल्स, नॉईज, हेझ, क्लॅरिटी आणि शार्पनिंग.",
                      "how": "एक-दाब फिक्ससाठी Automatic recipe चालू ठेवा जे फोटो वाचते आणि स्वतःच ताकद निवडते. प्रत्येक पायरी हाताने सेट करण्यासाठी ते बंद करा. प्रभावासाठी Clarity वापरा आणि सर्वात शेवटी Sharpen वापरा."
              },
              "zoom": {
                      "desc": "कडा अस्पष्ट न करता डिझाईन दोन, तीन, चार किंवा आठ पट मोठी करते.",
                      "how": "फोटोसाठी Lanczos, गुळगुळीत ग्राफिक्ससाठी Bicubic आणि पिक्सेल आर्टसाठी EPX वापरा, कारण EPX तिरप्या पायऱ्या स्पष्ट ठेवते. Sharpen after मुळे मोठ्या केलेल्या निकालात थोडा कुरकुरीतपणा येतो."
              },
              "tone": {
                      "desc": "आर्टवर्कला प्रिंटेड किंवा ग्राफिक लूक देते: हाफटोन डॉट्स, ड्युओटोन, ग्रेडियंट मॅप, पेन्सिल स्केच आणि कलर-ब्लाइंडनेस चेक.",
                      "how": "हाफटोन पोस्टर आणि झीन्ससाठी चित्राला डॉट्समध्ये बदलते. ड्युओटोन आणि ग्रेडियंट मॅप त्याला दोन रंगांनी पुन्हा रंगवतात. पेन्सिल स्केच कडा काढते. कलर-ब्लाइंडनेस चेक दाखवतो की पॅलेट कलर-ब्लाइंड व्यक्तीला कसे दिसते."
              },
              "tile": {
                      "desc": "इमेज सीमलेस बनवते, जेणेकरून ती जोडलेला भाग न दिसता पुन्हा पुन्हा येते.",
                      "how": "ऑटोमॅटिक ताकदीसाठी Seam blend शून्यावर ठेवा. निकाल लागू करा, आणि मग त्याचा पॅटर्न बॅकग्राउंड, गेम टेक्सचर किंवा वॉलपेपर म्हणून वापर करा."
              },
              "pal": {
                      "desc": "इमेजमधील रंग काढते आणि जुळणारे कलर हार्मनी तयार करते.",
                      "how": "किती रंग काढायचे ते सेट करा आणि टूल चित्र वाचते. तयार सेट मिळवण्यासाठी बेस कलर आणि हार्मनी निवडा. कोणताही स्वॅच टॅप करून तो प्राथमिक रंग बनवा, किंवा एका दाबात पॅलेटच्या जागी हार्मनी वापरा."
              },
              "paper": {
                      "desc": "कोणतीही लायब्ररी आणि प्रिंट डायलॉगशिवाय एक खरी PDF फाईल बनवते.",
                      "how": "पेजचा आकार, ओरिएंटेशन आणि मार्जिन निवडा, आणि अतिरिक्त इमेजेस अधिक पेजेस म्हणून जोडा. Download वर दाबा आणि PDF तुमच्या डिव्हाइसवर सेव्ह होते. मजकूर आणि इमेजेस स्पष्ट राहतात कारण पेज हाय-क्वालिटी JPEG म्हणून एम्बेड केलेले असते."
              },
              "sheet": {
                      "desc": "ॲप आयकॉन सेट एकाच .ico फाईलमध्ये एक्सपोर्ट करते, किंवा तुमच्या दिसणाऱ्या लेयर्समधून बनवलेली स्प्राइट शीट.",
                      "how": "आयकॉन मोड एका favicon.ico मध्ये 16, 32, 48, 64, 128 आणि 256 पिक्सेल इमेजेस लिहितो. स्प्राइट मोड प्रत्येक दिसणारा लेयर एका PNG वर शेजारी-शेजारी ठेवतो, जो गेम इंजिनसाठी तयार असतो."
              },
              "vector": {
                      "desc": "डिझाईन SVG म्हणून एक्सपोर्ट करते, जेणेकरून मजकूर आणि आकार एडिट करण्यायोग्य वेक्टर्स राहतात.",
                      "how": "SVG च्या आत पिक्सेल वर्क बॅकग्राउंड इमेज म्हणून ठेवण्यासाठी Include painted layers चालू ठेवा, किंवा शुद्ध वेक्टर फाईलसाठी ते बंद करा. SVG कोणत्याही ब्राउझर, Inkscape किंवा Illustrator मध्ये उघडा."
              },
              "art": {
                      "desc": "लिखित वर्णनावरून मूळ आर्टवर्क तयार करते.",
                      "how": "तुम्हाला जे हवे ते टाईप करा आणि एक स्टाईल निवडा: कलर मेश, वेव्हज, बाऊहॉस आकार, रिंग्ज किंवा ग्रेन ग्रेडियंट. त्याच शब्दांमधून वेगळे चित्र मिळवण्यासाठी Variation बदला. हे तुमच्या शब्दांमधून बनवलेले प्रोसिजरल कंपोझिशन आहे, डाउनलोड केलेले AI मॉडेल नाही."
              },
              "id": {
                      "desc": "फोटो पासपोर्ट साईझमध्ये क्रॉप करते आणि एका प्रिंट शीटवर अनेक कॉपीज ठेवते.",
                      "how": "तुमच्या देशाने मागितलेला आकार, प्रिंट DPI आणि शीटवर किती कॉपीज बसतील ते निवडा. PNG डाउनलोड करा आणि योग्य आकाराच्या फोटोसाठी सांगितलेल्या DPI वर प्रिंट करा."
              },
              "collage": {
                      "desc": "अनेक फोटो एकाच ग्रिडवर लावते, जे एकाच आकाराच्या सेल्समध्ये क्रॉप केलेले असतात.",
                      "how": "फोटो ॲड करा, किती कॉलम्स हवेत ते निवडा, सेलचा आकार आणि गॅप सेट करा, त्यानंतर स्वच्छ ग्रिडसाठी Fill the cell किंवा प्रत्येक कडा तशीच ठेवण्यासाठी Whole photo निवडा. हा रिझल्ट एक नवीन डॉक्युमेंट म्हणून उघडतो, जो एक्सपोर्ट करण्यासाठी किंवा Nirbhar Paper वापरून PDF मध्ये बदलण्यासाठी तयार असतो."
              },
              "seal": {
                      "desc": "आर्टवर्कवर टायल्ड वॉटरमार्क किंवा स्टॅम्प जोडते.",
                      "how": "तुमचे नाव किंवा ब्रँड टाईप करा, मग आकार, कोन, अंतर आणि ओपॅसिटी सेट करा. ओपॅसिटी कमी ठेवा जेणेकरून चित्र वाचता येईल. ते डिझाईनच्या कॉपीवर लागू करा, फक्त एकाच कॉपीवर नाही."
              },
              "batch": {
                      "desc": "एकाच वेळी अनेक इमेजेस कन्व्हर्ट आणि रिसाईझ करते, तेही या डिव्हाइसवर.",
                      "how": "फाईल्स निवडा, सर्वात लांब बाजू, फॉरमॅट आणि क्वालिटी सेट करा, आणि मग Add as new layer वर दाबा. प्रत्येक कन्व्हर्ट केलेली फाईल वेगळी सेव्ह होते, त्यामुळे संपूर्ण फोल्डर एकाच वेळी तयार करता येते."
              }
      },
      manual: "@@TITLE\nNirbhar मॅन्युअल\n@@INTRO\nNirbhar म्हणजे स्वयंपूर्ण. हे PixbinduEdit मध्ये दिलेले एक ऑफलाइन टूलबॉक्स आहे: यात चौदा टूल्स आहेत जे बॅकग्राउंड काढतात, त्यामागे नवीन बॅकग्राउंड लावतात, फोटोची क्वालिटी सुधारतात, अपस्केल करतात, PDF बनवतात, ॲप आयकॉन तयार करतात, फोटो ग्रिड लावतात, जनरेटिव्ह आर्ट काढतात आणि बरंच काही करतात. या पेजवरील सर्व कामे तुमच्या स्वतःच्या डिव्हाइसवरच होतात. यात कोणतेही अपलोड, अकाउंट, API key, मॉडेल डाउनलोड किंवा इंटरनेट कनेक्शन लागत नाही.\n@@START_H\nचार टप्प्यांत सुरुवात करा\n@@START\n- उजवीकडे Nirbhar टॅब उघडा (फोनवर, तळाची शीट टॅप करा).\n- एक टूल निवडा. एक डायलॉग उघडेल ज्यामध्ये प्रिव्ह्यू आणि स्वतःच्या सेटिंग्स असतील.\n- प्रिव्ह्यू बरोबर दिसेपर्यंत सेटिंग्स बदला; प्रिव्ह्यू ही एक छोटी कॉपी असते, खरे काम पूर्ण आकारात होते.\n- Add as new layer वर दाबा. तुमचा मूळ फोटो तसाच राहतो, आणि निकाल एक नवीन लेयर बनतो ज्यावर तुम्ही संपादन करत राहू शकता.\n@@TOOLS_H\nचौदा टूल्स\n@@TOOL_CUT\nफोटो, लोगो किंवा स्कॅनमधून बॅकग्राउंड काढते आणि मुख्य विषय तसाच ठेवते.\n@@HOW_CUT\nचार कोपऱ्यांचे सॅम्पल घेण्यासाठी Auto निवडा, किंवा बॅकग्राउंड काढण्यासाठी एखादा रंग निवडा. जर काही भाग राहिला असेल तर Tolerance वाढवा, आणि जर मुख्य विषय (subject) कापला जात असेल तर तो कमी करा. Edge soften मुळे केस आणि अँटी-अलियास्ड कडा स्वच्छ राहतात, आणि Clean colour fringes मुळे रंगाचा वलय (halo) निघून जातो. Remove specks and fill holes मुळे विखुरलेले ठिपके काढून आणि आतील रिकाम्या जागा भरून रिझल्ट अधिक स्वच्छ होतो. New background ला एखादा रंग किंवा ग्रेडियंट सेट करा, आणि प्रॉडक्ट-फोटो लूकसाठी Soft shadow चालू करा.\n@@TOOL_CLEAR\nफोटो सुधारते: व्हाईट बॅलन्स, लेव्हल्स, नॉईज, हेझ, क्लॅरिटी आणि शार्पनिंग.\n@@HOW_CLEAR\nएक-दाब फिक्ससाठी Automatic recipe चालू ठेवा जे फोटो वाचते आणि स्वतःच ताकद निवडते. प्रत्येक पायरी हाताने सेट करण्यासाठी ते बंद करा. प्रभावासाठी Clarity वापरा आणि सर्वात शेवटी Sharpen वापरा.\n@@TOOL_ZOOM\nकडा अस्पष्ट न करता डिझाईन दोन, तीन, चार किंवा आठ पट मोठी करते.\n@@HOW_ZOOM\nफोटोसाठी Lanczos, गुळगुळीत ग्राफिक्ससाठी Bicubic आणि पिक्सेल आर्टसाठी EPX वापरा, कारण EPX तिरप्या पायऱ्या स्पष्ट ठेवते. Sharpen after मुळे मोठ्या केलेल्या निकालात थोडा कुरकुरीतपणा येतो.\n@@TOOL_TONE\nआर्टवर्कला प्रिंटेड किंवा ग्राफिक लूक देते: हाफटोन डॉट्स, ड्युओटोन, ग्रेडियंट मॅप, पेन्सिल स्केच आणि कलर-ब्लाइंडनेस चेक.\n@@HOW_TONE\nहाफटोन पोस्टर आणि झीन्ससाठी चित्राला डॉट्समध्ये बदलते. ड्युओटोन आणि ग्रेडियंट मॅप त्याला दोन रंगांनी पुन्हा रंगवतात. पेन्सिल स्केच कडा काढते. कलर-ब्लाइंडनेस चेक दाखवतो की पॅलेट कलर-ब्लाइंड व्यक्तीला कसे दिसते.\n@@TOOL_TILE\nइमेज सीमलेस बनवते, जेणेकरून ती जोडलेला भाग न दिसता पुन्हा पुन्हा येते.\n@@HOW_TILE\nऑटोमॅटिक ताकदीसाठी Seam blend शून्यावर ठेवा. निकाल लागू करा, आणि मग त्याचा पॅटर्न बॅकग्राउंड, गेम टेक्सचर किंवा वॉलपेपर म्हणून वापर करा.\n@@TOOL_PAL\nइमेजमधील रंग काढते आणि जुळणारे कलर हार्मनी तयार करते.\n@@HOW_PAL\nकिती रंग काढायचे ते सेट करा आणि टूल चित्र वाचते. तयार सेट मिळवण्यासाठी बेस कलर आणि हार्मनी निवडा. कोणताही स्वॅच टॅप करून तो प्राथमिक रंग बनवा, किंवा एका दाबात पॅलेटच्या जागी हार्मनी वापरा.\n@@TOOL_PAPER\nकोणतीही लायब्ररी आणि प्रिंट डायलॉगशिवाय एक खरी PDF फाईल बनवते.\n@@HOW_PAPER\nपेजचा आकार, ओरिएंटेशन आणि मार्जिन निवडा, आणि अतिरिक्त इमेजेस अधिक पेजेस म्हणून जोडा. Download वर दाबा आणि PDF तुमच्या डिव्हाइसवर सेव्ह होते. मजकूर आणि इमेजेस स्पष्ट राहतात कारण पेज हाय-क्वालिटी JPEG म्हणून एम्बेड केलेले असते.\n@@TOOL_SHEET\nॲप आयकॉन सेट एकाच .ico फाईलमध्ये एक्सपोर्ट करते, किंवा तुमच्या दिसणाऱ्या लेयर्समधून बनवलेली स्प्राइट शीट.\n@@HOW_SHEET\nआयकॉन मोड एका favicon.ico मध्ये 16, 32, 48, 64, 128 आणि 256 पिक्सेल इमेजेस लिहितो. स्प्राइट मोड प्रत्येक दिसणारा लेयर एका PNG वर शेजारी-शेजारी ठेवतो, जो गेम इंजिनसाठी तयार असतो.\n@@TOOL_VECTOR\nडिझाईन SVG म्हणून एक्सपोर्ट करते, जेणेकरून मजकूर आणि आकार एडिट करण्यायोग्य वेक्टर्स राहतात.\n@@HOW_VECTOR\nSVG च्या आत पिक्सेल वर्क बॅकग्राउंड इमेज म्हणून ठेवण्यासाठी Include painted layers चालू ठेवा, किंवा शुद्ध वेक्टर फाईलसाठी ते बंद करा. SVG कोणत्याही ब्राउझर, Inkscape किंवा Illustrator मध्ये उघडा.\n@@TOOL_ART\nलिखित वर्णनावरून मूळ आर्टवर्क तयार करते.\n@@HOW_ART\nतुम्हाला जे हवे ते टाईप करा आणि एक स्टाईल निवडा: कलर मेश, वेव्हज, बाऊहॉस आकार, रिंग्ज किंवा ग्रेन ग्रेडियंट. त्याच शब्दांमधून वेगळे चित्र मिळवण्यासाठी Variation बदला. हे तुमच्या शब्दांमधून बनवलेले प्रोसिजरल कंपोझिशन आहे, डाउनलोड केलेले AI मॉडेल नाही.\n@@TOOL_ID\nफोटो पासपोर्ट साईझमध्ये क्रॉप करते आणि एका प्रिंट शीटवर अनेक कॉपीज ठेवते.\n@@HOW_ID\nतुमच्या देशाने मागितलेला आकार, प्रिंट DPI आणि शीटवर किती कॉपीज बसतील ते निवडा. PNG डाउनलोड करा आणि योग्य आकाराच्या फोटोसाठी सांगितलेल्या DPI वर प्रिंट करा.\n@@TOOL_COLLAGE\nअनेक फोटो एकाच ग्रिडवर लावते, जे एकाच आकाराच्या सेल्समध्ये क्रॉप केलेले असतात.\n@@HOW_COLLAGE\nफोटो ॲड करा, किती कॉलम्स हवेत ते निवडा, सेलचा आकार आणि गॅप सेट करा, त्यानंतर स्वच्छ ग्रिडसाठी Fill the cell किंवा प्रत्येक कडा तशीच ठेवण्यासाठी Whole photo निवडा. हा रिझल्ट एक नवीन डॉक्युमेंट म्हणून उघडतो, जो एक्सपोर्ट करण्यासाठी किंवा Nirbhar Paper वापरून PDF मध्ये बदलण्यासाठी तयार असतो.\n@@TOOL_SEAL\nआर्टवर्कवर टायल्ड वॉटरमार्क किंवा स्टॅम्प जोडते.\n@@HOW_SEAL\nतुमचे नाव किंवा ब्रँड टाईप करा, मग आकार, कोन, अंतर आणि ओपॅसिटी सेट करा. ओपॅसिटी कमी ठेवा जेणेकरून चित्र वाचता येईल. ते डिझाईनच्या कॉपीवर लागू करा, फक्त एकाच कॉपीवर नाही.\n@@TOOL_BATCH\nएकाच वेळी अनेक इमेजेस कन्व्हर्ट आणि रिसाईझ करते, तेही या डिव्हाइसवर.\n@@HOW_BATCH\nफाईल्स निवडा, सर्वात लांब बाजू, फॉरमॅट आणि क्वालिटी सेट करा, आणि मग Add as new layer वर दाबा. प्रत्येक कन्व्हर्ट केलेली फाईल वेगळी सेव्ह होते, त्यामुळे संपूर्ण फोल्डर एकाच वेळी तयार करता येते.\n@@TIPS_H\nटिप्स\n@@TIPS\n- प्रत्येक टूल एक नवीन लेयर ॲड करते, त्यामुळे लेयर लपवून तुम्ही त्याची मूळ फोटोसोबत तुलना करू शकता.\n- वेग वाढवण्यासाठी प्रीव्ह्यू ही एक लहान कॉपी असते; पण तुम्ही जो रिझल्ट अप्लाय करता तो नेहमी फुल रिझोल्यूशनचाच असतो.\n- Cut, Clear, Zoom आणि ID मुळे वेगळा आकार मिळू शकतो. अशा वेळी Open as new document वापरा.\n- जर एखादे टूल मोठ्या कॅनव्हासवर स्लो वाटत असेल, तर ते संपूर्ण डिझाइनवर चालवण्याऐवजी ॲक्टिव्ह लेयरवर चालवा; जड टूल्स बॅकग्राउंड थ्रेडमध्येही चालतात त्यामुळे एडिटर वापरण्यायोग्य राहतो.\n- मॅन्युअलसह येथील सर्व गोष्टी इंटरनेट बंद असतानाही काम करतात.\n@@OFFLINE\nया पॅनेलमध्ये कशासाठीही इंटरनेट वापरले जात नाही. फॉन्ट्स, आयकॉन्स, टूल्स आणि मॅन्युअल हे सर्व ॲपमध्ये स्टोअर केलेले आहेत, त्यामुळे ते ट्रेनमध्ये, गावात किंवा नेटवर्क नसतानाही काम करत राहते."
    },
    "gu": {
      ui: {
              "title": "Nirbhar ટૂલ્સ",
              "subtitle": "ઓફલાઇન ટૂલ્સ — કોઈ અપલોડ નહીં, કોઈ એકાઉન્ટ નહીં, કોઈ નેટવર્ક નહીં",
              "manual": "મેન્યુઅલ",
              "manualtitle": "Nirbhar મેન્યુઅલ",
              "footnote": "દરેક ટૂલ આ પેજની અંદર જ ચાલે છે. પરિણામો એક નવા લેયર તરીકે ઉમેરાય છે, જેથી તમારું મૂળ કામ અકબંધ રહે છે.",
              "source": "સોર્સ",
              "design": "આખું ડિઝાઇન",
              "layer": "એક્ટિવ લેયર",
              "close": "બંધ કરો",
              "newdoc": "નવા ડોક્યુમેન્ટ તરીકે ખોલો",
              "download": "ડાઉનલોડ",
              "apply": "નવા લેયર તરીકે ઉમેરો",
              "usepalette": "પેલેટ તરીકે વાપરો",
              "fromimage": "ઇમેજમાંથી",
              "harmony": "હાર્મની",
              "useharmony": "હાર્મનીને પેલેટ તરીકે વાપરો",
              "paletteset": "પેલેટ બદલાઈ ગઈ",
              "nosource": "હજુ કામ કરવા માટે કંઈ નથી — પહેલાં કંઈક દોરો",
              "pickfiles": "પહેલાં ઓછામાં ઓછી એક ઇમેજ પસંદ કરો",
              "pickcollage": "ગ્રીડ બનાવવા માટે ઓછામાં ઓછા બે ફોટાઓ ઉમેરો",
              "working": "કામ થઈ રહ્યું છે…"
      },
      tools: {
              "cut": {
                      "desc": "ફોટા, લોગો કે સ્કેનમાંથી બેકગ્રાઉન્ડ દૂર કરે છે અને મુખ્ય વિષયને જાળવી રાખે છે.",
                      "how": "ચાર ખૂણાઓનું સેમ્પલ લેવા માટે Auto પસંદ કરો, અથવા દૂર કરવા માટે કલર પસંદ કરો. જ્યારે ફોટાના ભાગો રહી જાય ત્યારે Tolerance વધારો, અને જ્યારે મુખ્ય વિષય કપાઈ રહ્યો હોય ત્યારે તેને ઓછું કરો. Edge soften વાળ અને સ્મૂધ કિનારીઓને સાફ રાખે છે, અને Clean colour fringes રંગીન આભામંડળ દૂર કરે છે. Remove specks and fill holes વધારાના ટપકાં દૂર કરીને અને વિષયની અંદરની ખાલી જગ્યાઓ ભરીને પરિણામને સાફ કરે છે. New background ને કોઈ કલર અથવા ગ્રેડિયન્ટ પર સેટ કરો, અને પ્રોડક્ટ-ફોટો જેવો લુક આપવા માટે Soft shadow ચાલુ કરો."
              },
              "clear": {
                      "desc": "ફોટામાં સુધારો કરે છે: વ્હાઇટ બેલેન્સ, લેવલ્સ, નોઇઝ, ધુમ્મસ, ક્લેરિટી અને શાર્પનિંગ.",
                      "how": "ફોટાને વાંચીને જાતે જ સેટિંગ્સ પસંદ કરતા વન-પ્રેસ ફિક્સ માટે Automatic recipe ચાલુ રાખો. દરેક સ્ટેપ જાતે સેટ કરવા માટે તેને બંધ કરો. સારા રિઝલ્ટ માટે Clarity અને છેલ્લે Sharpen નો ઉપયોગ કરો."
              },
              "zoom": {
                      "desc": "કિનારીઓને ધૂંધળી કર્યા વિના ડિઝાઇનને બે, ત્રણ, ચાર કે આઠ ગણી મોટી કરે છે.",
                      "how": "ફોટા માટે Lanczos, સ્મૂથ ગ્રાફિક્સ માટે Bicubic અને પિક્સેલ આર્ટ માટે EPX નો ઉપયોગ કરો, કારણ કે EPX ત્રાંસી કિનારીઓને શાર્પ રાખે છે. Sharpen after મોટા કરેલા પરિણામમાં થોડી ક્રિસ્પનેસ ઉમેરે છે."
              },
              "tone": {
                      "desc": "આર્ટવર્કને પ્રિન્ટેડ અથવા ગ્રાફિક લુક આપે છે: હાફટોન ડોટ્સ, ડ્યુઓટોન, ગ્રેડિયન્ટ મેપ, પેન્સિલ સ્કેચ અને કલર-બ્લાઇન્ડનેસ ચેક.",
                      "how": "હાફટોન પોસ્ટર્સ અને ઝીન્સ માટે ચિત્રને ડોટ્સમાં ફેરવે છે. ડ્યુઓટોન અને ગ્રેડિયન્ટ મેપ તેને બે રંગોથી રંગીન કરે છે. પેન્સિલ સ્કેચ કિનારીઓ દોરે છે. કલર-બ્લાઇન્ડનેસ ચેક બતાવે છે કે પેલેટ કલર-બ્લાઇન્ડ વ્યક્તિને કેવી દેખાશે."
              },
              "tile": {
                      "desc": "ઇમેજને સીમલેસ બનાવે છે, જેથી તે જોડાણ વિના રિપીટ થાય છે.",
                      "how": "ઓટોમેટિક સેટિંગ્સ માટે Seam blend ને શૂન્ય પર રાખો. પરિણામ લાગુ કરો, પછી તેને પેટર્ન બેકગ્રાઉન્ડ, ગેમ ટેક્સચર અથવા વોલપેપર તરીકે વાપરો."
              },
              "pal": {
                      "desc": "ઇમેજના રંગો કાઢે છે અને મેચિંગ કલર હાર્મની બનાવે છે.",
                      "how": "કેટલા રંગો કાઢવા તે સેટ કરો અને ટૂલ ચિત્રને વાંચે છે. તૈયાર સેટ મેળવવા માટે બેઝ કલર અને હાર્મની પસંદ કરો. કોઈપણ સ્વોચ પર ટેપ કરીને તેને પ્રાઇમરી કલર બનાવો, અથવા એક જ દબાણમાં હાર્મની સાથે પેલેટ બદલો."
              },
              "paper": {
                      "desc": "કોઈ લાઇબ્રેરી કે પ્રિન્ટ ડાયલોગ વિના, એક અસલી PDF ફાઇલ બનાવે છે.",
                      "how": "પેજની સાઇઝ, ઓરિએન્ટેશન અને માર્જિન પસંદ કરો, અને વધુ પેજ તરીકે વધારાની ઇમેજ ઉમેરો. Download પર દબાવો અને PDF તમારા ડિવાઇસ પર સેવ થઈ જશે. ટેક્સ્ટ અને ઇમેજ શાર્પ રહે છે કારણ કે પેજ હાઇ-ક્વોલિટી JPEG તરીકે એમ્બેડ થાય છે."
              },
              "sheet": {
                      "desc": "એપ આઇકોન સેટને સિંગલ .ico ફાઇલ તરીકે એક્સપોર્ટ કરે છે, અથવા તમારા દેખાતા લેયર્સમાંથી બનેલી સ્પ્રાઈટ શીટ.",
                      "how": "આઇકોન મોડ 16, 32, 48, 64, 128 અને 256 પિક્સેલની ઇમેજને એક favicon.ico માં લખે છે. સ્પ્રાઈટ મોડ દરેક દેખાતા લેયરને એક PNG પર બાજુ-બાજુમાં ગોઠવે છે, જે ગેમ એન્જિન માટે તૈયાર હોય છે."
              },
              "vector": {
                      "desc": "ડિઝાઇનને SVG તરીકે એક્સપોર્ટ કરે છે, જેથી ટેક્સ્ટ અને આકારો એડિટ કરી શકાય તેવા વેક્ટર્સ રહે છે.",
                      "how": "SVG ની અંદર પિક્સેલ વર્કને બેકગ્રાઉન્ડ ઇમેજ તરીકે મૂકવા માટે Include painted layers ચાલુ રાખો, અથવા પ્યોર વેક્ટર ફાઇલ માટે તેને બંધ કરો. કોઈપણ બ્રાઉઝર, Inkscape અથવા Illustrator માં SVG ખોલો."
              },
              "art": {
                      "desc": "લખેલા વર્ણન પરથી મૂળ આર્ટવર્ક બનાવે છે.",
                      "how": "તમારે જે જોઈએ તે ટાઇપ કરો અને એક સ્ટાઇલ પસંદ કરો: કલર મેશ, વેવ્સ, બાઉહૌસ શેપ્સ, રિંગ્સ અથવા ગ્રેઇન ગ્રેડિયન્ટ. સમાન શબ્દોમાંથી અલગ ચિત્ર મેળવવા માટે Variation બદલો. આ તમારા શબ્દોમાંથી બનેલી પ્રોસિજરલ કમ્પોઝિશન છે, ડાઉનલોડ કરેલું AI મોડલ નથી."
              },
              "id": {
                      "desc": "ફોટાને પાસપોર્ટ સાઇઝમાં ક્રોપ કરે છે અને એક પ્રિન્ટ શીટ પર ઘણી કોપીઓ ગોઠવે છે.",
                      "how": "તમારો દેશ માંગે છે તે સાઇઝ, પ્રિન્ટ DPI અને શીટ પર કેટલી કોપીઓ ફિટ થશે તે પસંદ કરો. સાચી સાઇઝના ફોટા માટે PNG ડાઉનલોડ કરો અને જણાવેલ DPI પર પ્રિન્ટ કરો."
              },
              "collage": {
                      "desc": "એક જ ગ્રીડ પર ઘણા ફોટાઓ ગોઠવે છે, જે એકસરખી સેલમાં ક્રોપ થયેલા હોય છે.",
                      "how": "ફોટાઓ ઉમેરો, કૉલમની સંખ્યા, સેલની સાઇઝ અને ગેપ પસંદ કરો, પછી વ્યવસ્થિત ગ્રીડ માટે Fill the cell અથવા દરેક કિનારી રાખવા માટે Whole photo પસંદ કરો. પરિણામ નવા ડોક્યુમેન્ટ તરીકે ખુલે છે, જે એક્સપોર્ટ કરવા અથવા Nirbhar Paper સાથે PDF માં ફેરવવા માટે તૈયાર હોય છે."
              },
              "seal": {
                      "desc": "આર્ટવર્ક પર ટાઇલવાળું વોટરમાર્ક અથવા સ્ટેમ્પ ઉમેરે છે.",
                      "how": "તમારું નામ અથવા બ્રાન્ડ ટાઇપ કરો, પછી સાઇઝ, એંગલ, સ્પેસિંગ અને ઓપેસિટી સેટ કરો. ઓપેસિટી ઓછી રાખો જેથી ચિત્ર વાંચી શકાય તેવું રહે. તેને ડિઝાઇનની કોપી પર લાગુ કરો, માત્ર એક કોપી પર નહીં."
              },
              "batch": {
                      "desc": "એકસાથે ઘણા ઇમેજને કન્વર્ટ અને રિસાઇઝ કરે છે, તે પણ આ ડિવાઇસ પર.",
                      "how": "ફાઇલો પસંદ કરો, સૌથી લાંબી બાજુ, ફોર્મેટ અને ક્વોલિટી સેટ કરો, પછી Add as new layer પર દબાવો. દરેક કન્વર્ટ કરેલી ફાઇલ અલગથી સેવ થાય છે, જેથી આખું ફોલ્ડર એકસાથે તૈયાર કરી શકાય છે."
              }
      },
      manual: "@@TITLE\nNirbhar મેન્યુઅલ\n@@INTRO\nNirbhar એટલે આત્મNirbhar. તે PixbinduEdit માં ઇન-બિલ્ટ ઑફલાઇન ટૂલબોક્સ છે: ચૌદ ટૂલ્સ જે બેકગ્રાઉન્ડ દૂર કરે છે, તેની પાછળ નવું બેકગ્રાઉન્ડ મૂકે છે, ફોટાની ક્વોલિટી વધારે છે, અપસ્કેલ કરે છે, PDF બનાવે છે, એપ આઇકન બનાવે છે, ફોટો ગ્રીડ ગોઠવે છે, જનરેટિવ આર્ટ દોરે છે અને ઘણું બધું. બધું જ તમારા પોતાના ડિવાઇસ પર આ પેજ દ્વારા પ્રોસેસ થાય છે. આમાં કોઈ અપલોડ, એકાઉન્ટ, API કી, મોડેલ ડાઉનલોડ કે ઇન્ટરનેટ કનેક્શનની જરૂર નથી.\n@@START_H\nચાર સ્ટેપ્સમાં શરૂઆત કરો\n@@START\n- જમણી બાજુએ Nirbhar ટેબ ખોલો (ફોનમાં, નીચેની શીટ પર ટેપ કરો).\n- એક ટૂલ પસંદ કરો. એક ડાયલોગ ખુલશે જેમાં પ્રિવ્યૂ અને તેની પોતાની સેટિંગ્સ હશે.\n- જ્યાં સુધી પ્રિવ્યૂ બરાબર ન દેખાય ત્યાં સુધી સેટિંગ્સ બદલો; પ્રિવ્યૂ એ નાની કોપી છે, અસલી કામ પૂરા સાઇઝ પર થાય છે.\n- Add as new layer પર દબાવો. તમારું મૂળ કામ એ જ રીતે રહેશે, અને પરિણામ એક નવું લેયર બની જશે જેને તમે એડિટ કરવાનું ચાલુ રાખી શકો છો.\n@@TOOLS_H\nચૌદ ટૂલ્સ\n@@TOOL_CUT\nફોટા, લોગો કે સ્કેનમાંથી બેકગ્રાઉન્ડ દૂર કરે છે અને મુખ્ય વિષયને જાળવી રાખે છે.\n@@HOW_CUT\nચાર ખૂણાઓનું સેમ્પલ લેવા માટે Auto પસંદ કરો, અથવા દૂર કરવા માટે કલર પસંદ કરો. જ્યારે ફોટાના ભાગો રહી જાય ત્યારે Tolerance વધારો, અને જ્યારે મુખ્ય વિષય કપાઈ રહ્યો હોય ત્યારે તેને ઓછું કરો. Edge soften વાળ અને સ્મૂધ કિનારીઓને સાફ રાખે છે, અને Clean colour fringes રંગીન આભામંડળ દૂર કરે છે. Remove specks and fill holes વધારાના ટપકાં દૂર કરીને અને વિષયની અંદરની ખાલી જગ્યાઓ ભરીને પરિણામને સાફ કરે છે. New background ને કોઈ કલર અથવા ગ્રેડિયન્ટ પર સેટ કરો, અને પ્રોડક્ટ-ફોટો જેવો લુક આપવા માટે Soft shadow ચાલુ કરો.\n@@TOOL_CLEAR\nફોટામાં સુધારો કરે છે: વ્હાઇટ બેલેન્સ, લેવલ્સ, નોઇઝ, ધુમ્મસ, ક્લેરિટી અને શાર્પનિંગ.\n@@HOW_CLEAR\nફોટાને વાંચીને જાતે જ સેટિંગ્સ પસંદ કરતા વન-પ્રેસ ફિક્સ માટે Automatic recipe ચાલુ રાખો. દરેક સ્ટેપ જાતે સેટ કરવા માટે તેને બંધ કરો. સારા રિઝલ્ટ માટે Clarity અને છેલ્લે Sharpen નો ઉપયોગ કરો.\n@@TOOL_ZOOM\nકિનારીઓને ધૂંધળી કર્યા વિના ડિઝાઇનને બે, ત્રણ, ચાર કે આઠ ગણી મોટી કરે છે.\n@@HOW_ZOOM\nફોટા માટે Lanczos, સ્મૂથ ગ્રાફિક્સ માટે Bicubic અને પિક્સેલ આર્ટ માટે EPX નો ઉપયોગ કરો, કારણ કે EPX ત્રાંસી કિનારીઓને શાર્પ રાખે છે. Sharpen after મોટા કરેલા પરિણામમાં થોડી ક્રિસ્પનેસ ઉમેરે છે.\n@@TOOL_TONE\nઆર્ટવર્કને પ્રિન્ટેડ અથવા ગ્રાફિક લુક આપે છે: હાફટોન ડોટ્સ, ડ્યુઓટોન, ગ્રેડિયન્ટ મેપ, પેન્સિલ સ્કેચ અને કલર-બ્લાઇન્ડનેસ ચેક.\n@@HOW_TONE\nહાફટોન પોસ્ટર્સ અને ઝીન્સ માટે ચિત્રને ડોટ્સમાં ફેરવે છે. ડ્યુઓટોન અને ગ્રેડિયન્ટ મેપ તેને બે રંગોથી રંગીન કરે છે. પેન્સિલ સ્કેચ કિનારીઓ દોરે છે. કલર-બ્લાઇન્ડનેસ ચેક બતાવે છે કે પેલેટ કલર-બ્લાઇન્ડ વ્યક્તિને કેવી દેખાશે.\n@@TOOL_TILE\nઇમેજને સીમલેસ બનાવે છે, જેથી તે જોડાણ વિના રિપીટ થાય છે.\n@@HOW_TILE\nઓટોમેટિક સેટિંગ્સ માટે Seam blend ને શૂન્ય પર રાખો. પરિણામ લાગુ કરો, પછી તેને પેટર્ન બેકગ્રાઉન્ડ, ગેમ ટેક્સચર અથવા વોલપેપર તરીકે વાપરો.\n@@TOOL_PAL\nઇમેજના રંગો કાઢે છે અને મેચિંગ કલર હાર્મની બનાવે છે.\n@@HOW_PAL\nકેટલા રંગો કાઢવા તે સેટ કરો અને ટૂલ ચિત્રને વાંચે છે. તૈયાર સેટ મેળવવા માટે બેઝ કલર અને હાર્મની પસંદ કરો. કોઈપણ સ્વોચ પર ટેપ કરીને તેને પ્રાઇમરી કલર બનાવો, અથવા એક જ દબાણમાં હાર્મની સાથે પેલેટ બદલો.\n@@TOOL_PAPER\nકોઈ લાઇબ્રેરી કે પ્રિન્ટ ડાયલોગ વિના, એક અસલી PDF ફાઇલ બનાવે છે.\n@@HOW_PAPER\nપેજની સાઇઝ, ઓરિએન્ટેશન અને માર્જિન પસંદ કરો, અને વધુ પેજ તરીકે વધારાની ઇમેજ ઉમેરો. Download પર દબાવો અને PDF તમારા ડિવાઇસ પર સેવ થઈ જશે. ટેક્સ્ટ અને ઇમેજ શાર્પ રહે છે કારણ કે પેજ હાઇ-ક્વોલિટી JPEG તરીકે એમ્બેડ થાય છે.\n@@TOOL_SHEET\nએપ આઇકોન સેટને સિંગલ .ico ફાઇલ તરીકે એક્સપોર્ટ કરે છે, અથવા તમારા દેખાતા લેયર્સમાંથી બનેલી સ્પ્રાઈટ શીટ.\n@@HOW_SHEET\nઆઇકોન મોડ 16, 32, 48, 64, 128 અને 256 પિક્સેલની ઇમેજને એક favicon.ico માં લખે છે. સ્પ્રાઈટ મોડ દરેક દેખાતા લેયરને એક PNG પર બાજુ-બાજુમાં ગોઠવે છે, જે ગેમ એન્જિન માટે તૈયાર હોય છે.\n@@TOOL_VECTOR\nડિઝાઇનને SVG તરીકે એક્સપોર્ટ કરે છે, જેથી ટેક્સ્ટ અને આકારો એડિટ કરી શકાય તેવા વેક્ટર્સ રહે છે.\n@@HOW_VECTOR\nSVG ની અંદર પિક્સેલ વર્કને બેકગ્રાઉન્ડ ઇમેજ તરીકે મૂકવા માટે Include painted layers ચાલુ રાખો, અથવા પ્યોર વેક્ટર ફાઇલ માટે તેને બંધ કરો. કોઈપણ બ્રાઉઝર, Inkscape અથવા Illustrator માં SVG ખોલો.\n@@TOOL_ART\nલખેલા વર્ણન પરથી મૂળ આર્ટવર્ક બનાવે છે.\n@@HOW_ART\nતમારે જે જોઈએ તે ટાઇપ કરો અને એક સ્ટાઇલ પસંદ કરો: કલર મેશ, વેવ્સ, બાઉહૌસ શેપ્સ, રિંગ્સ અથવા ગ્રેઇન ગ્રેડિયન્ટ. સમાન શબ્દોમાંથી અલગ ચિત્ર મેળવવા માટે Variation બદલો. આ તમારા શબ્દોમાંથી બનેલી પ્રોસિજરલ કમ્પોઝિશન છે, ડાઉનલોડ કરેલું AI મોડલ નથી.\n@@TOOL_ID\nફોટાને પાસપોર્ટ સાઇઝમાં ક્રોપ કરે છે અને એક પ્રિન્ટ શીટ પર ઘણી કોપીઓ ગોઠવે છે.\n@@HOW_ID\nતમારો દેશ માંગે છે તે સાઇઝ, પ્રિન્ટ DPI અને શીટ પર કેટલી કોપીઓ ફિટ થશે તે પસંદ કરો. સાચી સાઇઝના ફોટા માટે PNG ડાઉનલોડ કરો અને જણાવેલ DPI પર પ્રિન્ટ કરો.\n@@TOOL_COLLAGE\nએક જ ગ્રીડ પર ઘણા ફોટાઓ ગોઠવે છે, જે એકસરખી સેલમાં ક્રોપ થયેલા હોય છે.\n@@HOW_COLLAGE\nફોટાઓ ઉમેરો, કૉલમની સંખ્યા, સેલની સાઇઝ અને ગેપ પસંદ કરો, પછી વ્યવસ્થિત ગ્રીડ માટે Fill the cell અથવા દરેક કિનારી રાખવા માટે Whole photo પસંદ કરો. પરિણામ નવા ડોક્યુમેન્ટ તરીકે ખુલે છે, જે એક્સપોર્ટ કરવા અથવા Nirbhar Paper સાથે PDF માં ફેરવવા માટે તૈયાર હોય છે.\n@@TOOL_SEAL\nઆર્ટવર્ક પર ટાઇલવાળું વોટરમાર્ક અથવા સ્ટેમ્પ ઉમેરે છે.\n@@HOW_SEAL\nતમારું નામ અથવા બ્રાન્ડ ટાઇપ કરો, પછી સાઇઝ, એંગલ, સ્પેસિંગ અને ઓપેસિટી સેટ કરો. ઓપેસિટી ઓછી રાખો જેથી ચિત્ર વાંચી શકાય તેવું રહે. તેને ડિઝાઇનની કોપી પર લાગુ કરો, માત્ર એક કોપી પર નહીં.\n@@TOOL_BATCH\nએકસાથે ઘણા ઇમેજને કન્વર્ટ અને રિસાઇઝ કરે છે, તે પણ આ ડિવાઇસ પર.\n@@HOW_BATCH\nફાઇલો પસંદ કરો, સૌથી લાંબી બાજુ, ફોર્મેટ અને ક્વોલિટી સેટ કરો, પછી Add as new layer પર દબાવો. દરેક કન્વર્ટ કરેલી ફાઇલ અલગથી સેવ થાય છે, જેથી આખું ફોલ્ડર એકસાથે તૈયાર કરી શકાય છે.\n@@TIPS_H\nટિપ્સ\n@@TIPS\n- દરેક ટૂલ એક નવું લેયર ઉમેરે છે, તેથી તમે લેયરને છુપાવીને તેની મૂળ ફોટા સાથે સરખામણી કરી શકો છો.\n- સ્પીડ માટે પ્રિવ્યૂ એ નાની કોપી હોય છે; તમે જે પરિણામ લાગુ કરો છો તે હંમેશા ફુલ રિઝોલ્યુશનમાં જ હોય છે.\n- Cut, Clear, Zoom અને ID અલગ સાઇઝ બનાવી શકે છે. તે માટે Open as new document નો ઉપયોગ કરો.\n- જો મોટા કેનવાસ પર કોઈ ટૂલ ધીમું લાગતું હોય, તો તેને આખા ડિઝાઇનને બદલે એક્ટિવ લેયર પર ચલાવો; ભારે ટૂલ્સ બેકગ્રાઉન્ડ થ્રેડમાં પણ ચાલે છે જેથી એડિટર વાપરી શકાય તેવું રહે છે.\n- અહીં બધું ઇન્ટરનેટ બંધ રાખીને પણ કામ કરે છે, જેમાં મેન્યુઅલ પણ સામેલ છે.\n@@OFFLINE\nઆ પેનલમાં કંઈપણ ઇન્ટરનેટનો ઉપયોગ કરતું નથી. ફોન્ટ્સ, આઇકોન્સ, ટૂલ્સ અને મેન્યુઅલ બધું જ એપ સાથે સ્ટોર થાય છે, તેથી તે ટ્રેનમાં, ગામમાં અથવા ઇન્ટરનેટ ન હોય ત્યારે પણ કામ કરતું રહે છે."
    },
    "kn": {
      ui: {
              "title": "Nirbhar ಟೂಲ್ಸ್",
              "subtitle": "ಆಫ್‌ಲೈನ್ ಟೂಲ್ಸ್ — ಅಪ್‌ಲೋಡ್ ಇಲ್ಲ, ಅಕೌಂಟ್ ಇಲ್ಲ, ನೆಟ್‌ವರ್ಕ್ ಇಲ್ಲ",
              "manual": "ಮ್ಯಾನುವಲ್",
              "manualtitle": "Nirbhar ಮ್ಯಾನುವಲ್",
              "footnote": "ಪ್ರತಿಯೊಂದು ಟೂಲ್ ಕೂಡ ಈ ಪೇಜ್‌ನ ಒಳಗೆಯೇ ರನ್ ಆಗುತ್ತದೆ. ರಿಸಲ್ಟ್‌ಗಳನ್ನು ಹೊಸ ಲೇಯರ್ ಆಗಿ ಸೇರಿಸಲಾಗುತ್ತದೆ, ಹಾಗಾಗಿ ನಿಮ್ಮ ಒರಿಜಿನಲ್ ಹಾಗೆಯೇ ಇರುತ್ತದೆ.",
              "source": "ಸೋರ್ಸ್",
              "design": "ಸಂಪೂರ್ಣ ಡಿಸೈನ್",
              "layer": "ಆಕ್ಟಿವ್ ಲೇಯರ್",
              "close": "ಮುಚ್ಚಿ",
              "newdoc": "ಹೊಸ ಡಾಕ್ಯುಮೆಂಟ್ ಆಗಿ ಓಪನ್ ಮಾಡಿ",
              "download": "ಡೌನ್‌ಲೋಡ್",
              "apply": "ಹೊಸ ಲೇಯರ್ ಆಗಿ ಸೇರಿಸಿ",
              "usepalette": "ಪ್ಯಾಲೆಟ್ ಆಗಿ ಬಳಸಿ",
              "fromimage": "ಇಮೇಜ್‌ನಿಂದ",
              "harmony": "ಹಾರ್ಮನಿ",
              "useharmony": "ಹಾರ್ಮನಿಯನ್ನು ಪ್ಯಾಲೆಟ್ ಆಗಿ ಬಳಸಿ",
              "paletteset": "ಪ್ಯಾಲೆಟ್ ಬದಲಾಯಿಸಲಾಗಿದೆ",
              "nosource": "ಇನ್ನೂ ಕೆಲಸ ಮಾಡಲು ಏನೂ ಇಲ್ಲ — ಮೊದಲು ಏನಾದರೂ ಡ್ರಾ ಮಾಡಿ",
              "pickfiles": "ಮೊದಲು ಕನಿಷ್ಠ ಒಂದು ಇಮೇಜ್ ಆಯ್ಕೆ ಮಾಡಿ",
              "pickcollage": "ಗ್ರಿಡ್ ರಚಿಸಲು ಕನಿಷ್ಠ ಎರಡು ಫೋಟೋಗಳನ್ನು ಸೇರಿಸಿ",
              "working": "ಕೆಲಸ ಮಾಡುತ್ತಿದೆ…"
      },
      tools: {
              "cut": {
                      "desc": "ಫೋಟೋ, ಲೋಗೋ ಅಥವಾ ಸ್ಕ್ಯಾನ್‌ನಿಂದ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆದು, ಸಬ್ಜೆಕ್ಟ್ ಅನ್ನು ಹಾಗೆಯೇ ಉಳಿಸುತ್ತದೆ.",
                      "how": "ನಾಲ್ಕು ಮೂಲೆಗಳನ್ನು ಸ್ಯಾಂಪಲ್ ಮಾಡಲು Auto ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ತೆಗೆದುಹಾಕಲು ಬಣ್ಣವನ್ನು ಆರಿಸಿಕೊಳ್ಳಿ. ಉಳಿದ ಭಾಗಗಳು ಉಳಿದುಕೊಂಡಾಗ Tolerance ಅನ್ನು ಹೆಚ್ಚಿಸಿ, ಮತ್ತು ವಿಷಯವು ಕಟ್ ಆಗುತ್ತಿರುವಾಗ ಅದನ್ನು ಕಡಿಮೆ ಮಾಡಿ. Edge soften ಕೂದಲು ಮತ್ತು ಆಂಟಿ-ಏಲಿಯಾಸ್ಡ್ ಅಂಚುಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುತ್ತದೆ, ಮತ್ತು Clean colour fringes ಬಣ್ಣದ ಪ್ರಭಾವಳಿಯನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ. Remove specks and fill holes ಅಲೆಮಾರಿ ಚುಕ್ಕೆಗಳನ್ನು ತೆಗೆದುಹಾಕುವ ಮೂಲಕ ಮತ್ತು ವಿಷಯದ ಒಳಗಿನ ಅಂತರಗಳನ್ನು ತುಂಬುವ ಮೂಲಕ ಫಲಿತಾಂಶವನ್ನು ಅಚ್ಚುಕಟ್ಟಾಗಿ ಮಾಡುತ್ತದೆ. New background ಅನ್ನು ಬಣ್ಣ ಅಥವಾ ಗ್ರೇಡಿಯಂಟ್‌ಗೆ ಹೊಂದಿಸಿ, ಮತ್ತು ಪ್ರಾಡಕ್ಟ್-ಫೋಟೋ ನೋಟಕ್ಕಾಗಿ Soft shadow ಅನ್ನು ಆನ್ ಮಾಡಿ."
              },
              "clear": {
                      "desc": "ಫೋಟೋವನ್ನು ಸುಧಾರಿಸುತ್ತದೆ: ವೈಟ್ ಬ್ಯಾಲೆನ್ಸ್, ಲೆವೆಲ್ಸ್, ನಾಯ್ಸ್, ಹೇಜ್, ಕ್ಲಾರಿಟಿ ಮತ್ತು ಶಾರ್ಪನಿಂಗ್.",
                      "how": "ಫೋಟೋವನ್ನು ಓದಿ ತಾನೇ ಸ್ಟ್ರೆಂತ್ ಆಯ್ಕೆ ಮಾಡುವ ಒನ್-ಪ್ರೆಸ್ ಫಿಕ್ಸ್‌ಗಾಗಿ Automatic recipe ಆನ್ ಆಗಿರಲಿ. ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನು ನೀವೇ ಸೆಟ್ ಮಾಡಲು ಅದನ್ನು ಆಫ್ ಮಾಡಿ. ಪಂಚ್‌ಗಾಗಿ Clarity ಬಳಸಿ ಮತ್ತು ಕೊನೆಗೆ Sharpen ಬಳಸಿ."
              },
              "zoom": {
                      "desc": "ಅಂಚುಗಳು ಬ್ಲರ್ ಆಗದಂತೆ ಡಿಸೈನ್ ಅನ್ನು ಎರಡು, ಮೂರು, ನಾಲ್ಕು ಅಥವಾ ಎಂಟು ಪಟ್ಟು ದೊಡ್ಡದು ಮಾಡುತ್ತದೆ.",
                      "how": "ಫೋಟೋಗಳಿಗೆ Lanczos, ಸ್ಮೂತ್ ಗ್ರಾಫಿಕ್ಸ್ ಗೆ Bicubic ಮತ್ತು ಪಿಕ್ಸೆಲ್ ಆರ್ಟ್‌ಗೆ EPX ಬಳಸಿ, ಏಕೆಂದರೆ EPX ಡಯಾಗನಲ್ ಸ್ಟೆಪ್‌ಗಳನ್ನು ಶಾರ್ಪ್ ಆಗಿಡುತ್ತದೆ. Sharpen after ದೊಡ್ಡದಾದ ರಿಸಲ್ಟ್‌ಗೆ ಸ್ವಲ್ಪ ಕ್ರಿಸ್ಪ್‌ನೆಸ್ ಸೇರಿಸುತ್ತದೆ."
              },
              "tone": {
                      "desc": "ಆರ್ಟ್‌ವರ್ಕ್‌ಗೆ ಪ್ರಿಂಟೆಡ್ ಅಥವಾ ಗ್ರಾಫಿಕ್ ಲುಕ್ ನೀಡುತ್ತದೆ: ಹಾಫ್‌ಟೋನ್ ಡಾಟ್ಸ್, ಡ್ಯುಯೋಟೋನ್, ಗ್ರೇಡಿಯಂಟ್ ಮ್ಯಾಪ್, ಪೆನ್ಸಿಲ್ ಸ್ಕೆಚ್ ಮತ್ತು ಕಲರ್-ಬ್ಲೈಂಡ್‌ನೆಸ್ ಚೆಕ್.",
                      "how": "ಹಾಫ್‌ಟೋನ್ ಪೋಸ್ಟರ್‌ಗಳು ಮತ್ತು ಝೈನ್‌ಗಳಿಗಾಗಿ ಚಿತ್ರವನ್ನು ಡಾಟ್ಸ್‌ಗಳಾಗಿ ಬದಲಾಯಿಸುತ್ತದೆ. ಡ್ಯುಯೋಟೋನ್ ಮತ್ತು ಗ್ರೇಡಿಯಂಟ್ ಮ್ಯಾಪ್ ಅದನ್ನು ಎರಡು ಬಣ್ಣಗಳಿಂದ ರೀಕಲರ್ ಮಾಡುತ್ತದೆ. ಪೆನ್ಸಿಲ್ ಸ್ಕೆಚ್ ಅಂಚುಗಳನ್ನು ಡ್ರಾ ಮಾಡುತ್ತದೆ. ಕಲರ್-ಬ್ಲೈಂಡ್‌ನೆಸ್ ಚೆಕ್ ಕಲರ್-ಬ್ಲೈಂಡ್ ವ್ಯಕ್ತಿಗೆ ಪ್ಯಾಲೆಟ್ ಹೇಗೆ ಕಾಣುತ್ತದೆ ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ."
              },
              "tile": {
                      "desc": "ಇಮೇಜ್ ಅನ್ನು ಸೀಮ್‌ಲೆಸ್ ಮಾಡುತ್ತದೆ, ಇದರಿಂದ ಅದು ಕಾಣುವಂತಹ ಜಾಯಿಂಟ್ ಇಲ್ಲದೆ ರಿಪೀಟ್ ಆಗುತ್ತದೆ.",
                      "how": "ಆಟೋಮ್ಯಾಟಿಕ್ ಸ್ಟ್ರೆಂತ್‌ಗಾಗಿ Seam blend ಅನ್ನು ಸೊನ್ನೆಯಲ್ಲಿ ಬಿಡಿ. ರಿಸಲ್ಟ್ ಅನ್ನು ಅಪ್ಲೈ ಮಾಡಿ, ನಂತರ ಅದನ್ನು ಪ್ಯಾಟರ್ನ್ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್, ಗೇಮ್ ಟೆಕ್ಸ್ಚರ್ ಅಥವಾ ವಾಲ್‌ಪೇಪರ್ ಆಗಿ ಬಳಸಿ."
              },
              "pal": {
                      "desc": "ಇಮೇಜ್‌ನ ಬಣ್ಣಗಳನ್ನು ಎಕ್ಸ್‌ಟ್ರಾಕ್ಟ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಮ್ಯಾಚಿಂಗ್ ಕಲರ್ ಹಾರ್ಮನಿಯನ್ನು ಮಾಡುತ್ತದೆ.",
                      "how": "ಎಷ್ಟು ಬಣ್ಣಗಳನ್ನು ತೆಗೆಯಬೇಕು ಎಂದು ಸೆಟ್ ಮಾಡಿ ಮತ್ತು ಟೂಲ್ ಚಿತ್ರವನ್ನು ಓದುತ್ತದೆ. ರೆಡಿ ಸೆಟ್ ಪಡೆಯಲು ಬೇಸ್ ಕಲರ್ ಮತ್ತು ಹಾರ್ಮನಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ. ಯಾವುದೇ ಸ್ವಾಚ್ ಅನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ಅದನ್ನು ಪ್ರೈಮರಿ ಕಲರ್ ಮಾಡಿ, ಅಥವಾ ಒಂದೇ ಪ್ರೆಸ್‌ನಲ್ಲಿ ಪ್ಯಾಲೆಟ್ ಅನ್ನು ಹಾರ್ಮನಿಯೊಂದಿಗೆ ಬದಲಾಯಿಸಿ."
              },
              "paper": {
                      "desc": "ಯಾವುದೇ ಲೈಬ್ರರಿ ಮತ್ತು ಪ್ರಿಂಟ್ ಡೈಲಾಗ್ ಇಲ್ಲದೆ, ನಿಜವಾದ PDF ಫೈಲ್ ಅನ್ನು ಮಾಡುತ್ತದೆ.",
                      "how": "ಪೇಜ್ ಸೈಜ್, ಓರಿಯಂಟೇಶನ್ ಮತ್ತು ಮಾರ್ಜಿನ್ ಆಯ್ಕೆ ಮಾಡಿ, ಮತ್ತು ಹೆಚ್ಚುವರಿ ಇಮೇಜ್‌ಗಳನ್ನು ಹೆಚ್ಚು ಪೇಜ್‌ಗಳಾಗಿ ಸೇರಿಸಿ. Download ಒತ್ತಿ ಮತ್ತು PDF ನಿಮ್ಮ ಡಿವೈಸ್‌ನಲ್ಲಿ ಸೇವ್ ಆಗುತ್ತದೆ. ಪೇಜ್ ಅನ್ನು ಹೈ-ಕ್ವಾಲಿಟಿ JPEG ಆಗಿ ಎಂಬೆಡ್ ಮಾಡಿರುವುದರಿಂದ ಟೆಕ್ಸ್ಟ್ ಮತ್ತು ಇಮೇಜ್‌ಗಳು ಶಾರ್ಪ್ ಆಗಿರುತ್ತವೆ."
              },
              "sheet": {
                      "desc": "ಆಪ್ ಐಕಾನ್ ಸೆಟ್ ಅನ್ನು ಒಂದೇ .ico ಫೈಲ್ ಆಗಿ ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡುತ್ತದೆ, ಅಥವಾ ನಿಮ್ಮ ಕಾಣುವ ಲೇಯರ್‌ಗಳಿಂದ ಮಾಡಿದ ಸ್ಪ್ರೈಟ್ ಶೀಟ್.",
                      "how": "ಐಕಾನ್ ಮೋಡ್ 16, 32, 48, 64, 128 ಮತ್ತು 256 ಪಿಕ್ಸೆಲ್ ಇಮೇಜ್‌ಗಳನ್ನು ಒಂದೇ favicon.ico ಗೆ ಬರೆಯುತ್ತದೆ. ಸ್ಪ್ರೈಟ್ ಮೋಡ್ ಪ್ರತಿಯೊಂದು ಕಾಣುವ ಲೇಯರ್ ಅನ್ನು ಒಂದೇ PNG ಮೇಲೆ ಅಕ್ಕಪಕ್ಕದಲ್ಲಿ ಇಡುತ್ತದೆ, ಗೇಮ್ ಎಂಜಿನ್‌ಗೆ ರೆಡಿಯಾಗಿರುತ್ತದೆ."
              },
              "vector": {
                      "desc": "ಡಿಸೈನ್ ಅನ್ನು SVG ಆಗಿ ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡುತ್ತದೆ, ಇದರಿಂದ ಟೆಕ್ಸ್ಟ್ ಮತ್ತು ಶೇಪ್‌ಗಳು ಎಡಿಟಬಲ್ ವೆಕ್ಟರ್‌ಗಳಾಗಿ ಉಳಿಯುತ್ತವೆ.",
                      "how": "SVG ಒಳಗೆ ಪಿಕ್ಸೆಲ್ ಕೆಲಸವನ್ನು ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ಇಮೇಜ್ ಆಗಿ ಇಡಲು Include painted layers ಆನ್ ಆಗಿರಲಿ, ಅಥವಾ ಪ್ಯೂರ್ ವೆಕ್ಟರ್ ಫೈಲ್‌ಗಾಗಿ ಅದನ್ನು ಆಫ್ ಮಾಡಿ. SVG ಅನ್ನು ಯಾವುದೇ ಬ್ರೌಸರ್, Inkscape ಅಥವಾ Illustrator ನಲ್ಲಿ ಓಪನ್ ಮಾಡಿ."
              },
              "art": {
                      "desc": "ಬರೆದ ವಿವರಣೆಯಿಂದ ಒರಿಜಿನಲ್ ಆರ್ಟ್‌ವರ್ಕ್ ಅನ್ನು ಜನರೇಟ್ ಮಾಡುತ್ತದೆ.",
                      "how": "ನಿಮಗೆ ಬೇಕಾದುದನ್ನು ಟೈಪ್ ಮಾಡಿ ಮತ್ತು ಸ್ಟೈಲ್ ಆಯ್ಕೆ ಮಾಡಿ: ಕಲರ್ ಮೆಶ್, ವೇವ್ಸ್, ಬೌಸ್ (Bauhaus) ಶೇಪ್ಸ್, ರಿಂಗ್ಸ್ ಅಥವಾ ಗ್ರೇನ್ ಗ್ರೇಡಿಯಂಟ್. ಅದೇ ಪದಗಳಿಂದ ಬೇರೊಂದು ಚಿತ್ರಕ್ಕಾಗಿ Variation ಬದಲಾಯಿಸಿ. ಇದು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿದ AI ಮಾಡೆಲ್ ಅಲ್ಲ, ನಿಮ್ಮ ಪದಗಳಿಂದ ಮಾಡಿದ ಪ್ರೊಸೀಜರಲ್ ಕಾಂಪೋಸಿಷನ್."
              },
              "id": {
                      "desc": "ಫೋಟೋವನ್ನು ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್‌ಗೆ ಕ್ರಾಪ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಒಂದೇ ಪ್ರಿಂಟ್ ಶೀಟ್‌ನಲ್ಲಿ ಹಲವು ಕಾಪಿಗಳನ್ನು ಇಡುತ್ತದೆ.",
                      "how": "ನಿಮ್ಮ ದೇಶ ಕೇಳುವ ಸೈಜ್, ಪ್ರಿಂಟ್ DPI ಮತ್ತು ಶೀಟ್‌ನಲ್ಲಿ ಎಷ್ಟು ಕಾಪಿಗಳು ಹೊಂದಿಕೊಳ್ಳುತ್ತವೆ ಎಂಬುದನ್ನು ಆಯ್ಕೆ ಮಾಡಿ. PNG ಅನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಸರಿಯಾದ ಸೈಜ್‌ನ ಫೋಟೋಗಾಗಿ ಹೇಳಿದ DPI ನಲ್ಲಿ ಪ್ರಿಂಟ್ ಮಾಡಿ."
              },
              "collage": {
                      "desc": "ಹಲವಾರು ಫೋಟೋಗಳನ್ನು ಒಂದೇ ಗ್ರಿಡ್‌ನಲ್ಲಿ, ಒಂದೇ ಸೆಲ್‌ಗಳಿಗೆ ಕ್ರಾಪ್ ಮಾಡಿ ಜೋಡಿಸುತ್ತದೆ.",
                      "how": "ಫೋಟೋಗಳನ್ನು ಸೇರಿಸಿ, ಎಷ್ಟು ಕಾಲಮ್‌ಗಳು, ಸೆಲ್ ಗಾತ್ರ ಮತ್ತು ಅಂತರವನ್ನು ಆರಿಸಿಕೊಳ್ಳಿ, ನಂತರ ಅಚ್ಚುಕಟ್ಟಾದ ಗ್ರಿಡ್‌ಗಾಗಿ Fill the cell ಅಥವಾ ಪ್ರತಿಯೊಂದು ಅಂಚನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲು Whole photo ಆಯ್ಕೆಮಾಡಿ. ಫಲಿತಾಂಶವು ಹೊಸ ಡಾಕ್ಯುಮೆಂಟ್ ಆಗಿ ತೆರೆಯುತ್ತದೆ, ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡಲು ಅಥವಾ Nirbhar ಪೇಪರ್‌ನೊಂದಿಗೆ PDF ಆಗಿ ಪರಿವರ್ತಿಸಲು ಸಿದ್ಧವಾಗಿರುತ್ತದೆ."
              },
              "seal": {
                      "desc": "ಆರ್ಟ್‌ವರ್ಕ್‌ನಾದ್ಯಂತ ಟೈಲ್ಡ್ ವಾಟರ್‌ಮಾರ್ಕ್ ಅಥವಾ ಸ್ಟ್ಯಾಂಪ್ ಅನ್ನು ಸೇರಿಸುತ್ತದೆ.",
                      "how": "ನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಬ್ರ್ಯಾಂಡ್ ಟೈಪ್ ಮಾಡಿ, ನಂತರ ಸೈಜ್, ಆಂಗಲ್, ಸ್ಪೇಸಿಂಗ್ ಮತ್ತು ಓಪಾಸಿಟಿಯನ್ನು ಸೆಟ್ ಮಾಡಿ. ಚಿತ್ರ ಓದಲು ಸಾಧ್ಯವಾಗುವಂತೆ ಓಪಾಸಿಟಿಯನ್ನು ಕಡಿಮೆ ಇಡಿ. ಇದನ್ನು ಡಿಸೈನ್‌ನ ಕಾಪಿಗೆ ಅಪ್ಲೈ ಮಾಡಿ, ಕೇವಲ ಒಂದೇ ಕಾಪಿಗೆ ಅಲ್ಲ."
              },
              "batch": {
                      "desc": "ಒಂದೇ ಬಾರಿಗೆ ಹಲವು ಇಮೇಜ್‌ಗಳನ್ನು ಕನ್ವರ್ಟ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ರಿಸೈಜ್ ಮಾಡುತ್ತದೆ, ಎಲ್ಲವೂ ಈ ಡಿವೈಸ್‌ನಲ್ಲೇ.",
                      "how": "ಫೈಲ್‌ಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ, ಉದ್ದನೆಯ ಸೈಡ್, ಫಾರ್ಮ್ಯಾಟ್ ಮತ್ತು ಕ್ವಾಲಿಟಿಯನ್ನು ಸೆಟ್ ಮಾಡಿ, ನಂತರ Add as new layer ಒತ್ತಿ. ಪ್ರತಿಯೊಂದು ಕನ್ವರ್ಟ್ ಆದ ಫೈಲ್ ಅನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಸೇವ್ ಮಾಡಲಾಗುತ್ತದೆ, ಹಾಗಾಗಿ ಇಡೀ ಫೋಲ್ಡರ್ ಅನ್ನು ಒಂದೇ ಬಾರಿಗೆ ರೆಡಿ ಮಾಡಬಹುದು."
              }
      },
      manual: "@@TITLE\nNirbhar ಮ್ಯಾನುವಲ್\n@@INTRO\nNirbhar ಎಂದರೆ ಸ್ವಾವಲಂಬಿ. ಇದು PixbinduEdit ನಲ್ಲಿರುವ ಆಫ್‌ಲೈನ್ ಟೂಲ್‌ಬಾಕ್ಸ್: ಹಿನ್ನೆಲೆಯನ್ನು ತೆಗೆದುಹಾಕಲು, ಅದರ ಹಿಂದೆ ಹೊಸದನ್ನು ಸೇರಿಸಲು, ಫೋಟೋದ ಗುಣಮಟ್ಟವನ್ನು ಹೆಚ್ಚಿಸಲು, ಅಪ್‌ಸ್ಕೇಲ್ ಮಾಡಲು, PDF ಮಾಡಲು, ಆಪ್ ಐಕಾನ್ ರಚಿಸಲು, ಫೋಟೋ ಗ್ರಿಡ್ ವಿನ್ಯಾಸ ಮಾಡಲು, ಜನರೇಟಿವ್ ಆರ್ಟ್ ರಚಿಸಲು ಮತ್ತು ಇನ್ನೂ ಅನೇಕ ಕೆಲಸಗಳನ್ನು ಮಾಡುವ ಹದಿನಾಲ್ಕು ಸಾಧನಗಳು. ಎಲ್ಲವನ್ನೂ ನಿಮ್ಮ ಸ್ವಂತ ಸಾಧನದಲ್ಲಿ ಈ ಪುಟವೇ ಲೆಕ್ಕಾಚಾರ ಮಾಡುತ್ತದೆ. ಇಲ್ಲಿ ಯಾವುದೇ ಅಪ್‌ಲೋಡ್, ಖಾತೆ, API ಕೀ, ಮಾಡೆಲ್ ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಇರುವುದಿಲ್ಲ.\n@@START_H\nನಾಲ್ಕು ಹಂತಗಳಲ್ಲಿ ಸ್ಟಾರ್ಟ್ ಮಾಡಿ\n@@START\n- ಬಲಭಾಗದಲ್ಲಿರುವ Nirbhar ಟ್ಯಾಬ್ ಓಪನ್ ಮಾಡಿ (ಫೋನ್‌ನಲ್ಲಿ, ಕೆಳಗಿನ ಶೀಟ್ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ).\n- ಒಂದು ಟೂಲ್ ಆಯ್ಕೆ ಮಾಡಿ. ಪ್ರಿವ್ಯೂ ಮತ್ತು ಅದರದೇ ಆದ ಸೆಟ್ಟಿಂಗ್ಸ್ ಇರುವ ಡೈಲಾಗ್ ಓಪನ್ ಆಗುತ್ತದೆ.\n- ಪ್ರಿವ್ಯೂ ಸರಿಯಾಗಿ ಕಾಣುವವರೆಗೆ ಸೆಟ್ಟಿಂಗ್ಸ್ ಬದಲಾಯಿಸಿ; ಪ್ರಿವ್ಯೂ ಕೇವಲ ಒಂದು ಸ್ಕೇಲ್ ಮಾಡಿದ ಕಾಪಿ, ನಿಜವಾದ ಕೆಲಸ ಫುಲ್ ಸೈಜ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ.\n- Add as new layer ಒತ್ತಿ. ನಿಮ್ಮ ಒರಿಜಿನಲ್ ಹಾಗೆಯೇ ಇರುತ್ತದೆ, ಮತ್ತು ರಿಸಲ್ಟ್ ಹೊಸ ಲೇಯರ್ ಆಗುತ್ತದೆ, ಅದನ್ನು ನೀವು ಎಡಿಟ್ ಮಾಡಬಹುದು.\n@@TOOLS_H\nಹದಿನಾಲ್ಕು ಸಾಧನಗಳು\n@@TOOL_CUT\nಫೋಟೋ, ಲೋಗೋ ಅಥವಾ ಸ್ಕ್ಯಾನ್‌ನಿಂದ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆದು, ಸಬ್ಜೆಕ್ಟ್ ಅನ್ನು ಹಾಗೆಯೇ ಉಳಿಸುತ್ತದೆ.\n@@HOW_CUT\nನಾಲ್ಕು ಮೂಲೆಗಳನ್ನು ಸ್ಯಾಂಪಲ್ ಮಾಡಲು Auto ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ತೆಗೆದುಹಾಕಲು ಬಣ್ಣವನ್ನು ಆರಿಸಿಕೊಳ್ಳಿ. ಉಳಿದ ಭಾಗಗಳು ಉಳಿದುಕೊಂಡಾಗ Tolerance ಅನ್ನು ಹೆಚ್ಚಿಸಿ, ಮತ್ತು ವಿಷಯವು ಕಟ್ ಆಗುತ್ತಿರುವಾಗ ಅದನ್ನು ಕಡಿಮೆ ಮಾಡಿ. Edge soften ಕೂದಲು ಮತ್ತು ಆಂಟಿ-ಏಲಿಯಾಸ್ಡ್ ಅಂಚುಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುತ್ತದೆ, ಮತ್ತು Clean colour fringes ಬಣ್ಣದ ಪ್ರಭಾವಳಿಯನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ. Remove specks and fill holes ಅಲೆಮಾರಿ ಚುಕ್ಕೆಗಳನ್ನು ತೆಗೆದುಹಾಕುವ ಮೂಲಕ ಮತ್ತು ವಿಷಯದ ಒಳಗಿನ ಅಂತರಗಳನ್ನು ತುಂಬುವ ಮೂಲಕ ಫಲಿತಾಂಶವನ್ನು ಅಚ್ಚುಕಟ್ಟಾಗಿ ಮಾಡುತ್ತದೆ. New background ಅನ್ನು ಬಣ್ಣ ಅಥವಾ ಗ್ರೇಡಿಯಂಟ್‌ಗೆ ಹೊಂದಿಸಿ, ಮತ್ತು ಪ್ರಾಡಕ್ಟ್-ಫೋಟೋ ನೋಟಕ್ಕಾಗಿ Soft shadow ಅನ್ನು ಆನ್ ಮಾಡಿ.\n@@TOOL_CLEAR\nಫೋಟೋವನ್ನು ಸುಧಾರಿಸುತ್ತದೆ: ವೈಟ್ ಬ್ಯಾಲೆನ್ಸ್, ಲೆವೆಲ್ಸ್, ನಾಯ್ಸ್, ಹೇಜ್, ಕ್ಲಾರಿಟಿ ಮತ್ತು ಶಾರ್ಪನಿಂಗ್.\n@@HOW_CLEAR\nಫೋಟೋವನ್ನು ಓದಿ ತಾನೇ ಸ್ಟ್ರೆಂತ್ ಆಯ್ಕೆ ಮಾಡುವ ಒನ್-ಪ್ರೆಸ್ ಫಿಕ್ಸ್‌ಗಾಗಿ Automatic recipe ಆನ್ ಆಗಿರಲಿ. ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನು ನೀವೇ ಸೆಟ್ ಮಾಡಲು ಅದನ್ನು ಆಫ್ ಮಾಡಿ. ಪಂಚ್‌ಗಾಗಿ Clarity ಬಳಸಿ ಮತ್ತು ಕೊನೆಗೆ Sharpen ಬಳಸಿ.\n@@TOOL_ZOOM\nಅಂಚುಗಳು ಬ್ಲರ್ ಆಗದಂತೆ ಡಿಸೈನ್ ಅನ್ನು ಎರಡು, ಮೂರು, ನಾಲ್ಕು ಅಥವಾ ಎಂಟು ಪಟ್ಟು ದೊಡ್ಡದು ಮಾಡುತ್ತದೆ.\n@@HOW_ZOOM\nಫೋಟೋಗಳಿಗೆ Lanczos, ಸ್ಮೂತ್ ಗ್ರಾಫಿಕ್ಸ್ ಗೆ Bicubic ಮತ್ತು ಪಿಕ್ಸೆಲ್ ಆರ್ಟ್‌ಗೆ EPX ಬಳಸಿ, ಏಕೆಂದರೆ EPX ಡಯಾಗನಲ್ ಸ್ಟೆಪ್‌ಗಳನ್ನು ಶಾರ್ಪ್ ಆಗಿಡುತ್ತದೆ. Sharpen after ದೊಡ್ಡದಾದ ರಿಸಲ್ಟ್‌ಗೆ ಸ್ವಲ್ಪ ಕ್ರಿಸ್ಪ್‌ನೆಸ್ ಸೇರಿಸುತ್ತದೆ.\n@@TOOL_TONE\nಆರ್ಟ್‌ವರ್ಕ್‌ಗೆ ಪ್ರಿಂಟೆಡ್ ಅಥವಾ ಗ್ರಾಫಿಕ್ ಲುಕ್ ನೀಡುತ್ತದೆ: ಹಾಫ್‌ಟೋನ್ ಡಾಟ್ಸ್, ಡ್ಯುಯೋಟೋನ್, ಗ್ರೇಡಿಯಂಟ್ ಮ್ಯಾಪ್, ಪೆನ್ಸಿಲ್ ಸ್ಕೆಚ್ ಮತ್ತು ಕಲರ್-ಬ್ಲೈಂಡ್‌ನೆಸ್ ಚೆಕ್.\n@@HOW_TONE\nಹಾಫ್‌ಟೋನ್ ಪೋಸ್ಟರ್‌ಗಳು ಮತ್ತು ಝೈನ್‌ಗಳಿಗಾಗಿ ಚಿತ್ರವನ್ನು ಡಾಟ್ಸ್‌ಗಳಾಗಿ ಬದಲಾಯಿಸುತ್ತದೆ. ಡ್ಯುಯೋಟೋನ್ ಮತ್ತು ಗ್ರೇಡಿಯಂಟ್ ಮ್ಯಾಪ್ ಅದನ್ನು ಎರಡು ಬಣ್ಣಗಳಿಂದ ರೀಕಲರ್ ಮಾಡುತ್ತದೆ. ಪೆನ್ಸಿಲ್ ಸ್ಕೆಚ್ ಅಂಚುಗಳನ್ನು ಡ್ರಾ ಮಾಡುತ್ತದೆ. ಕಲರ್-ಬ್ಲೈಂಡ್‌ನೆಸ್ ಚೆಕ್ ಕಲರ್-ಬ್ಲೈಂಡ್ ವ್ಯಕ್ತಿಗೆ ಪ್ಯಾಲೆಟ್ ಹೇಗೆ ಕಾಣುತ್ತದೆ ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ.\n@@TOOL_TILE\nಇಮೇಜ್ ಅನ್ನು ಸೀಮ್‌ಲೆಸ್ ಮಾಡುತ್ತದೆ, ಇದರಿಂದ ಅದು ಕಾಣುವಂತಹ ಜಾಯಿಂಟ್ ಇಲ್ಲದೆ ರಿಪೀಟ್ ಆಗುತ್ತದೆ.\n@@HOW_TILE\nಆಟೋಮ್ಯಾಟಿಕ್ ಸ್ಟ್ರೆಂತ್‌ಗಾಗಿ Seam blend ಅನ್ನು ಸೊನ್ನೆಯಲ್ಲಿ ಬಿಡಿ. ರಿಸಲ್ಟ್ ಅನ್ನು ಅಪ್ಲೈ ಮಾಡಿ, ನಂತರ ಅದನ್ನು ಪ್ಯಾಟರ್ನ್ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್, ಗೇಮ್ ಟೆಕ್ಸ್ಚರ್ ಅಥವಾ ವಾಲ್‌ಪೇಪರ್ ಆಗಿ ಬಳಸಿ.\n@@TOOL_PAL\nಇಮೇಜ್‌ನ ಬಣ್ಣಗಳನ್ನು ಎಕ್ಸ್‌ಟ್ರಾಕ್ಟ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಮ್ಯಾಚಿಂಗ್ ಕಲರ್ ಹಾರ್ಮನಿಯನ್ನು ಮಾಡುತ್ತದೆ.\n@@HOW_PAL\nಎಷ್ಟು ಬಣ್ಣಗಳನ್ನು ತೆಗೆಯಬೇಕು ಎಂದು ಸೆಟ್ ಮಾಡಿ ಮತ್ತು ಟೂಲ್ ಚಿತ್ರವನ್ನು ಓದುತ್ತದೆ. ರೆಡಿ ಸೆಟ್ ಪಡೆಯಲು ಬೇಸ್ ಕಲರ್ ಮತ್ತು ಹಾರ್ಮನಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ. ಯಾವುದೇ ಸ್ವಾಚ್ ಅನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ಅದನ್ನು ಪ್ರೈಮರಿ ಕಲರ್ ಮಾಡಿ, ಅಥವಾ ಒಂದೇ ಪ್ರೆಸ್‌ನಲ್ಲಿ ಪ್ಯಾಲೆಟ್ ಅನ್ನು ಹಾರ್ಮನಿಯೊಂದಿಗೆ ಬದಲಾಯಿಸಿ.\n@@TOOL_PAPER\nಯಾವುದೇ ಲೈಬ್ರರಿ ಮತ್ತು ಪ್ರಿಂಟ್ ಡೈಲಾಗ್ ಇಲ್ಲದೆ, ನಿಜವಾದ PDF ಫೈಲ್ ಅನ್ನು ಮಾಡುತ್ತದೆ.\n@@HOW_PAPER\nಪೇಜ್ ಸೈಜ್, ಓರಿಯಂಟೇಶನ್ ಮತ್ತು ಮಾರ್ಜಿನ್ ಆಯ್ಕೆ ಮಾಡಿ, ಮತ್ತು ಹೆಚ್ಚುವರಿ ಇಮೇಜ್‌ಗಳನ್ನು ಹೆಚ್ಚು ಪೇಜ್‌ಗಳಾಗಿ ಸೇರಿಸಿ. Download ಒತ್ತಿ ಮತ್ತು PDF ನಿಮ್ಮ ಡಿವೈಸ್‌ನಲ್ಲಿ ಸೇವ್ ಆಗುತ್ತದೆ. ಪೇಜ್ ಅನ್ನು ಹೈ-ಕ್ವಾಲಿಟಿ JPEG ಆಗಿ ಎಂಬೆಡ್ ಮಾಡಿರುವುದರಿಂದ ಟೆಕ್ಸ್ಟ್ ಮತ್ತು ಇಮೇಜ್‌ಗಳು ಶಾರ್ಪ್ ಆಗಿರುತ್ತವೆ.\n@@TOOL_SHEET\nಆಪ್ ಐಕಾನ್ ಸೆಟ್ ಅನ್ನು ಒಂದೇ .ico ಫೈಲ್ ಆಗಿ ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡುತ್ತದೆ, ಅಥವಾ ನಿಮ್ಮ ಕಾಣುವ ಲೇಯರ್‌ಗಳಿಂದ ಮಾಡಿದ ಸ್ಪ್ರೈಟ್ ಶೀಟ್.\n@@HOW_SHEET\nಐಕಾನ್ ಮೋಡ್ 16, 32, 48, 64, 128 ಮತ್ತು 256 ಪಿಕ್ಸೆಲ್ ಇಮೇಜ್‌ಗಳನ್ನು ಒಂದೇ favicon.ico ಗೆ ಬರೆಯುತ್ತದೆ. ಸ್ಪ್ರೈಟ್ ಮೋಡ್ ಪ್ರತಿಯೊಂದು ಕಾಣುವ ಲೇಯರ್ ಅನ್ನು ಒಂದೇ PNG ಮೇಲೆ ಅಕ್ಕಪಕ್ಕದಲ್ಲಿ ಇಡುತ್ತದೆ, ಗೇಮ್ ಎಂಜಿನ್‌ಗೆ ರೆಡಿಯಾಗಿರುತ್ತದೆ.\n@@TOOL_VECTOR\nಡಿಸೈನ್ ಅನ್ನು SVG ಆಗಿ ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡುತ್ತದೆ, ಇದರಿಂದ ಟೆಕ್ಸ್ಟ್ ಮತ್ತು ಶೇಪ್‌ಗಳು ಎಡಿಟಬಲ್ ವೆಕ್ಟರ್‌ಗಳಾಗಿ ಉಳಿಯುತ್ತವೆ.\n@@HOW_VECTOR\nSVG ಒಳಗೆ ಪಿಕ್ಸೆಲ್ ಕೆಲಸವನ್ನು ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ಇಮೇಜ್ ಆಗಿ ಇಡಲು Include painted layers ಆನ್ ಆಗಿರಲಿ, ಅಥವಾ ಪ್ಯೂರ್ ವೆಕ್ಟರ್ ಫೈಲ್‌ಗಾಗಿ ಅದನ್ನು ಆಫ್ ಮಾಡಿ. SVG ಅನ್ನು ಯಾವುದೇ ಬ್ರೌಸರ್, Inkscape ಅಥವಾ Illustrator ನಲ್ಲಿ ಓಪನ್ ಮಾಡಿ.\n@@TOOL_ART\nಬರೆದ ವಿವರಣೆಯಿಂದ ಒರಿಜಿನಲ್ ಆರ್ಟ್‌ವರ್ಕ್ ಅನ್ನು ಜನರೇಟ್ ಮಾಡುತ್ತದೆ.\n@@HOW_ART\nನಿಮಗೆ ಬೇಕಾದುದನ್ನು ಟೈಪ್ ಮಾಡಿ ಮತ್ತು ಸ್ಟೈಲ್ ಆಯ್ಕೆ ಮಾಡಿ: ಕಲರ್ ಮೆಶ್, ವೇವ್ಸ್, ಬೌಸ್ (Bauhaus) ಶೇಪ್ಸ್, ರಿಂಗ್ಸ್ ಅಥವಾ ಗ್ರೇನ್ ಗ್ರೇಡಿಯಂಟ್. ಅದೇ ಪದಗಳಿಂದ ಬೇರೊಂದು ಚಿತ್ರಕ್ಕಾಗಿ Variation ಬದಲಾಯಿಸಿ. ಇದು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿದ AI ಮಾಡೆಲ್ ಅಲ್ಲ, ನಿಮ್ಮ ಪದಗಳಿಂದ ಮಾಡಿದ ಪ್ರೊಸೀಜರಲ್ ಕಾಂಪೋಸಿಷನ್.\n@@TOOL_ID\nಫೋಟೋವನ್ನು ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್‌ಗೆ ಕ್ರಾಪ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಒಂದೇ ಪ್ರಿಂಟ್ ಶೀಟ್‌ನಲ್ಲಿ ಹಲವು ಕಾಪಿಗಳನ್ನು ಇಡುತ್ತದೆ.\n@@HOW_ID\nನಿಮ್ಮ ದೇಶ ಕೇಳುವ ಸೈಜ್, ಪ್ರಿಂಟ್ DPI ಮತ್ತು ಶೀಟ್‌ನಲ್ಲಿ ಎಷ್ಟು ಕಾಪಿಗಳು ಹೊಂದಿಕೊಳ್ಳುತ್ತವೆ ಎಂಬುದನ್ನು ಆಯ್ಕೆ ಮಾಡಿ. PNG ಅನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಸರಿಯಾದ ಸೈಜ್‌ನ ಫೋಟೋಗಾಗಿ ಹೇಳಿದ DPI ನಲ್ಲಿ ಪ್ರಿಂಟ್ ಮಾಡಿ.\n@@TOOL_COLLAGE\nಹಲವಾರು ಫೋಟೋಗಳನ್ನು ಒಂದೇ ಗ್ರಿಡ್‌ನಲ್ಲಿ, ಒಂದೇ ಸೆಲ್‌ಗಳಿಗೆ ಕ್ರಾಪ್ ಮಾಡಿ ಜೋಡಿಸುತ್ತದೆ.\n@@HOW_COLLAGE\nಫೋಟೋಗಳನ್ನು ಸೇರಿಸಿ, ಎಷ್ಟು ಕಾಲಮ್‌ಗಳು, ಸೆಲ್ ಗಾತ್ರ ಮತ್ತು ಅಂತರವನ್ನು ಆರಿಸಿಕೊಳ್ಳಿ, ನಂತರ ಅಚ್ಚುಕಟ್ಟಾದ ಗ್ರಿಡ್‌ಗಾಗಿ Fill the cell ಅಥವಾ ಪ್ರತಿಯೊಂದು ಅಂಚನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲು Whole photo ಆಯ್ಕೆಮಾಡಿ. ಫಲಿತಾಂಶವು ಹೊಸ ಡಾಕ್ಯುಮೆಂಟ್ ಆಗಿ ತೆರೆಯುತ್ತದೆ, ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡಲು ಅಥವಾ Nirbhar ಪೇಪರ್‌ನೊಂದಿಗೆ PDF ಆಗಿ ಪರಿವರ್ತಿಸಲು ಸಿದ್ಧವಾಗಿರುತ್ತದೆ.\n@@TOOL_SEAL\nಆರ್ಟ್‌ವರ್ಕ್‌ನಾದ್ಯಂತ ಟೈಲ್ಡ್ ವಾಟರ್‌ಮಾರ್ಕ್ ಅಥವಾ ಸ್ಟ್ಯಾಂಪ್ ಅನ್ನು ಸೇರಿಸುತ್ತದೆ.\n@@HOW_SEAL\nನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಬ್ರ್ಯಾಂಡ್ ಟೈಪ್ ಮಾಡಿ, ನಂತರ ಸೈಜ್, ಆಂಗಲ್, ಸ್ಪೇಸಿಂಗ್ ಮತ್ತು ಓಪಾಸಿಟಿಯನ್ನು ಸೆಟ್ ಮಾಡಿ. ಚಿತ್ರ ಓದಲು ಸಾಧ್ಯವಾಗುವಂತೆ ಓಪಾಸಿಟಿಯನ್ನು ಕಡಿಮೆ ಇಡಿ. ಇದನ್ನು ಡಿಸೈನ್‌ನ ಕಾಪಿಗೆ ಅಪ್ಲೈ ಮಾಡಿ, ಕೇವಲ ಒಂದೇ ಕಾಪಿಗೆ ಅಲ್ಲ.\n@@TOOL_BATCH\nಒಂದೇ ಬಾರಿಗೆ ಹಲವು ಇಮೇಜ್‌ಗಳನ್ನು ಕನ್ವರ್ಟ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ರಿಸೈಜ್ ಮಾಡುತ್ತದೆ, ಎಲ್ಲವೂ ಈ ಡಿವೈಸ್‌ನಲ್ಲೇ.\n@@HOW_BATCH\nಫೈಲ್‌ಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ, ಉದ್ದನೆಯ ಸೈಡ್, ಫಾರ್ಮ್ಯಾಟ್ ಮತ್ತು ಕ್ವಾಲಿಟಿಯನ್ನು ಸೆಟ್ ಮಾಡಿ, ನಂತರ Add as new layer ಒತ್ತಿ. ಪ್ರತಿಯೊಂದು ಕನ್ವರ್ಟ್ ಆದ ಫೈಲ್ ಅನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಸೇವ್ ಮಾಡಲಾಗುತ್ತದೆ, ಹಾಗಾಗಿ ಇಡೀ ಫೋಲ್ಡರ್ ಅನ್ನು ಒಂದೇ ಬಾರಿಗೆ ರೆಡಿ ಮಾಡಬಹುದು.\n@@TIPS_H\nಟಿಪ್ಸ್\n@@TIPS\n- ಪ್ರತಿಯೊಂದು ಸಾಧನವು ಹೊಸ ಲೇಯರ್ ಅನ್ನು ಸೇರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಲೇಯರ್ ಅನ್ನು ಮರೆಮಾಚುವ ಮೂಲಕ ನೀವು ಅದನ್ನು ಮೂಲದೊಂದಿಗೆ ಹೋಲಿಸಬಹುದು.\n- ವೇಗಕ್ಕಾಗಿ ಪ್ರಿভিউ ಸ್ಕೇಲ್ ಮಾಡಿದ ನಕಲಾಗಿದೆ; ನೀವು ಅನ್ವಯಿಸುವ ಫಲಿತಾಂಶವು ಯಾವಾಗಲೂ ಪೂರ್ಣ ರೆಸಲ್ಯೂಶನ್ ಆಗಿರುತ್ತದೆ.\n- Cut, Clear, Zoom ಮತ್ತು ID ವಿಭಿನ್ನ ಗಾತ್ರವನ್ನು ಉತ್ಪಾದಿಸಬಹುದು. ಅವಕ್ಕಾಗಿ Open as new document ಬಳಸಿ.\n- ದೊಡ್ಡ ಕ್ಯಾನ್ವಾಸ್‌ನಲ್ಲಿ ಸಾಧನವು ನಿಧಾನವೆಂದು ಅನಿಸಿದರೆ, ಇಡೀ ವಿನ್ಯಾಸದ ಬದಲಿಗೆ ಸಕ್ರಿಯ ಲೇಯರ್‌ನಲ್ಲಿ ಅದನ್ನು ರನ್ ಮಾಡಿ; ಭಾರೀ ಸಾಧನಗಳು ಹಿನ್ನೆಲೆ ಥ್ರೆಡ್‌ನಲ್ಲಿಯೂ ರನ್ ಆಗುತ್ತವೆ ಆದ್ದರಿಂದ ಎಡಿಟರ್ ಬಳಸಲು ಯೋಗ್ಯವಾಗಿರುತ್ತದೆ.\n- ಕೈಪಿಡಿ ಸೇರಿದಂತೆ ಇಲ್ಲಿ ಎಲ್ಲವೂ ಇಂಟರ್ನೆಟ್ ಆಫ್ ಆಗಿದ್ದರೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.\n@@OFFLINE\nಈ ಪ್ಯಾನಲ್‌ನಲ್ಲಿ ಯಾವುದೂ ಇಂಟರ್ನೆಟ್ ಬಳಸುವುದಿಲ್ಲ. ಫಾಂಟ್‌ಗಳು, ಐಕಾನ್‌ಗಳು, ಟೂಲ್‌ಗಳು ಮತ್ತು ಮ್ಯಾನುವಲ್ ಎಲ್ಲವೂ ಆಪ್‌ನೊಂದಿಗೆ ಸ್ಟೋರ್ ಆಗಿರುತ್ತವೆ, ಹಾಗಾಗಿ ಇದು ರೈಲಿನಲ್ಲಿ, ಹಳ್ಳಿಯಲ್ಲಿ ಅಥವಾ ನೆಟ್‌ವರ್ಕ್ ಇಲ್ಲದಿದ್ದರೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ."
    },
    "ml": {
      ui: {
              "title": "Nirbhar ടൂളുകൾ",
              "subtitle": "ഓഫ്‌ലൈൻ ടൂളുകൾ — അപ്‌ലോഡ് വേണ്ട, അക്കൗണ്ട് വേണ്ട, നെറ്റ്‌വർക്ക് വേണ്ട",
              "manual": "മാനുവൽ",
              "manualtitle": "Nirbhar മാനുവൽ",
              "footnote": "എല്ലാ ടൂളുകളും ഈ പേജിനുള്ളിലാണ് പ്രവർത്തിക്കുന്നത്. റിസൾട്ടുകൾ ഒരു പുതിയ ലെയറായി ചേർക്കപ്പെടുന്നു, അതിനാൽ നിങ്ങളുടെ ഒറിജിനൽ ചിത്രത്തിന് മാറ്റമൊന്നും സംഭവിക്കില്ല.",
              "source": "സോഴ്സ്",
              "design": "മുഴുവൻ ഡിസൈൻ",
              "layer": "ആക്ടീവ് ലെയർ",
              "close": "അടയ്ക്കുക",
              "newdoc": "പുതിയ ഡോക്യുമെന്റായി തുറക്കുക",
              "download": "ഡൗൺലോഡ് ചെയ്യുക",
              "apply": "പുതിയ ലെയറായി ചേർക്കുക",
              "usepalette": "പാലറ്റായി ഉപയോഗിക്കുക",
              "fromimage": "ചിത്രത്തിൽ നിന്ന്",
              "harmony": "ഹാർമണി",
              "useharmony": "ഹാർമണി പാലറ്റായി ഉപയോഗിക്കുക",
              "paletteset": "പാലറ്റ് മാറ്റി",
              "nosource": "ഇതുവരെ വർക്ക് ചെയ്യാൻ ഒന്നുമില്ല — ആദ്യം എന്തെങ്കിലും വരയ്ക്കുക",
              "pickfiles": "ആദ്യം കുറഞ്ഞത് ഒരു ചിത്രമെങ്കിലും തിരഞ്ഞെടുക്കുക",
              "pickcollage": "ഒരു ഗ്രിഡ് നിർമ്മിക്കാൻ കുറഞ്ഞത് രണ്ട് ഫോട്ടോകളെങ്കിലും ചേർക്കുക",
              "working": "പ്രവർത്തിക്കുന്നു…"
      },
      tools: {
              "cut": {
                      "desc": "ഫോട്ടോ, ലോഗോ അല്ലെങ്കിൽ സ്കാൻ എന്നിവയിൽ നിന്ന് ബാക്ക്ഗ്രൗണ്ട് നീക്കം ചെയ്യുകയും സബ്ജക്റ്റ് നിലനിർത്തുകയും ചെയ്യുന്നു.",
                      "how": "നാല് മൂലകളും സാമ്പിൾ ചെയ്യാൻ Auto തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ നീക്കം ചെയ്യേണ്ട നിറം തിരഞ്ഞെടുക്കുക. ബാക്കി പാടുകൾ അവശേഷിക്കുന്നുണ്ടെങ്കിൽ Tolerance കൂട്ടുക, സബ്ജക്റ്റ് നഷ്ടപ്പെടുന്നുണ്ടെങ്കിൽ അത് കുറയ്ക്കുക. Edge soften മുടിയും ആന്റിഅലിയാസ്ഡ് അരികുകളും വൃത്തിയായി നിലനിർത്തുന്നു, കൂടാതെ Clean colour fringes നിറമുള്ള ഹാലോ നീക്കം ചെയ്യുന്നു. Remove specks and fill holes സബ്ജക്റ്റിനുള്ളിലെ വിടവുകൾ നികത്തിയും ചിതറിയ കുത്തുകൾ ഒഴിവാക്കിയും റിസൾട്ട് വൃത്തിയാക്കുന്നു. New background ഒരു നിറത്തിലോ ഗ്രേഡിയന്റിലോ സജ്ജമാക്കുക, ഒപ്പം പ്രൊഡക്റ്റ്-ഫോട്ടോ ലുക്കിനായി Soft shadow ഓൺ ചെയ്യുക."
              },
              "clear": {
                      "desc": "ഒരു ഫോട്ടോ മെച്ചപ്പെടുത്തുന്നു: വൈറ്റ് ബാലൻസ്, ലെവലുകൾ, നോയ്സ്, ഹെയ്സ്, ക്ലാരിറ്റി, ഷാർപ്പനിംഗ്.",
                      "how": "ഫോട്ടോ വായിച്ച് അതിൻ്റെ സ്ട്രെങ്ത് സ്വയം തിരഞ്ഞെടുക്കുന്ന ഒരു വൺ-പ്രസ്സ് ഫിക്സിനായി ഓട്ടോമാറ്റിക് റെസിപ്പി ഓൺ ആക്കി വെക്കുക. ഓരോ സ്റ്റെപ്പും സ്വയം സെറ്റ് ചെയ്യാൻ ഇത് ഓഫ് ചെയ്യുക. പഞ്ചിന് ക്ലാരിറ്റിയും (Clarity) അവസാനം ഷാർപ്പൻ (Sharpen) ചെയ്യുക."
              },
              "zoom": {
                      "desc": "എഡ്ജുകൾ ബ്ലർ ചെയ്യാതെ ഡിസൈൻ രണ്ടോ മൂന്നോ നാലോ എട്ടോ ഇരട്ടി വലുതാക്കുന്നു.",
                      "how": "ഫോട്ടോകൾക്ക് ലാൻക്സോസ് (Lanczos), സ്മൂത്ത് ഗ്രാഫിക്സിന് ബൈക്യൂബിക് (Bicubic), പിക്സൽ ആർട്ടിന് EPX എന്നിവ ഉപയോഗിക്കുക, കാരണം EPX ഡയഗണൽ സ്റ്റെപ്പുകൾ ഷാർപ്പ് ആക്കി നിർത്തുന്നു. ഷാർപ്പൻ ആഫ്റ്റർ (Sharpen after) വലുതാക്കിയ റിസൾട്ടിന് ചെറിയൊരു ക്രിസ്പ്നെസ്സ് നൽകുന്നു."
              },
              "tone": {
                      "desc": "ആർട്ട്‌വർക്കിന് പ്രിൻ്റഡ് അല്ലെങ്കിൽ ഗ്രാഫിക് ലുക്ക് നൽകുന്നു: ഹാഫ്‌ടോൺ ഡോട്ട്സ്, ഡ്യൂട്ടോൺ, ഗ്രേഡിയൻ്റ് മാപ്പ്, പെൻസിൽ സ്കെച്ച്, കളർ-ബ്ലൈൻഡ്നെസ് ചെക്ക്.",
                      "how": "ഹാഫ്‌ടോൺ പോസ്റ്റർകൾക്കും സൈനുകൾക്കുമായി ചിത്രത്തെ ഡോട്ട്സ് ആക്കി മാറ്റുന്നു. ഡ്യൂട്ടോണും ഗ്രേഡിയൻ്റ് മാപ്പും രണ്ട് നിറങ്ങൾ ഉപയോഗിച്ച് ഇതിന് നിറം നൽകുന്നു. പെൻസിൽ സ്കെച്ച് എഡ്ജുകൾ വരയ്ക്കുന്നു. കളർ-ബ്ലൈൻഡ്നെസ് ചെക്ക് പാലറ്റ് ഒരു കളർ-ബ്ലൈൻഡ് വ്യൂവറിന് എങ്ങനെ തോന്നുന്നു എന്ന് കാണിക്കുന്നു."
              },
              "tile": {
                      "desc": "ചിത്രം സീംലെസ്സ് ആക്കുന്നു, അതിനാൽ കാണാൻ കഴിയുന്ന ജോയിൻ ഇല്ലാതെ അത് ആവർത്തിക്കുന്നു.",
                      "how": "ഓട്ടോമാറ്റിക് സ്ട്രെങ്ത്തിനായി സീം ബ്ലെൻഡ് (Seam blend) പൂജ്യത്തിൽ വെക്കുക. റിസൾട്ട് അപ്ലൈ ചെയ്യുക, തുടർന്ന് ഒരു പാറ്റേൺ ബാക്ക്ഗ്രൗണ്ട്, ഗെയിം ടെക്സ്ചർ അല്ലെങ്കിൽ വാൾപേപ്പർ ആയി ഉപയോഗിക്കുക."
              },
              "pal": {
                      "desc": "ഒരു ചിത്രത്തിലെ നിറങ്ങൾ വേർതിരിച്ചെടുക്കുകയും മാച്ച് ചെയ്യുന്ന കളർ ഹാർമണികൾ നിർമ്മിക്കുകയും ചെയ്യുന്നു.",
                      "how": "എത്ര നിറങ്ങൾ എടുക്കണമെന്ന് സെറ്റ് ചെയ്യുക, ടൂൾ ചിത്രം വായിക്കുന്നു. ഒരു റെഡി സെറ്റ് ലഭിക്കാൻ ഒരു ബേസ് കളറും ഹാർമണിയും തിരഞ്ഞെടുക്കുക. ഏതെങ്കിലും സ്വാച്ചിൽ ടാപ്പ് ചെയ്ത് അത് പ്രൈമറി കളർ ആക്കുക, അല്ലെങ്കിൽ ഒറ്റ പ്രസ്സിൽ ഹാർമണി ഉപയോഗിച്ച് പാലറ്റ് മാറ്റുക."
              },
              "paper": {
                      "desc": "ലൈബ്രറിയോ പ്രിൻ്റ് ഡയലോഗോ ഇല്ലാതെ ഒരു യഥാർത്ഥ PDF ഫയൽ നിർമ്മിക്കുന്നു.",
                      "how": "പേജ് സൈസ്, ഓറിയൻ്റേഷൻ, മാർജിൻ എന്നിവ തിരഞ്ഞെടുക്കുക, കൂടുതൽ പേജുകളായി അധിക ചിത്രങ്ങൾ ചേർക്കുക. ഡൗൺലോഡ് അമർത്തുക, PDF നിങ്ങളുടെ ഡിവൈസിലേക്ക് സേവ് ആകും. പേജ് ഉയർന്ന നിലവാരമുള്ള JPEG ആയി ഉൾപ്പെടുത്തിയിട്ടുള്ളതിനാൽ ടെക്സ്റ്റും ചിത്രങ്ങളും ഷാർപ്പ് ആയി നിൽക്കും."
              },
              "sheet": {
                      "desc": "ഒരു ആപ്പ് ഐക്കൺ സെറ്റ് ഒരു .ico ഫയലായി എക്സ്പോർട്ട് ചെയ്യുന്നു, അല്ലെങ്കിൽ നിങ്ങളുടെ വിസിബിൾ ലെയറുകളിൽ നിന്ന് നിർമ്മിച്ച ഒരു സ്പ്രൈറ്റ് ഷീറ്റ്.",
                      "how": "ഐക്കൺ മോഡ് 16, 32, 48, 64, 128, 256 പിക്സൽ ചിത്രങ്ങൾ ഒരു favicon.ico-ലേക്ക് എഴുതുന്നു. സ്പ്രൈറ്റ് മോഡ് ഓരോ വിസിബിൾ ലെയറും ഒരു PNG-ൽ അടുത്തടുത്ത് വെക്കുന്നു, ഇത് ഒരു ഗെയിം എഞ്ചിനായി തയ്യാറാണ്."
              },
              "vector": {
                      "desc": "ഡിസൈൻ SVG ആയി എക്സ്പോർട്ട് ചെയ്യുന്നു, അതിനാൽ ടെക്സ്റ്റും ഷേപ്പുകളും എഡിറ്റ് ചെയ്യാവുന്ന വെക്റ്ററുകളായി തുടരുന്നു.",
                      "how": "SVG-ക്കുള്ളിൽ പിക്സൽ വർക്ക് ഒരു ബാക്ക്ഗ്രൗണ്ട് ഇമേജായി വെക്കാൻ ഇൻക്ലൂഡ് പെയിൻ്റഡ് ലെയേഴ്സ് (Include painted layers) ഓൺ ആക്കി വെക്കുക, അല്ലെങ്കിൽ പ്യുവർ വെക്റ്റർ ഫയലിനായി ഇത് ഓഫ് ചെയ്യുക. ഏത് ബ്രൗസറിലോ Inkscape-ലോ Illustrator-ലോ SVG തുറക്കുക."
              },
              "art": {
                      "desc": "എഴുതിയ വിവരണത്തിൽ നിന്ന് ഒറിജിനൽ ആർട്ട്‌വർക്ക് നിർമ്മിക്കുന്നു.",
                      "how": "നിങ്ങൾക്ക് വേണ്ടത് ടൈപ്പ് ചെയ്ത് ഒരു സ്റ്റൈൽ തിരഞ്ഞെടുക്കുക: കളർ മെഷ്, വേവ്സ്, ബൗഹൗസ് ഷേപ്പുകൾ, റിംഗ്സ് അല്ലെങ്കിൽ ഗ്രെയിൻ ഗ്രേഡിയൻ്റ്. ഒരേ വാക്കുകളിൽ നിന്ന് വ്യത്യസ്തമായ ചിത്രം ലഭിക്കാൻ വേരിയേഷൻ (Variation) മാറ്റുക. ഇത് ഡൗൺലോഡ് ചെയ്ത ഒരു AI മോഡലല്ല, മറിച്ച് നിങ്ങളുടെ വാക്കുകളിൽ നിന്ന് നിർമ്മിച്ച പ്രൊസീജറൽ കോമ്പോസിഷനാണ്."
              },
              "id": {
                      "desc": "ഒരു ഫോട്ടോ പാസ്‌പോർട്ട് സൈസിലേക്ക് ക്രോപ്പ് ചെയ്യുകയും ഒരു പ്രിൻ്റ് ഷീറ്റിൽ പല കോപ്പികൾ വെക്കുകയും ചെയ്യുന്നു.",
                      "how": "നിങ്ങളുടെ രാജ്യം ആവശ്യപ്പെടുന്ന സൈസ്, പ്രിൻ്റ് DPI, ഷീറ്റിൽ എത്ര കോപ്പികൾ കൊള്ളും എന്നിവ തിരഞ്ഞെടുക്കുക. PNG ഡൗൺലോഡ് ചെയ്ത് ശരിയായ സൈസിലുള്ള ഫോട്ടോ ലഭിക്കാൻ പറഞ്ഞിരിക്കുന്ന DPI-ൽ പ്രിൻ്റ് ചെയ്യുക."
              },
              "collage": {
                      "desc": "ഒരേ സെല്ലുകളിലേക്ക് ക്രോപ്പ് ചെയ്തുകൊണ്ട്, ഒന്നിലധികം ഫോട്ടോകൾ ഒരു ഗ്രിഡിൽ ക്രമീകരിക്കുന്നു.",
                      "how": "ഫോട്ടോകൾ ചേർക്കുക, എത്ര കോളങ്ങൾ വേണമെന്ന് തിരഞ്ഞെടുക്കുക, സെല്ലിന്റെ വലുപ്പവും ഗ്യാപ്പും തീരുമാനിക്കുക. തുടർന്ന് വൃത്തിയുള്ള ഗ്രിഡിനായി Fill the cell അല്ലെങ്കിൽ എല്ലാ അരികുകളും നിലനിർത്താൻ Whole photo തിരഞ്ഞെടുക്കുക. റിസൾട്ട് ഒരു പുതിയ ഡോക്യുമെന്റായി തുറക്കും, ഇത് എക്സ്പോർട്ട് ചെയ്യാനോ Nirbhar Paper ഉപയോഗിച്ച് PDF ആക്കി മാറ്റാനോ തയ്യാറാണ്."
              },
              "seal": {
                      "desc": "ആർട്ട്‌വർക്കിലുടനീളം ഒരു ടൈൽഡ് വാട്ടർമാർക്ക് അല്ലെങ്കിൽ സ്റ്റാമ്പ് ചേർക്കുന്നു.",
                      "how": "നിങ്ങളുടെ പേരോ ബ്രാൻഡോ ടൈപ്പ് ചെയ്യുക, തുടർന്ന് സൈസ്, ആംഗിൾ, സ്പേസിംഗ്, ഒപ്പാസിറ്റി എന്നിവ സെറ്റ് ചെയ്യുക. ചിത്രം വായിക്കാൻ കഴിയുന്ന രീതിയിൽ ഒപ്പാസിറ്റി കുറയ്ക്കുക. ഡിസൈനിൻ്റെ ഒരേയൊരു കോപ്പിയിലല്ല, ഒരു കോപ്പിയിൽ ഇത് അപ്ലൈ ചെയ്യുക."
              },
              "batch": {
                      "desc": "ഒരേസമയം പല ചിത്രങ്ങളും കൺവേർട്ട് ചെയ്യുകയും റീസൈസ് ചെയ്യുകയും ചെയ്യുന്നു, അതും ഈ ഡിവൈസിൽ തന്നെ.",
                      "how": "ഫയലുകൾ തിരഞ്ഞെടുക്കുക, ഏറ്റവും വലിയ സൈഡ്, ഫോർമാറ്റ്, ക്വാളിറ്റി എന്നിവ സെറ്റ് ചെയ്യുക, തുടർന്ന് പുതിയ ലെയറായി ചേർക്കുക (Add as new layer) അമർത്തുക. ഓരോ കൺവേർട്ട് ചെയ്ത ഫയലും വെവ്വേറെ സേവ് ചെയ്യപ്പെടുന്നു, അതിനാൽ ഒരു മുഴുവൻ ഫോൾഡറും ഒറ്റയടിക്ക് തയ്യാറാക്കാം."
              }
      },
      manual: "@@TITLE\nNirbhar മാനുവൽ\n@@INTRO\nNirbhar (Nirbhar) എന്നാൽ സ്വയംപര്യാപ്തം എന്നാണ് അർത്ഥമാക്കുന്നത്. PixbinduEdit-ൽ ഉൾപ്പെടുത്തിയിട്ടുള്ള ഒരു ഓഫ്‌ലൈൻ ടൂൾബോക്സാണിത്: പതിനാല് ടൂളുകൾ. പശ്ചാത്തലം നീക്കം ചെയ്യാനും, പുതിയൊരെണ്ണം നൽകാനും, ഫോട്ടോയുടെ ഗുണനിലവാരം കൂട്ടാനും, അപ്‌സ്കെയിൽ ചെയ്യാനും, PDF ഉണ്ടാക്കാനും, ആപ്പ് ഐക്കൺ നിർമ്മിക്കാനും, ഫോട്ടോ ഗ്രിഡ് ലേഔട്ട് ചെയ്യാനും, ജനറേറ്റീവ് ആർട്ട് വരയ്ക്കാനും ഇതിലൂടെ സാധിക്കും. നിങ്ങളുടെ സ്വന്തം ഉപകരണത്തിൽ ഈ പേജ് വഴിയാണ് എല്ലാം പ്രവർത്തിക്കുന്നത്. ഇതിൽ അപ്‌ലോഡ് ചെയ്യാനോ, അക്കൗണ്ട് എടുക്കാനോ, API കീ ഉപയോഗിക്കാനോ, മോഡൽ ഡൗൺലോഡ് ചെയ്യാനോ, ഇന്റർനെറ്റ് കണക്ഷൻ ആവശ്യമോ ഇല്ല.\n@@START_H\nനാല് ഘട്ടങ്ങളിലായി തുടങ്ങാം\n@@START\n- വലതുവശത്തുള്ള Nirbhar ടാബ് തുറക്കുക (ഫോണിലാണെങ്കിൽ, താഴെയുള്ള ഷീറ്റിൽ ടാപ്പ് ചെയ്യുക).\n- ഒരു ടൂൾ തിരഞ്ഞെടുക്കുക. പ്രിവ്യൂവും അതിൻ്റെ സ്വന്തം സെറ്റിംഗ്സും അടങ്ങിയ ഒരു ഡയലോഗ് തുറന്നുവരും.\n- പ്രിവ്യൂ ശരിയാണെന്ന് തോന്നുന്നത് വരെ സെറ്റിംഗ്സ് മാറ്റുക; പ്രിവ്യൂ ഒരു ചെറിയ കോപ്പിയാണ്, യഥാർത്ഥ വർക്ക് നടക്കുന്നത് മുഴുവൻ സൈസിലാണ്.\n- പുതിയ ലെയറായി ചേർക്കുക (Add as new layer) അമർത്തുക. നിങ്ങളുടെ ഒറിജിനൽ ചിത്രത്തിന് മാറ്റമൊന്നും സംഭവിക്കില്ല, റിസൾട്ട് നിങ്ങൾക്ക് എഡിറ്റ് ചെയ്യാൻ കഴിയുന്ന ഒരു പുതിയ ലെയറായി മാറും.\n@@TOOLS_H\nപതിനാല് ടൂളുകൾ\n@@TOOL_CUT\nഫോട്ടോ, ലോഗോ അല്ലെങ്കിൽ സ്കാൻ എന്നിവയിൽ നിന്ന് ബാക്ക്ഗ്രൗണ്ട് നീക്കം ചെയ്യുകയും സബ്ജക്റ്റ് നിലനിർത്തുകയും ചെയ്യുന്നു.\n@@HOW_CUT\nനാല് മൂലകളും സാമ്പിൾ ചെയ്യാൻ Auto തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ നീക്കം ചെയ്യേണ്ട നിറം തിരഞ്ഞെടുക്കുക. ബാക്കി പാടുകൾ അവശേഷിക്കുന്നുണ്ടെങ്കിൽ Tolerance കൂട്ടുക, സബ്ജക്റ്റ് നഷ്ടപ്പെടുന്നുണ്ടെങ്കിൽ അത് കുറയ്ക്കുക. Edge soften മുടിയും ആന്റിഅലിയാസ്ഡ് അരികുകളും വൃത്തിയായി നിലനിർത്തുന്നു, കൂടാതെ Clean colour fringes നിറമുള്ള ഹാലോ നീക്കം ചെയ്യുന്നു. Remove specks and fill holes സബ്ജക്റ്റിനുള്ളിലെ വിടവുകൾ നികത്തിയും ചിതറിയ കുത്തുകൾ ഒഴിവാക്കിയും റിസൾട്ട് വൃത്തിയാക്കുന്നു. New background ഒരു നിറത്തിലോ ഗ്രേഡിയന്റിലോ സജ്ജമാക്കുക, ഒപ്പം പ്രൊഡക്റ്റ്-ഫോട്ടോ ലുക്കിനായി Soft shadow ഓൺ ചെയ്യുക.\n@@TOOL_CLEAR\nഒരു ഫോട്ടോ മെച്ചപ്പെടുത്തുന്നു: വൈറ്റ് ബാലൻസ്, ലെവലുകൾ, നോയ്സ്, ഹെയ്സ്, ക്ലാരിറ്റി, ഷാർപ്പനിംഗ്.\n@@HOW_CLEAR\nഫോട്ടോ വായിച്ച് അതിൻ്റെ സ്ട്രെങ്ത് സ്വയം തിരഞ്ഞെടുക്കുന്ന ഒരു വൺ-പ്രസ്സ് ഫിക്സിനായി ഓട്ടോമാറ്റിക് റെസിപ്പി ഓൺ ആക്കി വെക്കുക. ഓരോ സ്റ്റെപ്പും സ്വയം സെറ്റ് ചെയ്യാൻ ഇത് ഓഫ് ചെയ്യുക. പഞ്ചിന് ക്ലാരിറ്റിയും (Clarity) അവസാനം ഷാർപ്പൻ (Sharpen) ചെയ്യുക.\n@@TOOL_ZOOM\nഎഡ്ജുകൾ ബ്ലർ ചെയ്യാതെ ഡിസൈൻ രണ്ടോ മൂന്നോ നാലോ എട്ടോ ഇരട്ടി വലുതാക്കുന്നു.\n@@HOW_ZOOM\nഫോട്ടോകൾക്ക് ലാൻക്സോസ് (Lanczos), സ്മൂത്ത് ഗ്രാഫിക്സിന് ബൈക്യൂബിക് (Bicubic), പിക്സൽ ആർട്ടിന് EPX എന്നിവ ഉപയോഗിക്കുക, കാരണം EPX ഡയഗണൽ സ്റ്റെപ്പുകൾ ഷാർപ്പ് ആക്കി നിർത്തുന്നു. ഷാർപ്പൻ ആഫ്റ്റർ (Sharpen after) വലുതാക്കിയ റിസൾട്ടിന് ചെറിയൊരു ക്രിസ്പ്നെസ്സ് നൽകുന്നു.\n@@TOOL_TONE\nആർട്ട്‌വർക്കിന് പ്രിൻ്റഡ് അല്ലെങ്കിൽ ഗ്രാഫിക് ലുക്ക് നൽകുന്നു: ഹാഫ്‌ടോൺ ഡോട്ട്സ്, ഡ്യൂട്ടോൺ, ഗ്രേഡിയൻ്റ് മാപ്പ്, പെൻസിൽ സ്കെച്ച്, കളർ-ബ്ലൈൻഡ്നെസ് ചെക്ക്.\n@@HOW_TONE\nഹാഫ്‌ടോൺ പോസ്റ്റർകൾക്കും സൈനുകൾക്കുമായി ചിത്രത്തെ ഡോട്ട്സ് ആക്കി മാറ്റുന്നു. ഡ്യൂട്ടോണും ഗ്രേഡിയൻ്റ് മാപ്പും രണ്ട് നിറങ്ങൾ ഉപയോഗിച്ച് ഇതിന് നിറം നൽകുന്നു. പെൻസിൽ സ്കെച്ച് എഡ്ജുകൾ വരയ്ക്കുന്നു. കളർ-ബ്ലൈൻഡ്നെസ് ചെക്ക് പാലറ്റ് ഒരു കളർ-ബ്ലൈൻഡ് വ്യൂവറിന് എങ്ങനെ തോന്നുന്നു എന്ന് കാണിക്കുന്നു.\n@@TOOL_TILE\nചിത്രം സീംലെസ്സ് ആക്കുന്നു, അതിനാൽ കാണാൻ കഴിയുന്ന ജോയിൻ ഇല്ലാതെ അത് ആവർത്തിക്കുന്നു.\n@@HOW_TILE\nഓട്ടോമാറ്റിക് സ്ട്രെങ്ത്തിനായി സീം ബ്ലെൻഡ് (Seam blend) പൂജ്യത്തിൽ വെക്കുക. റിസൾട്ട് അപ്ലൈ ചെയ്യുക, തുടർന്ന് ഒരു പാറ്റേൺ ബാക്ക്ഗ്രൗണ്ട്, ഗെയിം ടെക്സ്ചർ അല്ലെങ്കിൽ വാൾപേപ്പർ ആയി ഉപയോഗിക്കുക.\n@@TOOL_PAL\nഒരു ചിത്രത്തിലെ നിറങ്ങൾ വേർതിരിച്ചെടുക്കുകയും മാച്ച് ചെയ്യുന്ന കളർ ഹാർമണികൾ നിർമ്മിക്കുകയും ചെയ്യുന്നു.\n@@HOW_PAL\nഎത്ര നിറങ്ങൾ എടുക്കണമെന്ന് സെറ്റ് ചെയ്യുക, ടൂൾ ചിത്രം വായിക്കുന്നു. ഒരു റെഡി സെറ്റ് ലഭിക്കാൻ ഒരു ബേസ് കളറും ഹാർമണിയും തിരഞ്ഞെടുക്കുക. ഏതെങ്കിലും സ്വാച്ചിൽ ടാപ്പ് ചെയ്ത് അത് പ്രൈമറി കളർ ആക്കുക, അല്ലെങ്കിൽ ഒറ്റ പ്രസ്സിൽ ഹാർമണി ഉപയോഗിച്ച് പാലറ്റ് മാറ്റുക.\n@@TOOL_PAPER\nലൈബ്രറിയോ പ്രിൻ്റ് ഡയലോഗോ ഇല്ലാതെ ഒരു യഥാർത്ഥ PDF ഫയൽ നിർമ്മിക്കുന്നു.\n@@HOW_PAPER\nപേജ് സൈസ്, ഓറിയൻ്റേഷൻ, മാർജിൻ എന്നിവ തിരഞ്ഞെടുക്കുക, കൂടുതൽ പേജുകളായി അധിക ചിത്രങ്ങൾ ചേർക്കുക. ഡൗൺലോഡ് അമർത്തുക, PDF നിങ്ങളുടെ ഡിവൈസിലേക്ക് സേവ് ആകും. പേജ് ഉയർന്ന നിലവാരമുള്ള JPEG ആയി ഉൾപ്പെടുത്തിയിട്ടുള്ളതിനാൽ ടെക്സ്റ്റും ചിത്രങ്ങളും ഷാർപ്പ് ആയി നിൽക്കും.\n@@TOOL_SHEET\nഒരു ആപ്പ് ഐക്കൺ സെറ്റ് ഒരു .ico ഫയലായി എക്സ്പോർട്ട് ചെയ്യുന്നു, അല്ലെങ്കിൽ നിങ്ങളുടെ വിസിബിൾ ലെയറുകളിൽ നിന്ന് നിർമ്മിച്ച ഒരു സ്പ്രൈറ്റ് ഷീറ്റ്.\n@@HOW_SHEET\nഐക്കൺ മോഡ് 16, 32, 48, 64, 128, 256 പിക്സൽ ചിത്രങ്ങൾ ഒരു favicon.ico-ലേക്ക് എഴുതുന്നു. സ്പ്രൈറ്റ് മോഡ് ഓരോ വിസിബിൾ ലെയറും ഒരു PNG-ൽ അടുത്തടുത്ത് വെക്കുന്നു, ഇത് ഒരു ഗെയിം എഞ്ചിനായി തയ്യാറാണ്.\n@@TOOL_VECTOR\nഡിസൈൻ SVG ആയി എക്സ്പോർട്ട് ചെയ്യുന്നു, അതിനാൽ ടെക്സ്റ്റും ഷേപ്പുകളും എഡിറ്റ് ചെയ്യാവുന്ന വെക്റ്ററുകളായി തുടരുന്നു.\n@@HOW_VECTOR\nSVG-ക്കുള്ളിൽ പിക്സൽ വർക്ക് ഒരു ബാക്ക്ഗ്രൗണ്ട് ഇമേജായി വെക്കാൻ ഇൻക്ലൂഡ് പെയിൻ്റഡ് ലെയേഴ്സ് (Include painted layers) ഓൺ ആക്കി വെക്കുക, അല്ലെങ്കിൽ പ്യുവർ വെക്റ്റർ ഫയലിനായി ഇത് ഓഫ് ചെയ്യുക. ഏത് ബ്രൗസറിലോ Inkscape-ലോ Illustrator-ലോ SVG തുറക്കുക.\n@@TOOL_ART\nഎഴുതിയ വിവരണത്തിൽ നിന്ന് ഒറിജിനൽ ആർട്ട്‌വർക്ക് നിർമ്മിക്കുന്നു.\n@@HOW_ART\nനിങ്ങൾക്ക് വേണ്ടത് ടൈപ്പ് ചെയ്ത് ഒരു സ്റ്റൈൽ തിരഞ്ഞെടുക്കുക: കളർ മെഷ്, വേവ്സ്, ബൗഹൗസ് ഷേപ്പുകൾ, റിംഗ്സ് അല്ലെങ്കിൽ ഗ്രെയിൻ ഗ്രേഡിയൻ്റ്. ഒരേ വാക്കുകളിൽ നിന്ന് വ്യത്യസ്തമായ ചിത്രം ലഭിക്കാൻ വേരിയേഷൻ (Variation) മാറ്റുക. ഇത് ഡൗൺലോഡ് ചെയ്ത ഒരു AI മോഡലല്ല, മറിച്ച് നിങ്ങളുടെ വാക്കുകളിൽ നിന്ന് നിർമ്മിച്ച പ്രൊസീജറൽ കോമ്പോസിഷനാണ്.\n@@TOOL_ID\nഒരു ഫോട്ടോ പാസ്‌പോർട്ട് സൈസിലേക്ക് ക്രോപ്പ് ചെയ്യുകയും ഒരു പ്രിൻ്റ് ഷീറ്റിൽ പല കോപ്പികൾ വെക്കുകയും ചെയ്യുന്നു.\n@@HOW_ID\nനിങ്ങളുടെ രാജ്യം ആവശ്യപ്പെടുന്ന സൈസ്, പ്രിൻ്റ് DPI, ഷീറ്റിൽ എത്ര കോപ്പികൾ കൊള്ളും എന്നിവ തിരഞ്ഞെടുക്കുക. PNG ഡൗൺലോഡ് ചെയ്ത് ശരിയായ സൈസിലുള്ള ഫോട്ടോ ലഭിക്കാൻ പറഞ്ഞിരിക്കുന്ന DPI-ൽ പ്രിൻ്റ് ചെയ്യുക.\n@@TOOL_COLLAGE\nഒരേ സെല്ലുകളിലേക്ക് ക്രോപ്പ് ചെയ്തുകൊണ്ട്, ഒന്നിലധികം ഫോട്ടോകൾ ഒരു ഗ്രിഡിൽ ക്രമീകരിക്കുന്നു.\n@@HOW_COLLAGE\nഫോട്ടോകൾ ചേർക്കുക, എത്ര കോളങ്ങൾ വേണമെന്ന് തിരഞ്ഞെടുക്കുക, സെല്ലിന്റെ വലുപ്പവും ഗ്യാപ്പും തീരുമാനിക്കുക. തുടർന്ന് വൃത്തിയുള്ള ഗ്രിഡിനായി Fill the cell അല്ലെങ്കിൽ എല്ലാ അരികുകളും നിലനിർത്താൻ Whole photo തിരഞ്ഞെടുക്കുക. റിസൾട്ട് ഒരു പുതിയ ഡോക്യുമെന്റായി തുറക്കും, ഇത് എക്സ്പോർട്ട് ചെയ്യാനോ Nirbhar Paper ഉപയോഗിച്ച് PDF ആക്കി മാറ്റാനോ തയ്യാറാണ്.\n@@TOOL_SEAL\nആർട്ട്‌വർക്കിലുടനീളം ഒരു ടൈൽഡ് വാട്ടർമാർക്ക് അല്ലെങ്കിൽ സ്റ്റാമ്പ് ചേർക്കുന്നു.\n@@HOW_SEAL\nനിങ്ങളുടെ പേരോ ബ്രാൻഡോ ടൈപ്പ് ചെയ്യുക, തുടർന്ന് സൈസ്, ആംഗിൾ, സ്പേസിംഗ്, ഒപ്പാസിറ്റി എന്നിവ സെറ്റ് ചെയ്യുക. ചിത്രം വായിക്കാൻ കഴിയുന്ന രീതിയിൽ ഒപ്പാസിറ്റി കുറയ്ക്കുക. ഡിസൈനിൻ്റെ ഒരേയൊരു കോപ്പിയിലല്ല, ഒരു കോപ്പിയിൽ ഇത് അപ്ലൈ ചെയ്യുക.\n@@TOOL_BATCH\nഒരേസമയം പല ചിത്രങ്ങളും കൺവേർട്ട് ചെയ്യുകയും റീസൈസ് ചെയ്യുകയും ചെയ്യുന്നു, അതും ഈ ഡിവൈസിൽ തന്നെ.\n@@HOW_BATCH\nഫയലുകൾ തിരഞ്ഞെടുക്കുക, ഏറ്റവും വലിയ സൈഡ്, ഫോർമാറ്റ്, ക്വാളിറ്റി എന്നിവ സെറ്റ് ചെയ്യുക, തുടർന്ന് പുതിയ ലെയറായി ചേർക്കുക (Add as new layer) അമർത്തുക. ഓരോ കൺവേർട്ട് ചെയ്ത ഫയലും വെവ്വേറെ സേവ് ചെയ്യപ്പെടുന്നു, അതിനാൽ ഒരു മുഴുവൻ ഫോൾഡറും ഒറ്റയടിക്ക് തയ്യാറാക്കാം.\n@@TIPS_H\nടിപ്സ്\n@@TIPS\n- ഓരോ ടൂളും പുതിയൊരു ലെയർ ചേർക്കുന്നു, അതിനാൽ ലെയർ മറച്ചുവെച്ച് നിങ്ങൾക്ക് ഒറിജിനലുമായി താരതമ്യം ചെയ്യാം.\n- വേഗതയ്ക്കായി പ്രിവ്യൂ ഒരു സ്കെയിൽഡ് കോപ്പിയാണ്; നിങ്ങൾ അപ്ലൈ ചെയ്യുന്ന റിസൾട്ട് എപ്പോഴും പൂർണ്ണ റെസല്യൂഷനിലായിരിക്കും.\n- Cut, Clear, Zoom, ID എന്നിവ വ്യത്യസ്ത വലുപ്പത്തിലുള്ള ഔട്ട്പുട്ട് നൽകിയേക്കാം. അവയ്ക്കായി Open as new document ഉപയോഗിക്കുക.\n- വലിയ ക്യാൻവാസിൽ ഒരു ടൂൾ സ്ലോ ആണെന്ന് തോന്നുകയാണെങ്കിൽ, മുഴുവൻ ഡിസൈനിനും പകരം ആക്ടീവ് ലെയറിൽ അത് റൺ ചെയ്യുക; ഹെവി ടൂളുകൾ ഒരു ബാക്ക്ഗ്രൗണ്ട് ത്രെഡിലും പ്രവർത്തിക്കുന്നതിനാൽ എഡിറ്റർ ഉപയോഗിക്കാൻ സാധിക്കും.\n- മാനുവൽ ഉൾപ്പെടെ ഇവിടെ എല്ലാം ഇന്റർനെറ്റ് ഓഫ് ചെയ്താലും പ്രവർത്തിക്കും.\n@@OFFLINE\nഈ പാനലിലെ ഒന്നും ഇന്റർനെറ്റ് ഉപയോഗിക്കുന്നില്ല. ഫോണ്ടുകൾ, ഐക്കണുകൾ, ടൂളുകൾ, മാനുവൽ എന്നിവയെല്ലാം ആപ്പിനൊപ്പം സ്റ്റോർ ചെയ്തിട്ടുണ്ട്, അതിനാൽ ട്രെയിനിലോ ഗ്രാമത്തിലോ പവർ കട്ടായ സമയത്തോ ഇത് വർക്ക് ചെയ്തുകൊണ്ടിരിക്കും."
    },
    "pa": {
      ui: {
              "title": "Nirbhar ਟੂਲ",
              "subtitle": "ਆਫਲਾਈਨ ਟੂਲ — ਕੋਈ ਅਪਲੋਡ ਨਹੀਂ, ਕੋਈ ਖਾਤਾ ਨਹੀਂ, ਕੋਈ ਨੈੱਟਵਰਕ ਨਹੀਂ",
              "manual": "ਮੈਨੂਅਲ",
              "manualtitle": "Nirbhar ਮੈਨੂਅਲ",
              "footnote": "ਹਰ ਟੂਲ ਇਸ ਪੇਜ ਦੇ ਅੰਦਰ ਚੱਲਦਾ ਹੈ। ਨਤੀਜੇ ਇੱਕ ਨਵੀਂ ਲੇਅਰ ਵਜੋਂ ਜੋੜੇ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਤੁਹਾਡਾ ਅਸਲੀ ਕੰਮ ਉਵੇਂ ਹੀ ਰਹਿੰਦਾ ਹੈ।",
              "source": "ਸੋਰਸ",
              "design": "ਪੂਰਾ ਡਿਜ਼ਾਈਨ",
              "layer": "ਐਕਟਿਵ ਲੇਅਰ",
              "close": "ਬੰਦ ਕਰੋ",
              "newdoc": "ਨਵੇਂ ਡਾਕੂਮੈਂਟ ਵਜੋਂ ਖੋਲ੍ਹੋ",
              "download": "ਡਾਊਨਲੋਡ ਕਰੋ",
              "apply": "ਨਵੀਂ ਲੇਅਰ ਵਜੋਂ ਸ਼ਾਮਲ ਕਰੋ",
              "usepalette": "ਪੈਲੇਟ ਵਜੋਂ ਵਰਤੋ",
              "fromimage": "ਤਸਵੀਰ ਤੋਂ",
              "harmony": "ਹਾਰਮਨੀ",
              "useharmony": "ਹਾਰਮਨੀ ਨੂੰ ਪੈਲੇਟ ਵਜੋਂ ਵਰਤੋ",
              "paletteset": "ਪੈਲੇਟ ਬਦਲਿਆ ਗਿਆ",
              "nosource": "ਅਜੇ ਕੰਮ ਕਰਨ ਲਈ ਕੁਝ ਨਹੀਂ ਹੈ — ਪਹਿਲਾਂ ਕੁਝ ਬਣਾਓ",
              "pickfiles": "ਪਹਿਲਾਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਤਸਵੀਰ ਚੁਣੋ",
              "pickcollage": "ਗ੍ਰਿਡ ਬਣਾਉਣ ਲਈ ਘੱਟੋ-ਘੱਟ ਦੋ ਫੋਟੋਆਂ ਸ਼ਾਮਲ ਕਰੋ",
              "working": "ਕੰਮ ਹੋ ਰਿਹਾ ਹੈ…"
      },
      tools: {
              "cut": {
                      "desc": "ਫੋਟੋ, ਲੋਗੋ ਜਾਂ ਸਕੈਨ ਵਿੱਚੋਂ ਬੈਕਗ੍ਰਾਊਂਡ ਹਟਾਉਂਦਾ ਹੈ ਅਤੇ ਮੁੱਖ ਵਿਸ਼ੇ ਨੂੰ ਰੱਖਦਾ ਹੈ।",
                      "how": "ਚਾਰਾਂ ਕੋਨਿਆਂ ਨੂੰ ਸੈਂਪਲ ਕਰਨ ਲਈ Auto ਚੁਣੋ, ਜਾਂ ਹਟਾਉਣ ਲਈ ਕੋਈ ਰੰਗ ਚੁਣੋ। ਜਦੋਂ ਕੁਝ ਹਿੱਸਾ ਰਹਿ ਜਾਵੇ ਤਾਂ Tolerance ਵਧਾਓ, ਅਤੇ ਜਦੋਂ ਵਿਸ਼ਾ (subject) ਕੱਟਿਆ ਜਾ ਰਿਹਾ ਹੋਵੇ ਤਾਂ ਇਸਨੂੰ ਘਟਾਓ। Edge soften ਵਾਲਾਂ ਅਤੇ ਐਂਟੀ-ਅਲੀਅਸਡ ਕਿਨਾਰਿਆਂ ਨੂੰ ਸਾਫ਼ ਰੱਖਦਾ ਹੈ, ਅਤੇ Clean colour fringes ਰੰਗੀਨ ਹਾਲੋ ਨੂੰ ਹਟਾਉਂਦਾ ਹੈ। Remove specks and fill holes ਵਿਸ਼ੇ ਦੇ ਅੰਦਰਲੇ ਖਾਲੀ ਹਿੱਸਿਆਂ ਨੂੰ ਭਰ ਕੇ ਅਤੇ ਫਾਲਤੂ ਬਿੰਦੂਆਂ ਨੂੰ ਹਟਾ ਕੇ ਨਤੀਜੇ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ। New background ਨੂੰ ਕਿਸੇ ਰੰਗ ਜਾਂ ਗ੍ਰੇਡੀਐਂਟ 'ਤੇ ਸੈੱਟ ਕਰੋ, ਅਤੇ ਪ੍ਰੋਡਕਟ-ਫੋਟੋ ਲੁੱਕ ਲਈ Soft shadow ਚਾਲੂ ਕਰੋ।"
              },
              "clear": {
                      "desc": "ਫੋਟੋ ਨੂੰ ਸੁਧਾਰਦਾ ਹੈ: ਵ੍ਹਾਈਟ ਬੈਲੇਂਸ, ਲੈਵਲ, ਨੌਇਜ਼, ਧੁੰਦ, ਕਲੈਰਿਟੀ ਅਤੇ ਸ਼ਾਰਪਨਿੰਗ।",
                      "how": "ਇੱਕ-ਪ੍ਰੈੱਸ ਵਾਲੇ ਫਿਕਸ ਲਈ Automatic recipe ਨੂੰ ਚਾਲੂ ਛੱਡੋ ਜੋ ਫੋਟੋ ਨੂੰ ਪੜ੍ਹਦਾ ਹੈ ਅਤੇ ਖੁਦ ਤਾਕਤ ਚੁਣਦਾ ਹੈ। ਹਰ ਸਟੈਪ ਨੂੰ ਹੱਥ ਨਾਲ ਸੈੱਟ ਕਰਨ ਲਈ ਇਸਨੂੰ ਬੰਦ ਕਰ ਦਿਓ। ਪ੍ਰਭਾਵ ਲਈ Clarity ਅਤੇ ਅੰਤ ਵਿੱਚ Sharpen ਵਰਤੋ।"
              },
              "zoom": {
                      "desc": "ਕਿਨਾਰਿਆਂ ਨੂੰ ਧੁੰਦਲਾ ਕੀਤੇ ਬਿਨਾਂ ਡਿਜ਼ਾਈਨ ਨੂੰ ਦੋ, ਤਿੰਨ, ਚਾਰ ਜਾਂ ਅੱਠ ਗੁਣਾ ਵੱਡਾ ਕਰਦਾ ਹੈ।",
                      "how": "ਫੋਟੋਆਂ ਲਈ Lanczos, ਸਮੂਥ ਗ੍ਰਾਫਿਕਸ ਲਈ Bicubic ਅਤੇ ਪਿਕਸਲ ਆਰਟ ਲਈ EPX ਵਰਤੋ, ਕਿਉਂਕਿ EPX ਤਿਰਛੇ ਸਟੈਪਸ ਨੂੰ ਤਿੱਖਾ ਰੱਖਦਾ ਹੈ। Sharpen after ਵੱਡੇ ਕੀਤੇ ਨਤੀਜੇ ਵਿੱਚ ਥੋੜ੍ਹੀ ਕਰਿਸਪਨੈੱਸ ਜੋੜਦਾ ਹੈ।"
              },
              "tone": {
                      "desc": "ਆਰਟਵਰਕ ਨੂੰ ਪ੍ਰਿੰਟਿਡ ਜਾਂ ਗ੍ਰਾਫਿਕ ਲੁੱਕ ਦਿੰਦਾ ਹੈ: ਹਾਫਟੋਨੇ ਡੌਟਸ, ਡਿਊਓਟੋਨੇ, ਗ੍ਰੇਡੀਐਂਟ ਮੈਪ, ਪੈਨਸਿਲ ਸਕੈਚ, ਅਤੇ ਕਲਰ-ਬਲਾਈਂਡਨੈੱਸ ਚੈੱਕ।",
                      "how": "Halftone ਪੋਸਟਰਾਂ ਅਤੇ ਜ਼ੀਨਜ਼ ਲਈ ਤਸਵੀਰ ਨੂੰ ਬਿੰਦੀਆਂ ਵਿੱਚ ਬਦਲ ਦਿੰਦਾ ਹੈ। Duotone ਅਤੇ gradient map ਇਸਨੂੰ ਦੋ ਰੰਗਾਂ ਨਾਲ ਦੁਬਾਰਾ ਰੰਗਦੇ ਹਨ। Pencil sketch ਕਿਨਾਰਿਆਂ ਨੂੰ ਬਣਾਉਂਦਾ ਹੈ। ਕਲਰ-ਬਲਾਈਂਡਨੈੱਸ ਚੈੱਕ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਪੈਲੇਟ ਇੱਕ ਕਲਰ-ਬਲਾਈਂਡ ਦੇਖਣ ਵਾਲੇ ਨੂੰ ਕਿਵੇਂ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ।"
              },
              "tile": {
                      "desc": "ਤਸਵੀਰ ਨੂੰ ਬਿਨਾਂ ਜੋੜ ਦੇ ਬਣਾਉਂਦਾ ਹੈ, ਤਾਂ ਜੋ ਇਹ ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਜੋੜ ਤੋਂ ਬਿਨਾਂ ਦੁਹਰਾਈ ਜਾਵੇ।",
                      "how": "ਆਟੋਮੈਟਿਕ ਤਾਕਤ ਲਈ Seam blend ਨੂੰ ਜ਼ੀਰੋ 'ਤੇ ਛੱਡ ਦਿਓ। ਨਤੀਜਾ ਲਾਗੂ ਕਰੋ, ਫਿਰ ਇਸਨੂੰ ਪੈਟਰਨ ਬੈਕਗ੍ਰਾਊਂਡ, ਗੇਮ ਟੈਕਸਚਰ ਜਾਂ ਵਾਲਪੇਪਰ ਵਜੋਂ ਵਰਤੋ।"
              },
              "pal": {
                      "desc": "ਤਸਵੀਰ ਦੇ ਰੰਗ ਕੱਢਦਾ ਹੈ ਅਤੇ ਮੇਲ ਖਾਂਦੀਆਂ ਕਲਰ ਹਾਰਮਨੀਆਂ ਬਣਾਉਂਦਾ ਹੈ।",
                      "how": "ਸੈੱਟ ਕਰੋ ਕਿ ਕਿੰਨੇ ਰੰਗ ਕੱਢਣੇ ਹਨ ਅਤੇ ਟੂਲ ਤਸਵੀਰ ਨੂੰ ਪੜ੍ਹਦਾ ਹੈ। ਇੱਕ ਤਿਆਰ ਸੈੱਟ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਇੱਕ ਬੇਸ ਰੰਗ ਅਤੇ ਇੱਕ ਹਾਰਮਨੀ ਚੁਣੋ। ਕਿਸੇ ਵੀ ਸਵੈਚ 'ਤੇ ਟੈਪ ਕਰੋ ਤਾਂ ਜੋ ਇਹ ਪ੍ਰਾਇਮਰੀ ਰੰਗ ਬਣ ਜਾਵੇ, ਜਾਂ ਇੱਕ ਪ੍ਰੈੱਸ ਨਾਲ ਪੈਲੇਟ ਨੂੰ ਹਾਰਮਨੀ ਨਾਲ ਬਦਲ ਦਿਓ।"
              },
              "paper": {
                      "desc": "ਇੱਕ ਅਸਲੀ PDF ਫਾਈਲ ਬਣਾਉਂਦਾ ਹੈ, ਬਿਨਾਂ ਕਿਸੇ ਲਾਇਬ੍ਰੇਰੀ ਅਤੇ ਬਿਨਾਂ ਕਿਸੇ ਪ੍ਰਿੰਟ ਡਾਇਲਾਗ ਦੇ।",
                      "how": "ਪੇਜ ਦਾ ਸਾਈਜ਼, ਓਰੀਐਂਟੇਸ਼ਨ ਅਤੇ ਮਾਰਜਿਨ ਚੁਣੋ, ਅਤੇ ਹੋਰ ਪੇਜਾਂ ਵਜੋਂ ਵਾਧੂ ਤਸਵੀਰਾਂ ਸ਼ਾਮਲ ਕਰੋ। Download ਦਬਾਓ ਅਤੇ PDF ਤੁਹਾਡੇ ਡਿਵਾਈਸ 'ਤੇ ਸੇਵ ਹੋ ਜਾਂਦੀ ਹੈ। ਟੈਕਸਟ ਅਤੇ ਤਸਵੀਰਾਂ ਸਾਫ਼ ਰਹਿੰਦੀਆਂ ਹਨ ਕਿਉਂਕਿ ਪੇਜ ਇੱਕ ਹਾਈ-ਕੁਆਲਿਟੀ JPEG ਵਜੋਂ ਐਮਬੈੱਡ ਕੀਤਾ ਗਿਆ ਹੈ।"
              },
              "sheet": {
                      "desc": "ਇੱਕ ਐਪ ਆਈਕਨ ਸੈੱਟ ਨੂੰ ਇੱਕ ਸਿੰਗਲ .ico ਫਾਈਲ ਵਜੋਂ ਐਕਸਪੋਰਟ ਕਰਦਾ ਹੈ, ਜਾਂ ਤੁਹਾਡੀਆਂ ਦਿਖਾਈ ਦੇਣ ਵਾਲੀਆਂ ਲੇਅਰਾਂ ਤੋਂ ਬਣੀ ਇੱਕ ਸਪ੍ਰਾਈਟ ਸ਼ੀਟ।",
                      "how": "ਆਈਕਨ ਮੋਡ 16, 32, 48, 64, 128 ਅਤੇ 256 ਪਿਕਸਲ ਦੀਆਂ ਤਸਵੀਰਾਂ ਨੂੰ ਇੱਕ favicon.ico ਵਿੱਚ ਲਿਖਦਾ ਹੈ। ਸਪ੍ਰਾਈਟ ਮੋਡ ਹਰ ਦਿਖਾਈ ਦੇਣ ਵਾਲੀ ਲੇਅਰ ਨੂੰ ਇੱਕ PNG 'ਤੇ ਨਾਲ-ਨਾਲ ਰੱਖਦਾ ਹੈ, ਜੋ ਗੇਮ ਇੰਜਣ ਲਈ ਤਿਆਰ ਹੈ।"
              },
              "vector": {
                      "desc": "ਡਿਜ਼ਾਈਨ ਨੂੰ SVG ਵਜੋਂ ਐਕਸਪੋਰਟ ਕਰਦਾ ਹੈ, ਤਾਂ ਜੋ ਟੈਕਸਟ ਅਤੇ ਆਕਾਰ ਐਡਿਟ ਕਰਨ ਯੋਗ ਵੈਕਟਰ ਬਣੇ ਰਹਿਣ।",
                      "how": "ਪਿਕਸਲ ਦੇ ਕੰਮ ਨੂੰ SVG ਦੇ ਅੰਦਰ ਬੈਕਗ੍ਰਾਊਂਡ ਤਸਵੀਰ ਵਜੋਂ ਰੱਖਣ ਲਈ Include painted layers ਨੂੰ ਚਾਲੂ ਰੱਖੋ, ਜਾਂ ਸ਼ੁੱਧ ਵੈਕਟਰ ਫਾਈਲ ਲਈ ਇਸਨੂੰ ਬੰਦ ਕਰ ਦਿਓ। SVG ਨੂੰ ਕਿਸੇ ਵੀ ਬ੍ਰਾਊਜ਼ਰ, Inkscape ਜਾਂ Illustrator ਵਿੱਚ ਖੋਲ੍ਹੋ।"
              },
              "art": {
                      "desc": "ਲਿਖੇ ਹੋਏ ਵੇਰਵੇ ਤੋਂ ਅਸਲੀ ਆਰਟਵਰਕ ਬਣਾਉਂਦਾ ਹੈ।",
                      "how": "ਜੋ ਤੁਸੀਂ ਚਾਹੁੰਦੇ ਹੋ ਉਹ ਟਾਈਪ ਕਰੋ ਅਤੇ ਇੱਕ ਸਟਾਈਲ ਚੁਣੋ: ਕਲਰ ਮੈਸ਼, ਵੇਵਜ਼, ਬਾਊਹਾਊਸ ਆਕਾਰ, ਰਿੰਗਜ਼ ਜਾਂ ਗ੍ਰੇਨ ਗ੍ਰੇਡੀਐਂਟ। ਉਹੀ ਸ਼ਬਦਾਂ ਤੋਂ ਵੱਖਰੀ ਤਸਵੀਰ ਲਈ Variation ਬਦਲੋ। ਇਹ ਤੁਹਾਡੇ ਸ਼ਬਦਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰੋਸੀਜਰਲ ਕੰਪੋਜ਼ੀਸ਼ਨ ਹੈ, ਨਾ ਕਿ ਕੋਈ ਡਾਊਨਲੋਡ ਕੀਤਾ ਗਿਆ AI ਮਾਡਲ।"
              },
              "id": {
                      "desc": "ਇੱਕ ਫੋਟੋ ਨੂੰ ਪਾਸਪੋਰਟ ਸਾਈਜ਼ ਵਿੱਚ ਕ੍ਰੌਪ ਕਰਦਾ ਹੈ ਅਤੇ ਇੱਕ ਪ੍ਰਿੰਟ ਸ਼ੀਟ 'ਤੇ ਕਈ ਕਾਪੀਆਂ ਲਗਾਉਂਦਾ ਹੈ।",
                      "how": "ਆਪਣੇ ਦੇਸ਼ ਵੱਲੋਂ ਮੰਗੇ ਗਏ ਸਾਈਜ਼, ਪ੍ਰਿੰਟ DPI ਅਤੇ ਸ਼ੀਟ 'ਤੇ ਕਿੰਨੀਆਂ ਕਾਪੀਆਂ ਫਿੱਟ ਹੁੰਦੀਆਂ ਹਨ, ਚੁਣੋ। PNG ਡਾਊਨਲੋਡ ਕਰੋ ਅਤੇ ਸਹੀ ਸਾਈਜ਼ ਦੀ ਫੋਟੋ ਲਈ ਦੱਸੇ ਗਏ DPI 'ਤੇ ਪ੍ਰਿੰਟ ਕਰੋ।"
              },
              "collage": {
                      "desc": "ਕਈ ਫੋਟੋਆਂ ਨੂੰ ਇੱਕ ਗ੍ਰਿਡ 'ਤੇ ਲਗਾਉਂਦਾ ਹੈ, ਜੋ ਇੱਕੋ ਸੈੱਲਾਂ ਵਿੱਚ ਕ੍ਰੌਪ ਕੀਤੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।",
                      "how": "ਫੋਟੋਆਂ ਸ਼ਾਮਲ ਕਰੋ, ਚੁਣੋ ਕਿ ਕਿੰਨੀਆਂ ਕਾਲਮਾਂ ਹੋਣਗੀਆਂ, ਸੈੱਲ ਦਾ ਸਾਈਜ਼ ਅਤੇ ਗੈਪ ਕਿੰਨਾ ਹੋਵੇਗਾ, ਫਿਰ ਸਾਫ਼ ਗ੍ਰਿਡ ਲਈ Fill the cell ਜਾਂ ਹਰ ਕਿਨਾਰੇ ਨੂੰ ਰੱਖਣ ਲਈ Whole photo ਚੁਣੋ। ਨਤੀਜਾ ਇੱਕ ਨਵੇਂ ਡਾਕੂਮੈਂਟ ਵਜੋਂ ਖੁੱਲ੍ਹਦਾ ਹੈ, ਜੋ ਐਕਸਪੋਰਟ ਕਰਨ ਜਾਂ Nirbhar Paper ਨਾਲ PDF ਵਿੱਚ ਬਦਲਣ ਲਈ ਤਿਆਰ ਹੁੰਦਾ ਹੈ।"
              },
              "seal": {
                      "desc": "ਆਰਟਵਰਕ 'ਤੇ ਇੱਕ ਟਾਈਲਡ ਵਾਟਰਮਾਰਕ ਜਾਂ ਸਟੈਂਪ ਜੋੜਦਾ ਹੈ।",
                      "how": "ਆਪਣਾ ਨਾਮ ਜਾਂ ਬ੍ਰਾਂਡ ਟਾਈਪ ਕਰੋ, ਫਿਰ ਸਾਈਜ਼, ਐਂਗਲ, ਸਪੇਸਿੰਗ ਅਤੇ ਓਪੈਸਿਟੀ ਸੈੱਟ ਕਰੋ। ਓਪੈਸਿਟੀ ਨੂੰ ਘੱਟ ਰੱਖੋ ਤਾਂ ਜੋ ਤਸਵੀਰ ਪੜ੍ਹਨਯੋਗ ਰਹੇ। ਇਸਨੂੰ ਡਿਜ਼ਾਈਨ ਦੀ ਕਾਪੀ 'ਤੇ ਲਾਗੂ ਕਰੋ, ਨਾ ਕਿ ਸਿਰਫ਼ ਇੱਕ ਕਾਪੀ 'ਤੇ।"
              },
              "batch": {
                      "desc": "ਇੱਕੋ ਸਮੇਂ ਕਈ ਤਸਵੀਰਾਂ ਨੂੰ ਕਨਵਰਟ ਅਤੇ ਰੀਸਾਈਜ਼ ਕਰਦਾ ਹੈ, ਉਹ ਵੀ ਇਸ ਡਿਵਾਈਸ 'ਤੇ।",
                      "how": "ਫਾਈਲਾਂ ਚੁਣੋ, ਸਭ ਤੋਂ ਲੰਬਾ ਪਾਸਾ, ਫਾਰਮੈਟ ਅਤੇ ਕੁਆਲਿਟੀ ਸੈੱਟ ਕਰੋ, ਫਿਰ Add as new layer ਦਬਾਓ। ਹਰ ਕਨਵਰਟ ਕੀਤੀ ਫਾਈਲ ਵੱਖਰੇ ਤੌਰ 'ਤੇ ਸੇਵ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਇੱਕ ਪੂਰਾ ਫੋਲਡਰ ਇੱਕੋ ਵਾਰ ਵਿੱਚ ਤਿਆਰ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।"
              }
      },
      manual: "@@TITLE\nNirbhar ਮੈਨੂਅਲ\n@@INTRO\nNirbhar (Nirbhar) ਦਾ ਮਤਲਬ ਹੈ ਆਤਮ-Nirbhar। ਇਹ PixbinduEdit ਵਿੱਚ ਬਣਿਆ ਇੱਕ ਆਫਲਾਈਨ ਟੂਲਬਾਕਸ ਹੈ: ਚੌਦਾਂ ਟੂਲ ਜੋ ਬੈਕਗ੍ਰਾਊਂਡ ਹਟਾਉਂਦੇ ਹਨ, ਉਸਦੇ ਪਿੱਛੇ ਨਵਾਂ ਲਗਾਉਂਦੇ ਹਨ, ਫੋਟੋ ਦੀ ਕੁਆਲਿਟੀ ਵਧਾਉਂਦੇ ਹਨ, ਅੱਪਸਕੇਲ ਕਰਦੇ ਹਨ, PDF ਬਣਾਉਂਦੇ ਹਨ, ਐਪ ਆਈਕਨ ਬਣਾਉਂਦੇ ਹਨ, ਫੋਟੋ ਗ੍ਰਿਡ ਲਗਾਉਂਦੇ ਹਨ, ਜਨਰੇਟਿਵ ਆਰਟ ਬਣਾਉਂਦੇ ਹਨ ਅਤੇ ਹੋਰ ਵੀ ਬਹੁਤ ਕੁਝ। ਇਹ ਸਾਰਾ ਕੁਝ ਇਸ ਪੇਜ ਦੁਆਰਾ ਤੁਹਾਡੇ ਆਪਣੇ ਡਿਵਾਈਸ 'ਤੇ ਹੀ ਪ੍ਰੋਸੈਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਇਸ ਵਿੱਚ ਕੋਈ ਅਪਲੋਡ, ਕੋਈ ਅਕਾਊਂਟ, ਕੋਈ API key, ਕੋਈ ਮਾਡਲ ਡਾਊਨਲੋਡ ਅਤੇ ਨਾ ਹੀ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ।\n@@START_H\nਚਾਰ ਕਦਮਾਂ ਵਿੱਚ ਸ਼ੁਰੂ ਕਰੋ\n@@START\n- ਸੱਜੇ ਪਾਸੇ Nirbhar ਟੈਬ ਖੋਲ੍ਹੋ (ਫੋਨ 'ਤੇ, ਹੇਠਾਂ ਵਾਲੀ ਸ਼ੀਟ 'ਤੇ ਟੈਪ ਕਰੋ)।\n- ਇੱਕ ਟੂਲ ਚੁਣੋ। ਇੱਕ ਪ੍ਰੀਵਿਊ ਅਤੇ ਆਪਣੀਆਂ ਸੈਟਿੰਗਾਂ ਵਾਲਾ ਇੱਕ ਡਾਇਲਾਗ ਖੁੱਲ੍ਹਦਾ ਹੈ।\n- ਜਦੋਂ ਤੱਕ ਪ੍ਰੀਵਿਊ ਸਹੀ ਨਹੀਂ ਲੱਗਦਾ, ਸੈਟਿੰਗਾਂ ਬਦਲੋ; ਪ੍ਰੀਵਿਊ ਇੱਕ ਛੋਟਾ ਰੂਪ ਹੈ, ਅਸਲੀ ਕੰਮ ਪੂਰੇ ਸਾਈਜ਼ 'ਤੇ ਹੁੰਦਾ ਹੈ।\n- Add as new layer ਦਬਾਓ। ਤੁਹਾਡਾ ਅਸਲੀ ਕੰਮ ਬਿਲਕੁਲ ਉਵੇਂ ਹੀ ਰਹਿੰਦਾ ਹੈ, ਅਤੇ ਨਤੀਜਾ ਇੱਕ ਨਵੀਂ ਲੇਅਰ ਬਣ ਜਾਂਦਾ ਹੈ ਜਿਸਨੂੰ ਤੁਸੀਂ ਐਡਿਟ ਕਰਨਾ ਜਾਰੀ ਰੱਖ ਸਕਦੇ ਹੋ।\n@@TOOLS_H\nਚੌਦਾਂ ਟੂਲ\n@@TOOL_CUT\nਫੋਟੋ, ਲੋਗੋ ਜਾਂ ਸਕੈਨ ਵਿੱਚੋਂ ਬੈਕਗ੍ਰਾਊਂਡ ਹਟਾਉਂਦਾ ਹੈ ਅਤੇ ਮੁੱਖ ਵਿਸ਼ੇ ਨੂੰ ਰੱਖਦਾ ਹੈ।\n@@HOW_CUT\nਚਾਰਾਂ ਕੋਨਿਆਂ ਨੂੰ ਸੈਂਪਲ ਕਰਨ ਲਈ Auto ਚੁਣੋ, ਜਾਂ ਹਟਾਉਣ ਲਈ ਕੋਈ ਰੰਗ ਚੁਣੋ। ਜਦੋਂ ਕੁਝ ਹਿੱਸਾ ਰਹਿ ਜਾਵੇ ਤਾਂ Tolerance ਵਧਾਓ, ਅਤੇ ਜਦੋਂ ਵਿਸ਼ਾ (subject) ਕੱਟਿਆ ਜਾ ਰਿਹਾ ਹੋਵੇ ਤਾਂ ਇਸਨੂੰ ਘਟਾਓ। Edge soften ਵਾਲਾਂ ਅਤੇ ਐਂਟੀ-ਅਲੀਅਸਡ ਕਿਨਾਰਿਆਂ ਨੂੰ ਸਾਫ਼ ਰੱਖਦਾ ਹੈ, ਅਤੇ Clean colour fringes ਰੰਗੀਨ ਹਾਲੋ ਨੂੰ ਹਟਾਉਂਦਾ ਹੈ। Remove specks and fill holes ਵਿਸ਼ੇ ਦੇ ਅੰਦਰਲੇ ਖਾਲੀ ਹਿੱਸਿਆਂ ਨੂੰ ਭਰ ਕੇ ਅਤੇ ਫਾਲਤੂ ਬਿੰਦੂਆਂ ਨੂੰ ਹਟਾ ਕੇ ਨਤੀਜੇ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ। New background ਨੂੰ ਕਿਸੇ ਰੰਗ ਜਾਂ ਗ੍ਰੇਡੀਐਂਟ 'ਤੇ ਸੈੱਟ ਕਰੋ, ਅਤੇ ਪ੍ਰੋਡਕਟ-ਫੋਟੋ ਲੁੱਕ ਲਈ Soft shadow ਚਾਲੂ ਕਰੋ।\n@@TOOL_CLEAR\nਫੋਟੋ ਨੂੰ ਸੁਧਾਰਦਾ ਹੈ: ਵ੍ਹਾਈਟ ਬੈਲੇਂਸ, ਲੈਵਲ, ਨੌਇਜ਼, ਧੁੰਦ, ਕਲੈਰਿਟੀ ਅਤੇ ਸ਼ਾਰਪਨਿੰਗ।\n@@HOW_CLEAR\nਇੱਕ-ਪ੍ਰੈੱਸ ਵਾਲੇ ਫਿਕਸ ਲਈ Automatic recipe ਨੂੰ ਚਾਲੂ ਛੱਡੋ ਜੋ ਫੋਟੋ ਨੂੰ ਪੜ੍ਹਦਾ ਹੈ ਅਤੇ ਖੁਦ ਤਾਕਤ ਚੁਣਦਾ ਹੈ। ਹਰ ਸਟੈਪ ਨੂੰ ਹੱਥ ਨਾਲ ਸੈੱਟ ਕਰਨ ਲਈ ਇਸਨੂੰ ਬੰਦ ਕਰ ਦਿਓ। ਪ੍ਰਭਾਵ ਲਈ Clarity ਅਤੇ ਅੰਤ ਵਿੱਚ Sharpen ਵਰਤੋ।\n@@TOOL_ZOOM\nਕਿਨਾਰਿਆਂ ਨੂੰ ਧੁੰਦਲਾ ਕੀਤੇ ਬਿਨਾਂ ਡਿਜ਼ਾਈਨ ਨੂੰ ਦੋ, ਤਿੰਨ, ਚਾਰ ਜਾਂ ਅੱਠ ਗੁਣਾ ਵੱਡਾ ਕਰਦਾ ਹੈ।\n@@HOW_ZOOM\nਫੋਟੋਆਂ ਲਈ Lanczos, ਸਮੂਥ ਗ੍ਰਾਫਿਕਸ ਲਈ Bicubic ਅਤੇ ਪਿਕਸਲ ਆਰਟ ਲਈ EPX ਵਰਤੋ, ਕਿਉਂਕਿ EPX ਤਿਰਛੇ ਸਟੈਪਸ ਨੂੰ ਤਿੱਖਾ ਰੱਖਦਾ ਹੈ। Sharpen after ਵੱਡੇ ਕੀਤੇ ਨਤੀਜੇ ਵਿੱਚ ਥੋੜ੍ਹੀ ਕਰਿਸਪਨੈੱਸ ਜੋੜਦਾ ਹੈ।\n@@TOOL_TONE\nਆਰਟਵਰਕ ਨੂੰ ਪ੍ਰਿੰਟਿਡ ਜਾਂ ਗ੍ਰਾਫਿਕ ਲੁੱਕ ਦਿੰਦਾ ਹੈ: ਹਾਫਟੋਨੇ ਡੌਟਸ, ਡਿਊਓਟੋਨੇ, ਗ੍ਰੇਡੀਐਂਟ ਮੈਪ, ਪੈਨਸਿਲ ਸਕੈਚ, ਅਤੇ ਕਲਰ-ਬਲਾਈਂਡਨੈੱਸ ਚੈੱਕ।\n@@HOW_TONE\nHalftone ਪੋਸਟਰਾਂ ਅਤੇ ਜ਼ੀਨਜ਼ ਲਈ ਤਸਵੀਰ ਨੂੰ ਬਿੰਦੀਆਂ ਵਿੱਚ ਬਦਲ ਦਿੰਦਾ ਹੈ। Duotone ਅਤੇ gradient map ਇਸਨੂੰ ਦੋ ਰੰਗਾਂ ਨਾਲ ਦੁਬਾਰਾ ਰੰਗਦੇ ਹਨ। Pencil sketch ਕਿਨਾਰਿਆਂ ਨੂੰ ਬਣਾਉਂਦਾ ਹੈ। ਕਲਰ-ਬਲਾਈਂਡਨੈੱਸ ਚੈੱਕ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਪੈਲੇਟ ਇੱਕ ਕਲਰ-ਬਲਾਈਂਡ ਦੇਖਣ ਵਾਲੇ ਨੂੰ ਕਿਵੇਂ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ।\n@@TOOL_TILE\nਤਸਵੀਰ ਨੂੰ ਬਿਨਾਂ ਜੋੜ ਦੇ ਬਣਾਉਂਦਾ ਹੈ, ਤਾਂ ਜੋ ਇਹ ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਜੋੜ ਤੋਂ ਬਿਨਾਂ ਦੁਹਰਾਈ ਜਾਵੇ।\n@@HOW_TILE\nਆਟੋਮੈਟਿਕ ਤਾਕਤ ਲਈ Seam blend ਨੂੰ ਜ਼ੀਰੋ 'ਤੇ ਛੱਡ ਦਿਓ। ਨਤੀਜਾ ਲਾਗੂ ਕਰੋ, ਫਿਰ ਇਸਨੂੰ ਪੈਟਰਨ ਬੈਕਗ੍ਰਾਊਂਡ, ਗੇਮ ਟੈਕਸਚਰ ਜਾਂ ਵਾਲਪੇਪਰ ਵਜੋਂ ਵਰਤੋ।\n@@TOOL_PAL\nਤਸਵੀਰ ਦੇ ਰੰਗ ਕੱਢਦਾ ਹੈ ਅਤੇ ਮੇਲ ਖਾਂਦੀਆਂ ਕਲਰ ਹਾਰਮਨੀਆਂ ਬਣਾਉਂਦਾ ਹੈ।\n@@HOW_PAL\nਸੈੱਟ ਕਰੋ ਕਿ ਕਿੰਨੇ ਰੰਗ ਕੱਢਣੇ ਹਨ ਅਤੇ ਟੂਲ ਤਸਵੀਰ ਨੂੰ ਪੜ੍ਹਦਾ ਹੈ। ਇੱਕ ਤਿਆਰ ਸੈੱਟ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਇੱਕ ਬੇਸ ਰੰਗ ਅਤੇ ਇੱਕ ਹਾਰਮਨੀ ਚੁਣੋ। ਕਿਸੇ ਵੀ ਸਵੈਚ 'ਤੇ ਟੈਪ ਕਰੋ ਤਾਂ ਜੋ ਇਹ ਪ੍ਰਾਇਮਰੀ ਰੰਗ ਬਣ ਜਾਵੇ, ਜਾਂ ਇੱਕ ਪ੍ਰੈੱਸ ਨਾਲ ਪੈਲੇਟ ਨੂੰ ਹਾਰਮਨੀ ਨਾਲ ਬਦਲ ਦਿਓ।\n@@TOOL_PAPER\nਇੱਕ ਅਸਲੀ PDF ਫਾਈਲ ਬਣਾਉਂਦਾ ਹੈ, ਬਿਨਾਂ ਕਿਸੇ ਲਾਇਬ੍ਰੇਰੀ ਅਤੇ ਬਿਨਾਂ ਕਿਸੇ ਪ੍ਰਿੰਟ ਡਾਇਲਾਗ ਦੇ।\n@@HOW_PAPER\nਪੇਜ ਦਾ ਸਾਈਜ਼, ਓਰੀਐਂਟੇਸ਼ਨ ਅਤੇ ਮਾਰਜਿਨ ਚੁਣੋ, ਅਤੇ ਹੋਰ ਪੇਜਾਂ ਵਜੋਂ ਵਾਧੂ ਤਸਵੀਰਾਂ ਸ਼ਾਮਲ ਕਰੋ। Download ਦਬਾਓ ਅਤੇ PDF ਤੁਹਾਡੇ ਡਿਵਾਈਸ 'ਤੇ ਸੇਵ ਹੋ ਜਾਂਦੀ ਹੈ। ਟੈਕਸਟ ਅਤੇ ਤਸਵੀਰਾਂ ਸਾਫ਼ ਰਹਿੰਦੀਆਂ ਹਨ ਕਿਉਂਕਿ ਪੇਜ ਇੱਕ ਹਾਈ-ਕੁਆਲਿਟੀ JPEG ਵਜੋਂ ਐਮਬੈੱਡ ਕੀਤਾ ਗਿਆ ਹੈ।\n@@TOOL_SHEET\nਇੱਕ ਐਪ ਆਈਕਨ ਸੈੱਟ ਨੂੰ ਇੱਕ ਸਿੰਗਲ .ico ਫਾਈਲ ਵਜੋਂ ਐਕਸਪੋਰਟ ਕਰਦਾ ਹੈ, ਜਾਂ ਤੁਹਾਡੀਆਂ ਦਿਖਾਈ ਦੇਣ ਵਾਲੀਆਂ ਲੇਅਰਾਂ ਤੋਂ ਬਣੀ ਇੱਕ ਸਪ੍ਰਾਈਟ ਸ਼ੀਟ।\n@@HOW_SHEET\nਆਈਕਨ ਮੋਡ 16, 32, 48, 64, 128 ਅਤੇ 256 ਪਿਕਸਲ ਦੀਆਂ ਤਸਵੀਰਾਂ ਨੂੰ ਇੱਕ favicon.ico ਵਿੱਚ ਲਿਖਦਾ ਹੈ। ਸਪ੍ਰਾਈਟ ਮੋਡ ਹਰ ਦਿਖਾਈ ਦੇਣ ਵਾਲੀ ਲੇਅਰ ਨੂੰ ਇੱਕ PNG 'ਤੇ ਨਾਲ-ਨਾਲ ਰੱਖਦਾ ਹੈ, ਜੋ ਗੇਮ ਇੰਜਣ ਲਈ ਤਿਆਰ ਹੈ।\n@@TOOL_VECTOR\nਡਿਜ਼ਾਈਨ ਨੂੰ SVG ਵਜੋਂ ਐਕਸਪੋਰਟ ਕਰਦਾ ਹੈ, ਤਾਂ ਜੋ ਟੈਕਸਟ ਅਤੇ ਆਕਾਰ ਐਡਿਟ ਕਰਨ ਯੋਗ ਵੈਕਟਰ ਬਣੇ ਰਹਿਣ।\n@@HOW_VECTOR\nਪਿਕਸਲ ਦੇ ਕੰਮ ਨੂੰ SVG ਦੇ ਅੰਦਰ ਬੈਕਗ੍ਰਾਊਂਡ ਤਸਵੀਰ ਵਜੋਂ ਰੱਖਣ ਲਈ Include painted layers ਨੂੰ ਚਾਲੂ ਰੱਖੋ, ਜਾਂ ਸ਼ੁੱਧ ਵੈਕਟਰ ਫਾਈਲ ਲਈ ਇਸਨੂੰ ਬੰਦ ਕਰ ਦਿਓ। SVG ਨੂੰ ਕਿਸੇ ਵੀ ਬ੍ਰਾਊਜ਼ਰ, Inkscape ਜਾਂ Illustrator ਵਿੱਚ ਖੋਲ੍ਹੋ।\n@@TOOL_ART\nਲਿਖੇ ਹੋਏ ਵੇਰਵੇ ਤੋਂ ਅਸਲੀ ਆਰਟਵਰਕ ਬਣਾਉਂਦਾ ਹੈ।\n@@HOW_ART\nਜੋ ਤੁਸੀਂ ਚਾਹੁੰਦੇ ਹੋ ਉਹ ਟਾਈਪ ਕਰੋ ਅਤੇ ਇੱਕ ਸਟਾਈਲ ਚੁਣੋ: ਕਲਰ ਮੈਸ਼, ਵੇਵਜ਼, ਬਾਊਹਾਊਸ ਆਕਾਰ, ਰਿੰਗਜ਼ ਜਾਂ ਗ੍ਰੇਨ ਗ੍ਰੇਡੀਐਂਟ। ਉਹੀ ਸ਼ਬਦਾਂ ਤੋਂ ਵੱਖਰੀ ਤਸਵੀਰ ਲਈ Variation ਬਦਲੋ। ਇਹ ਤੁਹਾਡੇ ਸ਼ਬਦਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰੋਸੀਜਰਲ ਕੰਪੋਜ਼ੀਸ਼ਨ ਹੈ, ਨਾ ਕਿ ਕੋਈ ਡਾਊਨਲੋਡ ਕੀਤਾ ਗਿਆ AI ਮਾਡਲ।\n@@TOOL_ID\nਇੱਕ ਫੋਟੋ ਨੂੰ ਪਾਸਪੋਰਟ ਸਾਈਜ਼ ਵਿੱਚ ਕ੍ਰੌਪ ਕਰਦਾ ਹੈ ਅਤੇ ਇੱਕ ਪ੍ਰਿੰਟ ਸ਼ੀਟ 'ਤੇ ਕਈ ਕਾਪੀਆਂ ਲਗਾਉਂਦਾ ਹੈ।\n@@HOW_ID\nਆਪਣੇ ਦੇਸ਼ ਵੱਲੋਂ ਮੰਗੇ ਗਏ ਸਾਈਜ਼, ਪ੍ਰਿੰਟ DPI ਅਤੇ ਸ਼ੀਟ 'ਤੇ ਕਿੰਨੀਆਂ ਕਾਪੀਆਂ ਫਿੱਟ ਹੁੰਦੀਆਂ ਹਨ, ਚੁਣੋ। PNG ਡਾਊਨਲੋਡ ਕਰੋ ਅਤੇ ਸਹੀ ਸਾਈਜ਼ ਦੀ ਫੋਟੋ ਲਈ ਦੱਸੇ ਗਏ DPI 'ਤੇ ਪ੍ਰਿੰਟ ਕਰੋ।\n@@TOOL_COLLAGE\nਕਈ ਫੋਟੋਆਂ ਨੂੰ ਇੱਕ ਗ੍ਰਿਡ 'ਤੇ ਲਗਾਉਂਦਾ ਹੈ, ਜੋ ਇੱਕੋ ਸੈੱਲਾਂ ਵਿੱਚ ਕ੍ਰੌਪ ਕੀਤੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।\n@@HOW_COLLAGE\nਫੋਟੋਆਂ ਸ਼ਾਮਲ ਕਰੋ, ਚੁਣੋ ਕਿ ਕਿੰਨੀਆਂ ਕਾਲਮਾਂ ਹੋਣਗੀਆਂ, ਸੈੱਲ ਦਾ ਸਾਈਜ਼ ਅਤੇ ਗੈਪ ਕਿੰਨਾ ਹੋਵੇਗਾ, ਫਿਰ ਸਾਫ਼ ਗ੍ਰਿਡ ਲਈ Fill the cell ਜਾਂ ਹਰ ਕਿਨਾਰੇ ਨੂੰ ਰੱਖਣ ਲਈ Whole photo ਚੁਣੋ। ਨਤੀਜਾ ਇੱਕ ਨਵੇਂ ਡਾਕੂਮੈਂਟ ਵਜੋਂ ਖੁੱਲ੍ਹਦਾ ਹੈ, ਜੋ ਐਕਸਪੋਰਟ ਕਰਨ ਜਾਂ Nirbhar Paper ਨਾਲ PDF ਵਿੱਚ ਬਦਲਣ ਲਈ ਤਿਆਰ ਹੁੰਦਾ ਹੈ।\n@@TOOL_SEAL\nਆਰਟਵਰਕ 'ਤੇ ਇੱਕ ਟਾਈਲਡ ਵਾਟਰਮਾਰਕ ਜਾਂ ਸਟੈਂਪ ਜੋੜਦਾ ਹੈ।\n@@HOW_SEAL\nਆਪਣਾ ਨਾਮ ਜਾਂ ਬ੍ਰਾਂਡ ਟਾਈਪ ਕਰੋ, ਫਿਰ ਸਾਈਜ਼, ਐਂਗਲ, ਸਪੇਸਿੰਗ ਅਤੇ ਓਪੈਸਿਟੀ ਸੈੱਟ ਕਰੋ। ਓਪੈਸਿਟੀ ਨੂੰ ਘੱਟ ਰੱਖੋ ਤਾਂ ਜੋ ਤਸਵੀਰ ਪੜ੍ਹਨਯੋਗ ਰਹੇ। ਇਸਨੂੰ ਡਿਜ਼ਾਈਨ ਦੀ ਕਾਪੀ 'ਤੇ ਲਾਗੂ ਕਰੋ, ਨਾ ਕਿ ਸਿਰਫ਼ ਇੱਕ ਕਾਪੀ 'ਤੇ।\n@@TOOL_BATCH\nਇੱਕੋ ਸਮੇਂ ਕਈ ਤਸਵੀਰਾਂ ਨੂੰ ਕਨਵਰਟ ਅਤੇ ਰੀਸਾਈਜ਼ ਕਰਦਾ ਹੈ, ਉਹ ਵੀ ਇਸ ਡਿਵਾਈਸ 'ਤੇ।\n@@HOW_BATCH\nਫਾਈਲਾਂ ਚੁਣੋ, ਸਭ ਤੋਂ ਲੰਬਾ ਪਾਸਾ, ਫਾਰਮੈਟ ਅਤੇ ਕੁਆਲਿਟੀ ਸੈੱਟ ਕਰੋ, ਫਿਰ Add as new layer ਦਬਾਓ। ਹਰ ਕਨਵਰਟ ਕੀਤੀ ਫਾਈਲ ਵੱਖਰੇ ਤੌਰ 'ਤੇ ਸੇਵ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਇੱਕ ਪੂਰਾ ਫੋਲਡਰ ਇੱਕੋ ਵਾਰ ਵਿੱਚ ਤਿਆਰ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।\n@@TIPS_H\nਟਿਪਸ\n@@TIPS\n- ਹਰ ਟੂਲ ਇੱਕ ਨਵੀਂ ਲੇਅਰ ਜੋੜਦਾ ਹੈ, ਇਸ ਲਈ ਤੁਸੀਂ ਲੇਅਰ ਨੂੰ ਲੁਕਾ ਕੇ ਇਸਦੀ ਅਸਲ ਨਾਲ ਤੁਲਨਾ ਕਰ ਸਕਦੇ ਹੋ।\n- ਪ੍ਰੀਵਿਊ ਸਪੀਡ ਲਈ ਇੱਕ ਛੋਟੀ ਕਾਪੀ ਹੁੰਦੀ ਹੈ; ਤੁਸੀਂ ਜੋ ਨਤੀਜਾ ਲਗਾਉਂਦੇ ਹੋ ਉਹ ਹਮੇਸ਼ਾ ਫੁੱਲ ਰੈਜ਼ੋਲਿਊਸ਼ਨ ਹੁੰਦਾ ਹੈ।\n- Cut, Clear, Zoom ਅਤੇ ID ਵੱਖ-ਵੱਖ ਸਾਈਜ਼ ਬਣਾ ਸਕਦੇ ਹਨ। ਇਹਨਾਂ ਲਈ Open as new document ਦੀ ਵਰਤੋਂ ਕਰੋ।\n- ਜੇਕਰ ਕੋਈ ਟੂਲ ਵੱਡੇ ਕੈਨਵਸ 'ਤੇ ਹੌਲੀ ਲੱਗਦਾ ਹੈ, ਤਾਂ ਇਸਨੂੰ ਪੂਰੇ ਡਿਜ਼ਾਈਨ ਦੀ ਬਜਾਏ ਐਕਟਿਵ ਲੇਅਰ 'ਤੇ ਚਲਾਓ; ਭਾਰੀ ਟੂਲ ਬੈਕਗ੍ਰਾਊਂਡ ਥ੍ਰੈੱਡ ਵਿੱਚ ਵੀ ਚੱਲਦੇ ਹਨ ਤਾਂ ਜੋ ਐਡੀਟਰ ਵਰਤਣ ਯੋਗ ਰਹੇ।\n- ਇੱਥੇ ਸਭ ਕੁਝ ਇੰਟਰਨੈੱਟ ਬੰਦ ਹੋਣ 'ਤੇ ਵੀ ਕੰਮ ਕਰਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਮੈਨੂਅਲ ਵੀ ਸ਼ਾਮਲ ਹੈ।\n@@OFFLINE\nਇਸ ਪੈਨਲ ਵਿੱਚ ਕੁਝ ਵੀ ਇੰਟਰਨੈੱਟ ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕਰਦਾ। ਫੌਂਟ, ਆਈਕਨ, ਟੂਲ ਅਤੇ ਮੈਨੂਅਲ ਸਾਰੇ ਐਪ ਦੇ ਨਾਲ ਸਟੋਰ ਕੀਤੇ ਗਏ ਹਨ, ਇਸ ਲਈ ਇਹ ਟ੍ਰੇਨ ਵਿੱਚ, ਪਿੰਡ ਵਿੱਚ ਜਾਂ ਨੈੱਟਵਰਕ ਬੰਦ ਹੋਣ ਦੌਰਾਨ ਵੀ ਕੰਮ ਕਰਦਾ ਰਹਿੰਦਾ ਹੈ।"
    }
  }
};


/* ------------------------------------------------------- tools added in 1.2
 * Pixel, Glow, Motion and Grid arrived after the first translation pass, so
 * their copy and their manual sections are merged in here instead of being
 * woven through the per-language literals above. Both the panel and the manual
 * fall back to English, so a language with no entry still reads correctly.
 */
(function (I) {
  if (!I || !I.langs) return;
  var ADD = {
 "en": {
  "intro": "Nirbhar means self-reliant. It is the offline toolbox built into PixbinduEdit: twenty tools that remove a background, put a new one behind it, lift photo quality, upscale, make a PDF, build an app icon, lay out a photo grid, draw generative art, turn a photo into pixel art, add a neon glow, build an animated GIF and more. Everything is computed by this page on your own device. There is no upload, no account, no API key, no model download and no internet connection involved.",
  "toolsH": "The twenty tools",
  "sections": "@@TOOL_PIXEL\nTurns a photo or a drawing into real pixel art: a fixed grid, a small palette and optional dithering.\n@@HOW_PIXEL\nPixel block sets the size of one art pixel, so 8 on a 1024-pixel image gives a 128-pixel-wide sprite. Colours sets how many inks the result may use. Dither the gradients swaps clean bands for a stippled pattern, and Dark outline adds a border so the sprite reads against any background. The result opens as a new document.\n@@TOOL_GLOW\nAdds a soft neon bloom around the bright parts of the artwork.\n@@HOW_GLOW\nBrightness threshold decides what counts as bright enough to glow, Glow radius decides how far the light spreads, and Strength decides how strong it is. Turn on Tint the glow to force a colour. Keep the radius small on pixel art so single pixels stay single pixels.\n@@TOOL_MOTION\nBuilds an animated GIF, and a matching sprite sheet, from your layers or from a grid.\n@@HOW_MOTION\nChoose Each visible layer to use every visible layer as one frame, or A grid on the canvas to cut a grid into frames. Frame delay sets the speed in milliseconds, and Loop forever repeats the animation. Keep transparency keeps empty pixels empty. Press Generate: the .gif downloads, with a sprite sheet PNG beside it when that switch is on.\n@@TOOL_GRID\nCuts an existing sprite sheet into single frames and packs them into a .zip.\n@@HOW_GRID\nSet the number of Columns and Rows the sheet uses, the Gap between frames if there is one, and stop after N frames if the sheet holds more than you need. Every frame is written as its own PNG named frame-01.png, frame-02.png and so on.\n",
  "tools": {
   "pixel": {
    "desc": "Turns a photo or a drawing into real pixel art: a fixed grid, a small palette and optional dithering.",
    "how": "Pixel block sets the size of one art pixel, so 8 on a 1024-pixel image gives a 128-pixel-wide sprite. Colours sets how many inks the result may use. Dither the gradients swaps clean bands for a stippled pattern, and Dark outline adds a border so the sprite reads against any background. The result opens as a new document."
   },
   "glow": {
    "desc": "Adds a soft neon bloom around the bright parts of the artwork.",
    "how": "Brightness threshold decides what counts as bright enough to glow, Glow radius decides how far the light spreads, and Strength decides how strong it is. Turn on Tint the glow to force a colour. Keep the radius small on pixel art so single pixels stay single pixels."
   },
   "motion": {
    "desc": "Builds an animated GIF, and a matching sprite sheet, from your layers or from a grid.",
    "how": "Choose Each visible layer to use every visible layer as one frame, or A grid on the canvas to cut a grid into frames. Frame delay sets the speed in milliseconds, and Loop forever repeats the animation. Keep transparency keeps empty pixels empty. Press Generate: the .gif downloads, with a sprite sheet PNG beside it when that switch is on."
   },
   "grid": {
    "desc": "Cuts an existing sprite sheet into single frames and packs them into a .zip.",
    "how": "Set the number of Columns and Rows the sheet uses, the Gap between frames if there is one, and stop after N frames if the sheet holds more than you need. Every frame is written as its own PNG named frame-01.png, frame-02.png and so on."
   }
  }
 },
 "hi": {
  "intro": "निर्भर का मतलब आत्मनिर्भर है। यह PixbinduEdit में बना एक ऑफलाइन टूलबॉक्स है: बीस टूल्स जो बैकग्राउंड हटाते हैं, उसके पीछे नया बैकग्राउंड लगाते हैं, फोटो की क्वालिटी सुधारते हैं, अपस्केल करते हैं, PDF बनाते हैं, ऐप आइकन बनाते हैं, फोटो ग्रिड लेआउट करते हैं, जनरेटिव आर्ट बनाते हैं, फोटो को पिक्सेल आर्ट में बदलते हैं, नियॉन ग्लो जोड़ते हैं, एनिमेटेड GIF बनाते हैं और बहुत कुछ। सब कुछ आपके खुद के डिवाइस पर इस पेज द्वारा प्रोसेस किया जाता है। इसमें कोई अपलोड, कोई अकाउंट, कोई API key, कोई मॉडल डाउनलोड और कोई इंटरनेट कनेक्शन शामिल नहीं है।",
  "toolsH": "बीस टूल्स",
  "sections": "@@TOOL_PIXEL\nकिसी फोटो या ड्राइंग को असली पिक्सेल आर्ट में बदल देता है: एक फिक्स्ड ग्रिड, एक छोटी पैलेट और ऑप्शनल डिथरिंग।\n@@HOW_PIXEL\nपिक्सेल ब्लॉक एक आर्ट पिक्सेल का साइज़ सेट करता है, इसलिए 1024-पिक्सेल इमेज पर 8 लगाने से 128-पिक्सेल चौड़ा स्प्राइट मिलता है। कलर्स सेट करता है कि रिज़ल्ट में कितने रंग इस्तेमाल हो सकते हैं। डिथर द ग्रेडिएंट्स साफ बैंड्स की जगह एक स्टिपल्ड पैटर्न लगाता है, और डार्क आउटलाइन एक बॉर्डर जोड़ता है ताकि स्प्राइट किसी भी बैकग्राउंड पर साफ दिखे। रिज़ल्ट एक नए डॉक्यूमेंट के रूप में खुलता है।\n@@TOOL_GLOW\nआर्टवर्क के चमकीले हिस्सों के चारों ओर एक सॉफ्ट नियॉन ब्लूम जोड़ता है।\n@@HOW_GLOW\nब्राइटनेस थ्रेशोल्ड तय करता है कि चमकने के लिए कितना चमकीला होना चाहिए, ग्लो रेडियस तय करता है कि रोशनी कितनी दूर तक फैलेगी, और स्ट्रेंथ तय करता है कि यह कितना तेज़ होगा। कोई खास रंग सेट करने के लिए टिनट द ग्लो ऑन करें। पिक्सेल आर्ट पर रेडियस छोटा रखें ताकि सिंगल पिक्सेल सिंगल पिक्सेल ही रहें।\n@@TOOL_MOTION\nआपकी लेयर्स या ग्रिड से एक एनिमेटेड GIF, और उसके साथ एक स्प्राइट शीट बनाता है।\n@@HOW_MOTION\nहर दिखाई देने वाली लेयर को एक फ्रेम के रूप में इस्तेमाल करने के लिए ईच विज़िबल लेयर चुनें, या ग्रिड को फ्रेम में काटने के लिए ए ग्रिड ऑन द कैनवस चुनें। फ्रेम डिले मिलीसेकंड में स्पीड सेट करता है, और लूप फॉरएवर एनिमेशन को दोहराता है। कीप ट्रांसपेरेंसी खाली पिक्सेल को खाली ही रखती है। जनरेट पर क्लिक करें: .gif डाउनलोड हो जाएगा, और जब वह स्विच ऑन होगा तो उसके बगल में एक स्प्राइट शीट PNG भी मिलेगी।\n@@TOOL_GRID\nएक मौजूदा स्प्राइट शीट को सिंगल फ्रेम में काटता है और उन्हें एक .zip में पैक करता है।\n@@HOW_GRID\nशीट्स द्वारा इस्तेमाल किए जाने वाले कॉलम्स और रोज़ की संख्या सेट करें, अगर कोई गैप है तो फ्रेम के बीच का गैप सेट करें, और अगर शीट में आपकी ज़रूरत से ज़्यादा फ्रेम हैं तो N फ्रेम के बाद रुकें। हर फ्रेम को उसके अपने PNG के रूप में सेव किया जाता है, जिसका नाम frame-01.png, frame-02.png आदि होता है।\n",
  "tools": {
   "pixel": {
    "desc": "किसी फोटो या ड्राइंग को असली पिक्सेल आर्ट में बदल देता है: एक फिक्स्ड ग्रिड, एक छोटी पैलेट और ऑप्शनल डिथरिंग।",
    "how": "पिक्सेल ब्लॉक एक आर्ट पिक्सेल का साइज़ सेट करता है, इसलिए 1024-पिक्सेल इमेज पर 8 लगाने से 128-पिक्सेल चौड़ा स्प्राइट मिलता है। कलर्स सेट करता है कि रिज़ल्ट में कितने रंग इस्तेमाल हो सकते हैं। डिथर द ग्रेडिएंट्स साफ बैंड्स की जगह एक स्टिपल्ड पैटर्न लगाता है, और डार्क आउटलाइन एक बॉर्डर जोड़ता है ताकि स्प्राइट किसी भी बैकग्राउंड पर साफ दिखे। रिज़ल्ट एक नए डॉक्यूमेंट के रूप में खुलता है।"
   },
   "glow": {
    "desc": "आर्टवर्क के चमकीले हिस्सों के चारों ओर एक सॉफ्ट नियॉन ब्लूम जोड़ता है।",
    "how": "ब्राइटनेस थ्रेशोल्ड तय करता है कि चमकने के लिए कितना चमकीला होना चाहिए, ग्लो रेडियस तय करता है कि रोशनी कितनी दूर तक फैलेगी, और स्ट्रेंथ तय करता है कि यह कितना तेज़ होगा। कोई खास रंग सेट करने के लिए टिनट द ग्लो ऑन करें। पिक्सेल आर्ट पर रेडियस छोटा रखें ताकि सिंगल पिक्सेल सिंगल पिक्सेल ही रहें।"
   },
   "motion": {
    "desc": "आपकी लेयर्स या ग्रिड से एक एनिमेटेड GIF, और उसके साथ एक स्प्राइट शीट बनाता है।",
    "how": "हर दिखाई देने वाली लेयर को एक फ्रेम के रूप में इस्तेमाल करने के लिए ईच विज़िबल लेयर चुनें, या ग्रिड को फ्रेम में काटने के लिए ए ग्रिड ऑन द कैनवस चुनें। फ्रेम डिले मिलीसेकंड में स्पीड सेट करता है, और लूप फॉरएवर एनिमेशन को दोहराता है। कीप ट्रांसपेरेंसी खाली पिक्सेल को खाली ही रखती है। जनरेट पर क्लिक करें: .gif डाउनलोड हो जाएगा, और जब वह स्विच ऑन होगा तो उसके बगल में एक स्प्राइट शीट PNG भी मिलेगी।"
   },
   "grid": {
    "desc": "एक मौजूदा स्प्राइट शीट को सिंगल फ्रेम में काटता है और उन्हें एक .zip में पैक करता है।",
    "how": "शीट्स द्वारा इस्तेमाल किए जाने वाले कॉलम्स और रोज़ की संख्या सेट करें, अगर कोई गैप है तो फ्रेम के बीच का गैप सेट करें, और अगर शीट में आपकी ज़रूरत से ज़्यादा फ्रेम हैं तो N फ्रेम के बाद रुकें। हर फ्रेम को उसके अपने PNG के रूप में सेव किया जाता है, जिसका नाम frame-01.png, frame-02.png आदि होता है।"
   }
  }
 },
 "bn": {
  "intro": "নির্ভর মানে স্বনির্ভর। এটি হলো PixbinduEdit ভেতরে থাকা অফলাইন টুলবক্স: বিশটি টুল যা ব্যাকগ্রাউন্ড মুছে ফেলে, তার পেছনে নতুন ব্যাকগ্রাউন্ড বসায়, ছবির মান বাড়ায়, আপস্কেল করে, পিডিএফ তৈরি করে, অ্যাপ আইকন বানায়, ছবির গ্রিড লেআউট করে, জেনারেটিভ আর্ট আঁকে, ছবিকে পিক্সেল আর্টে বদলে দেয়, নিয়ন গ্লো যোগ করে, অ্যানিমেটেড জিআইএফ তৈরি করে এবং আরও অনেক কিছু। সবকিছু আপনার নিজের ডিভাইসেই এই পেজ দ্বারা প্রসেস করা হয়। এতে কোনো আপলোড, অ্যাকাউন্ট, এপিআই কি, মডেল ডাউনলোড বা ইন্টারনেট সংযোগের দরকার নেই।",
  "toolsH": "বিশটি টুল",
  "sections": "@@TOOL_PIXEL\nএকটি ছবি বা আঁকা ছবিকে আসল পিক্সেল আর্টে পরিণত করে: একটি নির্দিষ্ট গ্রিড, ছোট প্যালেট এবং অপশনাল ডিদারিং।\n@@HOW_PIXEL\nপিক্সেল ব্লক একটি আর্ট পিক্সেলের সাইজ সেট করে, তাই 1024-পিক্সেলের ছবিতে 8 দিলে 128-পিক্সেল-চওড়া স্প্রাইট পাওয়া যায়। কালারস সেট করে রেজাল্টে কয়টি রং ব্যবহার করা যাবে। ডিদার দ্য গ্রেডিয়েন্টস ক্লিন ব্যান্ডগুলোর বদলে একটি ডটযুক্ত প্যাটার্ন তৈরি করে, এবং ডার্ক আউটলাইন একটি বর্ডার যোগ করে যাতে স্প্রাইটটি যেকোনো ব্যাকগ্রাউন্ডের ওপর স্পষ্ট দেখায়। রেজাল্টটি একটি নতুন ডকুমেন্ট হিসেবে খুলে যায়।\n@@TOOL_GLOW\nআর্টওয়ার্কের উজ্জ্বল অংশগুলোর চারপাশে একটি নরম নিয়ন ব্লুম যোগ করে।\n@@HOW_GLOW\nব্রাইটনেস থ্রেশহোল্ড ঠিক করে কোনটি গ্লো করার জন্য যথেষ্ট উজ্জ্বল, গ্লো রেডিয়াস ঠিক করে আলো কতদূর ছড়াবে, এবং স্ট্রেংথ ঠিক করে এটি কতটা কড়া হবে। কোনো নির্দিষ্ট রং জোর করে ব্যবহার করতে টিন্ট দ্য গ্লো চালু করুন। পিক্সেল আর্টে রেডিয়াস ছোট রাখুন যাতে সিঙ্গেল পিক্সেলগুলো সিঙ্গেল পিক্সেলই থাকে।\n@@TOOL_MOTION\nআপনার লেয়ারগুলো বা একটি গ্রিড থেকে একটি অ্যানিমেটেড জিআইএফ এবং এর সাথে মিল রেখে একটি স্প্রাইট শিট তৈরি করে।\n@@HOW_MOTION\nইচ ভিজিবল লেয়ার বেছে নিন যাতে প্রতিটি দৃশ্যমান লেয়ার একটি ফ্রেম হিসেবে কাজ করে, অথবা ক্যানভাসে একটি গ্রিড বেছে নিন যাতে একটি গ্রিডকে ফ্রেমগুলোতে কাটা যায়। ফ্রেম ডিলে মিলিসেকেন্ডে স্পিড সেট করে, এবং লুপ ফরএভার অ্যানিমেশনটিকে বারবার রিপিট করে। কিপ ট্রান্সপারেন্সি খালি পিক্সেলগুলোকে খালি রাখে। জেনারেট-এ চাপ দিন: .gif ফাইলটি ডাউনলোড হয়ে যাবে, এবং ওই সুইচটি চালু থাকলে এর পাশে একটি স্প্রাইট শিট PNG-ও থাকবে।\n@@TOOL_GRID\nএকটি বিদ্যমান স্প্রাইট শিটকে সিঙ্গেল ফ্রেমে কেটে একটি .zip ফাইলে প্যাক করে।\n@@HOW_GRID\nশিটে কয়টি কলাম এবং রো ব্যবহার করা হবে তা সেট করুন, ফ্রেমগুলোর মধ্যে গ্যাপ থাকলে তা সেট করুন, এবং শিটে আপনার প্রয়োজনের চেয়ে বেশি ফ্রেম থাকলে N ফ্রেমের পর থামিয়ে দিন। প্রতিটি ফ্রেম তার নিজস্ব PNG হিসেবে সেভ করা হয়, যার নাম হবে frame-01.png, frame-02.png ইত্যাদি।\n",
  "tools": {
   "pixel": {
    "desc": "একটি ছবি বা আঁকা ছবিকে আসল পিক্সেল আর্টে পরিণত করে: একটি নির্দিষ্ট গ্রিড, ছোট প্যালেট এবং অপশনাল ডিদারিং।",
    "how": "পিক্সেল ব্লক একটি আর্ট পিক্সেলের সাইজ সেট করে, তাই 1024-পিক্সেলের ছবিতে 8 দিলে 128-পিক্সেল-চওড়া স্প্রাইট পাওয়া যায়। কালারস সেট করে রেজাল্টে কয়টি রং ব্যবহার করা যাবে। ডিদার দ্য গ্রেডিয়েন্টস ক্লিন ব্যান্ডগুলোর বদলে একটি ডটযুক্ত প্যাটার্ন তৈরি করে, এবং ডার্ক আউটলাইন একটি বর্ডার যোগ করে যাতে স্প্রাইটটি যেকোনো ব্যাকগ্রাউন্ডের ওপর স্পষ্ট দেখায়। রেজাল্টটি একটি নতুন ডকুমেন্ট হিসেবে খুলে যায়।"
   },
   "glow": {
    "desc": "আর্টওয়ার্কের উজ্জ্বল অংশগুলোর চারপাশে একটি নরম নিয়ন ব্লুম যোগ করে।",
    "how": "ব্রাইটনেস থ্রেশহোল্ড ঠিক করে কোনটি গ্লো করার জন্য যথেষ্ট উজ্জ্বল, গ্লো রেডিয়াস ঠিক করে আলো কতদূর ছড়াবে, এবং স্ট্রেংথ ঠিক করে এটি কতটা কড়া হবে। কোনো নির্দিষ্ট রং জোর করে ব্যবহার করতে টিন্ট দ্য গ্লো চালু করুন। পিক্সেল আর্টে রেডিয়াস ছোট রাখুন যাতে সিঙ্গেল পিক্সেলগুলো সিঙ্গেল পিক্সেলই থাকে।"
   },
   "motion": {
    "desc": "আপনার লেয়ারগুলো বা একটি গ্রিড থেকে একটি অ্যানিমেটেড জিআইএফ এবং এর সাথে মিল রেখে একটি স্প্রাইট শিট তৈরি করে।",
    "how": "ইচ ভিজিবল লেয়ার বেছে নিন যাতে প্রতিটি দৃশ্যমান লেয়ার একটি ফ্রেম হিসেবে কাজ করে, অথবা ক্যানভাসে একটি গ্রিড বেছে নিন যাতে একটি গ্রিডকে ফ্রেমগুলোতে কাটা যায়। ফ্রেম ডিলে মিলিসেকেন্ডে স্পিড সেট করে, এবং লুপ ফরএভার অ্যানিমেশনটিকে বারবার রিপিট করে। কিপ ট্রান্সপারেন্সি খালি পিক্সেলগুলোকে খালি রাখে। জেনারেট-এ চাপ দিন: .gif ফাইলটি ডাউনলোড হয়ে যাবে, এবং ওই সুইচটি চালু থাকলে এর পাশে একটি স্প্রাইট শিট PNG-ও থাকবে।"
   },
   "grid": {
    "desc": "একটি বিদ্যমান স্প্রাইট শিটকে সিঙ্গেল ফ্রেমে কেটে একটি .zip ফাইলে প্যাক করে।",
    "how": "শিটে কয়টি কলাম এবং রো ব্যবহার করা হবে তা সেট করুন, ফ্রেমগুলোর মধ্যে গ্যাপ থাকলে তা সেট করুন, এবং শিটে আপনার প্রয়োজনের চেয়ে বেশি ফ্রেম থাকলে N ফ্রেমের পর থামিয়ে দিন। প্রতিটি ফ্রেম তার নিজস্ব PNG হিসেবে সেভ করা হয়, যার নাম হবে frame-01.png, frame-02.png ইত্যাদি।"
   }
  }
 },
 "ta": {
  "intro": "Nirbhar என்றால் தன்னம்பிக்கை (self-reliant) என்று பொருள். இது PixbinduEdit-வில் உள்ள ஆஃப்லைன் டூல்பாக்ஸ். இதில் 20 டூல்கள் உள்ளன. ஒரு பின்னணியை நீக்குவது, அதற்குப் பின்னால் புதிய பின்னணியை வைப்பது, புகைப்படத்தின் தரத்தை மேம்படுத்துவது, அப்ஸ்கேல் செய்வது, PDF உருவாக்குவது, ஆப் ஐகானை உருவாக்குவது, போட்டோ கிரிட்டை அமைப்பது, generative art வரைவது, போட்டோவை pixel art ஆக மாற்றுவது, neon glow சேர்ப்பது, அனிமேட்டட் GIF உருவாக்குவது என பல வசதிகள் இதில் உள்ளன. இவை அனைத்தும் உங்கள் சாதனத்திலேயே இந்த பக்கத்தால் கணக்கிடப்படுகின்றன. இதில் எந்த அப்லோடும், அக்கவுண்ட்டும், API key-யும், மாடலை டவுன்லோட் செய்வதும், இன்டர்நெட் கனெக்ஷனும் தேவையில்லை.",
  "toolsH": "20 டூல்கள்",
  "sections": "@@TOOL_PIXEL\nஒரு போட்டோவையோ அல்லது வரைபடத்தையோ உண்மையான pixel art ஆக மாற்றுகிறது: இது ஒரு நிலையான கிரிட், சிறிய பேலட் மற்றும் விருப்பத்திற்குரிய dithering ஆகியவற்றைக் கொண்டுள்ளது.\n@@HOW_PIXEL\nPixel block ஒரு ஆர்ட் பிக்சலின் அளவை அமைக்கிறது, எனவே 1024-பிக்சல் படத்தில் 8 என வைத்தால் 128-பிக்சல் அகலமுள்ள sprite கிடைக்கும். Colours முடிவு செய்யும் முடிவு எத்தனை வண்ணங்களைப் பயன்படுத்தும் என்பதை. Dither the gradients என்பது சுத்தமான பேண்டுகளுக்குப் பதிலாக புள்ளிகள் கொண்ட பேட்டர்னை மாற்றுகிறது, மேலும் Dark outline எந்தப் பின்னணியிலும் sprite-ஐத் தெளிவாகக் காட்ட ஒரு பார்டரைச் சேர்க்கிறது. முடிவு ஒரு புதிய டாக்குமெண்ட்டாக திறக்கும்.\n@@TOOL_GLOW\nகலைப்படைப்பின் பிரகாசமான பகுதிகளைச் சுற்றி ஒரு மென்மையான neon bloom-ஐச் சேர்க்கிறது.\n@@HOW_GLOW\nBrightness threshold என்பது glow ஆகக் கருதப்படும் அளவுக்குப் போதுமான பிரகாசமான பகுதியை முடிவு செய்கிறது, Glow radius ஒளியானது எவ்வளவு தூரம் பரவுகிறது என்பதை முடிவு செய்கிறது, மேலும் Strength அது எவ்வளவு வலுவாக இருக்கிறது என்பதை முடிவு செய்கிறது. ஒரு நிறத்தை கட்டாயப்படுத்த Tint the glow என்பதை ஆன் செய்யவும். pixel art-ல் ரேடியஸை சிறியதாக வைக்கவும், இதனால் ஒற்றை பிக்சல்கள் ஒற்றை பிக்சல்களாகவே இருக்கும்.\n@@TOOL_MOTION\nஉங்கள் லேயர்கள் அல்லது கிரிட்டிலிருந்து அனிமேட்டட் GIF மற்றும் அதைப் போன்ற sprite sheet-ஐ உருவாக்குகிறது.\n@@HOW_MOTION\nEach visible layer என்பதைத் தேர்ந்தெடுத்தால் ஒவ்வொரு தெரியக்கூடிய லேயரையும் ஒரு ஃப்ரேமாகப் பயன்படுத்தலாம், அல்லது A grid on the canvas என்பதைத் தேர்ந்தெடுத்தால் கிரிட்டை ஃப்ரேம்களாக வெட்டலாம். Frame delay மில்லிசெகண்டுகளில் வேகத்தை அமைக்கிறது, மேலும் Loop forever அனிமேஷனைத் தொடர்ந்து மீண்டும் மீண்டும் செய்யும். Keep transparency என்பது காலியான பிக்சல்களை காலியாகவே வைத்திருக்கும். Generate என்பதை அழுத்தவும்: .gif டவுன்லோட் ஆகும், அந்த ஸ்விட்ச் ஆன் செய்யப்பட்டிருந்தால் அதனுடன் ஒரு sprite sheet PNG-யும் கிடைக்கும்.\n@@TOOL_GRID\nஏற்கனவே உள்ள sprite sheet-ஐ ஒற்றை ஃப்ரேம்களாக வெட்டி அவற்றை ஒரு .zip-க்குள் பேக் செய்கிறது.\n@@HOW_GRID\nஷீட் பயன்படுத்தும் Columns மற்றும் Rows-களின் எண்ணிக்கையை அமைக்கவும், ஃப்ரேம்களுக்கு இடையே இடைவெளி இருந்தால் அதையும், ஷீட்டில் உங்களுக்குத் தேவையானதை விட அதிகமாக இருந்தால் N ஃப்ரேம்களுக்குப் பிறகு நிறுத்தவும். ஒவ்வொரு ஃப்ரேமும் frame-01.png, frame-02.png என தனித்தனி PNG-களாக எழுதப்படும்.\n",
  "tools": {
   "pixel": {
    "desc": "ஒரு போட்டோவையோ அல்லது வரைபடத்தையோ உண்மையான pixel art ஆக மாற்றுகிறது: இது ஒரு நிலையான கிரிட், சிறிய பேலட் மற்றும் விருப்பத்திற்குரிய dithering ஆகியவற்றைக் கொண்டுள்ளது.",
    "how": "Pixel block ஒரு ஆர்ட் பிக்சலின் அளவை அமைக்கிறது, எனவே 1024-பிக்சல் படத்தில் 8 என வைத்தால் 128-பிக்சல் அகலமுள்ள sprite கிடைக்கும். Colours முடிவு செய்யும் முடிவு எத்தனை வண்ணங்களைப் பயன்படுத்தும் என்பதை. Dither the gradients என்பது சுத்தமான பேண்டுகளுக்குப் பதிலாக புள்ளிகள் கொண்ட பேட்டர்னை மாற்றுகிறது, மேலும் Dark outline எந்தப் பின்னணியிலும் sprite-ஐத் தெளிவாகக் காட்ட ஒரு பார்டரைச் சேர்க்கிறது. முடிவு ஒரு புதிய டாக்குமெண்ட்டாக திறக்கும்."
   },
   "glow": {
    "desc": "கலைப்படைப்பின் பிரகாசமான பகுதிகளைச் சுற்றி ஒரு மென்மையான neon bloom-ஐச் சேர்க்கிறது.",
    "how": "Brightness threshold என்பது glow ஆகக் கருதப்படும் அளவுக்குப் போதுமான பிரகாசமான பகுதியை முடிவு செய்கிறது, Glow radius ஒளியானது எவ்வளவு தூரம் பரவுகிறது என்பதை முடிவு செய்கிறது, மேலும் Strength அது எவ்வளவு வலுவாக இருக்கிறது என்பதை முடிவு செய்கிறது. ஒரு நிறத்தை கட்டாயப்படுத்த Tint the glow என்பதை ஆன் செய்யவும். pixel art-ல் ரேடியஸை சிறியதாக வைக்கவும், இதனால் ஒற்றை பிக்சல்கள் ஒற்றை பிக்சல்களாகவே இருக்கும்."
   },
   "motion": {
    "desc": "உங்கள் லேயர்கள் அல்லது கிரிட்டிலிருந்து அனிமேட்டட் GIF மற்றும் அதைப் போன்ற sprite sheet-ஐ உருவாக்குகிறது.",
    "how": "Each visible layer என்பதைத் தேர்ந்தெடுத்தால் ஒவ்வொரு தெரியக்கூடிய லேயரையும் ஒரு ஃப்ரேமாகப் பயன்படுத்தலாம், அல்லது A grid on the canvas என்பதைத் தேர்ந்தெடுத்தால் கிரிட்டை ஃப்ரேம்களாக வெட்டலாம். Frame delay மில்லிசெகண்டுகளில் வேகத்தை அமைக்கிறது, மேலும் Loop forever அனிமேஷனைத் தொடர்ந்து மீண்டும் மீண்டும் செய்யும். Keep transparency என்பது காலியான பிக்சல்களை காலியாகவே வைத்திருக்கும். Generate என்பதை அழுத்தவும்: .gif டவுன்லோட் ஆகும், அந்த ஸ்விட்ச் ஆன் செய்யப்பட்டிருந்தால் அதனுடன் ஒரு sprite sheet PNG-யும் கிடைக்கும்."
   },
   "grid": {
    "desc": "ஏற்கனவே உள்ள sprite sheet-ஐ ஒற்றை ஃப்ரேம்களாக வெட்டி அவற்றை ஒரு .zip-க்குள் பேக் செய்கிறது.",
    "how": "ஷீட் பயன்படுத்தும் Columns மற்றும் Rows-களின் எண்ணிக்கையை அமைக்கவும், ஃப்ரேம்களுக்கு இடையே இடைவெளி இருந்தால் அதையும், ஷீட்டில் உங்களுக்குத் தேவையானதை விட அதிகமாக இருந்தால் N ஃப்ரேம்களுக்குப் பிறகு நிறுத்தவும். ஒவ்வொரு ஃப்ரேமும் frame-01.png, frame-02.png என தனித்தனி PNG-களாக எழுதப்படும்."
   }
  }
 },
 "te": {
  "intro": "నిర్భర్ అంటే స్వయం సమృద్ధి. ఇది PixbinduEdit లో ఉండే ఆఫ్‌లైన్ టూల్‌బాక్స్: బ్యాక్‌గ్రౌండ్‌ను తీసేయడం, దాని వెనుక కొత్త బ్యాక్‌గ్రౌండ్‌ను పెట్టడం, ఫోటో క్వాలిటీని పెంచడం, అప్‌స్కేల్ చేయడం, PDF ని తయారు చేయడం, యాప్ ఐకాన్‌ను తయారు చేయడం, ఫోటో గ్రిడ్‌ను సెట్ చేయడం, జనరేటివ్ ఆర్ట్‌ను గీయడం, ఫోటోను పిక్సెల్ ఆర్ట్‌గా మార్చడం, నియాన్ గ్లోను జోడించడం, యానిమేటెడ్ GIF ని తయారు చేయడం లాంటి ఇరవై టూల్స్ ఇందులో ఉన్నాయి. మీ స్వంత పరికరంలో ఈ పేజీ ద్వారా అన్ని పనులు జరుగుతాయి. ఇందులో అప్‌లోడ్ చేయడం, అకౌంట్, API కీ, మోడల్ డౌన్‌లోడ్ చేయడం లేదా ఇంటర్నెట్ కనెక్షన్ అవసరం లేదు.",
  "toolsH": "ఇరవై టూల్స్",
  "sections": "@@TOOL_PIXEL\nఫోటో లేదా డ్రాయింగ్‌ను నిజమైన పిక్సెల్ ఆర్ట్‌గా మారుస్తుంది: ఇందులో ఫిక్స్‌డ్ గ్రిడ్, చిన్న ప్యాలెట్ మరియు ఆప్షనల్ డిథరింగ్ ఉంటాయి.\n@@HOW_PIXEL\nపిక్సెల్ బ్లాక్ ఒక ఆర్ట్ పిక్సెల్ సైజును సెట్ చేస్తుంది, కాబట్టి 1024-పిక్సెల్ ఇమేజ్‌పై 8 సెట్ చేస్తే 128-పిక్సెల్-వెడల్పు గల స్ప్రైట్ వస్తుంది. రంగులు (Colours) రిజల్ట్‌లో ఎన్ని ఇంక్‌లను ఉపయోగించవచ్చో సెట్ చేస్తుంది. డిథర్ ది గ్రేడియంట్స్ క్లీన్ బ్యాండ్‌లను స్టిపుల్డ్ ప్యాటర్న్‌గా మారుస్తుంది, మరియు డార్క్ అవుట్‌లైన్ స్ప్రైట్ ఏ బ్యాక్‌గ్రౌండ్‌లోనైనా స్పష్టంగా కనిపించేలా ఒక బోర్డర్‌ను జోడిస్తుంది. రిజల్ట్ కొత్త డాక్యుమెంట్‌గా ఓపెన్ అవుతుంది.\n@@TOOL_GLOW\nఆర్ట్‌వర్క్‌లోని ప్రకాశవంతమైన భాగాల చుట్టూ సాఫ్ట్ నియాన్ బ్లూమ్‌ను జోడిస్తుంది.\n@@HOW_GLOW\nబ్రైట్‌నెస్ థ్రెషోల్డ్ ఎంత ప్రకాశవంతంగా ఉంటే గ్లో వస్తుందో నిర్ణయిస్తుంది, గ్లో రేడియస్ వెలుతురు ఎంత దూరం వ్యాపిస్తుందో నిర్ణయిస్తుంది, మరియు స్ట్రెంత్ అది ఎంత బలంగా ఉందో నిర్ణయిస్తుంది. రంగును బలవంతంగా సెట్ చేయడానికి టింట్ ది గ్లో ఆన్ చేయండి. పిక్సెల్ ఆర్ట్‌పై రేడియస్‌ను చిన్నదిగా ఉంచండి, తద్వారా సింగిల్ పిక్సెల్స్ సింగిల్ పిక్సెల్స్‌గానే ఉంటాయి.\n@@TOOL_MOTION\nమీ లేయర్ల నుండి లేదా గ్రిడ్ నుండి యానిమేటెడ్ GIF ని, మరియు దానికి సరిపోయే స్ప్రైట్ షీట్‌ను తయారు చేస్తుంది.\n@@HOW_MOTION\nప్రతి విజిబుల్ లేయర్‌ను ఒక ఫ్రేమ్‌గా ఉపయోగించడానికి ఈచ్ విజిబుల్ లేయర్‌ను ఎంచుకోండి, లేదా గ్రిడ్‌ను ఫ్రేమ్‌లుగా కట్ చేయడానికి ఎ గ్రిడ్ ఆన్ ది కాన్వాస్‌ను ఎంచుకోండి. ఫ్రేమ్ డిలే మిల్లీసెకన్లలో వేగాన్ని సెట్ చేస్తుంది, మరియు లూప్ ఫరెవర్ యానిమేషన్‌ను రిపీట్ చేస్తుంది. కీప్ ట్రాన్స్‌పరెన్సీ ఖాళీ పిక్సెల్స్‌ను ఖాళీగానే ఉంచుతుంది. జనరేట్ నొక్కండి: .gif డౌన్‌లోడ్ అవుతుంది, ఆ స్విచ్ ఆన్ చేసినప్పుడు దాని పక్కన స్ప్రైట్ షీట్ PNG వస్తుంది.\n@@TOOL_GRID\nఉన్న స్ప్రైట్ షీట్‌ను సింగిల్ ఫ్రేమ్‌లుగా కట్ చేసి, వాటిని .zip గా ప్యాక్ చేస్తుంది.\n@@HOW_GRID\nషీట్ ఉపయోగించే కాలమ్స్ మరియు అడ్డు వరుసల (Rows) సంఖ్యను, ఫ్రేమ్‌ల మధ్య గ్యాప్‌ను, మరియు షీట్‌లో మీకు అవసరమైన దానికంటే ఎక్కువ ఉంటే N ఫ్రేమ్‌ల తర్వాత ఆపేయడాన్ని సెట్ చేయండి. ప్రతి ఫ్రేమ్ దానికి అదే PNG గా ఫ్రేమ్-01.png, ఫ్రేమ్-02.png అని పేరు పెట్టి సేవ్ చేయబడుతుంది.\n",
  "tools": {
   "pixel": {
    "desc": "ఫోటో లేదా డ్రాయింగ్‌ను నిజమైన పిక్సెల్ ఆర్ట్‌గా మారుస్తుంది: ఇందులో ఫిక్స్‌డ్ గ్రిడ్, చిన్న ప్యాలెట్ మరియు ఆప్షనల్ డిథరింగ్ ఉంటాయి.",
    "how": "పిక్సెల్ బ్లాక్ ఒక ఆర్ట్ పిక్సెల్ సైజును సెట్ చేస్తుంది, కాబట్టి 1024-పిక్సెల్ ఇమేజ్‌పై 8 సెట్ చేస్తే 128-పిక్సెల్-వెడల్పు గల స్ప్రైట్ వస్తుంది. రంగులు (Colours) రిజల్ట్‌లో ఎన్ని ఇంక్‌లను ఉపయోగించవచ్చో సెట్ చేస్తుంది. డిథర్ ది గ్రేడియంట్స్ క్లీన్ బ్యాండ్‌లను స్టిపుల్డ్ ప్యాటర్న్‌గా మారుస్తుంది, మరియు డార్క్ అవుట్‌లైన్ స్ప్రైట్ ఏ బ్యాక్‌గ్రౌండ్‌లోనైనా స్పష్టంగా కనిపించేలా ఒక బోర్డర్‌ను జోడిస్తుంది. రిజల్ట్ కొత్త డాక్యుమెంట్‌గా ఓపెన్ అవుతుంది."
   },
   "glow": {
    "desc": "ఆర్ట్‌వర్క్‌లోని ప్రకాశవంతమైన భాగాల చుట్టూ సాఫ్ట్ నియాన్ బ్లూమ్‌ను జోడిస్తుంది.",
    "how": "బ్రైట్‌నెస్ థ్రెషోల్డ్ ఎంత ప్రకాశవంతంగా ఉంటే గ్లో వస్తుందో నిర్ణయిస్తుంది, గ్లో రేడియస్ వెలుతురు ఎంత దూరం వ్యాపిస్తుందో నిర్ణయిస్తుంది, మరియు స్ట్రెంత్ అది ఎంత బలంగా ఉందో నిర్ణయిస్తుంది. రంగును బలవంతంగా సెట్ చేయడానికి టింట్ ది గ్లో ఆన్ చేయండి. పిక్సెల్ ఆర్ట్‌పై రేడియస్‌ను చిన్నదిగా ఉంచండి, తద్వారా సింగిల్ పిక్సెల్స్ సింగిల్ పిక్సెల్స్‌గానే ఉంటాయి."
   },
   "motion": {
    "desc": "మీ లేయర్ల నుండి లేదా గ్రిడ్ నుండి యానిమేటెడ్ GIF ని, మరియు దానికి సరిపోయే స్ప్రైట్ షీట్‌ను తయారు చేస్తుంది.",
    "how": "ప్రతి విజిబుల్ లేయర్‌ను ఒక ఫ్రేమ్‌గా ఉపయోగించడానికి ఈచ్ విజిబుల్ లేయర్‌ను ఎంచుకోండి, లేదా గ్రిడ్‌ను ఫ్రేమ్‌లుగా కట్ చేయడానికి ఎ గ్రిడ్ ఆన్ ది కాన్వాస్‌ను ఎంచుకోండి. ఫ్రేమ్ డిలే మిల్లీసెకన్లలో వేగాన్ని సెట్ చేస్తుంది, మరియు లూప్ ఫరెవర్ యానిమేషన్‌ను రిపీట్ చేస్తుంది. కీప్ ట్రాన్స్‌పరెన్సీ ఖాళీ పిక్సెల్స్‌ను ఖాళీగానే ఉంచుతుంది. జనరేట్ నొక్కండి: .gif డౌన్‌లోడ్ అవుతుంది, ఆ స్విచ్ ఆన్ చేసినప్పుడు దాని పక్కన స్ప్రైట్ షీట్ PNG వస్తుంది."
   },
   "grid": {
    "desc": "ఉన్న స్ప్రైట్ షీట్‌ను సింగిల్ ఫ్రేమ్‌లుగా కట్ చేసి, వాటిని .zip గా ప్యాక్ చేస్తుంది.",
    "how": "షీట్ ఉపయోగించే కాలమ్స్ మరియు అడ్డు వరుసల (Rows) సంఖ్యను, ఫ్రేమ్‌ల మధ్య గ్యాప్‌ను, మరియు షీట్‌లో మీకు అవసరమైన దానికంటే ఎక్కువ ఉంటే N ఫ్రేమ్‌ల తర్వాత ఆపేయడాన్ని సెట్ చేయండి. ప్రతి ఫ్రేమ్ దానికి అదే PNG గా ఫ్రేమ్-01.png, ఫ్రేమ్-02.png అని పేరు పెట్టి సేవ్ చేయబడుతుంది."
   }
  }
 },
 "mr": {
  "intro": "निभर म्हणजे स्वयंपूर्ण. हे PixbinduEdit मध्ये असलेले एक ऑफलाइन टूलबॉक्स आहे: यात वीस टूल्स आहेत जे बॅकग्राउंड काढतात, त्याच्या मागे नवीन बॅकग्राउंड लावतात, फोटोची क्वालिटी सुधारतात, अपस्केल करतात, PDF बनवतात, ॲप आयकॉन बनवतात, फोटो ग्रिड लावतात, जनरेटिव्ह आर्ट काढतात, फोटोचे पिक्सेल आर्ट बनवतात, निऑन ग्लो ॲड करतात, ॲनिमेटेड GIF बनवतात आणि बरंच काही करतात. हे सगळं तुमच्या स्वतःच्या डिव्हाइसवर या पेजद्वारे प्रोसेस होतं. यात कोणतीही अपलोडिंग, अकाउंट, API की, मॉडेल डाउनलोड किंवा इंटरनेट कनेक्शन लागत नाही.",
  "toolsH": "वीस टूल्स",
  "sections": "@@TOOL_PIXEL\nफोटो किंवा ड्रॉइंगला खऱ्या पिक्सेल आर्टमध्ये बदलतं: एक फिक्स्ड ग्रिड, एक छोटी पॅलेट आणि ऑप्शनल डिथरिंग.\n@@HOW_PIXEL\nपिक्सेल ब्लॉक एका आर्ट पिक्सेलचा आकार ठरवतो, त्यामुळे 1024-पिक्सेल इमेजवर 8 सेट केल्यास 128-पिक्सेल-रुंद स्प्राइट मिळतो. कलर्स रिझल्टमध्ये किती इंक (रंग) वापरले जातील हे ठरवतं. डिथर द ग्रेडियंट्स क्लीन बँड्सच्या जागी ठिपक्यांची (stippled) डिझाईन आणतं, आणि डार्क आउटलाईन स्प्राइट कोणत्याही बॅकग्राउंडवर उठून दिसावा म्हणून बॉर्डर ॲड करतं. रिझल्ट एक नवीन डॉक्युमेंट म्हणून उघडतो.\n@@TOOL_GLOW\nआर्टवर्कच्या उजळ भागांभोवती एक सॉफ्ट निऑन ब्लूम ॲड करतं.\n@@HOW_GLOW\nब्राइटनेस थ्रेशोल्ड किती उजळ भाग ग्लो (चमक) करण्यासाठी पुरेसा आहे हे ठरवतं, ग्लो रेडियस प्रकाश किती दूर पसरतो हे ठरवतं, आणि स्ट्रेंथ तो किती स्ट्रॉंग आहे हे ठरवतं. एखादा रंग फोर्स करण्यासाठी टिंट द ग्लो चालू करा. पिक्सेल आर्टवर रेडियस लहान ठेवा जेणेकरून सिंगल पिक्सेल सिंगल पिक्सेलच राहतील.\n@@TOOL_MOTION\nतुमच्या लेयर्समधून किंवा ग्रिडमधून एक ॲनिमेटेड GIF आणि त्यासोबत मॅच होणारी स्प्राइट शीट बनवतं.\n@@HOW_MOTION\nप्रत्येक दिसणारा लेयर (Each visible layer) निवडा म्हणजे प्रत्येक दिसणारा लेयर एक फ्रेम म्हणून वापरला जाईल, किंवा कॅनव्हासवरील ग्रिड (A grid on the canvas) निवडा म्हणजे ग्रिडचे फ्रेम्समध्ये तुकडे केले जातील. फ्रेम डिले मिलिसेकंदमध्ये स्पीड ठरवतो, आणि लूप फॉरेव्हर ॲनिमेशन रिपीट करतं. कीप ट्रान्सपरन्सी रिकामे पिक्सेल रिकामेच ठेवतं. जनरेट (Generate) वर क्लिक करा: .gif डाउनलोड होतं, आणि जेव्हा तो स्विच चालू असतो तेव्हा त्याच्या शेजारी स्प्राइट शीट PNG डाउनलोड होते.\n@@TOOL_GRID\nआधीच असलेल्या स्प्राइट शीटचे सिंगल फ्रेम्समध्ये तुकडे करतं आणि त्यांना .zip मध्ये पॅक करतं.\n@@HOW_GRID\nशीटमध्ये किती कॉलम्स आणि रोज वापरायचे ते सेट करा, फ्रेम्समध्ये गॅप असेल तर तो सेट करा, आणि शीटमध्ये गरजेपेक्षा जास्त फ्रेम्स असतील तर N फ्रेम्सनंतर थांबवा. प्रत्येक फ्रेम स्वतःची वेगळी PNG म्हणून सेव्ह होते, ज्याचं नाव frame-01.png, frame-02.png असं असतं.\n",
  "tools": {
   "pixel": {
    "desc": "फोटो किंवा ड्रॉइंगला खऱ्या पिक्सेल आर्टमध्ये बदलतं: एक फिक्स्ड ग्रिड, एक छोटी पॅलेट आणि ऑप्शनल डिथरिंग.",
    "how": "पिक्सेल ब्लॉक एका आर्ट पिक्सेलचा आकार ठरवतो, त्यामुळे 1024-पिक्सेल इमेजवर 8 सेट केल्यास 128-पिक्सेल-रुंद स्प्राइट मिळतो. कलर्स रिझल्टमध्ये किती इंक (रंग) वापरले जातील हे ठरवतं. डिथर द ग्रेडियंट्स क्लीन बँड्सच्या जागी ठिपक्यांची (stippled) डिझाईन आणतं, आणि डार्क आउटलाईन स्प्राइट कोणत्याही बॅकग्राउंडवर उठून दिसावा म्हणून बॉर्डर ॲड करतं. रिझल्ट एक नवीन डॉक्युमेंट म्हणून उघडतो."
   },
   "glow": {
    "desc": "आर्टवर्कच्या उजळ भागांभोवती एक सॉफ्ट निऑन ब्लूम ॲड करतं.",
    "how": "ब्राइटनेस थ्रेशोल्ड किती उजळ भाग ग्लो (चमक) करण्यासाठी पुरेसा आहे हे ठरवतं, ग्लो रेडियस प्रकाश किती दूर पसरतो हे ठरवतं, आणि स्ट्रेंथ तो किती स्ट्रॉंग आहे हे ठरवतं. एखादा रंग फोर्स करण्यासाठी टिंट द ग्लो चालू करा. पिक्सेल आर्टवर रेडियस लहान ठेवा जेणेकरून सिंगल पिक्सेल सिंगल पिक्सेलच राहतील."
   },
   "motion": {
    "desc": "तुमच्या लेयर्समधून किंवा ग्रिडमधून एक ॲनिमेटेड GIF आणि त्यासोबत मॅच होणारी स्प्राइट शीट बनवतं.",
    "how": "प्रत्येक दिसणारा लेयर (Each visible layer) निवडा म्हणजे प्रत्येक दिसणारा लेयर एक फ्रेम म्हणून वापरला जाईल, किंवा कॅनव्हासवरील ग्रिड (A grid on the canvas) निवडा म्हणजे ग्रिडचे फ्रेम्समध्ये तुकडे केले जातील. फ्रेम डिले मिलिसेकंदमध्ये स्पीड ठरवतो, आणि लूप फॉरेव्हर ॲनिमेशन रिपीट करतं. कीप ट्रान्सपरन्सी रिकामे पिक्सेल रिकामेच ठेवतं. जनरेट (Generate) वर क्लिक करा: .gif डाउनलोड होतं, आणि जेव्हा तो स्विच चालू असतो तेव्हा त्याच्या शेजारी स्प्राइट शीट PNG डाउनलोड होते."
   },
   "grid": {
    "desc": "आधीच असलेल्या स्प्राइट शीटचे सिंगल फ्रेम्समध्ये तुकडे करतं आणि त्यांना .zip मध्ये पॅक करतं.",
    "how": "शीटमध्ये किती कॉलम्स आणि रोज वापरायचे ते सेट करा, फ्रेम्समध्ये गॅप असेल तर तो सेट करा, आणि शीटमध्ये गरजेपेक्षा जास्त फ्रेम्स असतील तर N फ्रेम्सनंतर थांबवा. प्रत्येक फ्रेम स्वतःची वेगळी PNG म्हणून सेव्ह होते, ज्याचं नाव frame-01.png, frame-02.png असं असतं."
   }
  }
 },
 "gu": {
  "intro": "નિર્ભર એટલે આત્મનિર્ભર. આ PixbinduEditમાં ઇનબિલ્ટ ઑફલાઇન ટૂલબોક્સ છે: વીસ ટૂલ્સ જે બેકગ્રાઉન્ડ દૂર કરે છે, તેની પાછળ નવું બેકગ્રાઉન્ડ મૂકે છે, ફોટાની ક્વોલિટી વધારે છે, અપસ્કેલ કરે છે, PDF બનાવે છે, એપ આઇકન બનાવે છે, ફોટો ગ્રીડ ગોઠવે છે, જનરેટિવ આર્ટ દોરે છે, ફોટાને પિક્સેલ આર્ટમાં ફેરવે છે, નિયોન ગ્લો ઉમેરે છે, એનિમેટેડ GIF બનાવે છે અને બીજું ઘણું બધું. બધું જ તમારા પોતાના ડિવાઇસ પર આ પેજ દ્વારા કમ્પ્યુટ થાય છે. તેમાં કોઈ અપલોડ, એકાઉન્ટ, API કી, મોડલ ડાઉનલોડ કે ઇન્ટરનેટ કનેક્શનની જરૂર નથી.",
  "toolsH": "વીસ ટૂલ્સ",
  "sections": "@@TOOL_PIXEL\nફોટા કે ડ્રોઇંગને અસલ પિક્સેલ આર્ટમાં ફેરવે છે: એક ફિક્સ ગ્રીડ, એક નાની પેલેટ અને ઓપ્શનલ ડિથરિંગ.\n@@HOW_PIXEL\nપિક્સેલ બ્લોક એક આર્ટ પિક્સેલનું કદ સેટ કરે છે, તેથી 1024-પિક્સેલના ઇમેજ પર 8 સેટ કરવાથી 128-પિક્સેલ-પહોળું સ્પ્રાઈટ બને છે. કલર્સ સેટ કરે છે કે પરિણામમાં કેટલા રંગો વપરાશે. ડિથર ધ ગ્રેડિએન્ટ્સ ક્લીન બેન્ડ્સની જગ્યાએ ટપકાંવાળી પેટર્ન લાવે છે, અને ડાર્ક આઉટલાઇન બોર્ડર ઉમેરે છે જેથી સ્પ્રાઈટ કોઈપણ બેકગ્રાઉન્ડ પર સ્પષ્ટ દેખાય. પરિણામ નવા ડોક્યુમેન્ટ તરીકે ખુલે છે.\n@@TOOL_GLOW\nઆર્ટવર્કના તેજસ્વી ભાગોની આસપાસ સોફ્ટ નિયોન બ્લૂમ ઉમેરે છે.\n@@HOW_GLOW\nબ્રાઇટનેસ થ્રેશોલ્ડ નક્કી કરે છે કે ગ્લો થવા માટે કેટલો ભાગ પૂરતો તેજસ્વી છે, ગ્લો રેડિયસ નક્કી કરે છે કે પ્રકાશ કેટલો ફેલાશે, અને સ્ટ્રેન્થ નક્કી કરે છે કે તે કેટલો પાવરફુલ છે. કલર ફોર્સ કરવા માટે ટિન્ટ ધ ગ્લો ચાલુ કરો. પિક્સેલ આર્ટ પર રેડિયસ નાનું રાખો જેથી સિંગલ પિક્સેલ્સ સિંગલ પિક્સેલ્સ જ રહે.\n@@TOOL_MOTION\nતમારા લેયર્સ અથવા ગ્રીડમાંથી એનિમેટેડ GIF અને મેચિંગ સ્પ્રાઈટ શીટ બનાવે છે.\n@@HOW_MOTION\nદરેક દેખાતા લેયરનો ઉપયોગ એક ફ્રેમ તરીકે કરવા માટે Choose Each visible layer પસંદ કરો, અથવા ગ્રીડને ફ્રેમ્સમાં કાપવા માટે A grid on the canvas પસંદ કરો. ફ્રેમ ડીલે મિલીસેકન્ડ્સમાં સ્પીડ સેટ કરે છે, અને લૂપ ફોરેવર એનિમેશન રિપીટ કરે છે. કીપ ટ્રાન્સપરન્સી ખાલી પિક્સેલ્સને ખાલી રાખે છે. Generate દબાવો: .gif ડાઉનલોડ થાય છે, અને જ્યારે તે સ્વીચ ચાલુ હોય ત્યારે તેની બાજુમાં સ્પ્રાઈટ શીટ PNG પણ મળે છે.\n@@TOOL_GRID\nહાલની સ્પ્રાઈટ શીટને સિંગલ ફ્રેમ્સમાં કાપે છે અને તેમને .zip માં પેક કરે છે.\n@@HOW_GRID\nશીટ કેટલા કૉલમ અને રો (Rows) વાપરે છે તે સેટ કરો, જો ફ્રેમ્સ વચ્ચે ગેપ હોય તો તે સેટ કરો, અને જો શીટમાં જરૂર કરતાં વધારે ફ્રેમ્સ હોય તો N ફ્રેમ્સ પછી રોકી દો. દરેક ફ્રેમ તેના પોતાના નામથી PNG તરીકે લખાય છે, જેમ કે frame-01.png, frame-02.png વગેરે.\n",
  "tools": {
   "pixel": {
    "desc": "ફોટા કે ડ્રોઇંગને અસલ પિક્સેલ આર્ટમાં ફેરવે છે: એક ફિક્સ ગ્રીડ, એક નાની પેલેટ અને ઓપ્શનલ ડિથરિંગ.",
    "how": "પિક્સેલ બ્લોક એક આર્ટ પિક્સેલનું કદ સેટ કરે છે, તેથી 1024-પિક્સેલના ઇમેજ પર 8 સેટ કરવાથી 128-પિક્સેલ-પહોળું સ્પ્રાઈટ બને છે. કલર્સ સેટ કરે છે કે પરિણામમાં કેટલા રંગો વપરાશે. ડિથર ધ ગ્રેડિએન્ટ્સ ક્લીન બેન્ડ્સની જગ્યાએ ટપકાંવાળી પેટર્ન લાવે છે, અને ડાર્ક આઉટલાઇન બોર્ડર ઉમેરે છે જેથી સ્પ્રાઈટ કોઈપણ બેકગ્રાઉન્ડ પર સ્પષ્ટ દેખાય. પરિણામ નવા ડોક્યુમેન્ટ તરીકે ખુલે છે."
   },
   "glow": {
    "desc": "આર્ટવર્કના તેજસ્વી ભાગોની આસપાસ સોફ્ટ નિયોન બ્લૂમ ઉમેરે છે.",
    "how": "બ્રાઇટનેસ થ્રેશોલ્ડ નક્કી કરે છે કે ગ્લો થવા માટે કેટલો ભાગ પૂરતો તેજસ્વી છે, ગ્લો રેડિયસ નક્કી કરે છે કે પ્રકાશ કેટલો ફેલાશે, અને સ્ટ્રેન્થ નક્કી કરે છે કે તે કેટલો પાવરફુલ છે. કલર ફોર્સ કરવા માટે ટિન્ટ ધ ગ્લો ચાલુ કરો. પિક્સેલ આર્ટ પર રેડિયસ નાનું રાખો જેથી સિંગલ પિક્સેલ્સ સિંગલ પિક્સેલ્સ જ રહે."
   },
   "motion": {
    "desc": "તમારા લેયર્સ અથવા ગ્રીડમાંથી એનિમેટેડ GIF અને મેચિંગ સ્પ્રાઈટ શીટ બનાવે છે.",
    "how": "દરેક દેખાતા લેયરનો ઉપયોગ એક ફ્રેમ તરીકે કરવા માટે Choose Each visible layer પસંદ કરો, અથવા ગ્રીડને ફ્રેમ્સમાં કાપવા માટે A grid on the canvas પસંદ કરો. ફ્રેમ ડીલે મિલીસેકન્ડ્સમાં સ્પીડ સેટ કરે છે, અને લૂપ ફોરેવર એનિમેશન રિપીટ કરે છે. કીપ ટ્રાન્સપરન્સી ખાલી પિક્સેલ્સને ખાલી રાખે છે. Generate દબાવો: .gif ડાઉનલોડ થાય છે, અને જ્યારે તે સ્વીચ ચાલુ હોય ત્યારે તેની બાજુમાં સ્પ્રાઈટ શીટ PNG પણ મળે છે."
   },
   "grid": {
    "desc": "હાલની સ્પ્રાઈટ શીટને સિંગલ ફ્રેમ્સમાં કાપે છે અને તેમને .zip માં પેક કરે છે.",
    "how": "શીટ કેટલા કૉલમ અને રો (Rows) વાપરે છે તે સેટ કરો, જો ફ્રેમ્સ વચ્ચે ગેપ હોય તો તે સેટ કરો, અને જો શીટમાં જરૂર કરતાં વધારે ફ્રેમ્સ હોય તો N ફ્રેમ્સ પછી રોકી દો. દરેક ફ્રેમ તેના પોતાના નામથી PNG તરીકે લખાય છે, જેમ કે frame-01.png, frame-02.png વગેરે."
   }
  }
 },
 "kn": {
  "intro": "ನಿರ್ಭರ್ ಎಂದರೆ ಸ್ವಾವಲಂಬಿ. ಇದು ಪಿಕ್ಸ್‍ಬಿಂದು (PixbinduEdit) ನಲ್ಲಿರುವ ಆಫ್‌ಲೈನ್ ಟೂಲ್‌ಬಾಕ್ಸ್: ಹಿನ್ನೆಲೆಯನ್ನು ತೆಗೆದುಹಾಕಲು, ಅದರ ಹಿಂದೆ ಹೊಸದನ್ನು ಸೇರಿಸಲು, ಫೋಟೋ ಗುಣಮಟ್ಟವನ್ನು ಹೆಚ್ಚಿಸಲು, ಅಪ್‌ಸ್ಕೇಲ್ ಮಾಡಲು, PDF ಮಾಡಲು, ಆ್ಯಪ್ ಐಕಾನ್ ಮಾಡಲು, ಫೋಟೋ ಗ್ರಿಡ್ ರಚಿಸಲು, ಜನರೇಟಿವ್ ಆರ್ಟ್ ಡ್ರಾ ಮಾಡಲು, ಫೋಟೋವನ್ನು ಪಿಕ್ಸೆಲ್ ಆರ್ಟ್ ಆಗಿ ಪರಿವರ್ತಿಸಲು, ನಿಯಾನ್ ಗ್ಲೋ ಸೇರಿಸಲು, ಅನಿಮೇಟೆಡ್ GIF ರಚಿಸಲು ಮತ್ತು ಇನ್ನೂ ಹಲವು ಕೆಲಸಗಳನ್ನು ಮಾಡಲು ಇಪ್ಪತ್ತು ಟೂಲ್‌ಗಳಿವೆ. ಎಲ್ಲವನ್ನೂ ನಿಮ್ಮ ಸ್ವಂತ ಸಾಧನದಲ್ಲಿ ಈ ಪುಟವು ಲೆಕ್ಕಾಚಾರ ಮಾಡುತ್ತದೆ. ಇದರಲ್ಲಿ ಯಾವುದೇ ಅಪ್‌ಲೋಡ್, ಖಾತೆ, API key, ಮಾಡೆಲ್ ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಇರುವುದಿಲ್ಲ.",
  "toolsH": "ಇಪ್ಪತ್ತು ಟೂಲ್‌ಗಳು",
  "sections": "@@TOOL_PIXEL\nಫೋಟೋ ಅಥವಾ ರೇಖಾಚಿತ್ರವನ್ನು ನೈಜ ಪಿಕ್ಸೆಲ್ ಆರ್ಟ್ ಆಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ: ಒಂದು ನಿರ್ದಿಷ್ಟ ಗ್ರಿಡ್, ಸಣ್ಣ ಪ್ಯಾಲೆಟ್ ಮತ್ತು ಐಚ್ಛಿಕ ಡಿಥರಿಂಗ್ (dithering).\n@@HOW_PIXEL\nಪಿಕ್ಸೆಲ್ ಬ್ಲಾಕ್ ಒಂದು ಆರ್ಟ್ ಪಿಕ್ಸೆಲ್‌ನ ಗಾತ್ರವನ್ನು ಹೊಂದಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ 1024-ಪಿಕ್ಸೆಲ್ ಚಿತ್ರದ ಮೇಲೆ 8 ಪಿಕ್ಸೆಲ್‌ಗಳನ್ನು ಬಳಸಿದರೆ 128-ಪಿಕ್ಸೆಲ್-ಅಗಲದ ಸ್ಪ್ರೈಟ್ (sprite) ಸಿಗುತ್ತದೆ. ಕಲರ್ಸ್ (Colours) ಫಲಿತಾಂಶವು ಎಷ್ಟು ಇಂಕ್‌ಗಳನ್ನು ಬಳಸಬಹುದು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ. ಡಿಥರ್ ದಿ ಗ್ರೇಡಿಯಂಟ್ಸ್ (Dither the gradients) ಕ್ಲೀನ್ ಬ್ಯಾಂಡ್‌ಗಳನ್ನು ಚುಕ್ಕೆಗಳ ವಿನ್ಯಾಸಕ್ಕೆ ಬದಲಾಯಿಸುತ್ತದೆ, ಮತ್ತು ಡಾರ್ಕ್ ಔಟ್‌ಲೈನ್ (Dark outline) ಸ್ಪ್ರೈಟ್ ಯಾವುದೇ ಹಿನ್ನೆಲೆಯ ಮೇಲೆ ಎದ್ದು ಕಾಣುವಂತೆ ಮಾಡಲು ಬಾರ್ಡರ್ ಅನ್ನು ಸೇರಿಸುತ್ತದೆ. ಫಲಿತಾಂಶವು ಹೊಸ ಡಾಕ್ಯುಮೆಂಟ್ ಆಗಿ ತೆರೆಯುತ್ತದೆ.\n@@TOOL_GLOW\nಕಲಾಕೃತಿಯ ಪ್ರಕಾಶಮಾನವಾದ ಭಾಗಗಳ ಸುತ್ತ ಮೃದುವಾದ ನಿಯಾನ್ ಬ್ಲೂಮ್ ಅನ್ನು ಸೇರಿಸುತ್ತದೆ.\n@@HOW_GLOW\nಬ್ರೈಟ್‌ನೆಸ್ ಥ್ರೆಶೋಲ್ಡ್ (Brightness threshold) ಹೊಳೆಯಲು ಎಷ್ಟು ಪ್ರಕಾಶಮಾನವಾಗಿರಬೇಕು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ, ಗ್ಲೋ ರೇಡಿಯಸ್ (Glow radius) ಬೆಳಕು ಎಷ್ಟು ದೂರ ಹರಡುತ್ತದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ ಮತ್ತು ಸ್ಟ್ರೆಂತ್ (Strength) ಅದು ಎಷ್ಟು ಪ್ರಬಲವಾಗಿದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ. ಬಣ್ಣವನ್ನು ಬಲವಂತವಾಗಿ ಸೇರಿಸಲು ಟಿಂಟ್ ದಿ ಗ್ಲೋ (Tint the glow) ಅನ್ನು ಆನ್ ಮಾಡಿ. ಪಿಕ್ಸೆಲ್ ಆರ್ಟ್‌ನಲ್ಲಿ ರೇಡಿಯಸ್ ಅನ್ನು ಚಿಕ್ಕದಾಗಿಡಿ, ಇದರಿಂದ ಒಂದೇ ಪಿಕ್ಸೆಲ್‌ಗಳು ಒಂದೇ ಪಿಕ್ಸೆಲ್‌ಗಳಾಗಿಯೇ ಉಳಿಯುತ್ತವೆ.\n@@TOOL_MOTION\nನಿಮ್ಮ ಲೇಯರ್‌ಗಳಿಂದ ಅಥವಾ ಗ್ರಿಡ್‌ನಿಂದ ಅನಿಮೇಟೆಡ್ GIF ಮತ್ತು ಅದಕ್ಕೆ ಹೊಂದುವ ಸ್ಪ್ರೈಟ್ ಶೀಟ್ ಅನ್ನು ರಚಿಸುತ್ತದೆ.\n@@HOW_MOTION\nಪ್ರತಿಯೊಂದು ಗೋಚರಿಸುವ ಲೇಯರ್ ಅನ್ನು ಒಂದು ಫ್ರೇಮ್ ಆಗಿ ಬಳಸಲು ಈಚ್ ವಿಸಿಬಲ್ ಲೇಯರ್ (Each visible layer) ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಗ್ರಿಡ್ ಅನ್ನು ಫ್ರೇಮ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಲು ಕ್ಯಾನ್ವಾಸ್ ಮೇಲಿನ ಎ ಗ್ರಿಡ್ (A grid on the canvas) ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಫ್ರೇಮ್ ಡಿಲೇ (Frame delay) ಮಿಲಿಸೆಕೆಂಡ್‌ಗಳಲ್ಲಿ ವೇಗವನ್ನು ಹೊಂದಿಸುತ್ತದೆ, ಮತ್ತು ಲೂಪ್ ಫಾರೆವರ್ (Loop forever) ಅನಿಮೇಶನ್ ಅನ್ನು ಪುನರಾವರ್ತಿಸುತ್ತದೆ. ಕೀಪ್ ಟ್ರಾನ್ಸ್‌ಪರೆನ್ಸಿ (Keep transparency) ಖಾಲಿ ಪಿಕ್ಸೆಲ್‌ಗಳನ್ನು ಖಾಲಿಯಾಗಿಡುತ್ತದೆ. ಜನರೇಟ್ (Generate) ಒತ್ತಿ: .gif ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತದೆ, ಆ ಸ್ವಿಚ್ ಆನ್ ಇದ್ದಾಗ ಅದರ ಪಕ್ಕದಲ್ಲಿ ಸ್ಪ್ರೈಟ್ ಶೀಟ್ PNG ಇರುತ್ತದೆ.\n@@TOOL_GRID\nಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಸ್ಪ್ರೈಟ್ ಶೀಟ್ ಅನ್ನು ಪ್ರತ್ಯೇಕ ಫ್ರೇಮ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಿ ಅವುಗಳನ್ನು .zip ನಲ್ಲಿ ಪ್ಯಾಕ್ ಮಾಡುತ್ತದೆ.\n@@HOW_GRID\nಶೀಟ್ ಬಳಸುವ ಕಾಲಮ್‌ಗಳು ಮತ್ತು ಸಾಲುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಹೊಂದಿಸಿ, ಫ್ರೇಮ್‌ಗಳ ನಡುವೆ ಅಂತರವಿದ್ದರೆ ಅದನ್ನು ಹೊಂದಿಸಿ, ಮತ್ತು ಶೀಟ್‌ನಲ್ಲಿ ನಿಮಗೆ ಬೇಕಾದುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಫ್ರೇಮ್‌ಗಳಿದ್ದರೆ N ಫ್ರೇಮ್‌ಗಳ ನಂತರ ನಿಲ್ಲಿಸಿ. ಪ್ರತಿಯೊಂದು ಫ್ರೇಮ್ ಅನ್ನು ಅದರದೇ ಆದ PNG ಆಗಿ ಬರೆಯಲಾಗುತ್ತದೆ, ಉದಾಹರಣೆಗೆ frame-01.png, frame-02.png, ಇತ್ಯಾದಿ.\n",
  "tools": {
   "pixel": {
    "desc": "ಫೋಟೋ ಅಥವಾ ರೇಖಾಚಿತ್ರವನ್ನು ನೈಜ ಪಿಕ್ಸೆಲ್ ಆರ್ಟ್ ಆಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ: ಒಂದು ನಿರ್ದಿಷ್ಟ ಗ್ರಿಡ್, ಸಣ್ಣ ಪ್ಯಾಲೆಟ್ ಮತ್ತು ಐಚ್ಛಿಕ ಡಿಥರಿಂಗ್ (dithering).",
    "how": "ಪಿಕ್ಸೆಲ್ ಬ್ಲಾಕ್ ಒಂದು ಆರ್ಟ್ ಪಿಕ್ಸೆಲ್‌ನ ಗಾತ್ರವನ್ನು ಹೊಂದಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ 1024-ಪಿಕ್ಸೆಲ್ ಚಿತ್ರದ ಮೇಲೆ 8 ಪಿಕ್ಸೆಲ್‌ಗಳನ್ನು ಬಳಸಿದರೆ 128-ಪಿಕ್ಸೆಲ್-ಅಗಲದ ಸ್ಪ್ರೈಟ್ (sprite) ಸಿಗುತ್ತದೆ. ಕಲರ್ಸ್ (Colours) ಫಲಿತಾಂಶವು ಎಷ್ಟು ಇಂಕ್‌ಗಳನ್ನು ಬಳಸಬಹುದು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ. ಡಿಥರ್ ದಿ ಗ್ರೇಡಿಯಂಟ್ಸ್ (Dither the gradients) ಕ್ಲೀನ್ ಬ್ಯಾಂಡ್‌ಗಳನ್ನು ಚುಕ್ಕೆಗಳ ವಿನ್ಯಾಸಕ್ಕೆ ಬದಲಾಯಿಸುತ್ತದೆ, ಮತ್ತು ಡಾರ್ಕ್ ಔಟ್‌ಲೈನ್ (Dark outline) ಸ್ಪ್ರೈಟ್ ಯಾವುದೇ ಹಿನ್ನೆಲೆಯ ಮೇಲೆ ಎದ್ದು ಕಾಣುವಂತೆ ಮಾಡಲು ಬಾರ್ಡರ್ ಅನ್ನು ಸೇರಿಸುತ್ತದೆ. ಫಲಿತಾಂಶವು ಹೊಸ ಡಾಕ್ಯುಮೆಂಟ್ ಆಗಿ ತೆರೆಯುತ್ತದೆ."
   },
   "glow": {
    "desc": "ಕಲಾಕೃತಿಯ ಪ್ರಕಾಶಮಾನವಾದ ಭಾಗಗಳ ಸುತ್ತ ಮೃದುವಾದ ನಿಯಾನ್ ಬ್ಲೂಮ್ ಅನ್ನು ಸೇರಿಸುತ್ತದೆ.",
    "how": "ಬ್ರೈಟ್‌ನೆಸ್ ಥ್ರೆಶೋಲ್ಡ್ (Brightness threshold) ಹೊಳೆಯಲು ಎಷ್ಟು ಪ್ರಕಾಶಮಾನವಾಗಿರಬೇಕು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ, ಗ್ಲೋ ರೇಡಿಯಸ್ (Glow radius) ಬೆಳಕು ಎಷ್ಟು ದೂರ ಹರಡುತ್ತದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ ಮತ್ತು ಸ್ಟ್ರೆಂತ್ (Strength) ಅದು ಎಷ್ಟು ಪ್ರಬಲವಾಗಿದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ. ಬಣ್ಣವನ್ನು ಬಲವಂತವಾಗಿ ಸೇರಿಸಲು ಟಿಂಟ್ ದಿ ಗ್ಲೋ (Tint the glow) ಅನ್ನು ಆನ್ ಮಾಡಿ. ಪಿಕ್ಸೆಲ್ ಆರ್ಟ್‌ನಲ್ಲಿ ರೇಡಿಯಸ್ ಅನ್ನು ಚಿಕ್ಕದಾಗಿಡಿ, ಇದರಿಂದ ಒಂದೇ ಪಿಕ್ಸೆಲ್‌ಗಳು ಒಂದೇ ಪಿಕ್ಸೆಲ್‌ಗಳಾಗಿಯೇ ಉಳಿಯುತ್ತವೆ."
   },
   "motion": {
    "desc": "ನಿಮ್ಮ ಲೇಯರ್‌ಗಳಿಂದ ಅಥವಾ ಗ್ರಿಡ್‌ನಿಂದ ಅನಿಮೇಟೆಡ್ GIF ಮತ್ತು ಅದಕ್ಕೆ ಹೊಂದುವ ಸ್ಪ್ರೈಟ್ ಶೀಟ್ ಅನ್ನು ರಚಿಸುತ್ತದೆ.",
    "how": "ಪ್ರತಿಯೊಂದು ಗೋಚರಿಸುವ ಲೇಯರ್ ಅನ್ನು ಒಂದು ಫ್ರೇಮ್ ಆಗಿ ಬಳಸಲು ಈಚ್ ವಿಸಿಬಲ್ ಲೇಯರ್ (Each visible layer) ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಗ್ರಿಡ್ ಅನ್ನು ಫ್ರೇಮ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಲು ಕ್ಯಾನ್ವಾಸ್ ಮೇಲಿನ ಎ ಗ್ರಿಡ್ (A grid on the canvas) ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಫ್ರೇಮ್ ಡಿಲೇ (Frame delay) ಮಿಲಿಸೆಕೆಂಡ್‌ಗಳಲ್ಲಿ ವೇಗವನ್ನು ಹೊಂದಿಸುತ್ತದೆ, ಮತ್ತು ಲೂಪ್ ಫಾರೆವರ್ (Loop forever) ಅನಿಮೇಶನ್ ಅನ್ನು ಪುನರಾವರ್ತಿಸುತ್ತದೆ. ಕೀಪ್ ಟ್ರಾನ್ಸ್‌ಪರೆನ್ಸಿ (Keep transparency) ಖಾಲಿ ಪಿಕ್ಸೆಲ್‌ಗಳನ್ನು ಖಾಲಿಯಾಗಿಡುತ್ತದೆ. ಜನರೇಟ್ (Generate) ಒತ್ತಿ: .gif ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತದೆ, ಆ ಸ್ವಿಚ್ ಆನ್ ಇದ್ದಾಗ ಅದರ ಪಕ್ಕದಲ್ಲಿ ಸ್ಪ್ರೈಟ್ ಶೀಟ್ PNG ಇರುತ್ತದೆ."
   },
   "grid": {
    "desc": "ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಸ್ಪ್ರೈಟ್ ಶೀಟ್ ಅನ್ನು ಪ್ರತ್ಯೇಕ ಫ್ರೇಮ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಿ ಅವುಗಳನ್ನು .zip ನಲ್ಲಿ ಪ್ಯಾಕ್ ಮಾಡುತ್ತದೆ.",
    "how": "ಶೀಟ್ ಬಳಸುವ ಕಾಲಮ್‌ಗಳು ಮತ್ತು ಸಾಲುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಹೊಂದಿಸಿ, ಫ್ರೇಮ್‌ಗಳ ನಡುವೆ ಅಂತರವಿದ್ದರೆ ಅದನ್ನು ಹೊಂದಿಸಿ, ಮತ್ತು ಶೀಟ್‌ನಲ್ಲಿ ನಿಮಗೆ ಬೇಕಾದುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಫ್ರೇಮ್‌ಗಳಿದ್ದರೆ N ಫ್ರೇಮ್‌ಗಳ ನಂತರ ನಿಲ್ಲಿಸಿ. ಪ್ರತಿಯೊಂದು ಫ್ರೇಮ್ ಅನ್ನು ಅದರದೇ ಆದ PNG ಆಗಿ ಬರೆಯಲಾಗುತ್ತದೆ, ಉದಾಹರಣೆಗೆ frame-01.png, frame-02.png, ಇತ್ಯಾದಿ."
   }
  }
 },
 "ml": {
  "intro": "നിർഭർ (Nirbhar) എന്നാൽ സ്വയംപര്യാപ്തത എന്നാണ് അർത്ഥമാക്കുന്നത്. PixbinduEdit-ൽ ഉൾപ്പെടുത്തിയിട്ടുള്ള ഒരു ഓഫ്‌ലൈൻ ടൂൾബോക്സാണിത്: ബാക്ക്ഗ്രൗണ്ട് മാറ്റാനും, പുതിയൊരെണ്ണം ചേർക്കാനും, ഫോട്ടോയുടെ ക്വാളിറ്റി കൂട്ടാനും, അപ്‌സ്കെയിൽ ചെയ്യാനും, PDF ഉണ്ടാക്കാനും, ആപ്പ് ഐക്കൺ നിർമ്മിക്കാനും, ഫോട്ടോ ഗ്രിഡ് ലേഔട്ട് ചെയ്യാനും, ജനറേറ്റീവ് ആർട്ട് വരയ്ക്കാനും, ഫോട്ടോയെ പിക്സൽ ആർട്ടാക്കി മാറ്റാനും, നിയോൺ ഗ്ലോ നൽകാനും, ആനിമേറ്റഡ് GIF നിർമ്മിക്കാനും തുടങ്ങി ഇരുപത് ടൂളുകൾ ഇതിലുണ്ട്. നിങ്ങളുടെ സ്വന്തം ഡിവൈസിലെ ഈ പേജ് വഴിയാണ് എല്ലാം പ്രവർത്തിക്കുന്നത്. ഇതിൽ അപ്‌ലോഡ് ചെയ്യാനോ, അക്കൗണ്ട് ഉണ്ടാക്കാനോ, API കീ ഉപയോഗിക്കാനോ, മോഡൽ ഡൗൺലോഡ് ചെയ്യാനോ, ഇന്റർനെറ്റ് കണക്ഷൻ ഉപയോഗിക്കാനോ ആവശ്യമില്ല.",
  "toolsH": "ഇരുപത് ടൂളുകൾ",
  "sections": "@@TOOL_PIXEL\nഒരു ഫോട്ടോയോ ഡ്രോയിംഗോ യഥാർത്ഥ പിക്സൽ ആർട്ടാക്കി മാറ്റുന്നു: ഫിക്സഡ് ഗ്രിഡ്, ചെറിയ പാലറ്റ്, കൂടാതെ ഓപ്ഷണൽ ഡിഥറിംഗ് എന്നിവ ഇതിലുണ്ട്.\n@@HOW_PIXEL\nപിക്സൽ ബ്ലോക്ക് ഒരു ആർട്ട് പിക്സലിന്റെ വലുപ്പം നിശ്ചയിക്കുന്നു, അതിനാൽ 1024-പിക്സൽ ഇമേജിൽ 8 എണ്ണം നൽകിയാൽ 128-പിക്സൽ വീതിയുള്ള സ്പ്രൈറ്റ് ലഭിക്കും. റിസൾട്ടിൽ എത്ര നിറങ്ങൾ ഉപയോഗിക്കണമെന്ന് കളേഴ്സ് തീരുമാനിക്കുന്നു. ഡിതർ ദ ഗ്രേഡിയന്റ്സ് ക്ലീൻ ബാൻഡുകൾക്ക് പകരം സ്റ്റിപ്പിൾഡ് പാറ്റേൺ നൽകുന്നു, കൂടാതെ ഡാർക്ക് ഔട്ട്‌ലൈൻ സ്പ്രൈറ്റിനെ ഏത് ബാക്ക്ഗ്രൗണ്ടിലും വ്യക്തമായി കാണിക്കാൻ ഒരു ബോർഡർ ചേർക്കുന്നു. റിസൾട്ട് ഒരു പുതിയ ഡോക്യുമെന്റായി തുറക്കപ്പെടും.\n@@TOOL_GLOW\nആർട്ട്‌വർക്കിന്റെ തിളക്കമുള്ള ഭാഗങ്ങൾക്ക് ചുറ്റും മൃദുവായ നിയോൺ ബ്ലൂം ചേർക്കുന്നു.\n@@HOW_GLOW\nബ്രൈറ്റ്നസ് ത്രെഷോൾഡ് എത്രത്തോളം തിളക്കമുള്ളതാണ് ഗ്ലോ ആയി കണക്കാക്കേണ്ടതെന്ന് തീരുമാനിക്കുന്നു, ഗ്ലോ റേഡിയസ് വെളിച്ചം എത്രത്തോളം വ്യാപിക്കുന്നു എന്ന് തീരുമാനിക്കുന്നു, സ്ട്രെങ്ത് അത് എത്രത്തോളം ശക്തമാണെന്ന് തീരുമാനിക്കുന്നു. ഒരു നിറം നിർബന്ധമാക്കാൻ ടിന്റ് ദ ഗ്ലോ ഓൺ ചെയ്യുക. പിക്സൽ ആർട്ടിൽ റേഡിയസ് ചെറുതായി നിലനിർത്തുക, അപ്പോൾ സിംഗിൾ പിക്സലുകൾ സിംഗിൾ പിക്സലുകളായി തന്നെ നിൽക്കും.\n@@TOOL_MOTION\nനിങ്ങളുടെ ലെയറുകളിൽ നിന്നോ ഗ്രിഡിൽ നിന്നോ ആനിമേറ്റഡ് GIF-ഉം അതിനനുസരിച്ചുള്ള സ്പ്രൈറ്റ് ഷീറ്റും നിർമ്മിക്കുന്നു.\n@@HOW_MOTION\nഓരോ വിസിബിൾ ലെയറും (visible layer) തിരഞ്ഞെടുത്ത് എല്ലാ വിസിബിൾ ലെയറുകളും ഓരോ ഫ്രെയിമായി ഉപയോഗിക്കുക, അല്ലെങ്കിൽ ക്യാൻവാസിലെ ഒരു ഗ്രിഡ് തിരഞ്ഞെടുത്ത് ഗ്രിഡിനെ ഫ്രെയിമുകളായി മുറിക്കുക. ഫ്രെയിം ഡിലേ മില്ലിസെക്കൻഡിൽ വേഗത നിശ്ചയിക്കുന്നു, കൂടാതെ ലൂപ്പ് ഫോറെവർ ആനിമേഷൻ ആവർത്തിക്കുന്നു. കീപ്പ് ട്രാൻസ്പരൻസി (Keep transparency) എംപ്റ്റി പിക്സലുകളെ എംപ്റ്റിയായി തന്നെ നിലനിർത്തുന്നു. ജനറേറ്റ് അമർത്തുക: .gif ഡൗൺലോഡ് ചെയ്യപ്പെടും, ആ സ്വിച്ച് ഓൺ ആണെങ്കിൽ അതിനൊപ്പം ഒരു സ്പ്രൈറ്റ് ഷീറ്റ് PNG-യും ലഭിക്കും.\n@@TOOL_GRID\nനിലവിലുള്ള ഒരു സ്പ്രൈറ്റ് ഷീറ്റിനെ സിംഗിൾ ഫ്രെയിമുകളായി മുറിക്കുകയും അവയെ ഒരു .zip ഫയലായി പായ്ക്ക് ചെയ്യുകയും ചെയ്യുന്നു.\n@@HOW_GRID\nഷീറ്റ് ഉപയോഗിക്കുന്ന കോളങ്ങളുടെയും റോകളുടെയും എണ്ണം, ഫ്രെയിമുകൾക്കിടയിലുള്ള ഗ്യാപ്പ് (ഉണ്ടെങ്കിൽ), ഷീറ്റിൽ ആവശ്യമുള്ളതിനേക്കാൾ കൂടുതലുണ്ടെങ്കിൽ N ഫ്രെയിമുകൾക്ക് ശേഷം നിർത്തുക എന്നിവ സെറ്റ് ചെയ്യുക. ഓരോ ഫ്രെയിമും ഫ്രെയിം-01.png, ഫ്രെയിം-02.png എന്നിങ്ങനെ പേരിട്ടിരിക്കുന്ന സ്വന്തം PNG ആയി സേവ് ചെയ്യപ്പെടുന്നു.\n",
  "tools": {
   "pixel": {
    "desc": "ഒരു ഫോട്ടോയോ ഡ്രോയിംഗോ യഥാർത്ഥ പിക്സൽ ആർട്ടാക്കി മാറ്റുന്നു: ഫിക്സഡ് ഗ്രിഡ്, ചെറിയ പാലറ്റ്, കൂടാതെ ഓപ്ഷണൽ ഡിഥറിംഗ് എന്നിവ ഇതിലുണ്ട്.",
    "how": "പിക്സൽ ബ്ലോക്ക് ഒരു ആർട്ട് പിക്സലിന്റെ വലുപ്പം നിശ്ചയിക്കുന്നു, അതിനാൽ 1024-പിക്സൽ ഇമേജിൽ 8 എണ്ണം നൽകിയാൽ 128-പിക്സൽ വീതിയുള്ള സ്പ്രൈറ്റ് ലഭിക്കും. റിസൾട്ടിൽ എത്ര നിറങ്ങൾ ഉപയോഗിക്കണമെന്ന് കളേഴ്സ് തീരുമാനിക്കുന്നു. ഡിതർ ദ ഗ്രേഡിയന്റ്സ് ക്ലീൻ ബാൻഡുകൾക്ക് പകരം സ്റ്റിപ്പിൾഡ് പാറ്റേൺ നൽകുന്നു, കൂടാതെ ഡാർക്ക് ഔട്ട്‌ലൈൻ സ്പ്രൈറ്റിനെ ഏത് ബാക്ക്ഗ്രൗണ്ടിലും വ്യക്തമായി കാണിക്കാൻ ഒരു ബോർഡർ ചേർക്കുന്നു. റിസൾട്ട് ഒരു പുതിയ ഡോക്യുമെന്റായി തുറക്കപ്പെടും."
   },
   "glow": {
    "desc": "ആർട്ട്‌വർക്കിന്റെ തിളക്കമുള്ള ഭാഗങ്ങൾക്ക് ചുറ്റും മൃദുവായ നിയോൺ ബ്ലൂം ചേർക്കുന്നു.",
    "how": "ബ്രൈറ്റ്നസ് ത്രെഷോൾഡ് എത്രത്തോളം തിളക്കമുള്ളതാണ് ഗ്ലോ ആയി കണക്കാക്കേണ്ടതെന്ന് തീരുമാനിക്കുന്നു, ഗ്ലോ റേഡിയസ് വെളിച്ചം എത്രത്തോളം വ്യാപിക്കുന്നു എന്ന് തീരുമാനിക്കുന്നു, സ്ട്രെങ്ത് അത് എത്രത്തോളം ശക്തമാണെന്ന് തീരുമാനിക്കുന്നു. ഒരു നിറം നിർബന്ധമാക്കാൻ ടിന്റ് ദ ഗ്ലോ ഓൺ ചെയ്യുക. പിക്സൽ ആർട്ടിൽ റേഡിയസ് ചെറുതായി നിലനിർത്തുക, അപ്പോൾ സിംഗിൾ പിക്സലുകൾ സിംഗിൾ പിക്സലുകളായി തന്നെ നിൽക്കും."
   },
   "motion": {
    "desc": "നിങ്ങളുടെ ലെയറുകളിൽ നിന്നോ ഗ്രിഡിൽ നിന്നോ ആനിമേറ്റഡ് GIF-ഉം അതിനനുസരിച്ചുള്ള സ്പ്രൈറ്റ് ഷീറ്റും നിർമ്മിക്കുന്നു.",
    "how": "ഓരോ വിസിബിൾ ലെയറും (visible layer) തിരഞ്ഞെടുത്ത് എല്ലാ വിസിബിൾ ലെയറുകളും ഓരോ ഫ്രെയിമായി ഉപയോഗിക്കുക, അല്ലെങ്കിൽ ക്യാൻവാസിലെ ഒരു ഗ്രിഡ് തിരഞ്ഞെടുത്ത് ഗ്രിഡിനെ ഫ്രെയിമുകളായി മുറിക്കുക. ഫ്രെയിം ഡിലേ മില്ലിസെക്കൻഡിൽ വേഗത നിശ്ചയിക്കുന്നു, കൂടാതെ ലൂപ്പ് ഫോറെവർ ആനിമേഷൻ ആവർത്തിക്കുന്നു. കീപ്പ് ട്രാൻസ്പരൻസി (Keep transparency) എംപ്റ്റി പിക്സലുകളെ എംപ്റ്റിയായി തന്നെ നിലനിർത്തുന്നു. ജനറേറ്റ് അമർത്തുക: .gif ഡൗൺലോഡ് ചെയ്യപ്പെടും, ആ സ്വിച്ച് ഓൺ ആണെങ്കിൽ അതിനൊപ്പം ഒരു സ്പ്രൈറ്റ് ഷീറ്റ് PNG-യും ലഭിക്കും."
   },
   "grid": {
    "desc": "നിലവിലുള്ള ഒരു സ്പ്രൈറ്റ് ഷീറ്റിനെ സിംഗിൾ ഫ്രെയിമുകളായി മുറിക്കുകയും അവയെ ഒരു .zip ഫയലായി പായ്ക്ക് ചെയ്യുകയും ചെയ്യുന്നു.",
    "how": "ഷീറ്റ് ഉപയോഗിക്കുന്ന കോളങ്ങളുടെയും റോകളുടെയും എണ്ണം, ഫ്രെയിമുകൾക്കിടയിലുള്ള ഗ്യാപ്പ് (ഉണ്ടെങ്കിൽ), ഷീറ്റിൽ ആവശ്യമുള്ളതിനേക്കാൾ കൂടുതലുണ്ടെങ്കിൽ N ഫ്രെയിമുകൾക്ക് ശേഷം നിർത്തുക എന്നിവ സെറ്റ് ചെയ്യുക. ഓരോ ഫ്രെയിമും ഫ്രെയിം-01.png, ഫ്രെയിം-02.png എന്നിങ്ങനെ പേരിട്ടിരിക്കുന്ന സ്വന്തം PNG ആയി സേവ് ചെയ്യപ്പെടുന്നു."
   }
  }
 },
 "pa": {
  "intro": "ਨਿਰਭਰ (Nirbhar) ਦਾ ਮਤਲਬ ਹੈ ਆਤਮ-ਨਿਰਭਰ। ਇਹ PixbinduEdit ਵਿੱਚ ਮੌਜੂਦ ਇੱਕ ਆਫਲਾਈਨ ਟੂਲਬਾਕਸ ਹੈ: ਵੀਹ ਟੂਲ ਜੋ ਬੈਕਗ੍ਰਾਊਂਡ ਹਟਾਉਂਦੇ ਹਨ, ਇਸਦੇ ਪਿੱਛੇ ਨਵਾਂ ਬੈਕਗ੍ਰਾਊਂਡ ਲਗਾਉਂਦੇ ਹਨ, ਫੋਟੋ ਦੀ ਕੁਆਲਿਟੀ ਸੁਧਾਰਦੇ ਹਨ, ਅੱਪਸਕੇਲ ਕਰਦੇ ਹਨ, PDF ਬਣਾਉਂਦੇ ਹਨ, ਐਪ ਆਈਕਨ ਡਿਜ਼ਾਈਨ ਕਰਦੇ ਹਨ, ਫੋਟੋ ਗ੍ਰਿਡ ਬਣਾਉਂਦੇ ਹਨ, ਜਨਰੇਟਿਵ ਆਰਟ ਬਣਾਉਂਦੇ ਹਨ, ਫੋਟੋ ਨੂੰ ਪਿਕਸਲ ਆਰਟ ਵਿੱਚ ਬਦਲਦੇ ਹਨ, ਨਿਓਨ ਗਲੋ (neon glow) ਜੋੜਦੇ ਹਨ, ਐਨੀਮੇਟਿਡ GIF ਬਣਾਉਂਦੇ ਹਨ ਅਤੇ ਹੋਰ ਬਹੁਤ ਕੁਝ। ਇਹ ਸਾਰਾ ਕੰਮ ਇਸ ਪੇਜ ਰਾਹੀਂ ਤੁਹਾਡੇ ਆਪਣੇ ਡਿਵਾਈਸ 'ਤੇ ਹੀ ਹੁੰਦਾ ਹੈ। ਇਸ ਵਿੱਚ ਕੋਈ ਅੱਪਲੋਡ, ਕੋਈ ਅਕਾਊਂਟ, ਕੋਈ API key, ਕੋਈ ਮਾਡਲ ਡਾਊਨਲੋਡ ਅਤੇ ਨਾ ਹੀ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ।",
  "toolsH": "ਵੀਹ ਟੂਲ",
  "sections": "@@TOOL_PIXEL\nਕਿਸੇ ਫੋਟੋ ਜਾਂ ਡਰਾਇੰਗ ਨੂੰ ਅਸਲੀ ਪਿਕਸਲ ਆਰਟ ਵਿੱਚ ਬਦਲਦਾ ਹੈ: ਇੱਕ ਫਿਕਸਡ ਗ੍ਰਿਡ, ਇੱਕ ਛੋਟੀ ਪੈਲੇਟ ਅਤੇ ਆਪਸ਼ਨਲ ਡਿਥਰਿੰਗ (dithering)।\n@@HOW_PIXEL\nਪਿਕਸਲ ਬਲਾਕ ਇੱਕ ਆਰਟ ਪਿਕਸਲ ਦਾ ਸਾਈਜ਼ ਤੈਅ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ 1024-ਪਿਕਸਲ ਇਮੇਜ 'ਤੇ 8 ਸੈੱਟ ਕਰਨ ਨਾਲ 128-ਪਿਕਸਲ-ਚੌੜਾ ਸਪ੍ਰਾਈਟ (sprite) ਬਣਦਾ ਹੈ। ਕਲਰਜ਼ (Colours) ਇਹ ਤੈਅ ਕਰਦੇ ਹਨ ਕਿ ਨਤੀਜੇ ਵਿੱਚ ਕਿੰਨੀਆਂ ਸਿਆਹੀਆਂ (inks) ਵਰਤੀਆਂ ਜਾਣਗੀਆਂ। ਡਿਥਰ ਦਾ ਗ੍ਰੇਡੀਐਂਟਸ (Dither the gradients) ਸਾਫ਼ ਬੈਂਡਾਂ ਦੀ ਥਾਂ 'ਤੇ ਇੱਕ ਬਿੰਦੀਆਂ ਵਾਲਾ ਪੈਟਰਨ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਡਾਰਕ ਆਊਟਲਾਈਨ (Dark outline) ਇੱਕ ਬਾਰਡਰ ਜੋੜਦੀ ਹੈ ਤਾਂ ਜੋ ਸਪ੍ਰਾਈਟ ਕਿਸੇ ਵੀ ਬੈਕਗ੍ਰਾਊਂਡ 'ਤੇ ਸਾਫ਼ ਦਿਖਾਈ ਦੇਵੇ। ਨਤੀਜਾ ਇੱਕ ਨਵੇਂ ਡਾਕੂਮੈਂਟ ਵਜੋਂ ਖੁੱਲ੍ਹਦਾ ਹੈ।\n@@TOOL_GLOW\nਆਰਟਵਰਕ ਦੇ ਚਮਕਦਾਰ ਹਿੱਸਿਆਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਇੱਕ ਨਰਮ ਨਿਓਨ ਬਲੂਮ (neon bloom) ਜੋੜਦਾ ਹੈ।\n@@HOW_GLOW\nਬ੍ਰਾਈਟਨੈੱਸ ਥ੍ਰੈਸ਼ਹੋਲਡ (Brightness threshold) ਇਹ ਤੈਅ ਕਰਦਾ ਹੈ ਕਿ ਗਲੋ ਕਰਨ ਲਈ ਕਿੰਨੀ ਚਮਕ ਜ਼ਰੂਰੀ ਹੈ, ਗਲੋ ਰੇਡੀਅਸ (Glow radius) ਇਹ ਤੈਅ ਕਰਦਾ ਹੈ ਕਿ ਰੋਸ਼ਨੀ ਕਿੰਨੀ ਦੂਰ ਤੱਕ ਫੈਲਦੀ ਹੈ, ਅਤੇ ਸਟ੍ਰੈਂਥ (Strength) ਇਹ ਤੈਅ ਕਰਦੀ ਹੈ ਕਿ ਇਹ ਕਿੰਨੀ ਤੇਜ਼ ਹੈ। ਕਿਸੇ ਖਾਸ ਰੰਗ ਨੂੰ ਜ਼ਬਰਦਸਤੀ ਲਗਾਉਣ ਲਈ ਟਿੰਟ ਦਾ ਗਲੋ (Tint the glow) ਚਾਲੂ ਕਰੋ। ਪਿਕਸਲ ਆਰਟ 'ਤੇ ਰੇਡੀਅਸ ਛੋਟਾ ਰੱਖੋ ਤਾਂ ਜੋ ਸਿੰਗਲ ਪਿਕਸਲ ਸਿੰਗਲ ਪਿਕਸਲ ਹੀ ਰਹਿਣ।\n@@TOOL_MOTION\nਤੁਹਾਡੇ ਲੇਅਰਾਂ ਜਾਂ ਗ੍ਰਿਡ ਤੋਂ ਇੱਕ ਐਨੀਮੇਟਿਡ GIF, ਅਤੇ ਇੱਕ ਮੈਚਿੰਗ ਸਪ੍ਰਾਈਟ ਸ਼ੀਟ (sprite sheet) ਬਣਾਉਂਦਾ ਹੈ।\n@@HOW_MOTION\nਹਰੇਕ ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਲੇਅਰ ਨੂੰ ਚੁਣੋ ਤਾਂ ਜੋ ਹਰ ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਲੇਅਰ ਨੂੰ ਇੱਕ ਫਰੇਮ ਵਜੋਂ ਵਰਤਿਆ ਜਾ ਸਕੇ, ਜਾਂ ਕੈਨਵਸ 'ਤੇ ਇੱਕ ਗ੍ਰਿਡ ਚੁਣੋ ਤਾਂ ਜੋ ਗ੍ਰਿਡ ਨੂੰ ਫਰੇਮਾਂ ਵਿੱਚ ਕੱਟਿਆ ਜਾ ਸਕੇ। ਫਰੇਮ ਡਿਲੇਅ (Frame delay) ਮਿਲੀਸਕਿੰਟਾਂ ਵਿੱਚ ਸਪੀਡ ਤੈਅ ਕਰਦਾ ਹੈ, ਅਤੇ ਲੂਪ ਫਾਰਐਵਰ (Loop forever) ਐਨੀਮੇਸ਼ਨ ਨੂੰ ਵਾਰ-ਵਾਰ ਚਲਾਉਂਦਾ ਹੈ। ਕੀਪ ਟ੍ਰਾਂਸਪੇਰੈਂਸੀ (Keep transparency) ਖਾਲੀ ਪਿਕਸਲਾਂ ਨੂੰ ਖਾਲੀ ਰੱਖਦੀ ਹੈ। ਜਨਰੇਟ (Generate) 'ਤੇ ਦਬਾਓ: .gif ਡਾਊਨਲੋਡ ਹੋ ਜਾਵੇਗਾ, ਅਤੇ ਜਦੋਂ ਉਹ ਸਵਿੱਚ ਚਾਲੂ ਹੋਵੇਗਾ ਤਾਂ ਇਸਦੇ ਨਾਲ ਇੱਕ ਸਪ੍ਰਾਈਟ ਸ਼ੀਟ PNG ਵੀ ਮਿਲੇਗੀ।\n@@TOOL_GRID\nਇੱਕ ਮੌਜੂਦਾ ਸਪ੍ਰਾਈਟ ਸ਼ੀਟ ਨੂੰ ਸਿੰਗਲ ਫਰੇਮਾਂ ਵਿੱਚ ਕੱਟਦਾ ਹੈ ਅਤੇ ਉਹਨਾਂ ਨੂੰ ਇੱਕ .zip ਵਿੱਚ ਪੈਕ ਕਰਦਾ ਹੈ।\n@@HOW_GRID\nਸ਼ੀਟ ਵਿੱਚ ਵਰਤੇ ਜਾਣ ਵਾਲੇ ਕਾਲਮਾਂ ਅਤੇ ਕਤਾਰਾਂ (Rows) ਦੀ ਗਿਣਤੀ ਸੈੱਟ ਕਰੋ, ਜੇਕਰ ਕੋਈ ਗੈਪ ਹੈ ਤਾਂ ਫਰੇਮਾਂ ਦੇ ਵਿਚਕਾਰ ਗੈਪ ਸੈੱਟ ਕਰੋ, ਅਤੇ ਜੇਕਰ ਸ਼ੀਟ ਵਿੱਚ ਲੋੜ ਤੋਂ ਵੱਧ ਫਰੇਮ ਹਨ ਤਾਂ N ਫਰੇਮਾਂ ਤੋਂ ਬਾਅਦ ਰੋਕ ਦਿਓ। ਹਰ ਫਰੇਮ ਨੂੰ ਇਸਦੇ ਆਪਣੇ PNG ਵਜੋਂ ਸੇਵ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਜਿਸਦਾ ਨਾਮ frame-01.png, frame-02.png ਆਦਿ ਹੁੰਦਾ ਹੈ।\n",
  "tools": {
   "pixel": {
    "desc": "ਕਿਸੇ ਫੋਟੋ ਜਾਂ ਡਰਾਇੰਗ ਨੂੰ ਅਸਲੀ ਪਿਕਸਲ ਆਰਟ ਵਿੱਚ ਬਦਲਦਾ ਹੈ: ਇੱਕ ਫਿਕਸਡ ਗ੍ਰਿਡ, ਇੱਕ ਛੋਟੀ ਪੈਲੇਟ ਅਤੇ ਆਪਸ਼ਨਲ ਡਿਥਰਿੰਗ (dithering)।",
    "how": "ਪਿਕਸਲ ਬਲਾਕ ਇੱਕ ਆਰਟ ਪਿਕਸਲ ਦਾ ਸਾਈਜ਼ ਤੈਅ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ 1024-ਪਿਕਸਲ ਇਮੇਜ 'ਤੇ 8 ਸੈੱਟ ਕਰਨ ਨਾਲ 128-ਪਿਕਸਲ-ਚੌੜਾ ਸਪ੍ਰਾਈਟ (sprite) ਬਣਦਾ ਹੈ। ਕਲਰਜ਼ (Colours) ਇਹ ਤੈਅ ਕਰਦੇ ਹਨ ਕਿ ਨਤੀਜੇ ਵਿੱਚ ਕਿੰਨੀਆਂ ਸਿਆਹੀਆਂ (inks) ਵਰਤੀਆਂ ਜਾਣਗੀਆਂ। ਡਿਥਰ ਦਾ ਗ੍ਰੇਡੀਐਂਟਸ (Dither the gradients) ਸਾਫ਼ ਬੈਂਡਾਂ ਦੀ ਥਾਂ 'ਤੇ ਇੱਕ ਬਿੰਦੀਆਂ ਵਾਲਾ ਪੈਟਰਨ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਡਾਰਕ ਆਊਟਲਾਈਨ (Dark outline) ਇੱਕ ਬਾਰਡਰ ਜੋੜਦੀ ਹੈ ਤਾਂ ਜੋ ਸਪ੍ਰਾਈਟ ਕਿਸੇ ਵੀ ਬੈਕਗ੍ਰਾਊਂਡ 'ਤੇ ਸਾਫ਼ ਦਿਖਾਈ ਦੇਵੇ। ਨਤੀਜਾ ਇੱਕ ਨਵੇਂ ਡਾਕੂਮੈਂਟ ਵਜੋਂ ਖੁੱਲ੍ਹਦਾ ਹੈ।"
   },
   "glow": {
    "desc": "ਆਰਟਵਰਕ ਦੇ ਚਮਕਦਾਰ ਹਿੱਸਿਆਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਇੱਕ ਨਰਮ ਨਿਓਨ ਬਲੂਮ (neon bloom) ਜੋੜਦਾ ਹੈ।",
    "how": "ਬ੍ਰਾਈਟਨੈੱਸ ਥ੍ਰੈਸ਼ਹੋਲਡ (Brightness threshold) ਇਹ ਤੈਅ ਕਰਦਾ ਹੈ ਕਿ ਗਲੋ ਕਰਨ ਲਈ ਕਿੰਨੀ ਚਮਕ ਜ਼ਰੂਰੀ ਹੈ, ਗਲੋ ਰੇਡੀਅਸ (Glow radius) ਇਹ ਤੈਅ ਕਰਦਾ ਹੈ ਕਿ ਰੋਸ਼ਨੀ ਕਿੰਨੀ ਦੂਰ ਤੱਕ ਫੈਲਦੀ ਹੈ, ਅਤੇ ਸਟ੍ਰੈਂਥ (Strength) ਇਹ ਤੈਅ ਕਰਦੀ ਹੈ ਕਿ ਇਹ ਕਿੰਨੀ ਤੇਜ਼ ਹੈ। ਕਿਸੇ ਖਾਸ ਰੰਗ ਨੂੰ ਜ਼ਬਰਦਸਤੀ ਲਗਾਉਣ ਲਈ ਟਿੰਟ ਦਾ ਗਲੋ (Tint the glow) ਚਾਲੂ ਕਰੋ। ਪਿਕਸਲ ਆਰਟ 'ਤੇ ਰੇਡੀਅਸ ਛੋਟਾ ਰੱਖੋ ਤਾਂ ਜੋ ਸਿੰਗਲ ਪਿਕਸਲ ਸਿੰਗਲ ਪਿਕਸਲ ਹੀ ਰਹਿਣ।"
   },
   "motion": {
    "desc": "ਤੁਹਾਡੇ ਲੇਅਰਾਂ ਜਾਂ ਗ੍ਰਿਡ ਤੋਂ ਇੱਕ ਐਨੀਮੇਟਿਡ GIF, ਅਤੇ ਇੱਕ ਮੈਚਿੰਗ ਸਪ੍ਰਾਈਟ ਸ਼ੀਟ (sprite sheet) ਬਣਾਉਂਦਾ ਹੈ।",
    "how": "ਹਰੇਕ ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਲੇਅਰ ਨੂੰ ਚੁਣੋ ਤਾਂ ਜੋ ਹਰ ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਲੇਅਰ ਨੂੰ ਇੱਕ ਫਰੇਮ ਵਜੋਂ ਵਰਤਿਆ ਜਾ ਸਕੇ, ਜਾਂ ਕੈਨਵਸ 'ਤੇ ਇੱਕ ਗ੍ਰਿਡ ਚੁਣੋ ਤਾਂ ਜੋ ਗ੍ਰਿਡ ਨੂੰ ਫਰੇਮਾਂ ਵਿੱਚ ਕੱਟਿਆ ਜਾ ਸਕੇ। ਫਰੇਮ ਡਿਲੇਅ (Frame delay) ਮਿਲੀਸਕਿੰਟਾਂ ਵਿੱਚ ਸਪੀਡ ਤੈਅ ਕਰਦਾ ਹੈ, ਅਤੇ ਲੂਪ ਫਾਰਐਵਰ (Loop forever) ਐਨੀਮੇਸ਼ਨ ਨੂੰ ਵਾਰ-ਵਾਰ ਚਲਾਉਂਦਾ ਹੈ। ਕੀਪ ਟ੍ਰਾਂਸਪੇਰੈਂਸੀ (Keep transparency) ਖਾਲੀ ਪਿਕਸਲਾਂ ਨੂੰ ਖਾਲੀ ਰੱਖਦੀ ਹੈ। ਜਨਰੇਟ (Generate) 'ਤੇ ਦਬਾਓ: .gif ਡਾਊਨਲੋਡ ਹੋ ਜਾਵੇਗਾ, ਅਤੇ ਜਦੋਂ ਉਹ ਸਵਿੱਚ ਚਾਲੂ ਹੋਵੇਗਾ ਤਾਂ ਇਸਦੇ ਨਾਲ ਇੱਕ ਸਪ੍ਰਾਈਟ ਸ਼ੀਟ PNG ਵੀ ਮਿਲੇਗੀ।"
   },
   "grid": {
    "desc": "ਇੱਕ ਮੌਜੂਦਾ ਸਪ੍ਰਾਈਟ ਸ਼ੀਟ ਨੂੰ ਸਿੰਗਲ ਫਰੇਮਾਂ ਵਿੱਚ ਕੱਟਦਾ ਹੈ ਅਤੇ ਉਹਨਾਂ ਨੂੰ ਇੱਕ .zip ਵਿੱਚ ਪੈਕ ਕਰਦਾ ਹੈ।",
    "how": "ਸ਼ੀਟ ਵਿੱਚ ਵਰਤੇ ਜਾਣ ਵਾਲੇ ਕਾਲਮਾਂ ਅਤੇ ਕਤਾਰਾਂ (Rows) ਦੀ ਗਿਣਤੀ ਸੈੱਟ ਕਰੋ, ਜੇਕਰ ਕੋਈ ਗੈਪ ਹੈ ਤਾਂ ਫਰੇਮਾਂ ਦੇ ਵਿਚਕਾਰ ਗੈਪ ਸੈੱਟ ਕਰੋ, ਅਤੇ ਜੇਕਰ ਸ਼ੀਟ ਵਿੱਚ ਲੋੜ ਤੋਂ ਵੱਧ ਫਰੇਮ ਹਨ ਤਾਂ N ਫਰੇਮਾਂ ਤੋਂ ਬਾਅਦ ਰੋਕ ਦਿਓ। ਹਰ ਫਰੇਮ ਨੂੰ ਇਸਦੇ ਆਪਣੇ PNG ਵਜੋਂ ਸੇਵ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਜਿਸਦਾ ਨਾਮ frame-01.png, frame-02.png ਆਦਿ ਹੁੰਦਾ ਹੈ।"
   }
  }
 }
};
  Object.keys(ADD).forEach(function (code) {
    var L = I.langs[code];
    if (!L) return;
    var add = ADD[code];
    L.tools = L.tools || {};
    Object.keys(add.tools).forEach(function (id) {
      if (!add.tools[id].desc) return;
      L.tools[id] = add.tools[id];
    });
    if (typeof L.manual !== 'string') return;
    L.manual = L.manual
      .replace(/@@INTRO\n[\s\S]*?(?=\n@@[A-Z_]+\n)/, function () { return '@@INTRO\n' + add.intro; })
      .replace(/@@TOOLS_H\n[^\n]*/, function () { return '@@TOOLS_H\n' + add.toolsH; })
      .replace(/@@TIPS_H/, function () { return add.sections + '@@TIPS_H'; });
  });
})(window.PSNirbharI18N);

/* Tools 19–20 (Frame, Grain) are appended the same way the 1.2 tools were:
   one entry per language, so a language can never silently lose a tool. */
(function (I) {
  'use strict';
  var ADD = {  "en": {
   "tools": {
    "frame": {"desc": "Puts a border, matte or print frame around the picture, with optional rounded corners, a drop shadow and a hairline.", "how": "Frame width sets the margin in pixels, Frame colour paints it, and Rounded corners softens the outer edge. Drop shadow lifts the frame off the page, and the hairline draws a thin line just inside the picture the way a print mount is cut."},
    "grain": {"desc": "Adds film grain and a vignette, the way an old lens and film stock would.", "how": "Grain strength sets how much noise is added, Grain size sets how coarse it is from one pixel up, and Vignette darkens the corners. Variation changes the random pattern without changing anything else. The grain is deterministic, so the same Variation always gives the same picture."}
   },
   "sections": "@@TOOL_FRAME\nPuts a border, matte or print frame around the picture, with optional rounded corners, a drop shadow and a hairline.\n@@HOW_FRAME\nFrame width sets the margin in pixels, Frame colour paints it, and Rounded corners softens the outer edge. Drop shadow lifts the frame off the page, and the hairline draws a thin line just inside the picture the way a print mount is cut.\nWhere the frame goes picks the placement: Around the picture grows the canvas and puts the mount outside the photo, Inside the picture keeps the canvas as it is and cuts the mount out of the photo — draw a selection first and the band follows it.\n@@TOOL_GRAIN\nAdds film grain and a vignette, the way an old lens and film stock would.\n@@HOW_GRAIN\nGrain strength sets how much noise is added, Grain size sets how coarse it is from one pixel up, and Vignette darkens the corners. Variation changes the random pattern without changing anything else. The grain is deterministic, so the same Variation always gives the same picture.\n\nOnly inside the selection limits the grain to the rectangle you selected, so the rest of the picture stays clean.\n"
  },
  "hi": {
   "tools": {
    "frame": {"desc": "तस्वीर के चारों ओर एक बॉर्डर, मैट या प्रिंट फ्रेम लगाता है, जिसमें आप चाहें तो गोल कोने, ड्रॉप शैडो और हेयरलाइन जोड़ सकते हैं।", "how": "फ्रेम की चौड़ाई पिक्सल्स में मार्जिन सेट करती है, फ्रेम का रंग इसे भरता है, और गोल कोने बाहरी किनारे को नरम बनाते हैं। ड्रॉप शैडो फ्रेम को पेज से थोड़ा ऊपर उठाता है, और हेयरलाइन तस्वीर के ठीक अंदर एक पतली रेखा खींचती है, ठीक वैसे ही जैसे प्रिंट माउंट को काटा जाता है।"},
    "grain": {"desc": "यह फिल्म ग्रेन और विगनेट जोड़ता है, ठीक वैसे ही जैसे कोई पुराना लेंस और फिल्म स्टॉक काम करता।", "how": "ग्रेन की ताकत यह तय करती है कि कितना नॉइज़ जोड़ा गया है, ग्रेन का आकार यह तय करता है कि यह एक पिक्सेल से लेकर कितना खुरदरा है, और विगनेट कोनों को गहरा करता है। वेरिएशन बाकी किसी भी चीज़ को बदले बिना रैंडम पैटर्न को बदल देता है। ग्रेन डिटरमिनिस्टिक है, इसलिए एक ही वेरिएशन हमेशा एक ही तस्वीर देता है।"}
   },
   "sections": "@@TOOL_FRAME\nतस्वीर के चारों ओर एक बॉर्डर, मैट या प्रिंट फ्रेम लगाता है, जिसमें आप चाहें तो गोल कोने, ड्रॉप शैडो और हेयरलाइन जोड़ सकते हैं।\n@@HOW_FRAME\nफ्रेम की चौड़ाई पिक्सल्स में मार्जिन सेट करती है, फ्रेम का रंग इसे भरता है, और गोल कोने बाहरी किनारे को नरम बनाते हैं। ड्रॉप शैडो फ्रेम को पेज से थोड़ा ऊपर उठाता है, और हेयरलाइन तस्वीर के ठीक अंदर एक पतली रेखा खींचती है, ठीक वैसे ही जैसे प्रिंट माउंट को काटा जाता है।\nफ्रेम कहाँ जाएगा, यह प्लेसमेंट तय करता है: 'Around the picture' में कैनवास तस्वीर के चारों ओर बढ़ता है और माउंट को फोटो के बाहर रखता है, जबकि 'Inside the picture' में कैनवास वैसा ही रहता है और माउंट फोटो से काट दिया जाता है — पहले एक सिलेक्शन बनाएं और बैंड उसी के हिसाब से चलेगा।\n@@TOOL_GRAIN\nयह फिल्म ग्रेन और विगनेट जोड़ता है, ठीक वैसे ही जैसे कोई पुराना लेंस और फिल्म स्टॉक काम करता।\n@@HOW_GRAIN\nग्रेन की ताकत यह तय करती है कि कितना नॉइज़ जोड़ा गया है, ग्रेन का आकार यह तय करता है कि यह एक पिक्सेल से लेकर कितना खुरदरा है, और विगनेट कोनों को गहरा करता है। वेरिएशन बाकी किसी भी चीज़ को बदले बिना रैंडम पैटर्न को बदल देता है। ग्रेन डिटरमिनिस्टिक है, इसलिए एक ही वेरिएशन हमेशा एक ही तस्वीर देता है।\n\nOnly inside the selection ग्रेन को सिर्फ़़ चुने हुए आयत तक सीमित रखता है, बाकी तस्वीर साफ़़ रहती है।\n"
  },
  "bn": {
   "tools": {
    "frame": {"desc": "ছবিটির চারপাশে একটি বর্ডার, ম্যাট বা প্রিন্ট ফ্রেম যোগ করে, সাথে চাইলে গোলাকার কোণ, ড্রপ শ্যাডো এবং একটি সূক্ষ্ম রেখা যোগ করা যায়।", "how": "ফ্রেমের প্রস্থ পিক্সেল এককে মার্জিন নির্ধারণ করে, ফ্রেমের রং এটি পূরণ করে, আর গোলাকার কোণ বাইরের প্রান্তগুলোকে নরম করে। ড্রপ শ্যাডো ফ্রেমটিকে পৃষ্ঠার ওপর থেকে ভাসমান করে তোলে, আর সূক্ষ্ম রেখাটি ছবির ঠিক ভেতরে একটি পাতলা রেখা টানে, ঠিক যেভাবে প্রিন্ট মাউন্ট কাটা হয়।"},
    "grain": {"desc": "ফিল্ম গ্রেইন এবং ভিনিয়েট যোগ করে, ঠিক যেমনটি একটি পুরোনো লেন্স এবং ফিল্ম স্টকের ক্ষেত্রে দেখা যায়।", "how": "গ্রেইনের তীব্রতা নির্ধারণ করে কতটা নয়েজ যোগ হবে, গ্রেইনের আকার নির্ধারণ করে এক পিক্সেল থেকে এটি কতটা মোটা হবে, এবং ভিনিয়েট কোণগুলোকে গাঢ় করে। ভ্যারিয়েশন বাকি সবকিছু অপরিবর্তিত রেখে র্যান্ডম প্যাটার্ন পরিবর্তন করে। গ্রেইনটি নির্দিষ্ট, তাই একই ভ্যারিয়েশন সবসময় একই ছবি তৈরি করে।"}
   },
   "sections": "@@TOOL_FRAME\nছবিটির চারপাশে একটি বর্ডার, ম্যাট বা প্রিন্ট ফ্রেম যোগ করে, সাথে চাইলে গোলাকার কোণ, ড্রপ শ্যাডো এবং একটি সূক্ষ্ম রেখা যোগ করা যায়।\n@@HOW_FRAME\nফ্রেমের প্রস্থ পিক্সেল এককে মার্জিন নির্ধারণ করে, ফ্রেমের রং এটি পূরণ করে, আর গোলাকার কোণ বাইরের প্রান্তগুলোকে নরম করে। ড্রপ শ্যাডো ফ্রেমটিকে পৃষ্ঠার ওপর থেকে ভাসমান করে তোলে, আর সূক্ষ্ম রেখাটি ছবির ঠিক ভেতরে একটি পাতলা রেখা টানে, ঠিক যেভাবে প্রিন্ট মাউন্ট কাটা হয়।\n'Around the picture' অপশনটি ক্যানভাসকে ছবির চারপাশে বাড়িয়ে দেয় এবং মাউন্টটিকে ছবির বাইরে রাখে, অন্যদিকে 'Inside the picture' অপশনটি ক্যানভাসকে অপরিবর্তিত রাখে এবং মাউন্টটিকে ছবির ভেতর থেকে কেটে নেয় — প্রথমে একটি সিলেকশন আঁকুন এবং ব্যান্ডটি সেটি অনুসরন করবে।\n@@TOOL_GRAIN\nফিল্ম গ্রেইন এবং ভিনিয়েট যোগ করে, ঠিক যেমনটি একটি পুরোনো লেন্স এবং ফিল্ম স্টকের ক্ষেত্রে দেখা যায়।\n@@HOW_GRAIN\nগ্রেইনের তীব্রতা নির্ধারণ করে কতটা নয়েজ যোগ হবে, গ্রেইনের আকার নির্ধারণ করে এক পিক্সেল থেকে এটি কতটা মোটা হবে, এবং ভিনিয়েট কোণগুলোকে গাঢ় করে। ভ্যারিয়েশন বাকি সবকিছু অপরিবর্তিত রেখে র্যান্ডম প্যাটার্ন পরিবর্তন করে। গ্রেইনটি নির্দিষ্ট, তাই একই ভ্যারিয়েশন সবসময় একই ছবি তৈরি করে।\n\n'Only inside the selection' অপশনটি গ্রেইনকে শুধু আপনার নির্বাচিত আয়তক্ষেত্রের মধ্যে সীমাবদ্ধ রাখে, ফলে ছবির বাকি অংশ পরিষ্কার থাকে।\n"
  },
  "ta": {
   "tools": {
    "frame": {"desc": "படத்தைச் சுற்றி ஒரு பார்டர், மேட் அல்லது பிரிண்ட் ஃபிரேம் அமைக்கவும்; விருப்பப்பட்டால் வட்டமான மூலைகள், டிராப் ஷேடோ மற்றும் மெல்லிய கோடு ஆகியவற்றைச் சேர்க்கலாம்.", "how": "ஃபிரேம் அகலம் பிக்சல்களில் விளிம்பை அமைக்கிறது, ஃபிரேம் நிறம் அதை நிரப்புகிறது, வட்டமான மூலைகள் வெளி விளிம்பை மென்மையாக்குகின்றன. டிராப் ஷேடோ ஃபிரேமைப் பக்கத்திலிருந்து உயர்த்துகிறது, மெல்லிய கோடு படத்திற்குள் சற்று உள்ளே ஒரு கோட்டை வரைகிறது."},
    "grain": {"desc": "பழைய லென்ஸ் மற்றும் ஃபிலிம் ஸ்டாக் பயன்படுத்துவது போல ஃபிலிம் கிரெய்ன் மற்றும் வின்யெட்டைச் சேர்க்கிறது.", "how": "கிரெய்ன் வலிமை எவ்வளவு சத்தம் சேர்க்கப்படுகிறது என்பதை அமைக்கிறது, கிரெய்ன் அளவு ஒரு பிக்சலில் இருந்து எவ்வளவு கரடுமுரடாக இருக்கும் என்பதை அமைக்கிறது, வின்யெட் மூலைகளை இருட்டாக்குகிறது. மாறுபாடு மற்றவற்றை மாற்றாமல் சீரற்ற வடிவத்தை மாற்றுகிறது. கிரெய்ன் தீர்மானிக்கப்பட்டது, எனவே அதே மாறுபாடு எப்போதும் அதே படத்தையே கொடுக்கும்."}
   },
   "sections": "@@TOOL_FRAME\nபடத்தைச் சுற்றி ஒரு பார்டர், மேட் அல்லது பிரிண்ட் ஃபிரேம் அமைக்கவும்; விருப்பப்பட்டால் வட்டமான மூலைகள், டிராப் ஷேடோ மற்றும் மெல்லிய கோடு ஆகியவற்றைச் சேர்க்கலாம்.\n@@HOW_FRAME\nஃபிரேம் அகலம் பிக்சல்களில் விளிம்பை அமைக்கிறது, ஃபிரேம் நிறம் அதை நிரப்புகிறது, வட்டமான மூலைகள் வெளி விளிம்பை மென்மையாக்குகின்றன. டிராப் ஷேடோ ஃபிரேமைப் பக்கத்திலிருந்து உயர்த்துகிறது, மெல்லிய கோடு படத்திற்குள் சற்று உள்ளே ஒரு கோட்டை வரைகிறது.\n'Around the picture' என்ற விருப்பத்தில் கேன்வாஸ் படத்தைச் சுற்றி விரிவடைந்து, மவுண்டை புகைப்படத்திற்கு வெளியே வைக்கும். 'Inside the picture' என்ற விருப்பத்தில் கேன்வாஸை மாற்றாமல் வைத்து, மவுண்டை புகைப்படத்திற்கு உள்ளேயே வெட்டும் — முதலில் ஒரு செலக்சனை வரைந்தால், அந்தப் பட்டை அதைப் பின்பற்றும்.\n@@TOOL_GRAIN\nபழைய லென்ஸ் மற்றும் ஃபிலிம் ஸ்டாக் பயன்படுத்துவது போல ஃபிலிம் கிரெய்ன் மற்றும் வின்யெட்டைச் சேர்க்கிறது.\n@@HOW_GRAIN\nகிரெய்ன் வலிமை எவ்வளவு சத்தம் சேர்க்கப்படுகிறது என்பதை அமைக்கிறது, கிரெய்ன் அளவு ஒரு பிக்சலில் இருந்து எவ்வளவு கரடுமுரடாக இருக்கும் என்பதை அமைக்கிறது, வின்யெட் மூலைகளை இருட்டாக்குகிறது. மாறுபாடு மற்றவற்றை மாற்றாமல் சீரற்ற வடிவத்தை மாற்றுகிறது. கிரெய்ன் தீர்மானிக்கப்பட்டது, எனவே அதே மாறுபாடு எப்போதும் அதே படத்தையே கொடுக்கும்.\n\nசெலக்சன் எல்லைக்குள்ளே மட்டும் க்ரெய்னை வைப்பதால், நீங்கள் தேர்ந்தெடுத்த செவ்வகத்திற்கு மட்டும் அது பொருந்தும்; படத்தின் மற்ற பகுதிகள் தெளிவாகவே இருக்கும்.\n"
  },
  "te": {
   "tools": {
    "frame": {"desc": "చిత్రం చుట్టూ బార్డర్, మ్యాట్ లేదా ప్రింట్ ఫ్రేమ్‌ను జోడిస్తుంది, కావాలంటే గుండ్రని మూలలు, డ్రాప్ షాడో మరియు సన్నని గీతతో.", "how": "ఫ్రేమ్ వెడల్పు పిక్సెల్స్‌లో మార్జిన్‌ను సెట్ చేస్తుంది, ఫ్రేమ్ రంగు దాన్ని నింపుతుంది, గుండ్రని మూలలు బయటి అంచును మృదువుగా చేస్తాయి. డ్రాప్ షాడో ఫ్రేమ్‌ను పేజీ నుండి పైకి లేపుతుంది, సన్నని గీత చిత్రం లోపల కొద్దిగా లోపలికి ఒక గీతను గీస్తుంది."},
    "grain": {"desc": "పాత లెన్స్ మరియు ఫిల్మ్ స్టాక్‌ను అనుకరిస్తూ ఫిల్మ్ గ్రెయిన్ మరియు విగ్నెట్‌ను జోడిస్తుంది.", "how": "గ్రెయిన్ బలం ఎంత నాయిస్‌ను జోడించాలో సెట్ చేస్తుంది, గ్రెయిన్ పరిమాణం ఒక పిక్సెల్ నుండి ఎంత మందంగా ఉండాలో సెట్ చేస్తుంది, విగ్నెట్ మూలలను చీకటిగా చేస్తుంది. వేరియేషన్ మిగతా వాటిని మార్చకుండా యాదృచ్ఛిక నమూనాను మారుస్తుంది. గ్రెయిన్ నిర్ణీతమైనది, కాబట్టి అదే వేరియేషన్ ఎల్లప్పుడూ అదే చిత్రాన్ని ఇస్తుంది."}
   },
   "sections": "@@TOOL_FRAME\nచిత్రం చుట్టూ బార్డర్, మ్యాట్ లేదా ప్రింట్ ఫ్రేమ్‌ను జోడిస్తుంది, కావాలంటే గుండ్రని మూలలు, డ్రాప్ షాడో మరియు సన్నని గీతతో.\n@@HOW_FRAME\nఫ్రేమ్ వెడల్పు పిక్సెల్స్‌లో మార్జిన్‌ను సెట్ చేస్తుంది, ఫ్రేమ్ రంగు దాన్ని నింపుతుంది, గుండ్రని మూలలు బయటి అంచును మృదువుగా చేస్తాయి. డ్రాప్ షాడో ఫ్రేమ్‌ను పేజీ నుండి పైకి లేపుతుంది, సన్నని గీత చిత్రం లోపల కొద్దిగా లోపలికి ఒక గీతను గీస్తుంది.\n'Around the picture' ఎంపిక కాన్వాస్‌ను పెంచి మౌంట్‌ను ఫోటో బయట ఉంచుతుంది; 'Inside the picture' ఎంపిక కాన్వాస్‌ను అలాగే ఉంచి మౌంట్‌ను ఫోటో నుండి కత్తిరిస్తుంది — ముందుగా ఎంపికను గీయండి, బ్యాండ్ దానిని అనుసరిస్తుంది.\n@@TOOL_GRAIN\nపాత లెన్స్ మరియు ఫిల్మ్ స్టాక్‌ను అనుకరిస్తూ ఫిల్మ్ గ్రెయిన్ మరియు విగ్నెట్‌ను జోడిస్తుంది.\n@@HOW_GRAIN\nగ్రెయిన్ బలం ఎంత నాయిస్‌ను జోడించాలో సెట్ చేస్తుంది, గ్రెయిన్ పరిమాణం ఒక పిక్సెల్ నుండి ఎంత మందంగా ఉండాలో సెట్ చేస్తుంది, విగ్నెట్ మూలలను చీకటిగా చేస్తుంది. వేరియేషన్ మిగతా వాటిని మార్చకుండా యాదృచ్ఛిక నమూనాను మారుస్తుంది. గ్రెయిన్ నిర్ణీతమైనది, కాబట్టి అదే వేరియేషన్ ఎల్లప్పుడూ అదే చిత్రాన్ని ఇస్తుంది.\n\n'Only inside the selection' గ్రెయిన్‌ను మీరు ఎంచుకున్న దీర్ఘచతురస్రానికే పరిమితం చేస్తుంది, మిగిలిన చిత్రం శుభ్రంగా ఉంటుంది.\n"
  },
  "mr": {
   "tools": {
    "frame": {"desc": "चित्राभोवती बॉर्डर, मॅट किंवा प्रिंट फ्रेम लावा, हवे असल्यास गोल कोपरे, ड्रॉप शॅडो आणि बारीक रेषा जोडा.", "how": "फ्रेमची रुंदी पिक्सेलमध्ये मार्जिन ठरवते, फ्रेमचा रंग ती भरतो, आणि गोल कोपरे बाहेरील कडा मऊ करतात. ड्रॉप शॅडो फ्रेमला पानावरून वर उचलतो, आणि बारीक रेषा चित्राच्या अगदी आत एक पातळ रेषा काढते, जशी प्रिंट माउंट कापली जाते."},
    "grain": {"desc": "जुन्या लेन्स आणि फिल्म स्टॉकसारखा फिल्म ग्रेन आणि व्हिनेट जोडा.", "how": "ग्रेनची ताकद किती नॉइज जोडायचा हे ठरवते, ग्रेनचा आकार एका पिक्सेलपासून ते किती खडबडीत असेल हे ठरवतो, आणि व्हिनेट कोपरे गडद करतो. व्हेरिएशन बाकी काहीही न बदलता यादृच्छिक नमुना बदलते. ग्रेन निश्चित आहे, त्यामुळे तेच व्हेरिएशन नेहमी तेच चित्र देते."}
   },
   "sections": "@@TOOL_FRAME\nचित्राभोवती बॉर्डर, मॅट किंवा प्रिंट फ्रेम लावा, हवे असल्यास गोल कोपरे, ड्रॉप शॅडो आणि बारीक रेषा जोडा.\n@@HOW_FRAME\nफ्रेमची रुंदी पिक्सेलमध्ये मार्जिन ठरवते, फ्रेमचा रंग ती भरतो, आणि गोल कोपरे बाहेरील कडा मऊ करतात. ड्रॉप शॅडो फ्रेमला पानावरून वर उचलतो, आणि बारीक रेषा चित्राच्या अगदी आत एक पातळ रेषा काढते, जशी प्रिंट माउंट कापली जाते.\n'Around the picture' मध्ये कॅनव्हास चित्राच्या भोवती वाढतो आणि माउंट फोटोच्या बाहेर ठेवतो, तर 'Inside the picture' मध्ये कॅनव्हास तसाच राहतो आणि माउंट फोटोमधून कापला जातो — आधी सिलेक्शन काढा आणि मग बँड त्याचे अनुसरण करतो.\n@@TOOL_GRAIN\nजुन्या लेन्स आणि फिल्म स्टॉकसारखा फिल्म ग्रेन आणि व्हिनेट जोडा.\n@@HOW_GRAIN\nग्रेनची ताकद किती नॉइज जोडायचा हे ठरवते, ग्रेनचा आकार एका पिक्सेलपासून ते किती खडबडीत असेल हे ठरवतो, आणि व्हिनेट कोपरे गडद करतो. व्हेरिएशन बाकी काहीही न बदलता यादृच्छिक नमुना बदलते. ग्रेन निश्चित आहे, त्यामुळे तेच व्हेरिएशन नेहमी तेच चित्र देते.\n\n'Only inside the selection' ग्रेन फक्त तुम्ही निवडलेल्या आयतापुरता मर्यादित ठेवतो, त्यामुळे चित्राचा बाकीचा भाग स्वच्छ राहतो.\n"
  },
  "gu": {
   "tools": {
    "frame": {"desc": "ચિત્રની ચારે બાજુ બોર્ડર, મેટ અથવા પ્રિન્ટ ફ્રેમ ઉમેરે છે, જેમાં ગોળાકાર ખૂણા, ડ્રોપ શેડો અને પાતળી રેખાનો સમાવેશ થાય છે.", "how": "ફ્રેમની પહોળાઈ પિક્સેલમાં માર્જિન સેટ કરે છે, ફ્રેમનો રંગ તેને ભરે છે, અને ગોળાકાર ખૂણા બહારની કિનારીને નરમ બનાવે છે. ડ્રોપ શેડો ફ્રેમને પૃષ્ઠ પરથી ઊંચી કરે છે, અને પાતળી રેખા ચિત્રની બરાબર અંદર એક પાતળી રેખા દોરે છે, જેમ પ્રિન્ટ માઉન્ટ કાપવામાં આવે છે."},
    "grain": {"desc": "જૂના લેન્સ અને ફિલ્મ સ્ટોકનું અનુકરણ કરતા ફિલ્મ ગ્રેન અને વિગ્નેટ ઉમેરે છે.", "how": "ગ્રેનની તાકાત નક્કી કરે છે કે કેટલો નોઈઝ ઉમેરવો છે, ગ્રેનનું કદ નક્કી કરે છે કે એક પિક્સેલથી તે કેટલું જાડું હશે, અને વિગ્નેટ ખૂણાઓને ઘેરા બનાવે છે. વેરિએશન બાકીનું બધું બદલ્યા વિના રેન્ડમ પેટર્ન બદલે છે. ગ્રેન નિશ્ચિત છે, તેથી એ જ વેરિએશન હંમેશા એ જ ચિત્ર આપે છે."}
   },
   "sections": "@@TOOL_FRAME\nચિત્રની ચારે બાજુ બોર્ડર, મેટ અથવા પ્રિન્ટ ફ્રેમ ઉમેરે છે, જેમાં ગોળાકાર ખૂણા, ડ્રોપ શેડો અને પાતળી રેખાનો સમાવેશ થાય છે.\n@@HOW_FRAME\nફ્રેમની પહોળાઈ પિક્સેલમાં માર્જિન સેટ કરે છે, ફ્રેમનો રંગ તેને ભરે છે, અને ગોળાકાર ખૂણા બહારની કિનારીને નરમ બનાવે છે. ડ્રોપ શેડો ફ્રેમને પૃષ્ઠ પરથી ઊંચી કરે છે, અને પાતળી રેખા ચિત્રની બરાબર અંદર એક પાતળી રેખા દોરે છે, જેમ પ્રિન્ટ માઉન્ટ કાપવામાં આવે છે.\n'Around the picture' કેનવાસને ફોટાની આસપાસ વધારે છે અને માઉન્ટને ફોટાની બહાર મૂકે છે, જ્યારે 'Inside the picture' કેનવાસને એવું જ રાખે છે અને માઉન્ટને ફોટામાંથી કાપી નાખે છે — પહેલાં સિલેક્શન દોરો અને બેન્ડ તેનું પાલન કરશે.\n@@TOOL_GRAIN\nજૂના લેન્સ અને ફિલ્મ સ્ટોકનું અનુકરણ કરતા ફિલ્મ ગ્રેન અને વિગ્નેટ ઉમેરે છે.\n@@HOW_GRAIN\nગ્રેનની તાકાત નક્કી કરે છે કે કેટલો નોઈઝ ઉમેરવો છે, ગ્રેનનું કદ નક્કી કરે છે કે એક પિક્સેલથી તે કેટલું જાડું હશે, અને વિગ્નેટ ખૂણાઓને ઘેરા બનાવે છે. વેરિએશન બાકીનું બધું બદલ્યા વિના રેન્ડમ પેટર્ન બદલે છે. ગ્રેન નિશ્ચિત છે, તેથી એ જ વેરિએશન હંમેશા એ જ ચિત્ર આપે છે.\n\n'Only inside the selection' ગ્રેનને તમે પસંદ કરેલા લંબચોરસ સુધી જ મર્યાદિત રાખે છે, જેથી બાકીનું ચિત્ર સાફ રહે છે.\n"
  },
  "kn": {
   "tools": {
    "frame": {"desc": "ಚಿತ್ರದ ಸುತ್ತಲೂ ಬಾರ್ಡರ್, ಮ್ಯಾಟ್ ಅಥವಾ ಪ್ರಿಂಟ್ ಫ್ರೇಮ್ ಸೇರಿಸುತ್ತದೆ, ಬೇಕಿದ್ದರೆ ದುಂಡಾದ ಮೂಲೆಗಳು, ಡ್ರಾಪ್ ಶ್ಯಾಡೋ ಮತ್ತು ತೆಳುವಾದ ಗೆರೆಯೊಂದಿಗೆ.", "how": "ಫ್ರೇಮ್ ಅಗಲವು ಪಿಕ್ಸೆಲ್‌ಗಳಲ್ಲಿ ಅಂಚನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ, ಫ್ರೇಮ್ ಬಣ್ಣವು ಅದನ್ನು ತುಂಬುತ್ತದೆ, ಮತ್ತು ದುಂಡಾದ ಮೂಲೆಗಳು ಹೊರ ಅಂಚನ್ನು ಮೃದುಗೊಳಿಸುತ್ತವೆ. ಡ್ರಾಪ್ ಶ್ಯಾಡೋ ಫ್ರೇಮ್ ಅನ್ನು ಪುಟದಿಂದ ಮೇಲಕ್ಕೆತ್ತುತ್ತದೆ, ಮತ್ತು ತೆಳುವಾದ ಗೆರೆಯು ಚಿತ್ರದ ಒಳಗೆ ಸ್ವಲ್ಪ ಒಳಕ್ಕೆ ಒಂದು ಗೆರೆಯನ್ನು ಎಳೆಯುತ್ತದೆ."},
    "grain": {"desc": "ಹಳೆಯ ಲೆನ್ಸ್ ಮತ್ತು ಫಿಲ್ಮ್ ಸ್ಟಾಕ್‌ನಂತೆ ಫಿಲ್ಮ್ ಗ್ರೇನ್ ಮತ್ತು ವಿನ್ಯೆಟ್ ಸೇರಿಸುತ್ತದೆ.", "how": "ಗ್ರೇನ್ ಬಲವು ಎಷ್ಟು ಶಬ್ದವನ್ನು ಸೇರಿಸಬೇಕು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ, ಗ್ರೇನ್ ಗಾತ್ರವು ಅದು ಎಷ್ಟು ಒರಟಾಗಿರಬೇಕು ಎಂಬುದನ್ನು ಪಿಕ್ಸೆಲ್‌ನಿಂದ ನಿರ್ಧರಿಸುತ್ತದೆ, ಮತ್ತು ವಿನ್ಯೆಟ್ ಮೂಲೆಗಳನ್ನು ಗಾಢಗೊಳಿಸುತ್ತದೆ. ವೇರಿಯೇಷನ್ ಉಳಿದ ಯಾವುದನ್ನೂ ಬದಲಾಯಿಸದೆ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಯನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ. ಗ್ರೇನ್ ನಿರ್ಧಾರಿತವಾಗಿರುವುದರಿಂದ, ಅದೇ ವೇರಿಯೇಷನ್ ಯಾವಾಗಲೂ ಅದೇ ಚಿತ್ರವನ್ನು ನೀಡುತ್ತದೆ."}
   },
   "sections": "@@TOOL_FRAME\nಚಿತ್ರದ ಸುತ್ತಲೂ ಬಾರ್ಡರ್, ಮ್ಯಾಟ್ ಅಥವಾ ಪ್ರಿಂಟ್ ಫ್ರೇಮ್ ಸೇರಿಸುತ್ತದೆ, ಬೇಕಿದ್ದರೆ ದುಂಡಾದ ಮೂಲೆಗಳು, ಡ್ರಾಪ್ ಶ್ಯಾಡೋ ಮತ್ತು ತೆಳುವಾದ ಗೆರೆಯೊಂದಿಗೆ.\n@@HOW_FRAME\nಫ್ರೇಮ್ ಅಗಲವು ಪಿಕ್ಸೆಲ್‌ಗಳಲ್ಲಿ ಅಂಚನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ, ಫ್ರೇಮ್ ಬಣ್ಣವು ಅದನ್ನು ತುಂಬುತ್ತದೆ, ಮತ್ತು ದುಂಡಾದ ಮೂಲೆಗಳು ಹೊರ ಅಂಚನ್ನು ಮೃದುಗೊಳಿಸುತ್ತವೆ. ಡ್ರಾಪ್ ಶ್ಯಾಡೋ ಫ್ರೇಮ್ ಅನ್ನು ಪುಟದಿಂದ ಮೇಲಕ್ಕೆತ್ತುತ್ತದೆ, ಮತ್ತು ತೆಳುವಾದ ಗೆರೆಯು ಚಿತ್ರದ ಒಳಗೆ ಸ್ವಲ್ಪ ಒಳಕ್ಕೆ ಒಂದು ಗೆರೆಯನ್ನು ಎಳೆಯುತ್ತದೆ.\n'Around the picture' ನಲ್ಲಿ ಕ್ಯಾನ್ವಾಸ್ ಬೆಳೆಯುತ್ತದೆ ಮತ್ತು ಮೌಂಟ್ ಫೋಟೋದ ಹೊರಗೆ ಇರುತ್ತದೆ, 'Inside the picture' ನಲ್ಲಿ ಕ್ಯಾನ್ವಾಸ್ ಹಾಗೆಯೇ ಇರುತ್ತದೆ ಮತ್ತು ಮೌಂಟ್ ಫೋಟೋದಿಂದ ಕತ್ತರಿಸಲ್ಪಟುತ್ತದೆ — ಮೊದಲು ಸೆಲೆಕ್ಷನ್ ಎಳೆಯಿರಿ, ಬ್ಯಾಂಡ್ ಅದನ್ನು ಅನುಸರಿಸುತ್ತದೆ.\n@@TOOL_GRAIN\nಹಳೆಯ ಲೆನ್ಸ್ ಮತ್ತು ಫಿಲ್ಮ್ ಸ್ಟಾಕ್‌ನಂತೆ ಫಿಲ್ಮ್ ಗ್ರೇನ್ ಮತ್ತು ವಿನ್ಯೆಟ್ ಸೇರಿಸುತ್ತದೆ.\n@@HOW_GRAIN\nಗ್ರೇನ್ ಬಲವು ಎಷ್ಟು ಶಬ್ದವನ್ನು ಸೇರಿಸಬೇಕು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ, ಗ್ರೇನ್ ಗಾತ್ರವು ಅದು ಎಷ್ಟು ಒರಟಾಗಿರಬೇಕು ಎಂಬುದನ್ನು ಪಿಕ್ಸೆಲ್‌ನಿಂದ ನಿರ್ಧರಿಸುತ್ತದೆ, ಮತ್ತು ವಿನ್ಯೆಟ್ ಮೂಲೆಗಳನ್ನು ಗಾಢಗೊಳಿಸುತ್ತದೆ. ವೇರಿಯೇಷನ್ ಉಳಿದ ಯಾವುದನ್ನೂ ಬದಲಾಯಿಸದೆ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಯನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ. ಗ್ರೇನ್ ನಿರ್ಧಾರಿತವಾಗಿರುವುದರಿಂದ, ಅದೇ ವೇರಿಯೇಷನ್ ಯಾವಾಗಲೂ ಅದೇ ಚಿತ್ರವನ್ನು ನೀಡುತ್ತದೆ.\n\n'Only inside the selection' ಗ್ರೇನ್ ಅನ್ನು ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ಆಯತಕ್ಕೆ ಮಾತ್ರ ಸೀಮಿತಗೊಳಿಸುತ್ತದೆ, ಉಳಿದ ಚಿತ್ರ ಶುದ್ಧವಾಗಿರುತ್ತದೆ.\n"
  },
  "ml": {
   "tools": {
    "frame": {"desc": "ചിത്രത്തിന് ചുറ്റും ബോർഡർ, മാറ്റ് അല്ലെങ്കിൽ പ്രിന്റ് ഫ്രെയിം ചേർക്കുക. ആവശ്യമെങ്കിൽ റൗണ്ടഡ് കോർണറുകൾ, ഡ്രോപ്പ് ഷാഡോ, നേർത്ത വര എന്നിവയും ചേർക്കാം.", "how": "ഫ്രെയിം വിഡ്ത്ത് പിക്സലുകളിൽ മാർജിൻ സജ്ജമാക്കുക, ഫ്രെയിം കളർ ഉപയോഗിച്ച് ഫ്രെയിം നിറയ്ക്കുക, റൗണ്ടഡ് കോർണറുകൾ പുറത്തെ അരികുകൾ മൃദുവാക്കുന്നു. ഡ്രോപ്പ് ഷാഡോ ഫ്രെയിമിനെ പേജിൽ നിന്ന് ഉയർത്തി കാണിക്കുന്നു, നേർത്ത വര ചിത്രത്തിന് ഉള്ളിൽ അല്പം ഉള്ളിലേക്ക് ഒരു വര വരയ്ക്കുന്നു."},
    "grain": {"desc": "പഴയ ലെൻസുകളും ഫിലിം സ്റ്റോക്കും പോലെ ഫിലിം ഗ്രെയിനും വിഗ്നെറ്റും ചേർക്കുക.", "how": "ഗ്രെയിൻ സ്ട്രെങ്ത് എത്ര നോയിസ് ചേർക്കണമെന്ന് തീരുമാനിക്കുന്നു, ഗ്രെയിൻ സൈസ് ഒരു പിക്സലിൽ നിന്ന് അത് എത്ര പരുക്കനായിരിക്കണമെന്ന് തീരുമാനിക്കുന്നു, വിഗ്നെറ്റ് മൂലകൾ ഇരുണ്ടതാക്കുന്നു. വേരിയേഷൻ ബാക്കിയുള്ളവ മാറ്റാതെ റാൻഡം പാറ്റേൺ മാറ്റുന്നു. ഗ്രെയിൻ ഡിറ്റർമിനിസ്റ്റിക് ആണ്, അതിനാൽ അതേ വേരിയേഷൻ എപ്പോഴും അതേ ചിത്രം തന്നെ നൽകും."}
   },
   "sections": "@@TOOL_FRAME\nചിത്രത്തിന് ചുറ്റും ബോർഡർ, മാറ്റ് അല്ലെങ്കിൽ പ്രിന്റ് ഫ്രെയിം ചേർക്കുക. ആവശ്യമെങ്കിൽ റൗണ്ടഡ് കോർണറുകൾ, ഡ്രോപ്പ് ഷാഡോ, നേർത്ത വര എന്നിവയും ചേർക്കാം.\n@@HOW_FRAME\nഫ്രെയിം വിഡ്ത്ത് പിക്സലുകളിൽ മാർജിൻ സജ്ജമാക്കുക, ഫ്രെയിം കളർ ഉപയോഗിച്ച് ഫ്രെയിം നിറയ്ക്കുക, റൗണ്ടഡ് കോർണറുകൾ പുറത്തെ അരികുകൾ മൃദുവാക്കുന്നു. ഡ്രോപ്പ് ഷാഡോ ഫ്രെയിമിനെ പേജിൽ നിന്ന് ഉയർത്തി കാണിക്കുന്നു, നേർത്ത വര ചിത്രത്തിന് ഉള്ളിൽ അല്പം ഉള്ളിലേക്ക് ഒരു വര വരയ്ക്കുന്നു.\n'Around the picture' കാൻവാസ് ചിത്രത്തിന് ചുറ്റും വളരുകയും മൗണ്ട് ഫോട്ടോയ്ക്ക് പുറത്ത് വെക്കുകയും ചെയ്യുന്നു; 'Inside the picture' കാൻവാസ് മാറ്റമില്ലാതെ നിർത്തി ഫോട്ടോയിൽ നിന്ന് മൗണ്ട് മുറിച്ചെടുക്കുന്നു — ആദ്യം ഒരു സെലക്ഷൻ വരയ്ക്കുക, ബാൻഡ് അതിനെ പിൻതുടരും.\n@@TOOL_GRAIN\nപഴയ ലെൻസുകളും ഫിലിം സ്റ്റോക്കും പോലെ ഫിലിം ഗ്രെയിനും വിഗ്നെറ്റും ചേർക്കുക.\n@@HOW_GRAIN\nഗ്രെയിൻ സ്ട്രെങ്ത് എത്ര നോയിസ് ചേർക്കണമെന്ന് തീരുമാനിക്കുന്നു, ഗ്രെയിൻ സൈസ് ഒരു പിക്സലിൽ നിന്ന് അത് എത്ര പരുക്കനായിരിക്കണമെന്ന് തീരുമാനിക്കുന്നു, വിഗ്നെറ്റ് മൂലകൾ ഇരുണ്ടതാക്കുന്നു. വേരിയേഷൻ ബാക്കിയുള്ളവ മാറ്റാതെ റാൻഡം പാറ്റേൺ മാറ്റുന്നു. ഗ്രെയിൻ ഡിറ്റർമിനിസ്റ്റിക് ആണ്, അതിനാൽ അതേ വേരിയേഷൻ എപ്പോഴും അതേ ചിത്രം തന്നെ നൽകും.\n\n'Only inside the selection' ഗ്രെയിൻ നിങ്ങൾ തിരഞ്ഞെടുത്ത ചതുരത്തിൽ മാത്രമായി ഒതുക്കുന്നു, ചിത്രത്തിന്റെ ബാക്കി ഭാഗം വൃത്തിയായി തുടരും.\n"
  },
  "pa": {
   "tools": {
    "frame": {"desc": "ਚਿੱਤਰ ਦੇ ਚਾਰੇ ਪਾਸੇ ਬਾਰਡਰ, ਮੈਟ, ਜਾਂ ਪ੍ਰਿੰਟ ਫਰੇਮ ਲਗਾਉਂਦਾ ਹੈ, ਚਾਹੋ ਤਾਂ ਗੋਲ ਕੋਨਿਆਂ, ਡ੍ਰੌਪ ਸ਼ੈਡੋ, ਅਤੇ ਬਾਰੀਕ ਲਾਈਨ ਦੇ ਨਾਲ।", "how": "ਫਰੇਮ ਦੀ ਚੌੜਾਈ ਪਿਕਸਲ ਵਿੱਚ ਮਾਰਜਿਨ ਸੈੱਟ ਕਰਦੀ ਹੈ, ਫਰੇਮ ਦਾ ਰੰਗ ਇਸਨੂੰ ਭਰਦਾ ਹੈ, ਅਤੇ ਗੋਲ ਕੋਨੇ ਬਾਹਰੀ ਕਿਨਾਰੇ ਨੂੰ ਨਰਮ ਕਰਦੇ ਹਨ। ਡ੍ਰੌਪ ਸ਼ੈਡੋ ਫਰੇਮ ਨੂੰ ਪੰਨੇ ਤੋਂ ਉੱਪਰ ਚੁੱਕਦਾ ਹੈ, ਅਤੇ ਬਾਰੀਕ ਲਾਈਨ ਚਿੱਤਰ ਦੇ ਬਿਲਕੁਲ ਅੰਦਰ ਇੱਕ ਪਤਲੀ ਲਾਈਨ ਖਿੱਚਦੀ ਹੈ, ਜਿਵੇਂ ਪ੍ਰਿੰਟ ਮਾਊਂਟ ਕੱਟਿਆ ਜਾਂਦਾ ਹੈ।"},
    "grain": {"desc": "ਪੁਰਾਣੇ ਲੈਂਸਾਂ ਅਤੇ ਫਿਲਮ ਸਟਾਕ ਵਾਂਗ ਫਿਲਮ ਗ੍ਰੇਨ ਅਤੇ ਵਿਗਨੇਟ ਜੋੜਦਾ ਹੈ।", "how": "ਗ੍ਰੇਨ ਦੀ ਤਾਕਤ ਤੈਅ ਕਰਦੀ ਹੈ ਕਿ ਕਿੰਨਾ ਸ਼ੋਰ ਜੋੜਨਾ ਹੈ, ਗ੍ਰੇਨ ਦਾ ਆਕਾਰ ਤੈਅ ਕਰਦਾ ਹੈ ਕਿ ਇੱਕ ਪਿਕਸਲ ਤੋਂ ਇਹ ਕਿੰਨਾ ਮੋਟਾ ਹੋਵੇਗਾ, ਅਤੇ ਵਿਗਨੇਟ ਕੋਨਿਆਂ ਨੂੰ ਗੂੜ੍ਹਾ ਕਰਦਾ ਹੈ। ਵੇਰੀਏਸ਼ਨ ਬਾਕੀ ਕੁਝ ਬਦਲੇ ਬਿਨਾਂ ਰੈਂਡਮ ਪੈਟਰਨ ਬਦਲਦੀ ਹੈ। ਗ੍ਰੇਨ ਨਿਸ਼ਚਿਤ ਹੈ, ਇਸ ਲਈ ਉਹੀ ਵੇਰੀਏਸ਼ਨ ਹਮੇਸ਼ਾ ਉਹੀ ਤਸਵੀਰ ਦਿੰਦੀ ਹੈ।"}
   },
   "sections": "@@TOOL_FRAME\nਚਿੱਤਰ ਦੇ ਚਾਰੇ ਪਾਸੇ ਬਾਰਡਰ, ਮੈਟ, ਜਾਂ ਪ੍ਰਿੰਟ ਫਰੇਮ ਲਗਾਉਂਦਾ ਹੈ, ਚਾਹੋ ਤਾਂ ਗੋਲ ਕੋਨਿਆਂ, ਡ੍ਰੌਪ ਸ਼ੈਡੋ, ਅਤੇ ਬਾਰੀਕ ਲਾਈਨ ਦੇ ਨਾਲ।\n@@HOW_FRAME\nਫਰੇਮ ਦੀ ਚੌੜਾਈ ਪਿਕਸਲ ਵਿੱਚ ਮਾਰਜਿਨ ਸੈੱਟ ਕਰਦੀ ਹੈ, ਫਰੇਮ ਦਾ ਰੰਗ ਇਸਨੂੰ ਭਰਦਾ ਹੈ, ਅਤੇ ਗੋਲ ਕੋਨੇ ਬਾਹਰੀ ਕਿਨਾਰੇ ਨੂੰ ਨਰਮ ਕਰਦੇ ਹਨ। ਡ੍ਰੌਪ ਸ਼ੈਡੋ ਫਰੇਮ ਨੂੰ ਪੰਨੇ ਤੋਂ ਉੱਪਰ ਚੁੱਕਦਾ ਹੈ, ਅਤੇ ਬਾਰੀਕ ਲਾਈਨ ਚਿੱਤਰ ਦੇ ਬਿਲਕੁਲ ਅੰਦਰ ਇੱਕ ਪਤਲੀ ਲਾਈਨ ਖਿੱਚਦੀ ਹੈ, ਜਿਵੇਂ ਪ੍ਰਿੰਟ ਮਾਊਂਟ ਕੱਟਿਆ ਜਾਂਦਾ ਹੈ।\n'Around the picture' ਵਿੱਚ ਕੈਨਵਸ ਫੋਟੋ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਵੱਧਦਾ ਹੈ ਅਤੇ ਮਾਊੰਟ ਫੋਟੋ ਤੋੰ ਬਾਹਰ ਰੱਖਦਾ ਹੈ, ਜਦੋਂ ਕਿ 'Inside the picture' ਵਿੱਚ ਕੈਨਵਸ ਉਵੇਂ ਹੀ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਮਾਊੰਟ ਫੋਟੋ ਵਿੱਚੋਂ ਕੱਟਿਆ ਜਾੰਦਾ ਹੈ — ਪਹਿਲਾਂ ਚੋਣ ਬਣਾਓ ਅਤੇ ਬੈਂਡ ਉਸੇ ਦੇ ਹਿਸਾਬ ਨਾਲ ਚਲਦਾ ਹੈ।\n@@TOOL_GRAIN\nਪੁਰਾਣੇ ਲੈਂਸਾਂ ਅਤੇ ਫਿਲਮ ਸਟਾਕ ਵਾਂਗ ਫਿਲਮ ਗ੍ਰੇਨ ਅਤੇ ਵਿਗਨੇਟ ਜੋੜਦਾ ਹੈ।\n@@HOW_GRAIN\nਗ੍ਰੇਨ ਦੀ ਤਾਕਤ ਤੈਅ ਕਰਦੀ ਹੈ ਕਿ ਕਿੰਨਾ ਸ਼ੋਰ ਜੋੜਨਾ ਹੈ, ਗ੍ਰੇਨ ਦਾ ਆਕਾਰ ਤੈਅ ਕਰਦਾ ਹੈ ਕਿ ਇੱਕ ਪਿਕਸਲ ਤੋਂ ਇਹ ਕਿੰਨਾ ਮੋਟਾ ਹੋਵੇਗਾ, ਅਤੇ ਵਿਗਨੇਟ ਕੋਨਿਆਂ ਨੂੰ ਗੂੜ੍ਹਾ ਕਰਦਾ ਹੈ। ਵੇਰੀਏਸ਼ਨ ਬਾਕੀ ਕੁਝ ਬਦਲੇ ਬਿਨਾਂ ਰੈਂਡਮ ਪੈਟਰਨ ਬਦਲਦੀ ਹੈ। ਗ੍ਰੇਨ ਨਿਸ਼ਚਿਤ ਹੈ, ਇਸ ਲਈ ਉਹੀ ਵੇਰੀਏਸ਼ਨ ਹਮੇਸ਼ਾ ਉਹੀ ਤਸਵੀਰ ਦਿੰਦੀ ਹੈ।\n\n'Only inside the selection' ਗ੍ਰੇਨ ਨੂੰ ਸਿਰ਼ਫ਼ ਤੁਹਾਡੀ ਚੁਣੀ ਹੋਈ ਆਇਤ ਤੱਕ ਸੀਮਤ ਰੱਖਦਾ ਹੈ, ਬਾਕੀ ਤਸਵੀਰ ਸਾਫ਼ ਰਹਿੰਦੀ ਹੈ।\n"
  },
  };
  Object.keys(ADD).forEach(function (code) {
    var L = I.langs[code];
    if (!L) return;
    var add = ADD[code];
    L.tools = L.tools || {};
    Object.keys(add.tools).forEach(function (id) {
      if (!add.tools[id].desc) return;
      L.tools[id] = add.tools[id];
    });
    if (typeof L.manual !== 'string') return;
    /* insert before the Tips heading, which every translation carries */
    L.manual = L.manual.replace(/@@TIPS_H/, function () { return add.sections + '@@TIPS_H'; });
  });
})(window.PSNirbharI18N);
