# Sri Palaniammal Tex website

A one-page website for Sri Palaniammal Tex, an interlining and garment manufacturer in Periya Valasu, Erode, Tamil Nadu. Buyers can browse the price list, pick products and send an enquiry on WhatsApp.

![Top of the website, with the workshop photo and the headline "Interlining and garments, made in Erode"](docs/preview.jpg)

## What the site does

- **Price list:** 34 products in 5 categories, with search, category filters and minimum order quantities.
- **WhatsApp enquiry:** builds a message from the buyer's name, the products they picked and what they need. The buyer reads it and presses send in WhatsApp.
- **Interlining guide:** a shirt diagram showing where interlining is used in the collar, placket and cuffs.
- **Contact details:** tap-to-call number, two addresses and map links.
- **Any screen size:** works on phones, tablets and desktops. Animations turn off for visitors who prefer reduced motion.

## Run it on your computer

It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

```bash
git clone https://github.com/Vasu-Unique/SPT_Website.git
cd SPT_Website
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly in a browser also works.

## Update the site

### Products and prices

Edit the `PRODUCTS` list at the top of `script.js`. Each product is one line:

```js
// name, details, price in rupees, minimum order, unit
['Round neck T-shirt', '', 145, 100, 'pieces'],
```

- For a price range, use text: `'92–135'`.
- If there is no fixed price, use `null`. The site shows "Ask us".

To rename a category, also change every matching `data-cat` value in `index.html`, or its links will stop working.

### Phone and WhatsApp number

1. In `script.js`, change `WHATSAPP`. Include the country code, without `+` or spaces.
2. In `index.html`, replace every `99767 24269` and `+919976724269`, and the `telephone` value near the top of the file.

### Colours

The main colours are set on the first line of `styles.css`. A few shades, such as the banner's fade over the photo, are written separately further down.

| Name | Colour | Main use |
|---|---|---|
| `--maroon` | `#841e1e` | Buttons, About section, footer |
| `--banner` | `#4a0f11` | Top banner, enquiry panel |
| `--orange` | `#f98a22` | Highlights |
| `--cream` | `#fff2d9` | Price list background |
| `--sand` | `#f4dfb6` | Top strip, products section |

### Photos

Replace the files in `images/` and keep the same file names.

## Files

```text
index.html     Page content
styles.css     Colours, layout and animations
script.js      Products, search and the WhatsApp enquiry
images/        Workshop photos used on the site
docs/          Preview image for this README
```

## Put it online with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Source**, choose **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then save.

GitHub shows the site's address on the same page once it is ready.

## Contact

**Sri Palaniammal Tex**<br>
No 67, 2nd Street, Kongu Nagar, Near Water Tank, Periya Valasu, Erode 638004, Tamil Nadu<br>
Phone: 99767 24269
