# Updating the website

All content lives in `src/data` and `src/i18n`. After any change, run `npm run build`. If something is mistyped, the build stops and names the line. Then redeploy.

Text comes in pairs: `en` for English, `pt` for Portuguese. Always fill in both.

## Menu and prices: `src/data/menu.ts`

Each category has a list of `items`. The entries written as `sample("...", "...")` are demonstrations, not real dishes. The `dish(...)` entries are dishes the restaurant named on Facebook, still without prices. Replace both kinds with:

```ts
{
  name: { en: "Dish name", pt: "Nome do prato" },
  description: { en: "What is in it", pt: "O que leva" },
  price: 850,
},
```

- **Price:** digits only, in meticais. Use `null` if there is no price yet.
- **Tag (optional):** `label: { en: "Vegetarian", pt: "Vegetariano" },`
- **Photo (optional):** `image: images.skewers,` using a name from `src/data/images.ts`.
- **Show on the home page (optional):** `signature: true,`. The first three appear. Until there is one, the home page shows three categories.

The "Our menu is being updated" notice disappears when no `sample(...)` entries are left.

## Opening hours: `src/data/restaurant.ts`

Fill in every day, then change `confirmed: false` to `confirmed: true`:

```ts
confirmed: true,
days: {
  monday: { opens: "12:00", closes: "22:00" },
  sunday: "closed",
```

These times are an example only. For closing after midnight, write the real time, such as `closes: "01:00"`. Once confirmed, the hours appear on the Contact page and in Google's structured data, and the reservation form refuses times when you are closed.

Address, phone, WhatsApp and Instagram are in the same file.

## Photographs: `public/images`

1. Save the new photo over the old one with the **same file name**, as a JPG about 2000 pixels wide.
2. In `src/data/images.ts`, update its two descriptions.

All photos are real ones from the restaurant. If you ever add a temporary stock photo, use `stock(` instead of `real(` and the site shows an "illustrative" notice by itself. The gallery's order and categories are in `src/data/gallery.ts`. The picture shown when the site is shared is `public/images/og.jpg` (1200 x 630).

## Logo and hero film: `src/data/restaurant.ts`

- **Logo:** save a light-coloured version with a transparent background as `public/logo/logo.png`. Add `import logoFile from "@public/logo/logo.png";` at the top of the file and set `logo` to `logoFile`.
- **Film:** save a short, silent MP4 (ideally under 5 MB) as `public/videos/hero.mp4` and set `heroVideo` to `"/videos/hero.mp4"`.

## Instagram posts: `src/data/instagram.ts`

Copy the code from a post's address: in `instagram.com/p/ABC123/` it is `ABC123`. Three portrait (3:4) posts look best.

## Wording: `src/i18n/en.ts` and `src/i18n/pt.ts`

Edit the text between the quotation marks. Leave the names before the colons as they are.
