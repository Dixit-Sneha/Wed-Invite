# Volume 6 — JSON CMS Schema

To ensure the website is easy to update during development and requires no hardcoded content, we will use JSON files located in `/data`. 

## 1. `wedding.json`
Core information about the couple and the event.
```json
{
  "bride": {
    "firstName": "Shreya",
    "lastName": "Pandey",
    "description": "A soul full of warmth and simplicity."
  },
  "groom": {
    "firstName": "Tarun",
    "lastName": "Dixit",
    "description": "A heart grounded in family and love."
  },
  "story": [
    {
      "chapter": 1,
      "title": "Every Beautiful Story Begins With A Blessing",
      "text": "Our families first met at Govind Dev Ji Temple, seeking blessings for a new beginning.",
      "image": "/images/story/temple.jpg"
    },
    {
      "chapter": 2,
      "title": "Conversations That Felt Like Home",
      "text": "What started as formal meetings blossomed into meaningful conversations...",
      "image": "/images/story/conversations.jpg"
    },
    {
      "chapter": 3,
      "title": "A Family's Blessing",
      "text": "Dada Ji immediately admired Shreya's warmth and simplicity, giving his heartfelt blessing.",
      "image": "/images/story/family-blessing.jpg"
    },
    {
      "chapter": 4,
      "title": "Forever Begins",
      "text": "An engagement filled with joy, leading us to this beautiful celebration.",
      "image": "/images/story/engagement.jpg"
    }
  ]
}
```

## 2. `events.json`
Timeline of events for Nov 20 and Nov 21.
```json
[
  {
    "date": "2026-11-20",
    "displayDate": "20 November",
    "events": [
      {
        "time": "10:00 AM",
        "title": "Haldi",
        "description": "A morning of vibrant colors, turmeric, and joyous blessings.",
        "location": "Main Courtyard",
        "attire": "Shades of Yellow"
      },
      {
        "time": "04:00 PM",
        "title": "Mehendi",
        "description": "Henna, music, and dancing as the evening sets in.",
        "location": "The Gardens"
      },
      {
        "time": "08:00 PM",
        "title": "Sangeet",
        "description": "A night of performances, music, and celebration.",
        "location": "Grand Ballroom"
      }
    ]
  },
  {
    "date": "2026-11-21",
    "displayDate": "21 November",
    "events": [
      { "time": "11:00 AM", "title": "Tilak & Sehra Bandi" },
      { "time": "04:00 PM", "title": "Baraat" },
      { "time": "06:00 PM", "title": "Milni & Varmala" },
      { "time": "08:00 PM", "title": "Dinner" },
      { "time": "11:00 PM", "title": "Pheras" },
      { "time": "02:00 AM", "title": "Vidaai" }
    ]
  }
]
```

## 3. `family.json`
Family recognition section.
```json
{
  "grandparents": [
    { "name": "Shri [Name]", "relation": "Dada Ji", "side": "Groom" }
  ],
  "parents": [
    { "name": "[Mother's Name] & [Father's Name]", "side": "Bride" },
    { "name": "[Mother's Name] & [Father's Name]", "side": "Groom" }
  ]
}
```

## 4. `gallery.json`
Image paths for the masonry gallery.
```json
[
  {
    "src": "/images/gallery/photo1.jpg",
    "alt": "Tarun and Shreya Engagement",
    "width": 800,
    "height": 1200
  },
  {
    "src": "/images/gallery/photo2.jpg",
    "alt": "Govind Dev Ji Temple",
    "width": 1200,
    "height": 800
  }
]
```
