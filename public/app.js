const THEME_KEY = "archimuse-theme";
const LANG_KEY = "archimuse-lang";

const I18N = {
  en: {
    "nav.home": "Home",
    "nav.shop": "Shop",
    "nav.gallery": "Projects",
    "nav.projects": "Projects",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.saved": "Saved",
    "nav.login": "Login",
    "nav.profile": "Profile",
    "home.eyebrow": "Architecture & interiors",
    "home.lead": "Architecture, interiors and furniture studies — calm spaces, honest materials, clear presentation.",
    "home.strip": "Prishtinë · Houses · Interiors · Furniture · Client briefs",
    "home.ctaShop": "Shop",
    "home.ctaGallery": "View projects",
    "home.saleTitle": "All projects",
    "home.saleSub": "Filter by type or search a title.",
    "home.featuredTitle": "Selected projects",
    "home.featuredSub": "A short path into the studio — then the full set below.",
    "home.processEyebrow": "Process",
    "home.howLead": "Three calm steps from browsing to a prepared final.",
    "services.eyebrow": "What we prepare",
    "services.title": "Studio services",
    "services.lead": "From first reference to a finished proposal — designed for how you live and work.",
    "services.s1": "House concepts",
    "services.s1d": "Plans, light wells, courtyards and calm façades oriented to site and daily life.",
    "services.s2": "Interior atmospheres",
    "services.s2d": "Living rooms, kitchens and quiet bedrooms with measured material and light.",
    "services.s3": "Furniture studies",
    "services.s3d": "Chairs and lounge pieces as proportion studies — form you can sit with.",
    "services.s4": "Client briefs to final",
    "services.s4d": "You describe the space. We return a clear design direction and presentation.",
    "services.see": "See work",
    "about.eyebrow": "The studio",
    "about.title": "Quiet work for lived-in spaces",
    "about.lead": "ArchiMuse is a small Prishtinë studio led by Verda Mjekiqi. The work sits between building, room and object — how light enters, what a material does up close, and how a space feels when you walk in.",
    "about.lead2": "Clients browse the catalog, mark a direction, then send a short brief. We answer with a clear final proposal — not noise.",
    "about.cv": "Meet the architect",
    "trust.eyebrow": "For clients",
    "trust.title": "A calm way to begin",
    "trust.q1": "“Clear photos, clear steps — I knew what to ask for before we spoke.”",
    "trust.a1": "— Homeowner brief",
    "trust.q2": "“The brief form made it easy to describe materials and light without a long call.”",
    "trust.a2": "— Interior refresh",
    "trust.q3": "“Studio pieces felt considered — proportion first, decoration second.”",
    "trust.a3": "— Furniture study",
    "cta.title": "Ready when you are",
    "cta.lead": "Send a brief, or browse the lookbook until a room feels right.",
    "footer.tag": "Architecture, interiors and furniture studies from Prishtinë.",
    "footer.explore": "Explore",
    "footer.studio": "Studio",
    "footer.connect": "Connect",
    "footer.rights": "All rights reserved.",
    "cv.open": "Open to work",
    "cv.role": "Architecture student · 20",
    "cv.portfolio": "Portfolio",
    "cv.studio": "Studio",
    "cv.focusLabel": "Focus",
    "cv.focusValue": "Space, interior, furniture",
    "cv.available": "Available",
    "cv.availableValue": "Internship / junior role",
    "cv.about": "About",
    "cv.aboutText": "I study architecture at UBT in Prishtinë. My work sits between the building, the room and the object — how light enters, what a material does up close, and how a space feels when you walk in.",
    "cv.aboutText2": "Beside studio courses I run ArchiMuse: a quiet place to show interiors, furniture studies and house concepts. I draw, model and also design the way the work is presented online. I am looking for a first studio role or internship where I can learn from built work.",
    "cv.education": "Education",
    "cv.eduTitle": "Bachelor of Architecture — BArch",
    "cv.eduText": "Design studios, architectural drawing, interiors, furniture studies and spatial analysis. Emphasis on concept, material and measured presentation.",
    "cv.work": "Selected work",
    "cv.w1t": "ArchiMuse studio",
    "cv.w1y": "Ongoing",
    "cv.w1": "Personal studio and web platform. I collect house, interior and furniture studies, then present them as a clear catalog — from first sketch to a finished card.",
    "cv.w2t": "Atrium House",
    "cv.w2": "A calm house organised around a light well and long garden views. Plan, section thinking and the relation between inside and courtyard.",
    "cv.w3t": "Interior & furniture studies",
    "cv.w3": "Soft living rooms, oak kitchen, courtyard villa and chair studies. Each piece is about material, proportion and a quiet everyday use.",
    "cv.study": "Study",
    "cv.approach": "How I work",
    "cv.p1": "Start from the site and the brief — not from a style first.",
    "cv.p2": "Test space with sketches, simple models and references.",
    "cv.p3": "Keep materials honest: wood, stone, linen, measured light.",
    "cv.p4": "Present the idea so a client can read it without noise.",
    "cv.skills": "Skills",
    "cv.sk1": "Architectural design",
    "cv.sk2": "Interior & furniture",
    "cv.sk3": "Spatial analysis",
    "cv.sk4": "Web (HTML / CSS / JS)",
    "cv.sk5": "UI / UX & Figma",
    "cv.sk6": "Concept sketches",
    "cv.sk7": "Hand drawing",
    "cv.sk8": "Project presentation",
    "cv.tools": "Tools",
    "cv.langs": "Languages",
    "cv.langsText": "Albanian — native · English — professional",
    "home.search": "Search designs…",
    "home.howTitle": "How it works",
    "home.how1": "Browse",
    "home.how1s": "Open the projects and find a space you like.",
    "home.how2": "Study",
    "home.how2s": "See interiors, furniture and architecture studies.",
    "home.how3": "Brief",
    "home.how3s": "Tell us the basis. We prepare the final design.",
    "brief.cta": "Start a brief",
    "brief.eyebrow": "Client brief",
    "brief.title": "What should we prepare?",
    "brief.lead": "Four short steps. You write the basis — we send the final design.",
    "brief.step1": "Interest",
    "brief.step2": "Direction",
    "brief.step3": "Design",
    "brief.step4": "Contact",
    "brief.interestHint": "Pick one or more. We use this to prepare the first concept.",
    "brief.dirTitle": "How should it feel?",
    "brief.basisHint": "This is the space for design: light, materials, references, what the final must include.",
    "brief.contactTitle": "Where should we send the final?",
    "brief.back": "Back",
    "brief.next": "Continue",
    "brief.needBasis": "Write a few lines about the space.",
    "brief.needContact": "Add your name and a valid email.",
    "brief.name": "Name",
    "brief.email": "Email",
    "brief.phone": "Phone",
    "brief.city": "City",
    "brief.interest": "Projects you are interested in",
    "brief.i.house": "House",
    "brief.i.interior": "Interior",
    "brief.i.kitchen": "Kitchen",
    "brief.i.furniture": "Furniture",
    "brief.i.office": "Office",
    "brief.i.facade": "Facade",
    "brief.i.garden": "Garden",
    "brief.style": "Style",
    "brief.s.modern": "Modern",
    "brief.s.minimal": "Minimal",
    "brief.s.warm": "Warm / wood",
    "brief.s.dark": "Dark / coffee",
    "brief.budget": "Budget",
    "brief.b1": "Under €500",
    "brief.b2": "€500 – €1,500",
    "brief.b3": "€1,500 – €4,000",
    "brief.b4": "Over €4,000",
    "brief.when": "When",
    "brief.w1": "As soon as possible",
    "brief.w2": "Within a month",
    "brief.w3": "In 3 months",
    "brief.w4": "Flexible",
    "brief.rooms": "Spaces / rooms",
    "brief.roomsPh": "Living room, kitchen…",
    "brief.basis": "Project basis",
    "brief.basisPh": "Describe the space, materials, and what the final should include…",
    "brief.send": "Send brief — we prepare the final",
    "brief.ok": "Received. We will prepare the proposal and send the final.",
    "brief.needInterest": "Pick at least one project type.",
    "theme.cream": "Studio",
    "theme.dark": "Dark",
    "ui.top": "Top",
    "ui.all": "All",
    "ui.results": "designs",
    "shop.priceLow": "Price: low",
    "shop.priceHigh": "Price: high",
    "home.studioTitle": "Studio collection",
    "home.studioSub": "Signature chairs and furniture studies from the studio.",
    "home.lookbookTitle": "Atelier lookbook",
    "home.loading": "Loading designs…",
    "home.empty": "No designs yet. Showing demo catalog.",
    "shop.title": "Shop",
    "shop.sub": "Studio pieces available as design studies.",
    "shop.search": "Search by title or bio…",
    "shop.filter": "Filter",
    "gallery.eyebrow": "Studio work",
    "gallery.title": "Find a space",
    "gallery.lead": "Pick a type. The photos open. If one feels right, start a brief.",
    "gallery.designs": "designs",
    "gallery.end": "End of gallery",
    "gallery.pick": "What are you looking for?",
    "gallery.all": "All",
    "gallery.house": "House",
    "gallery.rooms": "Rooms",
    "gallery.kitchen": "Kitchen",
    "gallery.furniture": "Furniture",
    "gallery.surprise": "Surprise me",
    "gallery.brief": "Start a brief",
    "gallery.hookKicker": "For clients",
    "gallery.hook": "Like a room? We prepare the final from your brief.",
    "gallery.open": "Open",
    "saved.title": "Saved designs",
    "saved.sub": "Your bookmarked studio designs.",
    "saved.empty": "No saved designs yet.",
    "login.title": "Account",
    "login.sub": "Login or register to save designs and place orders.",
    "login.tabLogin": "Login",
    "login.tabRegister": "Register",
    "login.name": "Name",
    "login.password": "Password",
    "profile.title": "My profile",
    "profile.settings": "Settings",
    "profile.orders": "Orders",
    "profile.ordersSub": "Status: pending, confirmed, completed or cancelled.",
    "profile.my": "My designs",
    "profile.liked": "Liked",
    "profile.sellerOrders": "Customer requests",
    "profile.upload": "Upload design",
    "profile.logout": "Logout",
    "profile.save": "Save profile",
    "upload.title": "Upload design for sale",
    "upload.sub": "Seller account only. Set a price and publish to the shop.",
    "upload.designTitle": "Design title",
    "upload.bio": "Description",
    "upload.category": "Category",
    "upload.price": "Price",
    "upload.currency": "Currency",
    "upload.forSale": "For sale",
    "upload.image": "Image",
    "upload.drop": "Drop image here or click to choose",
    "upload.submit": "Upload design",
    "upload.edit": "Edit design",
    "upload.cancel": "Cancel",
    "card.buy": "Buy",
    "card.share": "Share",
    "detail.comments": "Comments",
    "detail.buyNow": "Buy now",
    "detail.noBio": "No description for this design.",
    "detail.commentPh": "Write a comment…",
    "detail.loginComment": "Login to comment",
    "detail.send": "Send",
    "order.title": "Buy request",
    "order.submit": "Send request",
    "forSale": "For sale",
    "admin.title": "Admin panel",
    "admin.sub": "Add designs, manage catalog, and review buy requests from clients.",
    "admin.tabOrders": "Buy requests",
    "admin.tabDesigns": "All designs",
    "admin.tabUpload": "Add design",
    "admin.refresh": "Refresh",
    "admin.gate": "Admin login required.",
    "admin.noOrders": "No buy requests yet.",
    "account.menu": "My account",
    "account.data": "Your account data",
    "account.orders": "My buy requests",
    "buy.needLogin": "Please login to send a buy request to the admin.",
  },
  sq: {
    "nav.home": "Ballina",
    "nav.shop": "Dyqani",
    "nav.gallery": "Projektet",
    "nav.projects": "Projektet",
    "nav.services": "Shërbimet",
    "nav.about": "Rreth nesh",
    "nav.contact": "Kontakt",
    "nav.saved": "Të ruajtura",
    "nav.login": "Hyr",
    "nav.profile": "Profili",
    "home.eyebrow": "Arkitekturë & interier",
    "home.lead": "Arkitekturë, interiere dhe studime mobiljesh — hapësira të qeta, materiale të ndershme, prezantim i qartë.",
    "home.strip": "Prishtinë · Shtëpi · Interiere · Mobilje · Brief klientësh",
    "home.ctaShop": "Dyqani",
    "home.ctaGallery": "Shiko projektet",
    "home.saleTitle": "Të gjitha projektet",
    "home.saleSub": "Filtro sipas llojit ose kërko titullin.",
    "home.featuredTitle": "Projekte të zgjedhura",
    "home.featuredSub": "Një rrugë e shkurtër te studioja — pastaj të gjitha poshtë.",
    "home.processEyebrow": "Procesi",
    "home.howLead": "Tre hapa të qetë nga shfletimi te finalja e përgatitur.",
    "services.eyebrow": "Çfarë përgatisim",
    "services.title": "Shërbimet e studios",
    "services.lead": "Nga referenca e parë te propozimi i përfunduar — për mënyrën si jetoni dhe punoni.",
    "services.s1": "Koncepte shtëpish",
    "services.s1d": "Plane, puse drite, oborre dhe fasada të qeta sipas vendit dhe jetës së përditshme.",
    "services.s2": "Atmosfera interieri",
    "services.s2d": "Dhoma ndenjeje, kuzhina dhe dhoma gjumi me material dhe dritë të matur.",
    "services.s3": "Studime mobiljesh",
    "services.s3d": "Karrige dhe lounge si studime proporcionesh — formë me të cilën rri.",
    "services.s4": "Nga brief-i te finalja",
    "services.s4d": "Ti përshkruan hapësirën. Ne kthejmë drejtim të qartë dizajni dhe prezantim.",
    "services.see": "Shiko punën",
    "about.eyebrow": "Studioja",
    "about.title": "Punë e qetë për hapësira të jetuara",
    "about.lead": "ArchiMuse është një studio e vogël në Prishtinë e udhëhequr nga Verda Mjekiqi. Puna qëndron midis ndërtesës, dhomës dhe objektit — si hyn drita, çfarë bën materiali nga afër, dhe si ndihet hapësira kur hyn.",
    "about.lead2": "Klientët shfletojnë katalogun, zgjedhin drejtimin, pastaj dërgojnë një brief të shkurtër. Ne përgjigjemi me një propozim final të qartë — pa zhurmë.",
    "about.cv": "Njih arkitekten",
    "trust.eyebrow": "Për klientët",
    "trust.title": "Një fillim i qetë",
    "trust.q1": "“Foto të qarta, hapa të qartë — dija çfarë të kërkoj para se të flisnim.”",
    "trust.a1": "— Brief shtëpie",
    "trust.q2": "“Formulari i brief-it e bëri të lehtë të përshkruaja materialet dhe dritën pa një telefonatë të gjatë.”",
    "trust.a2": "— Rifreskim interieri",
    "trust.q3": "“Pjesët e studios ndiheshin të menduara — proporcioni i pari, dekorimi i dyti.”",
    "trust.a3": "— Studim mobiljesh",
    "cta.title": "Gati kur je ti",
    "cta.lead": "Dërgo një brief, ose shfleto lookbook-un derisa një dhomë të ndihet e duhur.",
    "footer.tag": "Arkitekturë, interiere dhe studime mobiljesh nga Prishtina.",
    "footer.explore": "Eksploro",
    "footer.studio": "Studioja",
    "footer.connect": "Lidhu",
    "footer.rights": "Të gjitha të drejtat e rezervuara.",
    "cv.open": "Në kërkim pune",
    "cv.role": "Studente arkitekture · 20 vjeç",
    "cv.portfolio": "Portofoli",
    "cv.studio": "Studioja",
    "cv.focusLabel": "Fokusi",
    "cv.focusValue": "Hapësirë, interier, mobilje",
    "cv.available": "E disponueshme",
    "cv.availableValue": "Praktikë / rol junior",
    "cv.about": "Rreth meje",
    "cv.aboutText": "Studioj arkitekturë në UBT, Prishtinë. Puna ime qëndron midis ndërtesës, dhomës dhe objektit — si hyn drita, çfarë bën materiali nga afër, dhe si ndihet hapësira kur hyn.",
    "cv.aboutText2": "Përveç studios në shkollë, drejtoj ArchiMuse: një vend i qetë për interier, studime mobiljesh dhe koncepte shtëpish. Vizatoj, modeloj dhe e prezantoj punën edhe online. Kërkoj një rol të parë në studio ose praktikë ku të mësoj nga puna e ndërtuar.",
    "cv.education": "Shkollimi",
    "cv.eduTitle": "Bachelor i Arkitekturës — BArch",
    "cv.eduText": "Studio dizajni, vizatim arkitektonik, interier, mobilje dhe analizë hapësinore. Theks te koncepti, materiali dhe prezantimi i matur.",
    "cv.work": "Puna e zgjedhur",
    "cv.w1t": "Studio ArchiMuse",
    "cv.w1y": "Në vazhdim",
    "cv.w1": "Studio personale dhe platformë web. Mbledh studime shtëpish, interieresh dhe mobiljesh, pastaj i paraqes si katalog të qartë — nga skica te karta e përfunduar.",
    "cv.w2t": "Atrium House",
    "cv.w2": "Shtëpi e qetë e organizuar rreth një pusi drite dhe pamjeve të gjata të kopshtit. Plan, mendim në prerje dhe lidhja mes brendësisë dhe oborrit.",
    "cv.w3t": "Studime interieri & mobiljesh",
    "cv.w3": "Dhoma të buta, kuzhinë lisi, vilë me oborr dhe studime karrigesh. Secila pjesë flet për material, proporcion dhe përdorim të përditshëm.",
    "cv.study": "Studim",
    "cv.approach": "Si punoj",
    "cv.p1": "Filloj nga vendi dhe brief-i — jo nga stili i parë.",
    "cv.p2": "Provoj hapësirën me skica, modele të thjeshta dhe referenca.",
    "cv.p3": "I mbaj materialet të ndershme: dru, gur, liri, dritë e matur.",
    "cv.p4": "E prezantoj idenë që klienti ta lexojë pa zhurmë.",
    "cv.skills": "Aftësitë",
    "cv.sk1": "Dizajn arkitektonik",
    "cv.sk2": "Interier & mobilje",
    "cv.sk3": "Analizë hapësinore",
    "cv.sk4": "Web (HTML / CSS / JS)",
    "cv.sk5": "UI / UX & Figma",
    "cv.sk6": "Skica koncepti",
    "cv.sk7": "Vizatim me dorë",
    "cv.sk8": "Prezantim projekti",
    "cv.tools": "Mjetet",
    "cv.langs": "Gjuhët",
    "cv.langsText": "Shqip — amtare · Anglisht — profesionale",
    "home.search": "Kërko dizajne…",
    "home.howTitle": "Si funksionon",
    "home.how1": "Shiko",
    "home.how1s": "Hap projektet dhe zgjidh një hapësirë.",
    "home.how2": "Studio",
    "home.how2s": "Shiko interieret, mobiljet dhe studimet e arkitekturës.",
    "home.how3": "Brief",
    "home.how3s": "Na trego bazën. Ne e përgatisim versionin final.",
    "brief.cta": "Fillo një brief",
    "brief.eyebrow": "Brief i klientit",
    "brief.title": "Çfarë të përgatisim?",
    "brief.lead": "Katër hapa të shkurtër. Ti shkruan bazën — ne dërgojmë dizajnin final.",
    "brief.step1": "Interesi",
    "brief.step2": "Drejtimi",
    "brief.step3": "Dizajni",
    "brief.step4": "Kontakti",
    "brief.interestHint": "Zgjidh një ose më shumë. I përdorim për konceptin e parë.",
    "brief.dirTitle": "Si duhet të ndihet?",
    "brief.basisHint": "Këtu është hapësira për dizajn: drita, materialet, referencat, çfarë duhet të ketë finalja.",
    "brief.contactTitle": "Ku ta dërgojmë finalen?",
    "brief.back": "Mbrapa",
    "brief.next": "Vazhdo",
    "brief.needBasis": "Shkruaj disa rreshta për hapësirën.",
    "brief.needContact": "Shto emrin dhe një email të vlefshëm.",
    "brief.name": "Emri",
    "brief.email": "Email",
    "brief.phone": "Telefoni",
    "brief.city": "Qyteti",
    "brief.interest": "Projektet që të interesojnë",
    "brief.i.house": "Shtëpi",
    "brief.i.interior": "Interier",
    "brief.i.kitchen": "Kuzhinë",
    "brief.i.furniture": "Mobilje",
    "brief.i.office": "Zyrë",
    "brief.i.facade": "Fasadë",
    "brief.i.garden": "Kopsht",
    "brief.style": "Stili",
    "brief.s.modern": "Modern",
    "brief.s.minimal": "Minimal",
    "brief.s.warm": "I ngrohtë / dru",
    "brief.s.dark": "I errët / kafe",
    "brief.budget": "Buxheti",
    "brief.b1": "Nën €500",
    "brief.b2": "€500 – €1,500",
    "brief.b3": "€1,500 – €4,000",
    "brief.b4": "Mbi €4,000",
    "brief.when": "Kur",
    "brief.w1": "Sa më shpejt",
    "brief.w2": "Brenda një muaji",
    "brief.w3": "Në 3 muaj",
    "brief.w4": "Fleksibël",
    "brief.rooms": "Hapësirat / dhomat",
    "brief.roomsPh": "Dhoma e ndenjes, kuzhina…",
    "brief.basis": "Baza e projektit",
    "brief.basisPh": "Përshkruaj hapësirën, materialet dhe çfarë duhet të ketë finalja…",
    "brief.send": "Dërgo brief-in — ne e përgatisim finalen",
    "brief.ok": "U pranua. Do ta përgatisim propozimin dhe ta dërgojmë finalen.",
    "brief.needInterest": "Zgjidh të paktën një lloj projekti.",
    "theme.cream": "Studio",
    "theme.dark": "Errët",
    "ui.top": "Lart",
    "ui.all": "Të gjitha",
    "ui.results": "dizajne",
    "shop.priceLow": "Çmimi: ulët",
    "shop.priceHigh": "Çmimi: lartë",
    "home.studioTitle": "Koleksioni i studios",
    "home.studioSub": "Karriget dhe studimet e mobiljeve të studios.",
    "home.lookbookTitle": "Lookbook i atelierit",
    "home.loading": "Duke ngarkuar dizajnet…",
    "home.empty": "Ende nuk ka dizajne. Po shfaqet katalogu demo.",
    "shop.title": "Dyqani",
    "shop.sub": "Pjesët e studios si studime dizajni.",
    "shop.search": "Kërko sipas titullit ose bio-s…",
    "shop.filter": "Filtro",
    "gallery.eyebrow": "Puna e studios",
    "gallery.title": "Gjej një hapësirë",
    "gallery.lead": "Zgjidh llojin. Fotot hapen. Nëse njëra të pëlqen, fillo një brief.",
    "gallery.designs": "dizajne",
    "gallery.end": "Fundi i galerisë",
    "gallery.pick": "Çfarë po kërkon?",
    "gallery.all": "Të gjitha",
    "gallery.house": "Shtëpi",
    "gallery.rooms": "Dhoma",
    "gallery.kitchen": "Kuzhinë",
    "gallery.furniture": "Mobilje",
    "gallery.surprise": "Më befaso",
    "gallery.brief": "Fillo një brief",
    "gallery.hookKicker": "Për klientët",
    "gallery.hook": "Të pëlqen një dhomë? Ne e përgatisim finalen nga brief-i yt.",
    "gallery.open": "Hape",
    "saved.title": "Dizajne të ruajtura",
    "saved.sub": "Dizajnet që ke ruajtur.",
    "saved.empty": "Nuk ke ende dizajne të ruajtura.",
    "login.title": "Llogaria",
    "login.sub": "Hyr ose regjistrohu për të ruajtur dhe porositur.",
    "login.tabLogin": "Hyr",
    "login.tabRegister": "Regjistrohu",
    "login.name": "Emri",
    "login.password": "Fjalëkalimi",
    "profile.title": "Profili im",
    "profile.settings": "Cilësimet",
    "profile.orders": "Porositë",
    "profile.ordersSub": "Statusi: në pritje, e konfirmuar, e përfunduar ose e anuluar.",
    "profile.my": "Dizajnet e mia",
    "profile.liked": "Të pëlqyera",
    "profile.sellerOrders": "Kërkesat e klientëve",
    "profile.upload": "Ngarko dizajn",
    "profile.logout": "Dil",
    "profile.save": "Ruaj profilin",
    "upload.title": "Ngarko dizajn për shitje",
    "upload.sub": "Vetëm llogaria e shitësit. Vendos çmim dhe publiko.",
    "upload.designTitle": "Titulli i dizajnit",
    "upload.bio": "Përshkrimi",
    "upload.category": "Kategoria",
    "upload.price": "Çmimi",
    "upload.currency": "Monedha",
    "upload.forSale": "Në shitje",
    "upload.image": "Imazhi",
    "upload.drop": "Lësho imazhin këtu ose kliko",
    "upload.submit": "Ngarko dizajnin",
    "upload.edit": "Ndrysho dizajnin",
    "upload.cancel": "Anulo",
    "card.buy": "Blej",
    "card.share": "Ndaj",
    "detail.comments": "Komente",
    "detail.buyNow": "Blej tani",
    "detail.noBio": "Nuk ka përshkrim për këtë dizajn.",
    "detail.commentPh": "Shkruaj një koment…",
    "detail.loginComment": "Hyr për të komentuar",
    "detail.send": "Dërgo",
    "order.title": "Kërkesë blerjeje",
    "order.submit": "Dërgo kërkesën",
    "forSale": "Në shitje",
    "admin.title": "Paneli admin",
    "admin.sub": "Shto dizajne, menaxho katalogun dhe shiko kërkesat e blerjes.",
    "admin.tabOrders": "Kërkesat e blerjes",
    "admin.tabDesigns": "Të gjitha dizajnet",
    "admin.tabUpload": "Shto dizajn",
    "admin.refresh": "Rifresko",
    "admin.gate": "Duhet login si admin.",
    "admin.noOrders": "Nuk ka ende kërkesa blerjeje.",
    "account.menu": "Llogaria ime",
    "account.data": "Të dhënat e llogarisë",
    "account.orders": "Kërkesat e mia",
    "buy.needLogin": "Hyr në llogari për të dërguar kërkesën e blerjes te admini.",
  },
};

const apiFetch = (input, init = {}) =>
  fetch(input, {
    credentials: "include",
    ...init,
  });

const FALLBACK_DESIGNS = [
  {
    _id: "demo-1",
    title: "Olive Lounge",
    bio: "Mid-century lounge in olive velvet with a honey teak frame.",
    category: "interior",
    imageUrl: "designs/olive-lounge.webp",
    forSale: true,
    featured: true,
    price: 640,
    currency: "EUR",
    priceLabel: "€640.00",
    likeCount: 91,
    saveCount: 44,
    viewCount: 2100,
    shareCount: 19,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-2",
    title: "Jasmine Teak Chair",
    bio: "Sculptural teak and walnut chair with a sweeping back leg.",
    category: "modern",
    imageUrl: "designs/jasmine-teak-chair.webp",
    forSale: true,
    featured: true,
    price: 420,
    currency: "EUR",
    priceLabel: "€420.00",
    likeCount: 67,
    saveCount: 29,
    viewCount: 1400,
    shareCount: 11,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-3",
    title: "Void Origami Chair",
    bio: "Bentwood lounge with mustard lining and built-in book pockets.",
    category: "modern",
    imageUrl: "designs/void-origami-chair.webp",
    forSale: true,
    featured: true,
    price: 380,
    currency: "EUR",
    priceLabel: "€380.00",
    likeCount: 55,
    saveCount: 21,
    viewCount: 1105,
    shareCount: 8,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-4",
    title: "Mobius Walnut Chair",
    bio: "Solid walnut sculpture with a continuous seat-to-leg curve.",
    category: "minimal",
    imageUrl: "designs/mobius-walnut.webp",
    forSale: true,
    featured: true,
    price: 520,
    currency: "EUR",
    priceLabel: "€520.00",
    likeCount: 73,
    saveCount: 31,
    viewCount: 1560,
    shareCount: 12,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-5",
    title: "MS22 Triplex",
    bio: "Organic tripod chair in dark grain, carved as one volume.",
    category: "minimal",
    imageUrl: "designs/ms22-triplex.webp",
    forSale: true,
    featured: true,
    price: 490,
    currency: "EUR",
    priceLabel: "€490.00",
    likeCount: 48,
    saveCount: 20,
    viewCount: 990,
    shareCount: 7,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-6",
    title: "Cream Walnut Lounge",
    bio: "Fluid walnut frame with stacked cream cushions.",
    category: "interior",
    imageUrl: "designs/cream-walnut-lounge.webp",
    forSale: true,
    featured: true,
    price: 450,
    currency: "EUR",
    priceLabel: "€450.00",
    likeCount: 42,
    saveCount: 18,
    viewCount: 920,
    shareCount: 6,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-7",
    title: "Stacking Sculpture Chairs",
    bio: "Japanese woodwork chairs that slide and stack as sculpture.",
    category: "furniture",
    imageUrl: "designs/stacking-chairs.webp",
    forSale: true,
    featured: true,
    price: 560,
    currency: "EUR",
    priceLabel: "€560.00",
    likeCount: 38,
    saveCount: 14,
    viewCount: 780,
    shareCount: 4,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-8",
    title: "Void Cone Chair",
    bio: "Futuristic cone seat on architectural white supports.",
    category: "futuristic",
    imageUrl: "designs/void-cone.webp",
    forSale: true,
    featured: true,
    price: 710,
    currency: "EUR",
    priceLabel: "€710.00",
    likeCount: 120,
    saveCount: 58,
    viewCount: 2800,
    shareCount: 25,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-9",
    title: "Concept Sketch Set",
    bio: "Five studio studies: office, lounge, table, faceted chair and daybed.",
    category: "furniture",
    imageUrl: "designs/concept-sketches.webp",
    forSale: true,
    featured: true,
    price: 95,
    currency: "EUR",
    priceLabel: "€95.00",
    likeCount: 34,
    saveCount: 16,
    viewCount: 640,
    shareCount: 5,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-10",
    title: "Chair Studies",
    bio: "Technical sketches of swivel, cantilever and organic lounge chairs.",
    category: "furniture",
    imageUrl: "designs/chair-studies.webp",
    forSale: true,
    featured: true,
    price: 85,
    currency: "EUR",
    priceLabel: "€85.00",
    likeCount: 28,
    saveCount: 12,
    viewCount: 510,
    shareCount: 3,
    user: { name: "ArchiMuse Studio" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-11",
    title: "Atrium House",
    bio: "A calm modern house with a central light well and long garden views.",
    category: "architecture",
    imageUrl: "designs/atrium-house.jpg",
    forSale: true,
    featured: true,
    price: 890,
    currency: "EUR",
    priceLabel: "€890.00",
    likeCount: 64,
    saveCount: 27,
    viewCount: 1680,
    shareCount: 9,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-12",
    title: "Soft Living Room",
    bio: "Layered cream seating, timber floors and a quiet reading corner.",
    category: "interior",
    imageUrl: "designs/soft-living.jpg",
    forSale: true,
    featured: true,
    price: 540,
    currency: "EUR",
    priceLabel: "€540.00",
    likeCount: 51,
    saveCount: 22,
    viewCount: 1320,
    shareCount: 8,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-13",
    title: "Linen Interior",
    bio: "Neutral textile room with sculptural lighting and soft shadows.",
    category: "interior",
    imageUrl: "designs/linen-interior.jpg",
    forSale: true,
    featured: true,
    price: 470,
    currency: "EUR",
    priceLabel: "€470.00",
    likeCount: 44,
    saveCount: 19,
    viewCount: 980,
    shareCount: 6,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-14",
    title: "Gallery Hall",
    bio: "A long hall treated as a gallery — stone, art and measured light.",
    category: "interior",
    imageUrl: "designs/gallery-hall.jpg",
    forSale: true,
    featured: false,
    price: 610,
    currency: "EUR",
    priceLabel: "€610.00",
    likeCount: 39,
    saveCount: 15,
    viewCount: 870,
    shareCount: 5,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-15",
    title: "Stone Facade",
    bio: "Civic architecture study: stone, rhythm and deep window recesses.",
    category: "architecture",
    imageUrl: "designs/stone-facade.jpg",
    forSale: true,
    featured: true,
    price: 760,
    currency: "EUR",
    priceLabel: "€760.00",
    likeCount: 72,
    saveCount: 30,
    viewCount: 1900,
    shareCount: 11,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-16",
    title: "City Pavilion",
    bio: "Compact public pavilion with a clear roof line and open corners.",
    category: "architecture",
    imageUrl: "designs/city-pavilion.jpg",
    forSale: true,
    featured: false,
    price: 680,
    currency: "EUR",
    priceLabel: "€680.00",
    likeCount: 36,
    saveCount: 14,
    viewCount: 740,
    shareCount: 4,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-17",
    title: "Oak Kitchen",
    bio: "Warm oak kitchen with a long island and morning light.",
    category: "interior",
    imageUrl: "designs/oak-kitchen.jpg",
    forSale: true,
    featured: true,
    price: 520,
    currency: "EUR",
    priceLabel: "€520.00",
    likeCount: 58,
    saveCount: 25,
    viewCount: 1410,
    shareCount: 7,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-18",
    title: "Quiet Bedroom",
    bio: "A rest room in linen, wood and a single bedside lamp.",
    category: "interior",
    imageUrl: "designs/quiet-bedroom.jpg",
    forSale: true,
    featured: false,
    price: 390,
    currency: "EUR",
    priceLabel: "€390.00",
    likeCount: 33,
    saveCount: 13,
    viewCount: 690,
    shareCount: 3,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-19",
    title: "Studio Office",
    bio: "Open workplace with timber, glass and a long work table.",
    category: "interior",
    imageUrl: "designs/studio-office.jpg",
    forSale: true,
    featured: false,
    price: 430,
    currency: "EUR",
    priceLabel: "€430.00",
    likeCount: 29,
    saveCount: 11,
    viewCount: 620,
    shareCount: 3,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-20",
    title: "Courtyard Villa",
    bio: "House organised around a planted courtyard and a pool edge.",
    category: "architecture",
    imageUrl: "designs/courtyard-villa.jpg",
    forSale: true,
    featured: true,
    price: 940,
    currency: "EUR",
    priceLabel: "€940.00",
    likeCount: 81,
    saveCount: 36,
    viewCount: 2100,
    shareCount: 14,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-21",
    title: "Dining Alcove",
    bio: "An intimate dining niche with a round table and low pendant.",
    category: "interior",
    imageUrl: "designs/dining-alcove.jpg",
    forSale: true,
    featured: false,
    price: 360,
    currency: "EUR",
    priceLabel: "€360.00",
    likeCount: 27,
    saveCount: 10,
    viewCount: 540,
    shareCount: 2,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
  {
    _id: "demo-22",
    title: "Sculptural Seat",
    bio: "A single lounge chair study — form, comfort and material.",
    category: "furniture",
    imageUrl: "designs/sculptural-seat.jpg",
    forSale: true,
    featured: true,
    price: 310,
    currency: "EUR",
    priceLabel: "€310.00",
    likeCount: 46,
    saveCount: 18,
    viewCount: 880,
    shareCount: 5,
    user: { name: "Verda Mjekiqi" },
    source: "curated",
    isLiked: false,
    isSaved: false,
  },
];

let currentLang = localStorage.getItem(LANG_KEY) || "en";

const t = (key) => I18N[currentLang]?.[key] || I18N.en[key] || key;

const applyLanguage = (lang) => {
  currentLang = lang === "sq" ? "sq" : "en";
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.setAttribute("placeholder", t(key));
  });
};

const setupLanguage = () => {
  applyLanguage(currentLang);
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });
};

let modeButtons = document.querySelectorAll(".mode-btn");
let activeCategory = "all";
const userBadge = document.getElementById("userBadge");
const pinsGrid = document.getElementById("pinsGrid");
const homeDecorGrid = document.getElementById("homeDecorGrid");
const STUDIO_IMAGE = /designs\//i;

const isStudioPin = (pin) => STUDIO_IMAGE.test(String(pin?.imageUrl || ""));

let roomFilter = "all";

const matchRoom = (pin, room = "all") => {
  if (!room || room === "all") return true;
  const hay = `${pin.title || ""} ${pin.bio || ""} ${pin.category || ""}`.toLowerCase();
  if (room === "house") return pin.category === "architecture";
  if (room === "rooms") return pin.category === "interior" && !/kitchen|kuzhin/.test(hay);
  if (room === "kitchen") return /kitchen|kuzhin/.test(hay);
  if (room === "furniture") return ["furniture", "modern", "minimal", "futuristic"].includes(pin.category);
  return pin.category === room;
};

const filterStudioCatalog = (pins = FALLBACK_DESIGNS) => {
  const homeSearch = document.getElementById("homeSearch");
  const search = (searchInput?.value || homeSearch?.value || "").trim().toLowerCase();
  const category = isProjectsPage
    ? "all"
    : categoryFilter?.value || projectCategoryFilter?.value || activeCategory || "all";
  const filtered = pins.filter((pin) => {
    if (!isStudioPin(pin)) return false;
    if (isProjectsPage && !matchRoom(pin, roomFilter)) return false;
    const matchCat = !category || category === "all" || pin.category === category;
    const hay = `${pin.title || ""} ${pin.bio || ""}`.toLowerCase();
    const matchSearch = !search || hay.includes(search);
    return matchCat && matchSearch;
  });
  const sort = sortFilter?.value || "latest";
  const list = [...filtered];
  if (sort === "price-asc") list.sort((a, b) => (a.price || 0) - (b.price || 0));
  else if (sort === "price-desc") list.sort((a, b) => (b.price || 0) - (a.price || 0));
  else if (sort === "most-liked") list.sort((a, b) => (b.likeCount || 0) - (a.likeCount || 0));
  else if (sort === "most-saved") list.sort((a, b) => (b.saveCount || 0) - (a.saveCount || 0));
  else if (sort === "most-viewed") list.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
  return list;
};

const updateCatalogCount = (count) => {
  const el = document.getElementById("catalogCount");
  if (el) el.textContent = String(count);
};
const projectsGrid = document.getElementById("projectsGrid");
const featuredProjects = document.getElementById("featuredProjects");
const projectCategoryFilter = document.getElementById("projectCategoryFilter");
const projectsTotalEl = document.getElementById("projectsTotal");
const projectsEndHint = document.getElementById("projectsEndHint");
const isProjectsPage = document.body.classList.contains("projects-page");
const myPinsGrid = document.getElementById("myPinsGrid");
const savedPinsGrid = document.getElementById("savedPinsGrid");
const profileMyGrid = document.getElementById("profileMyGrid");
const profileSavedGrid = document.getElementById("profileSavedGrid");
const profileLikedGrid = document.getElementById("profileLikedGrid");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const feedSkeleton = document.getElementById("feedSkeleton");
const editModal = document.getElementById("editModal");
const editPinForm = document.getElementById("editPinForm");
const editPinId = document.getElementById("editPinId");
const editTitle = document.getElementById("editTitle");
const editBio = document.getElementById("editBio");
const editCategory = document.getElementById("editCategory");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const pinDetailModal = document.getElementById("pinDetailModal");
const pinDetailContent = document.getElementById("pinDetailContent");
const closeDetailBtn = document.getElementById("closeDetailBtn");
const profileOrdersList = document.getElementById("profileOrdersList");
const sellerOrdersList = document.getElementById("sellerOrdersList");
const profileOrdersPanel = document.getElementById("profileOrdersPanel");
const sellerOrdersPanel = document.getElementById("sellerOrdersPanel");
let currentUser = null;
let activeDetailPin = null;
let usingFallbackCatalog = false;

const feedState = {
  page: 1,
  limit: 24,
  loading: false,
  hasMore: true,
};

const projectsState = {
  page: 1,
  limit: 20,
  sort: "trending",
  category: "all",
  loading: false,
  hasMore: true,
};

const applyTheme = (theme) => {
  document.body.classList.remove("theme-light", "theme-cream", "theme-dark");
  document.body.classList.add(`theme-${theme}`);
  document.querySelectorAll(".mode-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === theme);
  });
};

const initTheme = () => {
  const topRight = document.querySelector(".topbar-right");
  if (topRight && !document.querySelector(".mode-switch")) {
    const wrap = document.createElement("div");
    wrap.className = "mode-switch";
    wrap.setAttribute("aria-label", "Theme");
    wrap.innerHTML = `
      <button type="button" class="mode-btn" data-theme="cream" data-i18n="theme.cream">${t("theme.cream")}</button>
      <button type="button" class="mode-btn" data-theme="dark" data-i18n="theme.dark">${t("theme.dark")}</button>
    `;
    topRight.prepend(wrap);
  }
  modeButtons = document.querySelectorAll(".mode-btn");
  const savedTheme = localStorage.getItem(THEME_KEY) || "cream";
  applyTheme(savedTheme);
  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = button.dataset.theme;
      localStorage.setItem(THEME_KEY, nextTheme);
      applyTheme(nextTheme);
    });
  });
};

const updateUserBadge = async () => {
  try {
    const response = await apiFetch("/api/me");
    const data = await response.json();
    currentUser = data.user || null;
    if (userBadge) {
      userBadge.textContent = data.user ? `Hi, ${data.user.name}` : "Guest";
    }
    updateNavAuth();
  } catch (_error) {
    currentUser = null;
    if (userBadge) userBadge.textContent = "Guest";
    updateNavAuth();
  }
};

const logoutUser = async () => {
  try {
    await apiFetch("/api/logout", { method: "POST" });
  } catch (_error) {
    /* ignore */
  }
  currentUser = null;
  window.location.href = "index.html";
};

const setupPublicChrome = () => {
  document.querySelectorAll('nav a[href="login.html"], nav a[href="saved.html"], nav a[href="profile.html"], #userBadge, #accountMenuBtn').forEach((el) => {
    el.classList.add("hidden");
  });
  const right = document.querySelector(".topbar-right");
  if (right && !document.querySelector(".cv-icon")) {
    const icon = document.createElement("a");
    icon.href = "cv.html";
    icon.className = "cv-icon";
    icon.setAttribute("aria-label", "CV");
    icon.title = "CV";
    icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.1"/><path d="M5.2 19.2c1.5-3.2 3.9-5 6.8-5s5.3 1.8 6.8 5"/></svg>';
    right.prepend(icon);
  }
};

const updateNavAuth = () => {
  setupPublicChrome();
  const loginLink = document.querySelector('nav a[href="login.html"], nav a[href="profile.html"][data-i18n="nav.login"], nav a[data-nav-auth]');
  const nav = document.querySelector("nav.main-nav, nav[data-nav], nav");

  if (nav && currentUser?.isAdmin && !nav.querySelector('a[href="admin.html"]')) {
    const adminLink = document.createElement("a");
    adminLink.href = "admin.html";
    adminLink.textContent = "Admin";
    nav.insertBefore(adminLink, nav.lastElementChild);
  }

  if (loginLink) {
    if (currentUser) {
      loginLink.href = "profile.html";
      loginLink.textContent = t("nav.profile");
      loginLink.setAttribute("data-i18n", "nav.profile");
      loginLink.classList.toggle("active", /profile\.html/.test(window.location.pathname));
    } else {
      loginLink.href = "login.html";
      loginLink.textContent = t("nav.login");
      loginLink.setAttribute("data-i18n", "nav.login");
      loginLink.classList.toggle("active", /login\.html/.test(window.location.pathname));
    }
  }

  if (window.location.pathname.endsWith("login.html") && currentUser) {
    window.location.replace("profile.html");
    return;
  }

  ensureAccountMenuButton();

  if (userBadge) {
    if (currentUser) {
      userBadge.textContent = currentUser.name;
      userBadge.classList.add("user-badge--auth");
      userBadge.href = "profile.html";
    } else {
      userBadge.textContent = "Guest";
      userBadge.classList.remove("user-badge--auth");
      userBadge.href = "login.html";
    }
  }

  document.querySelectorAll(".seller-only, .admin-only").forEach((el) => {
    el.classList.toggle("hidden", !(currentUser && currentUser.isAdmin));
  });

  if (currentUser) {
    updateAccountDrawerContent();
    bindAccountDrawerEvents();
  } else {
    closeAccountDrawer();
  }

  refreshProfileForm();
  if (document.body.classList.contains("admin-page")) setupAdminPanel();
};

const ensureAccountMenuButton = () => {};

let accountDrawerBound = false;

const closeAccountDrawer = () => {
  const drawer = document.getElementById("accountDrawer");
  const overlay = document.getElementById("accountOverlay");
  const btn = document.getElementById("authBurgerBtn");
  drawer?.classList.remove("open");
  overlay?.classList.remove("open");
  btn?.classList.remove("open");
  btn?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("account-drawer-open");
};

const openAccountDrawer = () => {
  ensureAccountDrawerExists();
  const drawer = document.getElementById("accountDrawer");
  const overlay = document.getElementById("accountOverlay");
  const btn = document.getElementById("accountMenuBtn");
  updateAccountDrawerContent();
  drawer?.classList.add("open");
  overlay?.classList.add("open");
  btn?.classList.add("open");
  btn?.setAttribute("aria-expanded", "true");
  document.body.classList.add("account-drawer-open");
};

const ensureAccountDrawerExists = () => {
  if (document.getElementById("accountDrawer")) return;
  const overlay = document.createElement("div");
  overlay.id = "accountOverlay";
  overlay.className = "account-overlay";
  const drawer = document.createElement("aside");
  drawer.id = "accountDrawer";
  drawer.className = "account-drawer";
  drawer.setAttribute("aria-label", "Account menu");
  document.body.appendChild(overlay);
  document.body.appendChild(drawer);
};

const setupAccountDrawer = () => {
  ensureAccountDrawerExists();
  bindAccountDrawerEvents();
};

const updateAccountDrawerContent = () => {
  const drawer = document.getElementById("accountDrawer");
  if (!drawer || !currentUser) return;

  const roleLabel =
    currentUser.role === "admin"
      ? "Admin"
      : currentUser.isSeller
        ? currentLang === "sq"
          ? "Shitës"
          : "Seller"
        : currentLang === "sq"
          ? "Klient"
          : "Client";
  const joined = currentUser.createdAt
    ? new Date(currentUser.createdAt).toLocaleDateString(currentLang === "sq" ? "sq-AL" : "en-US")
    : "—";

  drawer.innerHTML = `
    <div class="account-drawer-header">
      <div class="account-drawer-user">
        <span class="user-avatar user-avatar--lg">${escapeHtml(currentUser.initials || currentUser.name?.[0] || "U")}</span>
        <div>
          <strong>${escapeHtml(currentUser.name)}</strong>
          <p>${escapeHtml(roleLabel)}</p>
        </div>
      </div>
      <button type="button" class="account-drawer-close" aria-label="Close">×</button>
    </div>
    <div class="account-drawer-body">
      <section class="drawer-section">
        <h4>${escapeHtml(t("account.data"))}</h4>
        <table class="account-data-table">
          <tbody>
            <tr><th>${currentLang === "sq" ? "Emri" : "Name"}</th><td>${escapeHtml(currentUser.name || "—")}</td></tr>
            <tr><th>Email</th><td>${escapeHtml(currentUser.email || "—")}</td></tr>
            <tr><th>Bio</th><td>${escapeHtml(currentUser.bio || "—")}</td></tr>
            <tr><th>${currentLang === "sq" ? "Roli" : "Role"}</th><td>${escapeHtml(roleLabel)}</td></tr>
            <tr><th>${currentLang === "sq" ? "Porosi" : "Orders"}</th><td>${currentUser.orderCount ?? 0}</td></tr>
            <tr><th>${currentLang === "sq" ? "Të ruajtura" : "Saved"}</th><td>${currentUser.savedCount ?? 0}</td></tr>
            <tr><th>${currentLang === "sq" ? "Të pëlqyera" : "Liked"}</th><td>${currentUser.likedCount ?? 0}</td></tr>
            <tr><th>${currentLang === "sq" ? "Anëtar nga" : "Joined"}</th><td>${escapeHtml(joined)}</td></tr>
          </tbody>
        </table>
      </section>

      <section class="drawer-section">
        <h4>${currentLang === "sq" ? "Lidhje të shpejta" : "Quick links"}</h4>
        <a href="profile.html#orders" class="drawer-link">${escapeHtml(t("account.orders"))}</a>
        <a href="saved.html" class="drawer-link">${escapeHtml(t("nav.saved"))}</a>
        <a href="profile.html#settings" class="drawer-link">${escapeHtml(t("profile.settings"))}</a>
        ${currentUser.isAdmin ? '<a href="admin.html" class="drawer-link drawer-link--primary">Admin panel</a>' : ""}
        ${currentUser.isAdmin ? `<a href="upload.html" class="drawer-link">${escapeHtml(t("profile.upload"))}</a>` : ""}
      </section>

      <button type="button" id="drawerLogout" class="drawer-logout">${escapeHtml(t("profile.logout"))}</button>
    </div>
  `;

  drawer.querySelector(".account-drawer-close")?.addEventListener("click", closeAccountDrawer);
  drawer.querySelector("#drawerLogout")?.addEventListener("click", logoutUser);
  drawer.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", () => closeAccountDrawer());
  });
};

const bindAccountDrawerEvents = () => {
  if (accountDrawerBound) return;
  accountDrawerBound = true;

  document.getElementById("accountOverlay")?.addEventListener("click", closeAccountDrawer);

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("#accountMenuBtn, #authBurgerBtn");
    if (!btn) return;
    if (!currentUser) {
      window.location.href = "login.html";
      return;
    }
    const drawer = document.getElementById("accountDrawer");
    if (drawer?.classList.contains("open")) closeAccountDrawer();
    else openAccountDrawer();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAccountDrawer();
  });
};

const toggleVideoBackground = (enabled) => {
  const wrap = document.getElementById("siteVideoBg");
  if (!wrap) return;
  wrap.classList.toggle("hidden", !enabled);
  const video = wrap.querySelector("video");
  if (video) {
    if (enabled) video.play().catch(() => {});
    else video.pause();
  }
};

const setupVideoBackground = () => {
  if (document.getElementById("siteVideoBg")) return;

  const enabled = localStorage.getItem("archimuse-video-bg") === "on";
  const wrap = document.createElement("div");
  wrap.id = "siteVideoBg";
  wrap.className = `site-video-bg${enabled ? "" : " hidden"}`;
  wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML = `
    <video autoplay muted loop playsinline poster="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920&q=80">
      <source src="https://cdn.coverr.co/videos/coverr-modern-glass-building-4638/1080p.mp4" type="video/mp4" />
      <source src="https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_24fps.mp4" type="video/mp4" />
    </video>
    <div class="site-video-overlay"></div>
  `;
  document.body.prepend(wrap);

  const video = wrap.querySelector("video");
  if (video && enabled) {
    video.play().catch(() => {});
  }
};

const setupBurgerMenu = () => {
  const topbar = document.querySelector(".topbar");
  const nav = topbar?.querySelector("nav");
  if (!topbar || !nav || document.getElementById("burgerBtn")) return;

  nav.classList.add("main-nav");

  const burger = document.createElement("button");
  burger.id = "burgerBtn";
  burger.className = "burger-btn";
  burger.type = "button";
  burger.setAttribute("aria-label", "Open menu");
  burger.setAttribute("aria-expanded", "false");
  burger.innerHTML = "<span></span><span></span><span></span>";

  const overlay = document.createElement("div");
  overlay.className = "nav-overlay";
  overlay.id = "navOverlay";

  topbar.insertBefore(burger, nav);
  document.body.appendChild(overlay);

  const openMenu = () => {
    burger.classList.add("open");
    nav.classList.add("open");
    overlay.classList.add("open");
    burger.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  };

  const closeMenu = () => {
    burger.classList.remove("open");
    nav.classList.remove("open");
    overlay.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };

  burger.addEventListener("click", () => {
    if (burger.classList.contains("open")) closeMenu();
    else openMenu();
  });

  overlay.addEventListener("click", closeMenu);

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 1024) closeMenu();
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1180) closeMenu();
  });

  nav.querySelectorAll('a[href*="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 1180) closeMenu();
    });
  });
};

const setupPageDecor = () => {
  // Keep pages clean — no floating decorative overlays.
};

const ensureSiteFooter = () => {
  if (document.getElementById("siteFooter")) return;
  if (document.body.classList.contains("admin-page")) return;
  const year = new Date().getFullYear();
  const footer = document.createElement("footer");
  footer.id = "siteFooter";
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="site-footer-grid">
      <div>
        <a class="foot-brand" href="index.html">ArchiMuse</a>
        <p data-i18n="footer.tag">${escapeHtml(t("footer.tag"))}</p>
      </div>
      <div>
        <h3 data-i18n="footer.explore">${escapeHtml(t("footer.explore"))}</h3>
        <ul>
          <li><a href="projects.html" data-i18n="nav.projects">${escapeHtml(t("nav.projects"))}</a></li>
          <li><a href="explore.html" data-i18n="nav.shop">${escapeHtml(t("nav.shop"))}</a></li>
          <li><a href="index.html#services" data-i18n="nav.services">${escapeHtml(t("nav.services"))}</a></li>
        </ul>
      </div>
      <div>
        <h3 data-i18n="footer.studio">${escapeHtml(t("footer.studio"))}</h3>
        <ul>
          <li><a href="index.html#about" data-i18n="nav.about">${escapeHtml(t("nav.about"))}</a></li>
          <li><a href="cv.html">CV</a></li>
          <li><a href="index.html#projectBrief" data-i18n="brief.cta">${escapeHtml(t("brief.cta"))}</a></li>
        </ul>
      </div>
      <div>
        <h3 data-i18n="footer.connect">${escapeHtml(t("footer.connect"))}</h3>
        <ul>
          <li><a href="https://www.instagram.com/verdamjekiqi/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href="https://www.linkedin.com/in/verda-mjekiqi-813731222" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="index.html#projectBrief" data-i18n="nav.contact">${escapeHtml(t("nav.contact"))}</a></li>
        </ul>
      </div>
    </div>
    <div class="site-footer-bottom">
      <span>© ${year} ArchiMuse. <span data-i18n="footer.rights">${escapeHtml(t("footer.rights"))}</span></span>
      <span>Prishtinë, Kosovë</span>
    </div>
  `;
  document.body.appendChild(footer);
};

const setupRevealOnScroll = () => {
  const nodes = [...document.querySelectorAll(".reveal, .service-row, .how-card, .trust-quote, .about-copy, .about-media, .cta-band, .section-intro, .section-header, .brief-intro, .brief-wizard")];
  if (!nodes.length) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  nodes.forEach((el) => el.classList.add("reveal-on-scroll"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  nodes.forEach((el) => io.observe(el));
};

const safeJsonParse = (raw, fallback) => {
  try {
    const value = JSON.parse(raw);
    return value == null ? fallback : value;
  } catch (_error) {
    return fallback;
  }
};

const escapeHtml = (value) =>
  String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const truncate = (text, max = 120) => {
  const value = String(text || "").trim();
  if (value.length <= max) return value;
  return `${value.slice(0, max).trim()}…`;
};

const categoryLabel = (category) => {
  const labels = {
    modern: "Modern",
    minimal: "Minimal",
    brutalist: "Brutalist",
    interior: "Interior",
    landscape: "Landscape",
    futuristic: "Futuristic",
    furniture: "Furniture",
    architecture: "Architecture",
    general: "General",
  };
  return labels[category] || category;
};

const sourceBadge = (pin) => {
  const featured = pin.featured ? `<span class="pin-badge featured">Studio</span>` : "";
  if (pin.forSale !== false) return `${featured}<span class="pin-badge curated">${escapeHtml(t("forSale"))}</span>`;
  return `${featured}<span class="pin-badge upload">Studio</span>`;
};

const priceBadge = (pin) => {
  if (!pin.forSale) return "";
  return `<span class="pin-price">${escapeHtml(pin.priceLabel || `${pin.price || 0} ${pin.currency || "EUR"}`)}</span>`;
};

const showSkeleton = (count = 6, append = false) => {
  if (!feedSkeleton) return;
  const markup = Array.from({ length: count })
    .map(
      () => `
      <article class="pin-card skeleton-card">
        <div class="skeleton-image"></div>
        <div class="pin-meta">
          <div class="skeleton-line"></div>
          <div class="skeleton-line short"></div>
        </div>
      </article>
    `
    )
    .join("");

  if (!append) {
    feedSkeleton.innerHTML = markup;
  } else {
    feedSkeleton.insertAdjacentHTML("beforeend", markup);
  }
  feedSkeleton.classList.remove("hidden");
};

const hideSkeleton = () => {
  if (!feedSkeleton) return;
  feedSkeleton.classList.add("hidden");
  feedSkeleton.innerHTML = "";
  feedSkeleton.setAttribute("aria-hidden", "true");
};

const setupAuthForm = () => {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  const loginTab = document.getElementById("loginTab");
  const registerTab = document.getElementById("registerTab");
  const nameFieldWrap = document.getElementById("nameFieldWrap");
  const nameInput = document.getElementById("name");
  const submitBtn = document.getElementById("authSubmitBtn");
  const messageEl = document.getElementById("loginMessage");
  let authMode = "login";

  const switchMode = (mode) => {
    authMode = mode;
    const isRegister = mode === "register";
    loginTab.classList.toggle("active", !isRegister);
    registerTab.classList.toggle("active", isRegister);
    nameFieldWrap.classList.toggle("hidden", !isRegister);
    nameInput.required = isRegister;
    submitBtn.textContent = isRegister ? "Register" : "Login";
  };

  loginTab?.addEventListener("click", () => switchMode("login"));
  registerTab?.addEventListener("click", () => switchMode("register"));

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(loginForm);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      password: String(formData.get("password") || ""),
    };

    try {
      const endpoint = authMode === "register" ? "/api/register" : "/api/login";
      const response = await apiFetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data = null;
      try {
        data = await response.json();
      } catch (_error) {
        messageEl.textContent =
          currentLang === "sq"
            ? "Serveri nuk u përgjigj. Kontrollo MONGO_URI në Netlify."
            : "Server did not respond. Check MONGO_URI on Netlify.";
        messageEl.style.color = "#a02727";
        return;
      }
      messageEl.textContent = data.message || (data.ok ? "OK" : "Login failed");
      messageEl.style.color = data.ok ? "#137b26" : "#a02727";
      if (data.ok) {
        await updateUserBadge();
        loginForm.reset();
        if (authMode === "register") switchMode("login");
        else window.location.href = "profile.html";
      }
    } catch (_error) {
      messageEl.textContent = "Network error. Please try again.";
      messageEl.style.color = "#a02727";
    }
  });
};

const pinCardMarkup = (pin, options = {}) => {
  const layout = options.masonry ? "pin-card masonry-pin animate-card" : "pin-card animate-card";
  const editable = options.editable
    ? `<button class="small-btn" data-action="edit" data-id="${pin._id}" data-title="${encodeURIComponent(pin.title)}" data-bio="${encodeURIComponent(pin.bio || "")}" data-category="${encodeURIComponent(pin.category || "general")}">Edit</button>`
    : "";
  const deletable = options.deletable
    ? `<button class="small-btn danger" data-action="delete" data-id="${pin._id}">Delete</button>`
    : "";
  const bioPreview = pin.bio ? `<p class="pin-bio">${escapeHtml(truncate(pin.bio, 100))}</p>` : "";

  return `
    <article class="${layout}" data-pin-id="${pin._id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(pin.title)}">
      <div class="pin-image-wrap">
        <img src="${pin.imageUrl}" alt="${escapeHtml(pin.title)}" loading="lazy" />
        <div class="pin-overlay">
          <h3>${escapeHtml(pin.title)}</h3>
          ${bioPreview}
          ${priceBadge(pin)}
        </div>
      </div>
      <div class="pin-meta">
        <div class="pin-meta-top">
          ${sourceBadge(pin)}
          <span class="pin-category">${escapeHtml(categoryLabel(pin.category))}</span>
          ${priceBadge(pin)}
        </div>
        <h3>${escapeHtml(pin.title)}</h3>
        ${bioPreview}
        <p class="pin-author">By ${escapeHtml(pin.user?.name || "Studio")}</p>
        <div class="pin-actions">
          <button class="small-btn ${pin.isLiked ? "active" : ""}" data-action="like" data-id="${pin._id}">
            ♥ ${pin.likeCount || 0}
          </button>
          <button class="small-btn ${pin.isSaved ? "active" : ""}" data-action="save" data-id="${pin._id}">
            ★ ${pin.saveCount || 0}
          </button>
          <button class="small-btn" data-action="share" data-id="${pin._id}">↗ ${escapeHtml(t("card.share"))}</button>
          ${pin.forSale !== false ? `<button class="small-btn buy-btn" data-action="buy" data-id="${pin._id}" data-title="${encodeURIComponent(pin.title)}" data-price="${escapeHtml(pin.priceLabel || "")}">${escapeHtml(t("card.buy"))}</button>` : ""}
          ${editable}
          ${deletable}
        </div>
      </div>
    </article>
  `;
};

const formatViews = (count) => {
  const n = Number(count) || 0;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
};

const lookCardMarkup = (pin, index = 0) => {
  const wide = index === 0 ? " is-wide" : "";
  return `
    <article class="look-card${wide} animate-card" data-pin-id="${pin._id}" tabindex="0" role="button" aria-label="${escapeHtml(pin.title)}" style="--delay:${Math.min(index * 0.05, 0.45)}s">
      <img src="${pin.imageUrl}" alt="${escapeHtml(pin.title)}" loading="lazy" />
      <div class="look-card-veil">
        <h3>${escapeHtml(pin.title)}</h3>
        <p>${escapeHtml(truncate(pin.bio || "", 90))}</p>
        <span>${escapeHtml(t("gallery.open"))}</span>
      </div>
    </article>
  `;
};

const projectCardMarkup = (pin, index = 0) => lookCardMarkup(pin, index);

const featuredCardMarkup = (pin, rank) => `
  <article class="featured-card animate-card" data-pin-id="${pin._id}" tabindex="0" role="button" style="--delay:${rank * 0.1}s">
    <span class="featured-rank">#${rank + 1}</span>
    <img src="${pin.imageUrl}" alt="${escapeHtml(pin.title)}" loading="lazy" />
    <div class="featured-overlay">
      <span class="pin-badge featured">Studio</span>
      <h3>${escapeHtml(pin.title)}</h3>
      <p>👁 ${formatViews(pin.viewCount)} · ♥ ${pin.likeCount || 0}</p>
    </div>
  </article>
`;

const renderIntoGrid = (grid, pins, emptyMessage, options = {}) => {
  if (!grid) return;
  if (!pins.length) {
    grid.innerHTML = `<p class="empty-state">${emptyMessage}</p>`;
    return;
  }
  grid.innerHTML = pins.map((pin) => pinCardMarkup(pin, options)).join("");
};

const renderPins = (pins, append = false) => {
  if (!pinsGrid) return;
  if (!pins.length && !append) {
    pinsGrid.innerHTML = "<p class='empty-state'>No designs found for this filter.</p>";
    updateCatalogCount(0);
    return;
  }
  const markup = pins.map((pin) => pinCardMarkup(pin, { masonry: true })).join("");
  if (append) {
    pinsGrid.insertAdjacentHTML("beforeend", markup);
  } else {
    pinsGrid.innerHTML = markup;
  }
  updateCatalogCount(pins.length);
  observeAnimatedCards();
};

const renderHomeDecor = (pins, append = false) => {
  if (!homeDecorGrid) return;
  if (!pins.length && !append) {
    homeDecorGrid.innerHTML = "<p class='empty-state'>Loading inspiration…</p>";
    return;
  }
  const markup = pins.map((pin) => pinCardMarkup(pin, { masonry: true })).join("");
  if (append) {
    homeDecorGrid.insertAdjacentHTML("beforeend", markup);
  } else {
    homeDecorGrid.innerHTML = markup;
  }
  updateCatalogCount(pins.length);
  observeAnimatedCards();
};

const renderProjects = (pins, append = false) => {
  if (!projectsGrid) return;
  if (!pins.length && !append) {
    projectsGrid.innerHTML = "<p class='empty-state'>Nuk u gjetën projekte.</p>";
    return;
  }
  const startIndex = append ? projectsGrid.querySelectorAll(".look-card").length : 0;
  const markup = pins.map((pin, i) => lookCardMarkup(pin, startIndex + i)).join("");
  if (append) {
    projectsGrid.insertAdjacentHTML("beforeend", markup);
  } else {
    projectsGrid.innerHTML = markup;
  }
  observeAnimatedCards();
};

const renderFeaturedProjects = (pins) => {
  if (!featuredProjects) return;
  const top = [...pins].sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0)).slice(0, 3);
  if (!top.length) {
    featuredProjects.innerHTML = "";
    return;
  }
  featuredProjects.innerHTML = top.map((pin, i) => featuredCardMarkup(pin, i)).join("");
  observeAnimatedCards();
};

const loadProjects = async ({ append = false } = {}) => {
  if (!projectsGrid) return;
  if (projectsState.loading) return;
  projectsState.loading = true;
  if (!append) showSkeleton(8, false);
  else showSkeleton(4, true);

  try {
    const params = new URLSearchParams();
    params.set("sort", projectsState.sort);
    params.set("category", projectsState.category);
    params.set("page", String(projectsState.page));
    params.set("limit", String(projectsState.limit));
    const response = await apiFetch(`/api/projects?${params}`);
    if (!response.ok) throw new Error("api");
    const data = await response.json();
    let pins = data.pins || [];

    pins = filterStudioCatalog(FALLBACK_DESIGNS);
    if (projectsTotalEl) projectsTotalEl.textContent = String(pins.length);
    if (!append) renderFeaturedProjects(pins);
    renderProjects(pins, append);
    projectsState.hasMore = false;
    if (projectsEndHint) {
      projectsEndHint.classList.toggle("hidden", !projectsState.hasMore);
    }
  } catch (_error) {
    if (!append) {
      const studio = filterStudioCatalog(FALLBACK_DESIGNS);
      if (projectsTotalEl) projectsTotalEl.textContent = String(studio.length);
      renderFeaturedProjects(studio);
      renderProjects(studio, false);
      projectsState.hasMore = false;
    }
  } finally {
    hideSkeleton();
    projectsState.loading = false;
  }
};

const renderMyPins = (pins) => {
  renderIntoGrid(myPinsGrid, pins, "You have no designs yet.", { editable: true, deletable: true, masonry: true });
  renderIntoGrid(profileMyGrid, pins, "You have no designs yet.", { editable: true, deletable: true, masonry: true });
};

const renderSavedPins = (pins) => {
  renderIntoGrid(savedPinsGrid, pins, "You do not have saved designs yet.", { masonry: true });
  renderIntoGrid(profileSavedGrid, pins, "You do not have saved designs yet.", { masonry: true });
};

const renderLikedPins = (pins) => {
  renderIntoGrid(profileLikedGrid, pins, "You do not have liked designs yet.", { masonry: true });
};

const loadPins = async ({ append = false, limit, category, sort } = {}) => {
  if (isProjectsPage) return;
  const activeGrid = pinsGrid || homeDecorGrid;
  if (!activeGrid) return;
  if (feedState.loading) return;
  feedState.loading = true;
  const alreadyPainted = !!activeGrid.querySelector(".pin-card");
  if (!alreadyPainted) {
    if (!append) showSkeleton(activeGrid === pinsGrid ? 6 : 8, false);
    else showSkeleton(4, true);
  }
  try {
    const params = new URLSearchParams();
    if (searchInput?.value?.trim()) params.set("search", searchInput.value.trim());
    if (categoryFilter?.value) params.set("category", categoryFilter.value);
    if (sortFilter?.value) params.set("sort", sortFilter.value);
    if (category) params.set("category", category);
    if (sort) params.set("sort", sort);
    params.set("page", String(feedState.page));
    params.set("limit", String(limit || feedState.limit));
    const query = params.toString();
    const response = await apiFetch(`/api/pins${query ? `?${query}` : ""}`);
    if (!response.ok) throw new Error("api");
    const data = await response.json();
    let pins = data.pins || [];

    usingFallbackCatalog = true;
    pins = filterStudioCatalog(FALLBACK_DESIGNS);
    feedState.hasMore = false;

    if (pinsGrid) renderPins(pins, append);
    else if (homeDecorGrid) renderHomeDecor(pins, append);
  } catch (_error) {
    usingFallbackCatalog = true;
    feedState.hasMore = false;
    const studio = filterStudioCatalog(FALLBACK_DESIGNS);
    if (!append && activeGrid) {
      if (pinsGrid) renderPins(studio, false);
      else if (homeDecorGrid) renderHomeDecor(studio, false);
    }
  } finally {
    hideSkeleton();
    feedState.loading = false;
  }
};

const loadMyPins = async () => {
  if (!myPinsGrid && !profileMyGrid) return;
  try {
    const response = await apiFetch("/api/my-pins");
    const data = await response.json();
    if (!data.ok) {
      if (myPinsGrid) myPinsGrid.innerHTML = "<p class='empty-state'>Login to manage your designs.</p>";
      if (profileMyGrid) profileMyGrid.innerHTML = "<p class='empty-state'>Login to manage your designs.</p>";
      return;
    }
    renderMyPins(data.pins || []);
  } catch (_error) {
    if (myPinsGrid) myPinsGrid.innerHTML = "<p class='empty-state'>Unable to load your designs.</p>";
    if (profileMyGrid) profileMyGrid.innerHTML = "<p class='empty-state'>Unable to load your designs.</p>";
  }
};

const loadSavedPins = async () => {
  if (!savedPinsGrid && !profileSavedGrid) return;
  try {
    const response = await apiFetch("/api/saved-pins");
    const data = await response.json();
    if (!data.ok) {
      if (savedPinsGrid) savedPinsGrid.innerHTML = "<p class='empty-state'>Login first to view saved designs.</p>";
      if (profileSavedGrid) profileSavedGrid.innerHTML = "<p class='empty-state'>Login first to view saved designs.</p>";
      return;
    }
    renderSavedPins(data.pins || []);
  } catch (_error) {
    if (savedPinsGrid) savedPinsGrid.innerHTML = "<p class='empty-state'>Unable to load saved designs.</p>";
    if (profileSavedGrid) profileSavedGrid.innerHTML = "<p class='empty-state'>Unable to load saved designs.</p>";
  }
};

const loadLikedPins = async () => {
  if (!profileLikedGrid) return;
  try {
    const response = await apiFetch("/api/liked-pins");
    const data = await response.json();
    if (!data.ok) {
      profileLikedGrid.innerHTML = "<p class='empty-state'>Login first to view liked designs.</p>";
      return;
    }
    renderLikedPins(data.pins || []);
  } catch (_error) {
    profileLikedGrid.innerHTML = "<p class='empty-state'>Unable to load liked designs.</p>";
  }
};

const setupUploadPreview = () => {
  const fileInput = document.getElementById("pinImage");
  const preview = document.getElementById("uploadPreview");
  const dropzone = document.getElementById("uploadDropzone");
  if (!fileInput || !preview || !dropzone) return;

  const showPreview = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      preview.innerHTML = `<img src="${event.target.result}" alt="Preview" />`;
      preview.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  };

  fileInput.addEventListener("change", () => {
    if (fileInput.files?.[0]) showPreview(fileInput.files[0]);
  });

  dropzone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropzone.classList.add("dragover");
  });

  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));

  dropzone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropzone.classList.remove("dragover");
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    fileInput.files = dataTransfer.files;
    showPreview(file);
  });

  dropzone.addEventListener("click", () => fileInput.click());
};

const setupUploadForm = () => {
  const uploadForm = document.getElementById("uploadForm");
  if (!uploadForm) return;

  const messageEl = document.getElementById("uploadMessage");
  const preview = document.getElementById("uploadPreview");

  uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(uploadForm);
    const forSaleEl = document.getElementById("pinForSale");
    formData.set("forSale", forSaleEl?.checked ? "true" : "false");

    try {
      const response = await apiFetch("/api/pins", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      messageEl.textContent = data.message;
      messageEl.style.color = data.ok ? "#137b26" : "#a02727";
      if (data.ok) {
        uploadForm.reset();
        if (preview) {
          preview.innerHTML = "";
          preview.classList.add("hidden");
        }
        feedState.page = 1;
        await loadPins({ append: false });
        await loadMyPins();
        await loadSavedPins();
      }
    } catch (_error) {
      messageEl.textContent = "Upload failed. Try again.";
      messageEl.style.color = "#a02727";
    }
  });
};

const setupPinterestImport = () => {
  const form = document.getElementById("pinterestForm");
  if (!form) return;
  const messageEl = document.getElementById("pinterestMessage");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = {
      pinterestUrl: String(formData.get("pinterestUrl") || ""),
      title: String(formData.get("title") || ""),
      bio: String(formData.get("bio") || ""),
      category: String(formData.get("category") || "modern"),
      price: Number(formData.get("price") || 0),
      currency: String(formData.get("currency") || "EUR"),
      forSale: true,
    };

    try {
      const response = await apiFetch("/api/pins/from-pinterest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      messageEl.textContent = data.message;
      messageEl.style.color = data.ok ? "#137b26" : "#a02727";
      if (data.ok) {
        form.reset();
        feedState.page = 1;
        await loadPins({ append: false });
        await loadMyPins();
      }
    } catch (_error) {
      messageEl.textContent = "Import failed. Try again.";
      messageEl.style.color = "#a02727";
    }
  });
};

const setupUploadTabs = () => {
  const tabs = document.querySelectorAll("[data-upload-tab]");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.uploadTab;
      tabs.forEach((btn) => btn.classList.toggle("active", btn === tab));
      document.querySelectorAll("[data-upload-panel]").forEach((panel) => {
        panel.classList.toggle("hidden", panel.dataset.uploadPanel !== target);
      });
    });
  });

  if (window.location.hash === "#import") {
    const pinterestTab = document.querySelector('[data-upload-tab="pinterest"]');
    pinterestTab?.click();
  }
};

const pickFeatured = (studio) => {
  const prefer = studio.filter((p) => p.featured && /architecture|interior/.test(p.category));
  const rest = studio.filter((p) => !prefer.includes(p));
  return [...prefer, ...rest].slice(0, 4);
};

const renderHomeFeatured = (studio) => {
  const homeFeatured = document.getElementById("homeFeatured");
  if (!homeFeatured) return;
  const cards = pickFeatured(studio);
  homeFeatured.innerHTML = cards.map((pin, i) => featuredCardMarkup(pin, i)).join("");
};

const refreshStudioView = () => {
  const studio = filterStudioCatalog(FALLBACK_DESIGNS);
  if (pinsGrid) renderPins(studio, false);
  if (homeDecorGrid) renderHomeDecor(studio, false);
  renderHomeFeatured(studio);
};

const setupCatalogTools = () => {
  const chipHost = document.getElementById("categoryChips");
  if (chipHost && !chipHost.dataset.ready) {
    const cats = ["all", "architecture", "interior", "furniture", "modern", "minimal"];
    chipHost.dataset.ready = "1";
    chipHost.innerHTML = cats
      .map((cat) => {
        const label = cat === "all" ? t("ui.all") : categoryLabel(cat);
        return `<button type="button" class="filter-chip${cat === activeCategory ? " active" : ""}" data-chip-cat="${cat}">${label}</button>`;
      })
      .join("");
    chipHost.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-chip-cat]");
      if (!btn) return;
      activeCategory = btn.dataset.chipCat;
      if (categoryFilter) categoryFilter.value = activeCategory;
      chipHost.querySelectorAll(".filter-chip").forEach((el) => {
        el.classList.toggle("active", el.dataset.chipCat === activeCategory);
      });
      refreshStudioView();
    });
  }

  const homeSearch = document.getElementById("homeSearch");
  let timer = 0;
  const onType = () => {
    clearTimeout(timer);
    timer = setTimeout(refreshStudioView, 180);
  };
  homeSearch?.addEventListener("input", onType);
  searchInput?.addEventListener("input", onType);
};

const setupScrollTop = () => {
  if (document.getElementById("scrollTopBtn")) return;
  const btn = document.createElement("button");
  btn.id = "scrollTopBtn";
  btn.className = "scroll-top";
  btn.type = "button";
  btn.setAttribute("aria-label", t("ui.top"));
  btn.textContent = "↑";
  document.body.appendChild(btn);
  const sync = () => btn.classList.toggle("show", window.scrollY > 420);
  window.addEventListener("scroll", sync, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
};

const setupHeroCinema = () => {
  const root = document.getElementById("heroCinema");
  if (!root) return;
  const slides = [...root.querySelectorAll(".hero-slides img")];
  const video = document.getElementById("heroVideo");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;

  const nextSlide = () => {
    if (!slides.length || reduced) return;
    slides[index].classList.remove("is-on");
    index = (index + 1) % slides.length;
    slides[index].classList.add("is-on");
  };

  if (slides.length > 1 && !reduced) {
    setInterval(nextSlide, 6200);
  }

  if (!video || reduced) {
    video?.remove();
    return;
  }

  const markPlaying = () => {
    if (video.readyState >= 2 && video.videoWidth) root.classList.add("has-video");
  };

  video.addEventListener("playing", markPlaying);
  video.addEventListener("error", () => root.classList.remove("has-video"));
  video.play().then(markPlaying).catch(() => {});
};

const setupHomeShell = () => {
  if (!document.body.classList.contains("home-shell")) return;
  const bar = document.querySelector(".topbar");
  if (!bar) return;
  const update = () => {
    const y = window.scrollY;
    bar.classList.toggle("is-scrolled", y > 20);
    bar.classList.toggle("is-past-hero", y > window.innerHeight * 0.68);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
};

const setupBriefForm = () => {
  const form = document.getElementById("briefForm");
  if (!form) return;
  const message = document.getElementById("briefMessage");
  const steps = [...form.querySelectorAll(".brief-step")];
  const dots = [...form.querySelectorAll(".brief-progress [data-goto]")];
  const backBtn = document.getElementById("briefBack");
  const nextBtn = document.getElementById("briefNext");
  const sendBtn = document.getElementById("briefSend");
  let step = 1;
  const total = steps.length || 4;

  const setMessage = (text, state = "") => {
    if (!message) return;
    message.textContent = text || "";
    message.dataset.state = state;
  };

  const showStep = (n) => {
    step = Math.min(total, Math.max(1, n));
    steps.forEach((el) => el.classList.toggle("is-on", Number(el.dataset.step) === step));
    dots.forEach((el) => {
      const i = Number(el.dataset.goto);
      el.classList.toggle("is-on", i === step);
      el.classList.toggle("is-done", i < step);
    });
    backBtn?.classList.toggle("hidden", step === 1);
    nextBtn?.classList.toggle("hidden", step === total);
    sendBtn?.classList.toggle("hidden", step !== total);
    setMessage("");
  };

  const validateStep = (n = step) => {
    if (n === 1) {
      const picked = form.querySelectorAll('input[name="interest"]:checked').length;
      if (!picked) {
        setMessage(t("brief.needInterest"), "warn");
        return false;
      }
    }
    if (n === 3) {
      const basis = String(form.elements.basis?.value || "").trim();
      if (basis.length < 8) {
        setMessage(t("brief.needBasis"), "warn");
        form.elements.basis?.focus();
        return false;
      }
    }
    if (n === 4) {
      const name = String(form.elements.name?.value || "").trim();
      const email = String(form.elements.email?.value || "").trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailOk) {
        setMessage(t("brief.needContact"), "warn");
        (name ? form.elements.email : form.elements.name)?.focus();
        return false;
      }
    }
    return true;
  };

  nextBtn?.addEventListener("click", () => {
    if (validateStep()) showStep(step + 1);
  });
  backBtn?.addEventListener("click", () => showStep(step - 1));
  dots.forEach((el) => {
    el.addEventListener("click", () => {
      const target = Number(el.dataset.goto);
      if (target < step) showStep(target);
      else if (target === step + 1 && validateStep()) showStep(target);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateStep(1) || !validateStep(3) || !validateStep(4)) {
      if (!validateStep(1)) showStep(1);
      else if (!validateStep(3)) showStep(3);
      else showStep(4);
      return;
    }
    const interests = [...form.querySelectorAll('input[name="interest"]:checked')].map((el) => el.value);
    const data = Object.fromEntries(new FormData(form).entries());
    const brief = {
      ...data,
      interests,
      createdAt: new Date().toISOString(),
    };
    const stored = safeJsonParse(localStorage.getItem("archimuse-briefs") || "[]", []);
    if (!Array.isArray(stored)) {
      localStorage.setItem("archimuse-briefs", JSON.stringify([brief]));
    } else {
      stored.unshift(brief);
      localStorage.setItem("archimuse-briefs", JSON.stringify(stored.slice(0, 40)));
    }
    form.reset();
    showStep(1);
    setMessage(t("brief.ok"), "ok");
  });

  showStep(1);
};

const setupSearch = () => {
  if (searchForm) {
    searchForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      feedState.page = 1;
      feedState.hasMore = true;
      await loadPins({ append: false });
    });
  }

  categoryFilter?.addEventListener("change", async () => {
    activeCategory = categoryFilter.value || "all";
    document.querySelectorAll("[data-chip-cat]").forEach((el) => {
      el.classList.toggle("active", el.dataset.chipCat === activeCategory);
    });
    feedState.page = 1;
    feedState.hasMore = true;
    await loadPins({ append: false });
  });

  sortFilter?.addEventListener("change", async () => {
    feedState.page = 1;
    feedState.hasMore = true;
    await loadPins({ append: false });
  });
};

const setupInfiniteScroll = () => {
  window.addEventListener("scroll", async () => {
    const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 400;

    if (isProjectsPage && projectsGrid) {
      if (!nearBottom || projectsState.loading || !projectsState.hasMore) return;
      projectsState.page += 1;
      await loadProjects({ append: true });
      return;
    }

    if (!pinsGrid && !homeDecorGrid) return;
    if (!nearBottom || feedState.loading || !feedState.hasMore) return;
    feedState.page += 1;
    await loadPins({ append: true });
  });
};

const refreshLookWall = () => {
  const studio = filterStudioCatalog(FALLBACK_DESIGNS);
  if (projectsTotalEl) projectsTotalEl.textContent = String(studio.length);
  renderProjects(studio, false);
};

const setupProjectFilters = () => {
  if (!isProjectsPage) return;

  document.querySelectorAll("[data-room]").forEach((door) => {
    door.addEventListener("click", () => {
      roomFilter = door.dataset.room || "all";
      document.querySelectorAll("[data-room]").forEach((el) => {
        el.classList.toggle("is-on", el === door);
      });
      refreshLookWall();
    });
  });

  document.getElementById("lookSurprise")?.addEventListener("click", () => {
    const list = filterStudioCatalog(FALLBACK_DESIGNS);
    if (!list.length) return;
    const pick = list[Math.floor(Math.random() * list.length)];
    openPinDetail(pick._id);
  });
};

let cardObserver = null;
const observeAnimatedCards = () => {
  if (cardObserver) cardObserver.disconnect();
  cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".animate-card:not(.in-view), .pin-card.animate-card:not(.in-view)").forEach((card) => cardObserver.observe(card));
};

const openEditModal = ({ id, title, bio, category }) => {
  if (!editModal || !editPinForm) return;
  editPinId.value = id;
  editTitle.value = title;
  if (editBio) editBio.value = bio || "";
  editCategory.value = category;
  editModal.classList.remove("hidden");
};

const closeEditModal = () => {
  if (!editModal) return;
  editModal.classList.add("hidden");
};

const renderIgPostDetail = (pin, commentsMarkup) => {
  pinDetailContent.innerHTML = `
    <div class="ig-post">
      <div class="ig-post-media">
        <img src="${pin.imageUrl}" alt="${escapeHtml(pin.title)}" />
      </div>
      <div class="ig-post-side">
        <header class="ig-post-header">
          <span class="user-avatar">${escapeHtml((pin.user?.name || "S")[0])}</span>
          <div>
            <strong>${escapeHtml(pin.user?.name || "ArchiMuse Studio")}</strong>
            <small>${escapeHtml(categoryLabel(pin.category))} · ${escapeHtml(pin.priceLabel || "")}</small>
          </div>
        </header>
        <div class="ig-post-caption">
          <p><strong>${escapeHtml(pin.title)}</strong></p>
          <p>${escapeHtml(pin.bio || t("detail.noBio"))}</p>
        </div>
        <div class="ig-post-actions pin-actions">
          <button class="small-btn ${pin.isLiked ? "active" : ""}" data-action="like" data-id="${pin._id}">♥ ${pin.likeCount || 0}</button>
          <button class="small-btn ${pin.isSaved ? "active" : ""}" data-action="save" data-id="${pin._id}">★ ${pin.saveCount || 0}</button>
          <button class="small-btn" data-action="share" data-id="${pin._id}">↗ ${escapeHtml(t("card.share"))}</button>
          ${
            pin.forSale !== false
              ? `<button class="btn buy-btn" data-action="buy" data-id="${pin._id}" data-title="${encodeURIComponent(pin.title)}" data-price="${escapeHtml(pin.priceLabel || "")}">${escapeHtml(t("detail.buyNow"))}</button>`
              : ""
          }
        </div>
        <p class="ig-post-meta">👁 ${formatViews(pin.viewCount)} · ↗ ${pin.shareCount || 0}</p>
        <div class="ig-comments comments-box">
          <h3>${escapeHtml(t("detail.comments"))}</h3>
          <div id="commentsList" class="ig-comments-list">${commentsMarkup}</div>
          ${
            String(pin._id).startsWith("demo-")
              ? ""
              : `<form id="commentForm" class="comment-form ig-comment-form" data-pin-id="${pin._id}">
                  <textarea name="text" rows="2" maxlength="800" placeholder="${currentUser ? t("detail.commentPh") : t("detail.loginComment")}" ${currentUser ? "required" : "disabled"}></textarea>
                  <button class="small-btn" type="submit" ${currentUser ? "" : "disabled"}>${escapeHtml(t("detail.send"))}</button>
                </form>`
          }
        </div>
      </div>
    </div>
  `;
  pinDetailModal.classList.remove("hidden");
  pinDetailModal.querySelector(".modal-card")?.classList.add("ig-modal");
  bindCommentForm();
};

const openPinDetail = async (pinId) => {
  if (!pinDetailModal || !pinDetailContent) return;

  const demoPin = FALLBACK_DESIGNS.find((p) => p._id === pinId);
  if (demoPin || String(pinId).startsWith("demo-")) {
    const pin = demoPin || FALLBACK_DESIGNS[0];
    activeDetailPin = pin;
    renderIgPostDetail(
      pin,
      `<p class="empty-state">${
        currentLang === "sq"
          ? "Komentet aktivizohen kur katalogu lidhet me serverin."
          : "Comments activate when the shop is connected to the server."
      }</p>`
    );
    return;
  }

  try {
    const [pinRes, commentsRes] = await Promise.all([
      apiFetch(`/api/pins/${pinId}`),
      apiFetch(`/api/pins/${pinId}/comments`),
    ]);
    const data = await pinRes.json();
    const commentsData = await commentsRes.json();
    if (!data.ok || !data.pin) return;
    const pin = data.pin;
    activeDetailPin = pin;
    const comments = commentsData.comments || [];
    const commentsMarkup = comments.length
      ? comments
          .map(
            (c) => `
        <article class="comment-item ig-comment">
          <strong>${escapeHtml(c.user?.name || "User")}</strong>
          <span>${escapeHtml(c.text)}</span>
          <small>${new Date(c.createdAt).toLocaleString(currentLang === "sq" ? "sq-AL" : "en-US")}</small>
        </article>`
          )
          .join("")
      : `<p class="empty-state">${currentLang === "sq" ? "Ende nuk ka komente. Ji i pari." : "No comments yet. Be the first."}</p>`;
    renderIgPostDetail(pin, commentsMarkup);
  } catch (_error) {
    /* ignore */
  }
};

const bindCommentForm = () => {
  const form = document.getElementById("commentForm");
  if (!form) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!currentUser) {
      alert("Login për të komentuar.");
      return;
    }
    const pinId = form.dataset.pinId;
    const text = new FormData(form).get("text");
    try {
      const response = await apiFetch(`/api/pins/${pinId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await response.json();
      if (!data.ok) {
        alert(data.message || "Komenti dështoi.");
        return;
      }
      await openPinDetail(pinId);
    } catch (_error) {
      alert("Komenti dështoi.");
    }
  });
};

const ensureOrderModal = () => {
  if (document.getElementById("orderModal")) return;
  const modal = document.createElement("div");
  modal.id = "orderModal";
  modal.className = "modal hidden";
  modal.innerHTML = `
    <div class="modal-card order-modal">
      <button id="closeOrderBtn" class="close-btn" type="button" aria-label="Close">×</button>
      <h3>Apliko për blerje</h3>
      <p id="orderDesignLabel" class="page-subtitle"></p>
      <form id="orderForm">
        <input type="hidden" id="orderPinId" name="pinId" />
        <label for="orderFullName">Emri i plotë</label>
        <input id="orderFullName" name="fullName" type="text" required placeholder="Emri dhe mbiemri" />
        <label for="orderEmail">Email</label>
        <input id="orderEmail" name="email" type="email" required placeholder="email@example.com" />
        <label for="orderPhone">Telefon</label>
        <input id="orderPhone" name="phone" type="tel" required placeholder="+383 ..." />
        <label for="orderCity">Qyteti</label>
        <input id="orderCity" name="city" type="text" placeholder="Prishtinë" />
        <label for="orderAddress">Adresa</label>
        <textarea id="orderAddress" name="address" rows="2" required placeholder="Rruga, numri…"></textarea>
        <label for="orderPayment">Mënyra e pagesës</label>
        <select id="orderPayment" name="paymentMethod" required>
          <option value="online">Online</option>
          <option value="cash">Cash</option>
        </select>
        <label for="orderNotes">Shënim (opsional)</label>
        <textarea id="orderNotes" name="notes" rows="2" placeholder="Detaje shtesë për porosinë…"></textarea>
        <button type="submit" class="btn">Dërgo kërkesën</button>
        <p id="orderMessage" class="message"></p>
      </form>
    </div>
  `;
  document.body.appendChild(modal);
};

const openOrderModal = (pinId, title, priceLabel) => {
  ensureOrderModal();
  const modal = document.getElementById("orderModal");
  const pinInput = document.getElementById("orderPinId");
  const label = document.getElementById("orderDesignLabel");
  const message = document.getElementById("orderMessage");
  const fullName = document.getElementById("orderFullName");
  const email = document.getElementById("orderEmail");
  if (pinInput) pinInput.value = pinId;
  if (label) label.textContent = `${decodeURIComponent(title || "")}${priceLabel ? ` · ${priceLabel}` : ""}`;
  if (message) message.textContent = "";
  if (fullName) fullName.value = currentUser?.name || "";
  if (email) email.value = currentUser?.email || "";
  modal.classList.remove("hidden");
};

const closeOrderModal = () => {
  const modal = document.getElementById("orderModal");
  if (modal) modal.classList.add("hidden");
};

const setupOrderModal = () => {
  ensureOrderModal();
  const closeBtn = document.getElementById("closeOrderBtn");
  const modal = document.getElementById("orderModal");
  const form = document.getElementById("orderForm");
  closeBtn?.addEventListener("click", closeOrderModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeOrderModal();
  });
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const messageEl = document.getElementById("orderMessage");
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await apiFetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (messageEl) {
        messageEl.textContent = data.message;
        messageEl.style.color = data.ok ? "#137b26" : "#a02727";
      }
      if (data.ok) {
        form.reset();
        setTimeout(() => {
          closeOrderModal();
          if (currentUser) window.location.href = "profile.html#orders";
        }, 1600);
      }
    } catch (_error) {
      if (messageEl) {
        messageEl.textContent = "Dështoi dërgimi i kërkesës.";
        messageEl.style.color = "#a02727";
      }
    }
  });
};

const shareDesign = async (pinId) => {
  try {
    const response = await apiFetch(`/api/pins/${pinId}/share`, { method: "POST" });
    const data = await response.json();
    if (!data.ok) {
      alert(data.message || "Share dështoi.");
      return;
    }
    const url = data.shareUrl || `${window.location.origin}/explore.html?pin=${pinId}`;
    if (navigator.share) {
      await navigator.share({ title: "ArchiMuse Design", url });
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      alert("Linku u kopjua. Mund ta ndash kudo.");
    } else {
      prompt("Kopjo linkun:", url);
    }
    if (pinDetailModal && !pinDetailModal.classList.contains("hidden")) {
      await openPinDetail(pinId);
    }
  } catch (_error) {
    /* user cancelled share */
  }
};

const orderCardMarkup = (order, { seller = false } = {}) => `
  <article class="order-card status-${escapeHtml(order.status)}">
    <div class="order-card-main">
      ${order.pin?.imageUrl ? `<img src="${escapeHtml(order.pin.imageUrl)}" alt="" />` : ""}
      <div>
        <h3>${escapeHtml(order.designTitle || order.pin?.title || "Dizajn")}</h3>
        <p>${escapeHtml(order.fullName)} · ${escapeHtml(order.email)} · ${escapeHtml(order.phone)}</p>
        <p>${escapeHtml(order.address)}${order.city ? `, ${escapeHtml(order.city)}` : ""}</p>
        <p>Pagesa: <strong>${escapeHtml(order.paymentLabel)}</strong> · ${escapeHtml(order.priceLabel)}</p>
        <span class="order-status">${escapeHtml(order.statusLabel)}</span>
        <small>${new Date(order.createdAt).toLocaleString("sq-AL")}</small>
      </div>
    </div>
    ${
      seller
        ? `<div class="order-status-actions">
            <select data-order-status="${order._id}">
              <option value="pending" ${order.status === "pending" ? "selected" : ""}>Në pritje</option>
              <option value="confirmed" ${order.status === "confirmed" ? "selected" : ""}>E konfirmuar</option>
              <option value="completed" ${order.status === "completed" ? "selected" : ""}>E përfunduar</option>
              <option value="cancelled" ${order.status === "cancelled" ? "selected" : ""}>E anuluar</option>
            </select>
          </div>`
        : ""
    }
  </article>
`;

const loadMyOrders = async () => {
  if (!profileOrdersList) return;
  if (!currentUser) {
    profileOrdersList.innerHTML = "<p class='empty-state'>Login për të parë porositë.</p>";
    return;
  }
  try {
    const response = await apiFetch("/api/orders/mine");
    const data = await response.json();
    const orders = data.orders || [];
    if (!orders.length) {
      profileOrdersList.innerHTML = "<p class='empty-state'>Nuk ke ende kërkesa blerjeje.</p>";
      return;
    }
    profileOrdersList.innerHTML = orders.map((o) => orderCardMarkup(o)).join("");
  } catch (_error) {
    profileOrdersList.innerHTML = "<p class='empty-state'>Nuk u ngarkuan porositë.</p>";
  }
};

const loadSellerOrders = async () => {
  if (!sellerOrdersList) return;
  if (!currentUser?.isSeller) {
    sellerOrdersList.innerHTML = "<p class='empty-state'>Vetëm shitësi sheh këto kërkesa.</p>";
    return;
  }
  try {
    const response = await apiFetch("/api/seller/orders");
    const data = await response.json();
    const orders = data.orders || [];
    if (!orders.length) {
      sellerOrdersList.innerHTML = "<p class='empty-state'>Nuk ka kërkesa ende.</p>";
      return;
    }
    sellerOrdersList.innerHTML = orders.map((o) => orderCardMarkup(o, { seller: true })).join("");
    sellerOrdersList.querySelectorAll("[data-order-status]").forEach((select) => {
      select.addEventListener("change", async () => {
        const response = await apiFetch(`/api/orders/${select.dataset.orderStatus}/status`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: select.value }),
        });
        const data = await response.json();
        alert(data.message || (data.ok ? "U përditësua." : "Dështoi."));
        if (data.ok) await loadSellerOrders();
      });
    });
  } catch (_error) {
    sellerOrdersList.innerHTML = "<p class='empty-state'>Nuk u ngarkuan kërkesat.</p>";
  }
};

const closePinDetail = () => {
  if (!pinDetailModal) return;
  pinDetailModal.classList.add("hidden");
  activeDetailPin = null;
};

const setupEditModal = () => {
  if (!editPinForm || !cancelEditBtn) return;
  cancelEditBtn.addEventListener("click", closeEditModal);
  editModal?.addEventListener("click", (event) => {
    if (event.target === editModal) closeEditModal();
  });

  editPinForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const response = await apiFetch(`/api/pins/${editPinId.value}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle.value.trim(),
          bio: editBio?.value?.trim() || "",
          category: editCategory.value,
          price: Number(document.getElementById("editPrice")?.value || 0),
        }),
      });
      const data = await response.json();
      if (!data.ok) {
        alert(data.message || "Update failed.");
        return;
      }
      closeEditModal();
      feedState.page = 1;
      await loadPins({ append: false });
      await loadMyPins();
      await loadSavedPins();
    } catch (_error) {
      alert("Update failed. Try again.");
    }
  });
};

const setupPinDetailModal = () => {
  closeDetailBtn?.addEventListener("click", closePinDetail);
  pinDetailModal?.addEventListener("click", (event) => {
    if (event.target === pinDetailModal) closePinDetail();
  });
};

const setupPinActions = () => {
  const handleAction = async (event) => {
    const button = event.target.closest("button[data-action]");
    if (button) {
      event.stopPropagation();
      const action = button.dataset.action;
      const pinId = button.dataset.id;
      if (!action || !pinId) return;

      try {
        if (action === "buy") {
          if (String(pinId).startsWith("demo-")) {
            alert(
              currentLang === "sq"
                ? "Ky është katalog demo. Lidh MongoDB / API për porosi reale."
                : "This is a demo catalog item. Connect MongoDB/API for real orders."
            );
            return;
          }
          openOrderModal(pinId, button.dataset.title || "", button.dataset.price || "");
          return;
        }

        if (action === "share") {
          if (String(pinId).startsWith("demo-")) {
            const url = `${window.location.origin}/explore.html`;
            if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(url);
            alert(currentLang === "sq" ? "Linku i dyqanit u kopjua." : "Shop link copied.");
            return;
          }
          await shareDesign(pinId);
          return;
        }

        if ((action === "like" || action === "save") && String(pinId).startsWith("demo-")) {
          button.classList.toggle("active");
          return;
        }

        if (action === "like" || action === "save") {
          const response = await apiFetch(`/api/pins/${pinId}/${action}`, { method: "POST" });
          const data = await response.json();
          if (!data.ok) {
            alert(data.message || "Please login first.");
            return;
          }
        }

        if (action === "delete") {
          if (!confirm("Delete this design?")) return;
          const response = await apiFetch(`/api/pins/${pinId}`, { method: "DELETE" });
          const data = await response.json();
          if (!data.ok) {
            alert(data.message || "Delete failed.");
            return;
          }
        }

        if (action === "edit") {
          const oldTitle = decodeURIComponent(button.dataset.title || "");
          const oldBio = decodeURIComponent(button.dataset.bio || "");
          const oldCategory = decodeURIComponent(button.dataset.category || "general");
          openEditModal({ id: pinId, title: oldTitle, bio: oldBio, category: oldCategory });
          return;
        }
      } catch (_error) {
        alert("Action failed. Try again.");
        return;
      }

      feedState.page = 1;
      await loadPins({ append: false });
      await loadMyPins();
      await loadSavedPins();
      await loadLikedPins();
      if (pinDetailModal && !pinDetailModal.classList.contains("hidden")) {
        await openPinDetail(pinId);
      }
      return;
    }

    const card = event.target.closest("[data-pin-id]");
    if (!card || event.target.closest("a")) return;
    openPinDetail(card.dataset.pinId);
  };

  document.addEventListener("click", handleAction);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest("[data-pin-id]");
    if (!card) return;
    event.preventDefault();
    openPinDetail(card.dataset.pinId);
  });
};

const refreshProfileForm = () => {
  if (!currentUser) return;
  const nameInput = document.getElementById("profileName");
  const bioInput = document.getElementById("profileBio");
  const statsEl = document.getElementById("profileStats");
  const avatarEl = document.getElementById("profileAvatar");
  if (nameInput) nameInput.value = currentUser.name || "";
  if (bioInput) bioInput.value = currentUser.bio || "";
  if (statsEl) {
    statsEl.textContent = `${currentUser.orderCount || 0} porosi · ${currentUser.savedCount || 0} të ruajtura · ${currentUser.likedCount || 0} të pëlqyera`;
  }
  if (avatarEl) avatarEl.textContent = currentUser.initials || "U";
  document.querySelectorAll(".seller-only").forEach((el) => {
    el.classList.toggle("hidden", !currentUser.isSeller);
  });
  const gate = document.getElementById("sellerGateMessage");
  if (gate) {
    if (!currentUser) {
      gate.classList.remove("hidden");
      gate.textContent = "Login si shitës për të ngarkuar dizajne.";
    } else if (!currentUser.isSeller) {
      gate.classList.remove("hidden");
      gate.textContent =
        "Kjo faqe është për shitësin. Klientët mund të shohin, like, save, share dhe të blejnë nga katalogu. Llogaria demo: seller@archimuse.app / seller123";
    } else {
      gate.classList.add("hidden");
    }
  }
};

const setupProfileBio = () => {
  const form = document.getElementById("profileBioForm");
  if (!form) return;

  const nameInput = document.getElementById("profileName");
  const bioInput = document.getElementById("profileBio");
  const messageEl = document.getElementById("profileMessage");
  const videoPref = document.getElementById("profileVideoBg");
  const notifPref = document.getElementById("profileEmailNotif");

  if (videoPref) {
    videoPref.checked = localStorage.getItem("archimuse-video-bg") !== "off";
    videoPref.addEventListener("change", (e) => {
      localStorage.setItem("archimuse-video-bg", e.target.checked ? "on" : "off");
      toggleVideoBackground(e.target.checked);
    });
  }

  if (notifPref) {
    notifPref.checked = localStorage.getItem("archimuse-notifications") === "on";
    notifPref.addEventListener("change", (e) => {
      localStorage.setItem("archimuse-notifications", e.target.checked ? "on" : "off");
    });
  }

  refreshProfileForm();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const response = await apiFetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameInput?.value?.trim(),
          bio: bioInput?.value?.trim(),
        }),
      });
      const data = await response.json();
      messageEl.textContent = data.message;
      messageEl.style.color = data.ok ? "#137b26" : "#a02727";
      if (data.ok) {
        currentUser = data.user;
        updateNavAuth();
        refreshProfileForm();
      }
    } catch (_error) {
      messageEl.textContent = "Failed to save profile.";
      messageEl.style.color = "#a02727";
    }
  });
};

const setupProfileTabs = () => {
  const tabButtons = document.querySelectorAll("[data-profile-tab]");
  if (!tabButtons.length) return;

  const settingsPanel = document.getElementById("profileSettingsPanel");
  const tabMap = {
    my: profileMyGrid,
    saved: profileSavedGrid,
    liked: profileLikedGrid,
    orders: profileOrdersPanel,
    "seller-orders": sellerOrdersPanel,
  };

  const activateTab = (tab) => {
    tabButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.profileTab === tab));
    if (settingsPanel) settingsPanel.classList.toggle("hidden", tab !== "settings");
    Object.entries(tabMap).forEach(([key, section]) => {
      if (!section) return;
      section.classList.toggle("hidden", key !== tab);
    });
    if (tab === "orders") loadMyOrders();
    if (tab === "seller-orders") loadSellerOrders();
    window.location.hash = tab;
  };

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => activateTab(button.dataset.profileTab));
  });

  const hash = window.location.hash.replace("#", "");
  const allowed = ["settings", "my", "saved", "liked", "orders", "seller-orders"];
  activateTab(allowed.includes(hash) ? hash : "settings");
};

let adminPanelReady = false;
const setupAdminPanel = () => {
  if (!document.body.classList.contains("admin-page")) return;
  const gate = document.getElementById("adminGate");
  const ordersList = document.getElementById("adminOrdersList");
  const designsList = document.getElementById("adminDesignsList");

  if (!currentUser?.isAdmin) {
    if (gate) {
      gate.classList.remove("hidden");
      gate.textContent =
        currentLang === "sq"
          ? "Hyr si admin: admin@archimuse.app / admin123"
          : "Login as admin: admin@archimuse.app / admin123";
    }
    if (ordersList) ordersList.innerHTML = `<p class="empty-state">${t("admin.gate")}</p>`;
    return;
  }
  if (gate) gate.classList.add("hidden");

  const showTab = (tab) => {
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.adminTab === tab);
    });
    document.getElementById("adminOrdersPanel")?.classList.toggle("hidden", tab !== "orders");
    document.getElementById("adminDesignsPanel")?.classList.toggle("hidden", tab !== "designs");
    document.getElementById("adminUploadPanel")?.classList.toggle("hidden", tab !== "upload");
    if (tab === "orders") loadAdminOrders();
    if (tab === "designs") loadAdminDesigns();
  };

  if (!adminPanelReady) {
    adminPanelReady = true;
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => showTab(btn.dataset.adminTab));
    });
    document.getElementById("refreshAdminOrders")?.addEventListener("click", loadAdminOrders);
    document.getElementById("adminOrderFilter")?.addEventListener("change", loadAdminOrders);
  }

  showTab("orders");
};

const loadAdminOrders = async () => {
  const list = document.getElementById("adminOrdersList");
  if (!list) return;
  const status = document.getElementById("adminOrderFilter")?.value || "all";
  try {
    const response = await apiFetch(`/api/admin/orders?status=${encodeURIComponent(status)}`);
    const data = await response.json();
    if (!data.ok) {
      list.innerHTML = `<p class="empty-state">${escapeHtml(data.message || t("admin.gate"))}</p>`;
      return;
    }
    const orders = data.orders || [];
    if (!orders.length) {
      list.innerHTML = `<p class="empty-state">${t("admin.noOrders")}</p>`;
      return;
    }
    list.innerHTML = orders.map((o) => orderCardMarkup(o, { seller: true })).join("");
    list.querySelectorAll("[data-order-status]").forEach((select) => {
      select.addEventListener("change", async () => {
        const res = await apiFetch(`/api/orders/${select.dataset.orderStatus}/status`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: select.value }),
        });
        const payload = await res.json();
        alert(payload.message || (payload.ok ? "Updated" : "Failed"));
        if (payload.ok) loadAdminOrders();
      });
    });
  } catch (_error) {
    list.innerHTML = `<p class="empty-state">${t("admin.gate")}</p>`;
  }
};

const loadAdminDesigns = async () => {
  const wrap = document.getElementById("adminDesignsList");
  if (!wrap) return;
  try {
    const response = await apiFetch("/api/admin/designs");
    const data = await response.json();
    const pins = data.pins || [];
    if (!pins.length) {
      wrap.innerHTML = `<p class="empty-state">${currentLang === "sq" ? "Nuk ka dizajne." : "No designs yet."}</p>`;
      return;
    }
    wrap.innerHTML = `
      <table class="admin-designs-table">
        <thead>
          <tr>
            <th>Design</th>
            <th>Price</th>
            <th>Sale</th>
            <th>Stats</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${pins
            .map(
              (pin) => `
            <tr>
              <td>
                <div class="admin-design-cell">
                  <img src="${escapeHtml(pin.imageUrl)}" alt="" />
                  <div>
                    <strong>${escapeHtml(pin.title)}</strong>
                    <small>${escapeHtml(pin.category)}</small>
                  </div>
                </div>
              </td>
              <td>${escapeHtml(pin.priceLabel || "—")}</td>
              <td>${pin.forSale !== false ? "Yes" : "No"}</td>
              <td>♥ ${pin.likeCount || 0} · ★ ${pin.saveCount || 0}</td>
              <td>
                <button class="small-btn" data-action="open" data-id="${pin._id}">Open</button>
                <button class="small-btn danger" data-action="delete" data-id="${pin._id}">Delete</button>
              </td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
    wrap.querySelectorAll('button[data-action="open"]').forEach((btn) => {
      btn.addEventListener("click", () => openPinDetail(btn.dataset.id));
    });
    wrap.querySelectorAll('button[data-action="delete"]').forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm(currentLang === "sq" ? "Fshi këtë dizajn?" : "Delete this design?")) return;
        const res = await apiFetch(`/api/pins/${btn.dataset.id}`, { method: "DELETE" });
        const payload = await res.json();
        alert(payload.message || (payload.ok ? "Deleted" : "Failed"));
        if (payload.ok) loadAdminDesigns();
      });
    });
  } catch (_error) {
    wrap.innerHTML = `<p class="empty-state">${t("admin.gate")}</p>`;
  }
};

initTheme();
setupLanguage();
setupAccountDrawer();
setupBurgerMenu();
setupPageDecor();
ensureSiteFooter();
setupRevealOnScroll();
{
  setupPublicChrome();
  const studio = filterStudioCatalog(FALLBACK_DESIGNS);
  renderHomeFeatured(studio);
  if (homeDecorGrid) renderHomeDecor(studio, false);
  if (pinsGrid) renderPins(studio, false);
  if (isProjectsPage) {
    if (projectsTotalEl) projectsTotalEl.textContent = String(studio.length);
    renderFeaturedProjects(studio);
    renderProjects(studio, false);
  }
}
setupCatalogTools();
setupScrollTop();
setupHeroCinema();
setupHomeShell();
setupBriefForm();
setupSearch();
setupProjectFilters();
setupInfiniteScroll();
setupEditModal();
setupPinDetailModal();
setupOrderModal();
setupPinActions();
setupProfileTabs();
setupProfileBio();
setupAuthForm();
setupUploadForm();
setupPinterestImport();
setupUploadTabs();
setupUploadPreview();
document.getElementById("profileLogoutBtn")?.addEventListener("click", logoutUser);
updateUserBadge().then(async () => {
  refreshProfileForm();
  applyLanguage(currentLang);
  if (isProjectsPage) {
    projectsState.page = 1;
    projectsState.hasMore = true;
    await loadProjects({ append: false });
  } else if (!document.body.classList.contains("admin-page")) {
    feedState.page = 1;
    feedState.hasMore = true;
    feedState.limit = 24;
    await loadPins({ append: false });
  }
  await loadMyPins();
  await loadSavedPins();
  await loadLikedPins();
  const deepPin = new URLSearchParams(window.location.search).get("pin");
  if (deepPin) await openPinDetail(deepPin);
});
