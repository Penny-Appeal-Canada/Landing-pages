---
# ============================================================
# Landing page: l.pennyappeal.ca/feed-shazia-family-pakistan
# Matches ad: ads/feed-shazia-family-pakistan.jpg
#   ("Before Ramadan · Feed Shazia's Family for a whole month, in Pakistan · $120")
#
# Edit the words below and save. Anything in [PLACEHOLDER: ...] still
# needs an approved value. Tokens in {braces} are filled in automatically:
#   {amount}          the preselected amount, e.g. $120
#   {charityNumber}   from src/data/site.json
#   {taxReceipt}      tax receipt wording from src/data/site.json
#
# Facts come from the approved Feed Our World page:
#   https://pennyappeal.ca/program/feed-our-world/
# Page-only colours (pink water etc.): src/page-overrides/feed-shazia-family-pakistan/style.css
# ============================================================

title: "Before Ramadan, Feed Shazia's Family | Penny Appeal Canada"
description: "$120 feeds a family in Pakistan for a whole month this Ramadan."
program: feed-our-world
campaign: Feed Our World
adPlatform: meta
adImage: ads/feed-shazia-family-pakistan.jpg

design:
  template: standard
  sections: [hero, donate, story, stats, why, trust, faq, final-cta]
  accentColor: "#EF7C00"      # orange, as the $120 in the ad
  backgroundColor: "#D81F63"  # Feed Our World magenta, as the ad's colour wash
  heroStyle: fullbleed        # no arch on this page: the photo fills the hero, as the ad
  buttonStyle: pill

donation:
  heading: "Feed a family for a whole month"
  options:
    - amount: 120
      label: 1 family for one month
      productId: family-1-month   # checkout links live in src/data/programs/feed-our-world.json
    - amount: 600
      label: 5 families for one month
      productId: families-5-month
    - amount: 1200
      label: 10 families for one month
      productId: families-10-month
  preselected: 120
  ctaText: "Give {amount}"
  custom:
    label: Custom amount
    url: https://donate.pennyappeal.ca/program/feed-our-world
    ctaText: "Choose my amount"

hero:
  headline: "Feed Shazia's family"
  highlight: family
  headlineTail: "for a whole month, in Pakistan"
  subhead: "feeds a family for a whole month: rice, lentils, cooking oil, fruit and vegetables, and more."
  image: ../../assets/landing-pages/feed-shazia-family-pakistan/shazia-holding-eggs-with-daughter.jpg
  imageAlt: "A woman in a pink floral headscarf holds a metal plate of eggs outside a brick home, with a teenage girl in a cream scarf beside her."
  imagePosition: "50% 22%"
  ctaText: "Feed a family · {amount}"

# Photo band. Wording from the approved Feed Our World page (pennyappeal.ca).
# The band's paragraphs are the text after the closing --- at the end of this file.
story:
  heading: "No one should have to worry about their next meal"
  image: ../../assets/landing-pages/feed-shazia-family-pakistan/mother-and-children-on-charpai.jpg
  imageAlt: "A woman in a pink patterned scarf sits on a woven charpai outside a mud-walled home with three children: two girls in headscarves and a teenage boy."
  imagePosition: "34% 45%"

why:
  label: What your gift provides
  heading: "{amount} feeds a family for a whole month."
  text: "Families receive nutritionally balanced, non-perishable food: staple items that see them through the month, so they can break their fast with dignity."
  points:
    - icon: cook
      title: Rice, lentils and cooking oil
    - icon: crops
      title: Fruits and vegetables
    - icon: drink
      title: Water, milk and more
  image: ../../assets/landing-pages/feed-shazia-family-pakistan/aid-worker-with-food-pack-pakistan.jpg
  imageAlt: "A Penny Appeal aid worker in an orange cap and T-shirt holds a Feed Our World food box marked Pakistan on a tree-lined country road."
  imagePosition: "64% 50%"
  ctaText: "Feed a family · {amount}"

stats:
  items:
    - { value: 733, unit: million people, label: "around the world don't have enough to eat", icon: person }
    - { value: 46000, unit: people, label: "reached by our food programs in a single Ramadan, across nine countries", icon: family }
    - { value: 30, unit: countries, label: "and more, where Feed Our World delivers food packs and nutritious meals", icon: pin }
  source: "[PLACEHOLDER: source for the 733 million figure]"

trust:
  heading: Give with confidence

faq:
  heading: Questions
  items:
    - q: What does a family receive?
      a: "Nutritionally balanced, non-perishable food items filled with staples: rice, lentils, cooking oil, fruits and vegetables, water, milk and more."
    - q: How does a Ramadan food donation help?
      a: "It provides food to vulnerable families with nutritious items such as lentils, bread, water and cooking oil, so they can break their fast with dignity."
    - q: How do you choose which families receive food?
      a: "We direct aid to communities facing the greatest need: those affected by war, famine, drought, displacement or natural disaster. Our teams on the ground, with trusted local partners, identify the most vulnerable families."
    - q: How quickly is my donation used?
      a: "Donations are deployed on a rolling basis to active programs in the field."
    - q: Will I get a tax receipt?
      a: "{taxReceipt}"

finalCta:
  lead: "This Ramadan,"
  heading: Feed a family
  text: "Your {amount} feeds a family in Pakistan for a whole month."
  ctaText: "Feed a family · {amount}"
---

Through no fault of their own, families are hit by war, drought, famine, displacement or natural disasters. Parents ration meals, and children go to bed with empty stomachs.

Feed Our World delivers nutritious food packs to families in need. This Ramadan, {amount} feeds a family for a whole month.
