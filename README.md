# Sunshine Solar Solutions website

Website for Sunshine Solar Solutions, Gunadala, Vijayawada. Plain HTML, CSS and JavaScript, no frameworks.

Pages: `index.html` (home), `about.html`, `services.html`, `work.html`, `contact.html`

## Changing things

- **Phone, WhatsApp, Gmail, Instagram, address** - edit `js/data.js`. Every page picks it up from there.
- **Adding a new job to Our Work** - put the photo in `assets/work/`, then open `js/works.js`, copy one `{ ... }` block, paste it at the top and change the details. The newest 3 also show on the home page.
- **Images and logos** - everything is in the `assets` folder.
- **Colours** - top of `css/style.css`.

## Enquiry form

The forms send the details to the email in `js/data.js` using [FormSubmit](https://formsubmit.co) (free).
The very first enquiry sends an "Activate Form" mail to that address. Click the button in that mail once and after that all enquiries come straight to the inbox.
It only works when the site is online (or on a local server), not when you double click the html file.

There is also a "Send on WhatsApp" button on the contact page that opens WhatsApp with the details filled in.

## Run it locally

```
python -m http.server 5500
```

then open http://localhost:5500
