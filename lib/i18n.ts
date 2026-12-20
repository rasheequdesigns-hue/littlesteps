/**
 * Lightweight bilingual dictionary (English / Malayalam).
 *
 * Every user-facing label lives here so copy can later be replaced by a CMS
 * or translation service without touching component code. Components read
 * strings through the `useI18n()` hook (see components/language-provider.tsx).
 *
 * Missing Malayalam keys automatically fall back to English, then to the key
 * itself, so the UI never renders an empty label.
 */

export type Lang = "en" | "ml";

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "ml", label: "മലയാളം", short: "ML" },
];

export const DEFAULT_LANG: Lang = "en";

type Tree = { [key: string]: string | Tree };

export const dict: Record<Lang, Tree> = {
  /* ------------------------------------------------------------------ EN */
  en: {
    brand: {
      name: "Little Steps",
      fullName: "Little Steps Pre-Primary School",
      unit: "SKSSF Puliyattukulam Unit",
      state: "SKSSF Trend State Committee",
      place: "Malappuram, Kerala",
      tagline: "Joyful beginnings, confident futures",
    },
    common: {
      placeholder: "Editable placeholder",
      placeholderHint:
        "This value is a placeholder - update it from the admin panel or CMS.",
      verified: "Confirmed",
      learnMore: "Learn more",
      viewAll: "View all",
      readmore: "Read more",
      required: "Required",
      optional: "Optional",
      backToTop: "Back to top",
      loading: "Please wait...",
    },
    nav: {
      about: "About",
      programs: "Programs",
      routine: "Daily Routine",
      notices: "Notices",
      gallery: "Gallery",
      admissions: "Admissions",
      contact: "Contact",
      learning: "Learning",
      activities: "Activities",
      apply: "Apply for Admission",
      menu: "Open menu",
      close: "Close menu",
      home: "Home",
      language: "Language",
    },
    lang: {
      switchTo: "Switch language",
      current: "Current language",
    },
    hero: {
      badge: "Early childhood care & education",
      ageBadge: "Ages 2.5 - 6 years",
      title: "Little Steps Pre-Primary School",
      subtitle:
        "A joyful, safe and nurturing first school in Puliyattukulam, run by the SKSSF Puliyattukulam Unit with mentorship from the SKSSF Trend State Committee, Malappuram, Kerala.",
      ctaPrimary: "Apply for Admission",
      ctaSecondary: "Explore Curriculum",
      trustBadgeTitle: "Certified early childhood care",
      trustBadgeBody:
        "Trained pre-primary teachers, child-safe classrooms and a caring community of parents.",
      trustTrusted: "Trusted by families of Puliyattukulam",
      stat1: "Age groups",
      stat2: "Care givers per class",
      stat3: "Days a week",
      scrollHint: "Scroll to explore",
      imageAlt:
        "Illustration of young children learning happily at Little Steps Pre-Primary School",
      floatingNote: "Admissions open",
    },
    about: {
      eyebrow: "About & Governance",
      title: "A caring first step, guided by a trusted community",
      missionLabel: "Our mission",
      mission:
        "To give every child in Puliyattukulam a gentle, joyful and safe start to learning - where curiosity is encouraged, kindness is practised daily, and parents feel like partners rather than spectators.",
      body1:
        "Little Steps is a neighbourhood pre-primary school that believes the earliest years shape a lifetime. Our classrooms are bright, ventilated and thoughtfully arranged so that children can explore freely while always remaining within sight of a caring teacher.",
      body2:
        "Learning here is play-based. Children sing, build, paint, listen to stories and run outdoors - and along the way they quietly build language, number sense, confidence and empathy.",
      mentorshipTitle: "Mentorship framework",
      mentorshipBody:
        "The SKSSF Trend State Committee mentors our team on curriculum design, teacher training, hygiene protocols and child-safety standards, and reviews our progress each term.",
      stewardshipTitle: "Local stewardship",
      stewardshipBody:
        "The SKSSF Puliyattukulam Unit manages the school day to day - from admissions and fee support to parent communication and upkeep of the campus.",
      safetyTitle: "Safe learning environment",
      safetyBody:
        "Verified staff, secured premises, supervised play and a strict pick-up policy mean your child is protected at every moment of the school day.",
      valuesLabel: "What we stand for",
      values: {
        safety: "Safety first",
        safetyText: "Trained staff, secured campus and supervised play.",
        kindness: "Kindness & respect",
        kindnessText: "Moral and ethical values woven into every day.",
        growth: "Whole-child growth",
        growthText: "Language, motor skills, creativity and confidence.",
        community: "Community rooted",
        communityText: "Built with and for the families of Puliyattukulam.",
      },
      governanceTitle: "How the school is governed",
      pillar1: "Curriculum & training",
      pillar1Owner: "SKSSF Trend State Committee",
      pillar2: "Daily operations & parents",
      pillar2Owner: "SKSSF Puliyattukulam Unit",
      pillar3: "Classroom care",
      pillar3Owner: "Trained pre-primary teachers",
    },
    programs: {
      eyebrow: "Programs & Learning Pillars",
      title: "Seven gentle pillars of early learning",
      subtitle:
        "Purpose-built for tiny hands and curious minds - every pillar balances play, care and early academic readiness.",
      ageLabel: "Age group",
      focusLabel: "Focus",
      note:
        "Program names, age groups and durations are editable placeholders and can be tuned to each academic year.",
      badgeCore: "Core program",
      badgeFoundation: "Foundation",
      badgeEnrichment: "Enrichment",
    },
    routine: {
      eyebrow: "Daily Routine & Safety",
      title: "A calm, predictable day - because routine builds confidence",
      subtitle:
        "Children thrive when they know what comes next. Here is how a typical day at Little Steps unfolds.",
      timelineLabel: "Daily schedule",
      timesPlaceholder: "Times are editable placeholders and may vary by class.",
      safetyEyebrow: "Safety & hygiene",
      safetyTitle: "Standards we hold ourselves to",
      safetySubtitle:
        "Safety is not an afterthought at Little Steps - it is part of the daily timetable.",
    },
    notices: {
      eyebrow: "Announcements",
      title: "Notice board",
      subtitle:
        "Admissions, orientation dates and upcoming events appear here first.",
      pinned: "Important",
      postedOn: "Posted",
      category: {
        admission: "Admissions",
        event: "Event",
        general: "General",
        academic: "Academic",
      },
      datesPlaceholder:
        "All dates and fees shown are editable placeholders until confirmed by the school office.",
      cta: "Have a question about a notice?",
      ctaButton: "Ask on WhatsApp",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "A peek into our little world",
      subtitle:
        "Classrooms, play time, activities and celebrations - browse by moment.",
      filterLabel: "Filter photos",
      all: "All",
      categories: {
        classrooms: "Classrooms",
        play: "Play time",
        activities: "Activities",
        events: "Events",
      },
      placeholderFrame: "Photo frame",
      uploadHint:
        "Placeholder frame - replace with a photo uploaded from the admin panel.",
      empty: "No photos in this category yet.",
      countLabel: "photos",
    },
    admissions: {
      eyebrow: "Admissions Enquiry",
      title: "Let's take the first little step together",
      subtitle:
        "Share a few details and our admission coordinator will call you back. No fees are collected online.",
      formTitle: "Admission enquiry form",
      parentName: "Parent / guardian name",
      parentNamePlaceholder: "e.g. Fathima Rahman",
      childName: "Child's name",
      childNamePlaceholder: "e.g. Ayaan",
      ageClass: "Age / class applying for",
      ageClassPlaceholder: "Select a class",
      ageOptions: {
        playgroup: "Playgroup (2.5 - 3 yrs)",
        nursery: "Nursery (3 - 4 yrs)",
        lkg: "LKG (4 - 5 yrs)",
        ukg: "UKG (5 - 6 yrs)",
        unsure: "Not sure yet - please advise",
      },
      phone: "Phone / WhatsApp number",
      phonePlaceholder: "10-digit mobile number",
      callback: "Preferred callback time",
      callbackPlaceholder: "Select a time",
      callbackOptions: {
        morning: "Morning (9 AM - 12 PM)",
        afternoon: "Afternoon (12 PM - 4 PM)",
        evening: "Evening (4 PM - 7 PM)",
        anytime: "Anytime",
      },
      message: "Anything we should know?",
      messagePlaceholder:
        "e.g. My child is shy at first; preferred language of instruction...",
      consent:
        "I agree that the school may contact me about this enquiry.",
      submit: "Submit enquiry",
      submitting: "Sending your enquiry...",
      requiredMark: "required",
      errors: {
        parentName: "Please enter the parent or guardian name.",
        childName: "Please enter your child's name.",
        ageClass: "Please choose the class you are applying for.",
        phone: "Enter a valid 10-digit mobile number.",
        callback: "Please choose a preferred callback time.",
        consent: "Please give your consent so we can contact you.",
        generic: "Something went wrong. Please try again or message us on WhatsApp.",
      },
      success: {
        title: "Thank you! Your enquiry has reached us.",
        body:
          "Our admission coordinator will call you back at your preferred time. Please keep your phone nearby.",
        refLabel: "Enquiry reference",
        summaryLabel: "Summary",
        callNote:
          "For anything urgent, message us on WhatsApp - we usually reply within a few hours.",
        another: "Send another enquiry",
        whatsapp: "Message us on WhatsApp",
      },
      privacy:
        "Your details are used only to respond to this enquiry and are never shared with third parties.",
      demoNote:
        "Demo mode: no endpoint is configured yet. Set NEXT_PUBLIC_ENQUIRY_ENDPOINT to receive submissions in Supabase, Formspree or your own API.",
    },
    footer: {
      visitTitle: "Visit us",
      address: "Little Steps Pre-Primary School",
      addressLine2: "SKSSF Puliyattukulam Unit, Puliyattukulam",
      addressLine3: "Malappuram District, Kerala - 676 5XX, India",
      mapTitle: "Find us on the map",
      mapPlaceholder: "Embedded map placeholder",
      mapNote:
        "Drop your Google Maps iframe embed code here - the frames are already responsive.",
      contactTitle: "Quick contact",
      hoursTitle: "Office hours",
      hours1: "Monday - Friday",
      hours1Value: "8:30 AM - 1:00 PM",
      hours2: "Saturday",
      hours2Value: "9:00 AM - 12:00 PM (office)",
      hours3: "Sunday & public holidays",
      hours3Value: "Closed",
      whatsappCta: "Chat with us on WhatsApp",
      whatsappPretext:
        "Hello Little Steps, I would like to know about admission for my child.",
      phoneLabel: "Call the school office",
      emailLabel: "Email us",
      linksTitle: "Quick links",
      mentorshipTitle: "Mentorship & stewardship",
      mentorshipBody:
        "Little Steps Pre-Primary School is run by the SKSSF Puliyattukulam Unit, with curriculum mentorship from the SKSSF Trend State Committee, Malappuram, Kerala.",
      rights: "All rights reserved.",
      builtNote: "Made with care for the families of Puliyattukulam.",
      placeholderNote:
        "Address, phone and email shown above are editable placeholders.",
    },
    whatsapp: {
      inquiry: "Enquire on WhatsApp",
    },
    pages: {
      aboutEyebrow: "About the school",
      aboutTitle: "Little Steps, from the very first step",
      aboutIntro:
        "A neighbourhood pre-primary school in Puliyattukulam, shaped and run by the community around it.",
      learningEyebrow: "Learning",
      learningTitle: "How children learn here",
      learningIntro:
        "A play-first, pressure-free curriculum that builds language, number sense, motor skills and quiet confidence.",
      activitiesEyebrow: "Activities",
      activitiesTitle: "Activities & celebrations",
      activitiesIntro:
        "The joyful extras beyond the classroom - art, music, festivals and movement.",
      galleryEyebrow: "Gallery",
      galleryTitle: "A peek into our little world",
      galleryIntro:
        "Classrooms, play time, activities and celebrations - browse by moment.",
      admissionsEyebrow: "Admissions",
      admissionsTitle: "Join the Little Steps family",
      admissionsIntro:
        "A warm welcome and a simple process - here is everything you need to apply.",
      contactEyebrow: "Contact",
      contactTitle: "Contact & visit us",
      contactIntro:
        "Come and see the school for yourself. We would love to meet you and your child.",
      callTitle: "Call the office",
      whatsappTitle: "Message on WhatsApp",
      emailTitle: "Email the office",
      visitTitle: "Visit the school",
      hoursTitle: "When to visit",
      directionsTitle: "Getting here",
      directionsBody:
        "Little Steps sits at the SKSSF Puliyattukulam Unit premises, with parking near the gate. Please call ahead so a teacher can welcome you.",
    },
    admin: {
      login: {
        eyebrow: "Staff access",
        title: "Sign in to the dashboard",
        subtitle:
          "Manage admission enquiries, notices and gallery uploads for Little Steps.",
        email: "Email address",
        emailPlaceholder: "you@littlesteps.example",
        password: "Password",
        passwordPlaceholder: "Enter your password",
        showPassword: "Show password",
        hidePassword: "Hide password",
        show: "Show",
        hide: "Hide",
        signIn: "Sign in",
        signingIn: "Signing in...",
        backToSite: "Back to website",
        secureNote: "Authorised staff only. Activity is logged for safety.",
        demoNote:
          "Demo mode: authentication is not connected yet. Connect Supabase Auth or your provider to go live.",
        errors: {
          email: "Enter a valid email address.",
          password: "Password must be at least 6 characters.",
        },
      },
      nav: {
        overview: "Overview",
        enquiries: "Enquiries",
        notices: "Notices",
        gallery: "Gallery",
        settings: "Settings",
      },
      shell: {
        dashboard: "Dashboard",
        role: "Administrator",
        signedInAs: "Signed in as",
        viewSite: "View website",
        signOut: "Sign out",
        openMenu: "Open dashboard menu",
        closeMenu: "Close dashboard menu",
        soon: "Soon",
      },
      overview: {
        title: "Welcome back",
        subtitle: "Here is how Little Steps is doing today.",
        demoData: "Demo data",
      },
      stats: {
        enquiries: "New enquiries",
        enquiriesNote: "3 awaiting a callback",
        notices: "Published notices",
        noticesNote: "1 pinned to the homepage",
        photos: "Gallery photos",
        photosNote: "12 awaiting review",
        programs: "Active programs",
        programsNote: "All age groups covered",
      },
      enquiries: {
        title: "Recent admission enquiries",
        subtitle: "Families who enquired through the website.",
        viewAll: "View all enquiries",
        class: {
          playgroup: "Playgroup",
          nursery: "Nursery",
          lkg: "LKG",
          ukg: "UKG",
        },
        columns: {
          parent: "Parent",
          child: "Child",
          class: "Applying for",
          status: "Status",
          date: "Enquired",
        },
        status: {
          new: "New",
          contacted: "Contacted",
          enrolled: "Enrolled",
        },
      },
      notices: {
        title: "Notice board",
        subtitle: "What parents can see on the website right now.",
        newNotice: "New notice",
        pinned: "Pinned",
      },
      gallery: {
        title: "Gallery uploads",
        subtitle: "Photos waiting to be published to the public gallery.",
        upload: "Upload photos",
      },
      actions: {
        title: "Quick actions",
        addEnquiry: "Log a walk-in enquiry",
        publishNotice: "Publish a notice",
        addPhotos: "Add gallery photos",
      },
    },
    a11y: {
      languageToggle: "Switch between English and Malayalam",
      primaryNav: "Primary navigation",
      mobileNav: "Quick navigation",
      galleryFilter: "Gallery category filter",
    },
  },

  /* ------------------------------------------------------------------ ML */
  ml: {
    brand: {
      name: "ലിറ്റിൽ സ്റ്റെപ്സ്",
      fullName: "ലിറ്റിൽ സ്റ്റെപ്സ് പ്രീ-പ്രൈമറി സ്കൂൾ",
      unit: "SKSSF പുളിയാറ്റുകുളം യൂണിറ്റ്",
      state: "SKSSF ട്രെൻഡ് സ്റ്റേറ്റ് കമ്മിറ്റി",
      place: "മലപ്പുറം, കേരളം",
      tagline: "സന്തോഷകരമായ തുടക്കം, ആത്മവിശ്വാസമുള്ള ഭാവി",
    },
    common: {
      placeholder: "തിരുത്താവുന്ന സ്ഥലം",
      placeholderHint:
        "ഇത് ഒരു താൽക്കാലിക വിവരമാണ് - അഡ്മിൻ പാനലിൽ നിന്നോ CMS-ൽ നിന്നോ പുതുക്കാം.",
      verified: "സ്ഥിരീകരിച്ചു",
      learnMore: "കൂടുതൽ അറിയുക",
      viewAll: "എല്ലാം കാണുക",
      readmore: "കൂടുതൽ വായിക്കുക",
      required: "നിർബന്ധം",
      optional: "ഓപ്ഷണൽ",
      backToTop: "മുകളിലേക്ക്",
      loading: "കാത്തിരിക്കൂ...",
    },
    nav: {
      about: "ഞങ്ങളെക്കുറിച്ച്",
      programs: "പ്രോഗ്രാമുകൾ",
      routine: "ദിനചര്യ",
      notices: "അറിയിപ്പുകൾ",
      gallery: "ചിത്രശാല",
      admissions: "പ്രവേശനം",
      contact: "ബന്ധപ്പെടുക",
      learning: "പഠനം",
      activities: "പ്രവർത്തനങ്ങൾ",
      apply: "പ്രവേശനത്തിന് അപേക്ഷിക്കുക",
      menu: "മെനു തുറക്കുക",
      close: "മെനു അടയ്ക്കുക",
      home: "ഹോം",
      language: "ഭാഷ",
    },
    lang: {
      switchTo: "ഭാഷ മാറ്റുക",
      current: "നിലവിലെ ഭാഷ",
    },
    hero: {
      badge: "ബാല്യകാല പരിചരണവും വിദ്യാഭ്യാസവും",
      ageBadge: "പ്രായം 2.5 - 6 വയസ്സ്",
      title: "ലിറ്റിൽ സ്റ്റെപ്സ് പ്രീ-പ്രൈമറി സ്കൂൾ",
      subtitle:
        "SKSSF പുളിയാറ്റുകുളം യൂണിറ്റിന് കീഴിലും SKSSF ട്രെൻഡ് സ്റ്റേറ്റ് കമ്മിറ്റിയുടെ (മലപ്പുറം, കേരളം) മാർഗനിർദേശത്തിലും പ്രവർത്തിക്കുന്ന, പുളിയാറ്റുകുളത്തെ കുട്ടികൾക്ക് സന്തോഷവും സുരക്ഷയും നിറഞ്ഞ ആദ്യ സ്കൂൾ അനുഭവം.",
      ctaPrimary: "പ്രവേശനത്തിന് അപേക്ഷിക്കുക",
      ctaSecondary: "പാഠ്യപദ്ധതി കാണുക",
      trustBadgeTitle: "അംഗീകൃത ബാല്യകാല പരിചരണം",
      trustBadgeBody:
        "പരിശീലനം ലഭിച്ച അധ്യാപകർ, കുട്ടികൾക്ക് സുരക്ഷിതമായ ക്ലാസ്മുറികൾ, കരുതലുള്ള രക്ഷിതാക്കളുടെ കൂട്ടായ്മ.",
      trustTrusted: "പുളിയാറ്റുകുളത്തെ കുടുംബങ്ങളുടെ വിശ്വാസം",
      stat1: "പ്രായ വിഭാഗങ്ങൾ",
      stat2: "ഓരോ ക്ലാസിലും പരിചരണം",
      stat3: "ആഴ്ചയിലെ ദിവസങ്ങൾ",
      scrollHint: "കൂടുതൽ കാണാൻ സ്ക്രോൾ ചെയ്യുക",
      imageAlt:
        "ലിറ്റിൽ സ്റ്റെപ്സ് പ്രീ-പ്രൈമറി സ്കൂളിൽ സന്തോഷത്തോടെ പഠിക്കുന്ന കുട്ടികളുടെ ചിത്രം",
      floatingNote: "പ്രവേശനം തുടരുന്നു",
    },
    about: {
      eyebrow: "ഞങ്ങളെക്കുറിച്ചും ഭരണവും",
      title: "വിശ്വസ്ത സമൂഹത്തിന്റെ കരുതലോടെയുള്ള ആദ്യ ചുവട്",
      missionLabel: "ഞങ്ങളുടെ ദൗത്യം",
      mission:
        "പുളിയാറ്റുകുളത്തെ ഓരോ കുട്ടിക്കും സൗമ്യവും സന്തോഷകരവും സുരക്ഷിതവുമായ ഒരു പഠനത്തുടക്കം നൽകുക - ജിജ്ഞാസയെ പ്രോത്സാഹിപ്പിക്കുകയും ദയ ദിനംപ്രതി പരിശീലിക്കുകയും, രക്ഷിതാക്കളെ കാഴ്ചക്കാരല്ലാതെ പങ്കാളികളാക്കുകയും ചെയ്യുന്ന ഇടം.",
      body1:
        "ആദ്യ വർഷങ്ങളാണ് ഒരു ജീവിതത്തിന്റെ ഗതി നിർണയിക്കുന്നത് എന്ന് വിശ്വസിക്കുന്ന ഒരു നാട്ടിൻപുറം പ്രീ-പ്രൈമറി സ്കൂളാണ് ലിറ്റിൽ സ്റ്റെപ്സ്. തെളിച്ചമുള്ളതും വായുസഞ്ചാരമുള്ളതുമായ ക്ലാസ്മുറികൾ, കുട്ടികൾക്ക് സ്വതന്ത്രമായി കളിക്കാനും പഠിക്കാനുമുള്ള സൗകര്യം.",
      body2:
        "ഇവിടെ പഠനം കളിയിലൂടെയാണ്. കുട്ടികൾ പാടുന്നു, കെട്ടിപ്പടുക്കുന്നു, വരയ്ക്കുന്നു, കഥ കേൾക്കുന്നു, പുറത്ത് ഓടിക്കളിക്കുന്നു - ഒപ്പം ഭാഷയും സംഖ്യാബോധവും ആത്മവിശ്വാസവും സഹാനുഭൂതിയും വളർത്തുന്നു.",
      mentorshipTitle: "മാർഗനിർദേശ ഘടന",
      mentorshipBody:
        "പാഠ്യപദ്ധതി രൂപകൽപ്പന, അധ്യാപക പരിശീലനം, ശുചിത്വ നടപടികൾ, കുട്ടികളുടെ സുരക്ഷാ മാനദണ്ഡങ്ങൾ എന്നിവയിൽ SKSSF ട്രെൻഡ് സ്റ്റേറ്റ് കമ്മിറ്റി ഞങ്ങളുടെ സംഘത്തിന് മാർഗനിർദേശം നൽകുകയും ഓരോ ടേമിലും പുരോഗതി വിലയിരുത്തുകയും ചെയ്യുന്നു.",
      stewardshipTitle: "പ്രാദേശിക നേതൃത്വം",
      stewardshipBody:
        "പ്രവേശനം, ഫീസ് സഹായം, രക്ഷിതാക്കളുമായുള്ള ആശയവിനിമയം, കാമ്പസ് പരിപാലനം തുടങ്ങി സ്കൂളിന്റെ ദൈനംദിന കാര്യങ്ങൾ SKSSF പുളിയാറ്റുകുളം യൂണിറ്റ് നിർവഹിക്കുന്നു.",
      safetyTitle: "സുരക്ഷിത പഠനാന്തരീക്ഷം",
      safetyBody:
        "പരിശോധിച്ച ജീവനക്കാർ, സുരക്ഷിതമായ പരിസരം, മേൽനോട്ടത്തിലുള്ള കളി, കർശനമായ കൈമാറ്റ നടപടിക്രമം - അതിനാൽ സ്കൂൾ സമയത്ത് ഓരോ നിമിഷവും നിങ്ങളുടെ കുട്ടി സംരക്ഷിതനാണ്.",
      valuesLabel: "ഞങ്ങളുടെ മൂല്യങ്ങൾ",
      values: {
        safety: "സുരക്ഷയ്ക്ക് മുൻഗണന",
        safetyText: "പരിശീലനം ലഭിച്ച ജീവനക്കാർ, സുരക്ഷിത പരിസരം, മേൽനോട്ടത്തിലുള്ള കളി.",
        kindness: "ദയയും ബഹുമാനവും",
        kindnessText: "ഓരോ ദിവസവും സാന്മാർഗിക-ധാർമിക മൂല്യങ്ങൾ.",
        growth: "സമഗ്ര വികസനം",
        growthText: "ഭാഷ, ചലന നൈപുണ്യം, സർഗ്ഗാത്മകത, ആത്മവിശ്വാസം.",
        community: "സമൂഹത്തിൽ വേരൂന്നിയത്",
        communityText: "പുളിയാറ്റുകുളത്തെ കുടുംബങ്ങൾക്കൊപ്പം കെട്ടിപ്പടുത്തത്.",
      },
      governanceTitle: "ഭരണ ഘടന",
      pillar1: "പാഠ്യപദ്ധതിയും പരിശീലനവും",
      pillar1Owner: "SKSSF ട്രെൻഡ് സ്റ്റേറ്റ് കമ്മിറ്റി",
      pillar2: "ദൈനംദിന പ്രവർത്തനവും രക്ഷിതാക്കളും",
      pillar2Owner: "SKSSF പുളിയാറ്റുകുളം യൂണിറ്റ്",
      pillar3: "ക്ലാസ്മുറി പരിചരണം",
      pillar3Owner: "പരിശീലനം ലഭിച്ച പ്രീ-പ്രൈമറി അധ്യാപകർ",
    },
    programs: {
      eyebrow: "പ്രോഗ്രാമുകളും പഠന സ്തംഭങ്ങളും",
      title: "ആദ്യ പഠനത്തിന്റെ ഏഴ് സൗമ്യ സ്തംഭങ്ങൾ",
      subtitle:
        "ചെറിയ കൈകൾക്കും ജിജ്ഞാസുക്കളായ മനസ്സുകൾക്കും വേണ്ടി രൂപകൽപ്പന ചെയ്തത് - ഓരോ സ്തംഭവും കളി, കരുതൽ, ആദ്യ പഠന തയ്യാറെടുപ്പ് എന്നിവ സന്തുലിതമാക്കുന്നു.",
      ageLabel: "പ്രായ വിഭാഗം",
      focusLabel: "ഊന്നൽ",
      note:
        "പ്രോഗ്രാം പേരുകളും പ്രായ വിഭാഗങ്ങളും കാലാവധിയും തിരുത്താവുന്ന താൽക്കാലിക വിവരങ്ങളാണ്.",
      badgeCore: "പ്രധാന പ്രോഗ്രാം",
      badgeFoundation: "അടിത്തറ",
      badgeEnrichment: "പോഷകം",
    },
    routine: {
      eyebrow: "ദിനചര്യയും സുരക്ഷയും",
      title: "ശാന്തവും ക്രമീകൃതവുമായ ഒരു ദിവസം",
      subtitle:
        "അടുത്തത് എന്തെന്ന് അറിയുമ്പോൾ കുട്ടികൾ ആത്മവിശ്വാസത്തോടെ വളരുന്നു. ലിറ്റിൽ സ്റ്റെപ്സിലെ ഒരു സാധാരണ ദിവസം ഇങ്ങനെയാണ്.",
      timelineLabel: "ദിനചര്യ",
      timesPlaceholder: "സമയങ്ങൾ തിരുത്താവുന്നവയാണ്; ക്ലാസ് അനുസരിച്ച് മാറാം.",
      safetyEyebrow: "സുരക്ഷയും ശുചിത്വവും",
      safetyTitle: "ഞങ്ങൾ പാലിക്കുന്ന മാനദണ്ഡങ്ങൾ",
      safetySubtitle:
        "ലിറ്റിൽ സ്റ്റെപ്സിൽ സുരക്ഷ ഒരു അനുബന്ധ കാര്യമല്ല - അത് ദിനചര്യയുടെ ഭാഗമാണ്.",
    },
    notices: {
      eyebrow: "അറിയിപ്പുകൾ",
      title: "നോട്ടീസ് ബോർഡ്",
      subtitle:
        "പ്രവേശനം, ഓറിയന്റേഷൻ തീയതികൾ, വരാനിരിക്കുന്ന പരിപാടികൾ എന്നിവ ആദ്യം ഇവിടെ പ്രത്യക്ഷപ്പെടും.",
      pinned: "പ്രധാനം",
      postedOn: "പ്രസിദ്ധീകരിച്ചത്",
      category: {
        admission: "പ്രവേശനം",
        event: "പരിപാടി",
        general: "പൊതുവായത്",
        academic: "അക്കാദമിക്",
      },
      datesPlaceholder:
        "കാണിച്ചിരിക്കുന്ന തീയതികളും ഫീസും സ്കൂൾ ഓഫീസ് സ്ഥിരീകരിക്കുന്നത് വരെ തിരുത്താവുന്ന താൽക്കാലിക വിവരങ്ങളാണ്.",
      cta: "ഒരു അറിയിപ്പിനെക്കുറിച്ച് സംശയമുണ്ടോ?",
      ctaButton: "വാട്ട്സാപ്പിൽ ചോദിക്കുക",
    },
    gallery: {
      eyebrow: "ചിത്രശാല",
      title: "ഞങ്ങളുടെ ചെറിയ ലോകത്തിലേക്ക് ഒരു എത്തിനോട്ടം",
      subtitle:
        "ക്ലാസ്മുറികൾ, കളിസമയം, പ്രവർത്തനങ്ങൾ, ആഘോഷങ്ങൾ - ഓരോ നിമിഷവും തിരഞ്ഞ് കാണുക.",
      filterLabel: "ചിത്രങ്ങൾ ഫിൽട്ടർ ചെയ്യുക",
      all: "എല്ലാം",
      categories: {
        classrooms: "ക്ലാസ്മുറികൾ",
        play: "കളിസമയം",
        activities: "പ്രവർത്തനങ്ങൾ",
        events: "ആഘോഷങ്ങൾ",
      },
      placeholderFrame: "ചിത്ര ഫ്രെയിം",
      uploadHint:
        "താൽക്കാലിക ഫ്രെയിം - അഡ്മിൻ പാനലിൽ നിന്ന് അപ്ലോഡ് ചെയ്യുന്ന ചിത്രം ഇവിടെ വയ്ക്കാം.",
      empty: "ഈ വിഭാഗത്തിൽ ഇപ്പോൾ ചിത്രങ്ങളില്ല.",
      countLabel: "ചിത്രങ്ങൾ",
    },
    admissions: {
      eyebrow: "പ്രവേശന അന്വേഷണം",
      title: "ഒന്നിച്ച് ആദ്യ ചെറിയ ചുവട് വയ്ക്കാം",
      subtitle:
        "കുറച്ച് വിവരങ്ങൾ പങ്കുവയ്ക്കുക; ഞങ്ങളുടെ പ്രവേശന കോർഡിനേറ്റർ നിങ്ങളെ തിരികെ വിളിക്കും. ഓൺലൈനായി ഫീസ് ഈടാക്കുന്നില്ല.",
      formTitle: "പ്രവേശന അന്വേഷണ ഫോം",
      parentName: "രക്ഷിതാവിന്റെ പേര്",
      parentNamePlaceholder: "ഉദാ: ഫാത്തിമ റഹ്മാൻ",
      childName: "കുട്ടിയുടെ പേര്",
      childNamePlaceholder: "ഉദാ: അയാൻ",
      ageClass: "പ്രായം / അപേക്ഷിക്കുന്ന ക്ലാസ്",
      ageClassPlaceholder: "ക്ലാസ് തിരഞ്ഞെടുക്കുക",
      ageOptions: {
        playgroup: "പ്ലേഗ്രൂപ്പ് (2.5 - 3 വയസ്സ്)",
        nursery: "നഴ്സറി (3 - 4 വയസ്സ്)",
        lkg: "LKG (4 - 5 വയസ്സ്)",
        ukg: "UKG (5 - 6 വയസ്സ്)",
        unsure: "ഇപ്പോൾ ഉറപ്പില്ല - നിർദേശം തരൂ",
      },
      phone: "ഫോൺ / വാട്ട്സാപ്പ് നമ്പർ",
      phonePlaceholder: "10 അക്ക മൊബൈൽ നമ്പർ",
      callback: "വിളിക്കാൻ അനുയോജ്യമായ സമയം",
      callbackPlaceholder: "സമയം തിരഞ്ഞെടുക്കുക",
      callbackOptions: {
        morning: "രാവിലെ (9 - 12)",
        afternoon: "ഉച്ചയ്ക്ക് (12 - 4)",
        evening: "വൈകുന്നേരം (4 - 7)",
        anytime: "എപ്പോൾ വേണമെങ്കിലും",
      },
      message: "ഞങ്ങൾ അറിയേണ്ട മറ്റെന്തെങ്കിലും?",
      messagePlaceholder:
        "ഉദാ: എന്റെ കുട്ടി ആദ്യം ലജ്ജാലുവാണ്; ഇഷ്ടപ്പെട്ട ഭാഷ...",
      consent: "ഈ അന്വേഷണത്തെക്കുറിച്ച് സ്കൂൾ എന്നെ ബന്ധപ്പെടാമെന്ന് ഞാൻ സമ്മതിക്കുന്നു.",
      submit: "അന്വേഷണം അയയ്ക്കുക",
      submitting: "അന്വേഷണം അയയ്ക്കുന്നു...",
      requiredMark: "നിർബന്ധം",
      errors: {
        parentName: "രക്ഷിതാവിന്റെ പേര് നൽകുക.",
        childName: "കുട്ടിയുടെ പേര് നൽകുക.",
        ageClass: "അപേക്ഷിക്കുന്ന ക്ലാസ് തിരഞ്ഞെടുക്കുക.",
        phone: "ശരിയായ 10 അക്ക മൊബൈൽ നമ്പർ നൽകുക.",
        callback: "വിളിക്കാൻ അനുയോജ്യമായ സമയം തിരഞ്ഞെടുക്കുക.",
        consent: "ഞങ്ങൾക്ക് ബന്ധപ്പെടാൻ അനുമതി നൽകുക.",
        generic:
          "എന്തോ കുഴപ്പം സംഭവിച്ചു. വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ വാട്ട്സാപ്പിൽ അയയ്ക്കുക.",
      },
      success: {
        title: "നന്ദി! നിങ്ങളുടെ അന്വേഷണം ഞങ്ങളിലെത്തി.",
        body:
          "നിങ്ങൾ തിരഞ്ഞെടുത്ത സമയത്ത് പ്രവേശന കോർഡിനേറ്റർ തിരികെ വിളിക്കും. ഫോൺ അടുത്ത് കരുതുക.",
        refLabel: "അന്വേഷണ റഫറൻസ്",
        summaryLabel: "സംഗ്രഹം",
        callNote:
          "അടിയന്തിര കാര്യങ്ങൾക്ക് വാട്ട്സാപ്പിൽ സന്ദേശം അയയ്ക്കുക - സാധാരണയായി കുറച്ച് മണിക്കൂറിനുള്ളിൽ മറുപടി നൽകും.",
        another: "മറ്റൊരു അന്വേഷണം അയയ്ക്കുക",
        whatsapp: "വാട്ട്സാപ്പിൽ സന്ദേശം അയയ്ക്കുക",
      },
      privacy:
        "നിങ്ങളുടെ വിവരങ്ങൾ ഈ അന്വേഷണത്തിന് മറുപടി നൽകാൻ മാത്രമാണ് ഉപയോഗിക്കുന്നത്; മറ്റാർക്കും കൈമാറില്ല.",
      demoNote:
        "ഡെമോ മോഡ്: ഇതുവരെ എൻഡ്പോയിന്റ് സജ്ജീകരിച്ചിട്ടില്ല. Supabase, Formspree അല്ലെങ്കിൽ നിങ്ങളുടെ API-യിൽ അന്വേഷണങ്ങൾ ലഭിക്കാൻ NEXT_PUBLIC_ENQUIRY_ENDPOINT സജ്ജമാക്കുക.",
    },
    footer: {
      visitTitle: "ഞങ്ങളെ സന്ദർശിക്കുക",
      address: "ലിറ്റിൽ സ്റ്റെപ്സ് പ്രീ-പ്രൈമറി സ്കൂൾ",
      addressLine2: "SKSSF പുളിയാറ്റുകുളം യൂണിറ്റ്, പുളിയാറ്റുകുളം",
      addressLine3: "മലപ്പുറം ജില്ല, കേരളം - 676 5XX, ഇന്ത്യ",
      mapTitle: "മാപ്പിൽ ഞങ്ങളെ കാണുക",
      mapPlaceholder: "മാപ്പ് പ്ലേസ്ഹോൾഡർ",
      mapNote:
        "നിങ്ങളുടെ Google Maps iframe കോഡ് ഇവിടെ ചേർക്കുക - ഫ്രെയിം റെസ്പോൺസീവ് ആണ്.",
      contactTitle: "വേഗം ബന്ധപ്പെടുക",
      hoursTitle: "ഓഫീസ് സമയം",
      hours1: "തിങ്കൾ - വെള്ളി",
      hours1Value: "രാവിലെ 8:30 - ഉച്ചയ്ക്ക് 1:00",
      hours2: "ശനി",
      hours2Value: "രാവിലെ 9:00 - ഉച്ചയ്ക്ക് 12:00 (ഓഫീസ്)",
      hours3: "ഞായർ & പൊതു അവധി",
      hours3Value: "അവധി",
      whatsappCta: "വാട്ട്സാപ്പിൽ ബന്ധപ്പെടുക",
      whatsappPretext:
        "ഹലോ ലിറ്റിൽ സ്റ്റെപ്സ്, എന്റെ കുട്ടിയുടെ പ്രവേശനത്തെക്കുറിച്ച് അറിയാൻ ആഗ്രഹിക്കുന്നു.",
      phoneLabel: "സ്കൂൾ ഓഫീസിൽ വിളിക്കുക",
      emailLabel: "ഇമെയിൽ ചെയ്യുക",
      linksTitle: "വേഗ ലിങ്കുകൾ",
      mentorshipTitle: "മാർഗനിർദേശവും നേതൃത്വവും",
      mentorshipBody:
        "ലിറ്റിൽ സ്റ്റെപ്സ് പ്രീ-പ്രൈമറി സ്കൂൾ SKSSF പുളിയാറ്റുകുളം യൂണിറ്റ് നടത്തുന്നു; പാഠ്യപദ്ധതി മാർഗനിർദേശം SKSSF ട്രെൻഡ് സ്റ്റേറ്റ് കമ്മിറ്റി, മലപ്പുറം, കേരളം നൽകുന്നു.",
      rights: "എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.",
      builtNote: "പുളിയാറ്റുകുളത്തെ കുടുംബങ്ങൾക്കുവേണ്ടി കരുതലോടെ നിർമ്മിച്ചത്.",
      placeholderNote:
        "മുകളിൽ കാണിച്ചിരിക്കുന്ന വിലാസവും ഫോണും ഇമെയിലും തിരുത്താവുന്ന താൽക്കാലിക വിവരങ്ങളാണ്.",
    },
    whatsapp: {
      inquiry: "വാട്ട്സാപ്പിൽ അന്വേഷിക്കുക",
    },
    pages: {
      aboutEyebrow: "സ്കൂളിനെക്കുറിച്ച്",
      aboutTitle: "ആദ്യ ചുവടുമുതൽ ലിറ്റിൽ സ്റ്റെപ്സ്",
      aboutIntro:
        "പുളിയാറ്റുകുളത്തെ ഒരു നാട്ടിൻപുറം പ്രീ-പ്രൈമറി സ്കൂൾ - സമൂഹം രൂപപ്പെടുത്തി നടത്തുന്നത്.",
      learningEyebrow: "പഠനം",
      learningTitle: "ഇവിടെ കുട്ടികൾ എങ്ങനെ പഠിക്കുന്നു",
      learningIntro:
        "കളിയിലൂടെ മുന്നോട്ട് പോകുന്ന, സമ്മർദ്ദമില്ലാത്ത പാഠ്യപദ്ധതി - ഭാഷയും സംഖ്യാബോധവും ചലന നൈപുണ്യവും ആത്മവിശ്വാസവും വളർത്തുന്നു.",
      activitiesEyebrow: "പ്രവർത്തനങ്ങൾ",
      activitiesTitle: "പ്രവർത്തനങ്ങളും ആഘോഷങ്ങളും",
      activitiesIntro:
        "ക്ലാസ്മുറിക്ക് പുറത്തുള്ള സന്തോഷകരമായ കാര്യങ്ങൾ - കല, സംഗീതം, ഉത്സവങ്ങൾ, ചലനം.",
      galleryEyebrow: "ചിത്രശാല",
      galleryTitle: "ഞങ്ങളുടെ ചെറിയ ലോകത്തിലേക്ക് ഒരു എത്തിനോട്ടം",
      galleryIntro:
        "ക്ലാസ്മുറികൾ, കളിസമയം, പ്രവർത്തനങ്ങൾ, ആഘോഷങ്ങൾ - ഓരോ നിമിഷവും തിരഞ്ഞ് കാണുക.",
      admissionsEyebrow: "പ്രവേശനം",
      admissionsTitle: "ലിറ്റിൽ സ്റ്റെപ്സ് കുടുംബത്തിൽ ചേരുക",
      admissionsIntro:
        "ഊഷ്മളമായ സ്വാഗതവും ലളിതമായ നടപടിക്രമവും - അപേക്ഷിക്കാൻ വേണ്ടതെല്ലാം ഇവിടെ.",
      contactEyebrow: "ബന്ധപ്പെടുക",
      contactTitle: "ഞങ്ങളെ ബന്ധപ്പെടുക, സന്ദർശിക്കുക",
      contactIntro:
        "സ്കൂൾ നേരിട്ട് കാണാൻ വരിക. നിങ്ങളെയും കുട്ടിയെയും കാണാൻ ഞങ്ങൾ ആഗ്രഹിക്കുന്നു.",
      callTitle: "ഓഫീസിൽ വിളിക്കുക",
      whatsappTitle: "വാട്ട്സാപ്പിൽ സന്ദേശം അയയ്ക്കുക",
      emailTitle: "ഓഫീസിന് ഇമെയിൽ ചെയ്യുക",
      visitTitle: "സ്കൂൾ സന്ദർശിക്കുക",
      hoursTitle: "സന്ദർശിക്കാൻ ഉചിതമായ സമയം",
      directionsTitle: "ഇവിടേക്ക് എത്താം",
      directionsBody:
        "ലിറ്റിൽ സ്റ്റെപ്സ് SKSSF പുളിയാറ്റുകുളം യൂണിറ്റ് പരിസരത്താണ്; ഗേറ്റിന് സമീപം പാർക്കിംഗ് ലഭ്യം. ഒരു അധ്യാപകന് നിങ്ങളെ സ്വാഗതം ചെയ്യാൻ മുൻകൂട്ടി വിളിക്കുക.",
    },
    admin: {
      login: {
        eyebrow: "സ്റ്റാഫ് പ്രവേശനം",
        title: "ഡാഷ്ബോർഡിലേക്ക് സൈൻ ഇൻ ചെയ്യുക",
        subtitle:
          "ലിറ്റിൽ സ്റ്റെപ്സിന്റെ പ്രവേശന അന്വേഷണങ്ങളും അറിയിപ്പുകളും ചിത്രങ്ങളും നിയന്ത്രിക്കുക.",
        email: "ഇമെയിൽ വിലാസം",
        emailPlaceholder: "you@littlesteps.example",
        password: "പാസ്വേഡ്",
        passwordPlaceholder: "നിങ്ങളുടെ പാസ്വേഡ് നൽകുക",
        showPassword: "പാസ്വേഡ് കാണിക്കുക",
        hidePassword: "പാസ്വേഡ് മറയ്ക്കുക",
        show: "കാണിക്കുക",
        hide: "മറയ്ക്കുക",
        signIn: "സൈൻ ഇൻ",
        signingIn: "സൈൻ ഇൻ ചെയ്യുന്നു...",
        backToSite: "വെബ്സൈറ്റിലേക്ക് മടങ്ങുക",
        secureNote:
          "അധികൃത സ്റ്റാഫിന് മാത്രം. സുരക്ഷയ്ക്കായി പ്രവർത്തനങ്ങൾ രേഖപ്പെടുത്തുന്നു.",
        demoNote:
          "ഡെമോ മോഡ്: ഓതന്റിക്കേഷൻ ഇതുവരെ ബന്ധിപ്പിച്ചിട്ടില്ല. ലൈവ് ആകാൻ Supabase Auth അല്ലെങ്കിൽ നിങ്ങളുടെ സേവനം ബന്ധിപ്പിക്കുക.",
        errors: {
          email: "ശരിയായ ഇമെയിൽ വിലാസം നൽകുക.",
          password: "പാസ്വേഡിന് കുറഞ്ഞത് 6 പ്രതീകങ്ങൾ വേണം.",
        },
      },
      nav: {
        overview: "അവലോകനം",
        enquiries: "അന്വേഷണങ്ങൾ",
        notices: "അറിയിപ്പുകൾ",
        gallery: "ചിത്രശാല",
        settings: "സെറ്റിംഗ്സ്",
      },
      shell: {
        dashboard: "ഡാഷ്ബോർഡ്",
        role: "അഡ്മിനിസ്ട്രേറ്റർ",
        signedInAs: "സൈൻ ഇൻ ചെയ്തത്",
        viewSite: "വെബ്സൈറ്റ് കാണുക",
        signOut: "സൈൻ ഔട്ട്",
        openMenu: "ഡാഷ്ബോർഡ് മെനു തുറക്കുക",
        closeMenu: "ഡാഷ്ബോർഡ് മെനു അടയ്ക്കുക",
        soon: "ഉടൻ",
      },
      overview: {
        title: "വീണ്ടും സ്വാഗതം",
        subtitle: "ഇന്ന് ലിറ്റിൽ സ്റ്റെപ്സിന്റെ അവസ്ഥ ഇങ്ങനെയാണ്.",
        demoData: "ഡെമോ വിവരങ്ങൾ",
      },
      stats: {
        enquiries: "പുതിയ അന്വേഷണങ്ങൾ",
        enquiriesNote: "3 എണ്ണം കോൾ ബാക്കി",
        notices: "പ്രസിദ്ധീകരിച്ച അറിയിപ്പുകൾ",
        noticesNote: "1 എണ്ണം ഹോംപേജിൽ പിൻ ചെയ്തു",
        photos: "ചിത്രശാല ഫോട്ടോകൾ",
        photosNote: "12 എണ്ണം അവലോകനത്തിൽ",
        programs: "സജീവ പ്രോഗ്രാമുകൾ",
        programsNote: "എല്ലാ പ്രായ വിഭാഗങ്ങളും ഉൾപ്പെടുന്നു",
      },
      enquiries: {
        title: "സമീപകാല പ്രവേശന അന്വേഷണങ്ങൾ",
        subtitle: "വെബ്സൈറ്റിലൂടെ അന്വേഷിച്ച കുടുംബങ്ങൾ.",
        viewAll: "എല്ലാ അന്വേഷണങ്ങളും കാണുക",
        class: {
          playgroup: "പ്ലേഗ്രൂപ്പ്",
          nursery: "നഴ്സറി",
          lkg: "LKG",
          ukg: "UKG",
        },
        columns: {
          parent: "രക്ഷിതാവ്",
          child: "കുട്ടി",
          class: "അപേക്ഷിക്കുന്നത്",
          status: "നില",
          date: "അന്വേഷിച്ചത്",
        },
        status: {
          new: "പുതിയത്",
          contacted: "ബന്ധപ്പെട്ടു",
          enrolled: "ചേർന്നു",
        },
      },
      notices: {
        title: "നോട്ടീസ് ബോർഡ്",
        subtitle: "ഇപ്പോൾ രക്ഷിതാക്കൾക്ക് വെബ്സൈറ്റിൽ കാണാൻ കഴിയുന്നത്.",
        newNotice: "പുതിയ അറിയിപ്പ്",
        pinned: "പ്രധാനം",
      },
      gallery: {
        title: "ചിത്രശാല അപ്ലോഡുകൾ",
        subtitle: "പൊതു ചിത്രശാലയിൽ പ്രസിദ്ധീകരിക്കാൻ കാത്തിരിക്കുന്ന ഫോട്ടോകൾ.",
        upload: "ഫോട്ടോകൾ അപ്ലോഡ് ചെയ്യുക",
      },
      actions: {
        title: "വേഗ പ്രവർത്തനങ്ങൾ",
        addEnquiry: "നേരിട്ടുള്ള അന്വേഷണം ചേർക്കുക",
        publishNotice: "അറിയിപ്പ് പ്രസിദ്ധീകരിക്കുക",
        addPhotos: "ചിത്രശാലയിൽ ഫോട്ടോ ചേർക്കുക",
      },
    },
    a11y: {
      languageToggle: "ഇംഗ്ലീഷും മലയാളവും തമ്മിൽ മാറുക",
      primaryNav: "പ്രധാന നാവിഗേഷൻ",
      mobileNav: "വേഗ നാവിഗേഷൻ",
      galleryFilter: "ചിത്രശാല വിഭാഗ ഫിൽട്ടർ",
    },
  },
};

/** Resolve a dotted path like "hero.ctaPrimary" inside a language tree. */
function lookup(tree: Tree, path: string): string | undefined {
  const value = path.split(".").reduce<string | Tree | undefined>((acc, key) => {
    if (acc && typeof acc === "object") return (acc as Tree)[key];
    return undefined;
  }, tree);
  return typeof value === "string" ? value : undefined;
}

/** Translate a key, falling back to English and finally to the key itself. */
export function translate(lang: Lang, path: string): string {
  return lookup(dict[lang], path) ?? lookup(dict.en, path) ?? path;
}
