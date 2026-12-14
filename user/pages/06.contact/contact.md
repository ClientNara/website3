---
title: Contact
visible: true
eyebrow: Get in touch
headline: Let’s talk about what you need
lead: Ask about a personal program, an online course or training for your organisation.
section_background: forest.webp
section_overlay_opacity: 70
metadata:
  description: Get in touch with Nara Nutrition to ask about programs, courses or training.
contacts:
- label: Primary email
  email: clients@naranutrition.net
- label: Alternative email
  email: clients@nara-nutrition.com
form:
  name: nara-contact
  action: /contact
  keep_alive: false
  inline_errors: true
  fields:
    name:
      label: Name
      type: text
      autocomplete: name
      maxlength: 120
      validate: { required: true, max: 120 }
    email:
      label: Email
      type: email
      autocomplete: email
      maxlength: 254
      validate: { required: true, type: email }
    mobile:
      label: Mobile (optional)
      type: tel
      autocomplete: tel
      maxlength: 50
      validate: { max: 50 }
    message:
      label: Message
      type: textarea
      rows: 5
      maxlength: 3000
      validate: { required: true, max: 3000 }
    consent:
      label: I agree to the use of these details to respond to my enquiry.
      type: checkbox
      validate: { required: true, pattern: '1', message: Please confirm the contact form notice. }
    website:
      type: honeypot
  buttons:
  - type: submit
    value: Submit test enquiry
    classes: button
  process:
  - save:
      folder: nara-contact-local
      fileprefix: enquiry-
  - message: Your test enquiry was saved locally. No email was sent.
---
