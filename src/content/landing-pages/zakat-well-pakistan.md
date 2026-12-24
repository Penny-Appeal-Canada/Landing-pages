---
# ============================================================
# Landing page: l.pennyappeal.ca/zakat-well-pakistan
# Matches ad: ads/zakat-well-pakistan.jpg ("Before Eid, Build a Well")
#
# Edit the words below and save. Anything in [PLACEHOLDER: ...] still
# needs an approved value. Tokens in {braces} are filled in automatically:
#   {amount}          the preselected amount, e.g. $1,400
#   {charityNumber}   from src/data/site.json
#   {taxReceipt}      tax receipt wording from src/data/site.json
#   {zakatPolicy}     Zakat policy wording from src/data/site.json
# ============================================================

title: "Before Eid, Build a Well | Penny Appeal Canada"
description: "Your Zakat. $1,400 builds a Hand-Pump Well: clean water for a community in Pakistan."
program: thirst-relief
campaign: Thirst Relief
adPlatform: meta
adImage: ads/zakat-well-pakistan.jpg

design:
  template: standard
  sections: [hero, donate, benefits, stats, why, inscription, how, trust, faq, final-cta]
  accentColor: "#EF7C00"      # orange, as the $1,400 in the ad
  backgroundColor: "#00A6CE"  # Thirst Relief blue, as the updated ad
  heroStyle: arch-bleed       # full-width photo + pink arch window + stars, as the ad
  buttonStyle: pill

donation:
  heading: "Your Zakat builds a Hand-Pump Well"
  options:
    - amount: 1400
      label: Hand-Pump Well
      productId: hand-pump-well   # checkout link lives in src/data/programs/thirst-relief.json
  preselected: 1400
  ctaText: "Give {amount} Zakat"
  # "Any amount" option. The Hand-Pump Well is a fixed $1,400, so a custom gift
  # goes to the Global Thirst Relief Fund page, where the donor types their amount.
  custom:
    label: Custom amount
    url: https://donate.pennyappeal.ca/program/thirst-relief/global-thirst-relief-fund
    ctaText: "Choose my amount"

hero:
  eyebrow: "Your Zakat · Before Eid"
  headline: "Build a well"
  highlight: well
  headlineTail: "and give hope to an entire community"
  subhead: "builds a Hand-Pump Well in Pakistan: safe, clean water for drinking, cooking and washing."
  image: ../../assets/landing-pages/zakat-well-pakistan/hero-man-walking-portrait.jpg
  imageAlt: "An older man in a white shalwar kameez walks across a dusty village courtyard in Pakistan, carrying a water container, between mud-brick walls under a green tree."
  imagePosition: "50% 45%"
  backgroundImage: ../../assets/landing-pages/zakat-well-pakistan/man-walking-courtyard.jpg
  backgroundPosition: "50% 60%"
  backgroundBlur: 8            # 0 = sharp photo behind the arch
  ctaText: "Build my well · {amount}"

# What the well does. Wording from the approved Thirst Relief page (sample).
benefits:
  lead: "Your donation will do more than"
  heading: "Provide safe water"
  intro: "You're providing a path out of poverty for whole communities. With dependable access to safe, clean water, everyday activities are free from the threat of disease."
  uses:
    - { icon: drink, label: Drinking }
    - { icon: cook, label: Cooking }
    - { icon: wash, label: Washing }
    - { icon: crops, label: Watering crops }
  usesNote: "Clean water for an entire community."
# Figures from the Thirst Relief sample page. Confirm they are current before launch.
stats:
  heading: Every drop counts
  items:
    - { value: 703, unit: million people, label: "don't have access to clean drinking water", icon: person }
    - { value: 359, unit: wells, label: "were built with your support in 2024 alone", icon: waves }
    - { value: 6822, unit: families, label: "have access to clean water thanks to you", icon: heart }
  source: "[PLACEHOLDER: source for the 703 million figure]"

# Steps as on pennyappeal.ca/program/thirst-relief ("How your donation works").
why:
  label: Why it matters
  heading: "{amount} builds a whole well."
  text: "Fund a whole hand pump well and it carries your name, or a name you choose, on its plaque. Within 12 months you receive a report with:"
  points:
    - icon: pin
      title: Its location
    - icon: person
      title: How many people it serves
    - icon: camera
      title: Photos of the well and plaque
  image: ../../assets/landing-pages/zakat-well-pakistan/elder-and-girl-doorway.jpg
  imageAlt: "An elderly man in a pink turban sits with a young girl in a polka-dot dress outside a mud-walled home"
  imagePosition: "62% 30%"
  ctaText: "Build my well · {amount}"
inscription:
  heading: Build it in their name
  accent: their
  lead: "Every well can carry a plaque with a dedication: for a parent, a grandparent, or anyone you want to remember with ongoing charity."
  dedications:
    - Ongoing Sadaqah for the soul of
    - In loving memory of
    - On behalf of
  region: Pakistan
  namePlaceholder: Your loved one
  footer: "pennyappeal · Thirst Relief"
  image: ../../assets/landing-pages/zakat-well-pakistan/girl-at-hand-pump-plaque-kenya.jpg
  imageAlt: "A smiling young woman pumps water at a hand-pump well in Kenya, beside a Penny Appeal Thirst Relief plaque dedicated as ongoing Sadaqah"
  imagePosition: "64% 50%"
  hotspot: { x: 80.5, y: 44 }
  caption: "A Penny Appeal well in Kenya. The plaque carries the name it was given in."
  ctaText: "Give {amount} in their name"
  note: "This is only a preview. You'll add the name for the plaque at checkout."
how:
  heading: How it works
  steps:
    - icon: donate
      title: Donation
      text: "Give {amount} to build a Hand-Pump Well in Pakistan."
    - icon: mail
      title: Confirmation
      text: "We'll email you the details of your donation, including the country and, where applicable, the inscription details."
    - icon: report
      title: Reporting
      text: "Within 12 months, you'll receive a full completion report, including:"
      list:
        - The project location
        - The number of people it serves
        - Photos of the completed project
  ctaText: "Get started · {amount}"

trust:
  heading: Give with confidence

faq:
  heading: Questions
  items:
    - q: How much does a Hand-Pump Well cost?
      a: "{amount} CAD builds one Hand-Pump Well."
    - q: Where will the well be built?
      a: In a community in Pakistan.
    - q: Will I hear about my well?
      a: "Yes. Within 12 months you'll receive a full completion report with the project location, the number of people it serves, and photos of the completed project."
    - q: Can I give my Zakat to this?
      a: "{zakatPolicy}"
    - q: Will I get a tax receipt?
      a: "{taxReceipt}"

finalCta:
  lead: "Your Zakat can"
  heading: Build a well
  text: "Your {amount} Zakat builds a Hand-Pump Well: clean water for a community in Pakistan."
  ctaText: "Build my well · {amount}"
---
