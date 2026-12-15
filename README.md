# Bloom 40 | ازهري — early-access website

A bilingual (English / Arabic) landing page for Bloom 40.
It is a static site, completely separate from the mobile app: no app code, keys or user data live here.

- **Live:** https://bloom40app-alt.github.io/bloom40-website/ (GitHub Pages, free)
- **Arabic link:** https://bloom40app-alt.github.io/bloom40-website/?lang=ar

## Files
- `index.html` – the page (English text is the default; Arabic text is in `app.js`).
- `styles.css` – the Bloom 40 "radiant luxury" palette and fonts (Cormorant Garamond, Lato, Amiri).
- `app.js` – language switch, Arabic text and the waitlist form.
- `privacy.html` – bilingual privacy notice for the waitlist (needs a legal check before launch).
- `assets/screens/` – real screenshots of the app (latest build, 15 Dec 2026), `en-*` and `ar-*`.
- `assets/brand/` – lotus logo, icons and the social-share image.
- `assets/photos/` – the founder's headshot (used with her permission) and lifestyle photos.

## Photo credits
Lifestyle photos are from Unsplash under the [Unsplash License](https://unsplash.com/license) (free for commercial use, no permission needed):
- lifestyle-poised: https://unsplash.com/photos/woman-in-beige-jumpsuit-smiling-sitting-on-a-stool-IxacjtwPdGM
- lifestyle-balcony: https://unsplash.com/photos/woman-in-white-long-sleeve-shirt-smiling-RBtFAZXlJDA
- lifestyle-silver: https://unsplash.com/photos/a-woman-with-her-arms-crossed-7d4NFMwNx00
- lifestyle-joy: https://unsplash.com/photos/a-woman-in-a-white-sweater-is-holding-her-hand-up-to-her-face-iZ57F0moik4
- lifestyle-portrait: https://unsplash.com/photos/a-woman-with-dark-hair-0NDVW4wO1Ms
- lifestyle-desert: https://unsplash.com/photos/a-woman-in-a-red-dress-walking-across-a-desert-l2Irncl-PMA

## Waitlist
Sign-ups are sent with [FormSubmit](https://formsubmit.co) (free, no account) to `bloom40.app@gmail.com`.
The **first** sign-up triggers an activation email from FormSubmit to that inbox: click **Activate Form** once.
After that, every sign-up arrives as an email with a table of the details.
To hide the email address in the page source, replace it in `WAITLIST_ENDPOINT` (top of `app.js`) with the random alias FormSubmit shows after activation.

## Editing
Change any text in `index.html` (English) and the matching key in `app.js` (Arabic), commit, and GitHub Pages republishes in about a minute.
