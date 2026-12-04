# SmileCraft Dental Clinic

Static multi-page demonstration website for **SmileCraft Dental Clinic** in Vaishali Nagar, Jaipur, Rajasthan, India, built with semantic HTML5, CSS3 design tokens, and vanilla JavaScript.

## Demonstration Business Details

- **Clinic Name:** SmileCraft Dental Clinic
- **Dentist:** Dr. Aarav Sharma (BDS, MDS, 10+ Years Experience)
- **Address:** Vaishali Nagar, Jaipur, Rajasthan, India
- **Phone:** +91 98765 43210
- **Email:** hello@smilecraftdemo.com
- **Hours:** Monday to Saturday: 10:00 AM – 8:00 PM | Sunday: Closed

> **Note:** All business details, patient testimonials, and appointment enquiries on this website are for frontend demonstration only. No backend, database, or real appointment booking is connected.

## Project Structure

```text
dentist-clinic/
├── index.html
├── about.html
├── services.html
├── contact.html
├── appointment.html
├── 404.html
├── README.md
└── assets/
    ├── css/
    │   ├── tokens.css
    │   ├── base.css
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        ├── favicon.svg
        ├── hero-clinic.jpg
        ├── dental-care.jpg
        └── dentist-aarav.jpg
```

## Features

- Responsive multi-page navigation with accessible mobile drawer
- Editorial design system in OKLCH tokens (`Hedvig Letters Serif` + `Geist`, clinical teal accent, dark navy ink, white & soft neutral surfaces)
- Filterable 8-treatment services catalogue (`services.html`) with pre-filled appointment links (`appointment.html?service=...`)
- Client-side appointment enquiry validation with honest static demonstration notice and dynamic WhatsApp enquiry link
- Click-to-call (`tel:`), `mailto:`, WhatsApp (`wa.me`), and embedded Google Maps centered on Vaishali Nagar, Jaipur
- Custom `404.html` error page and SVG favicon
