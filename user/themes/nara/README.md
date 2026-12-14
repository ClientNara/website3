# Nara for Grav

Nara is an editorial theme for Grav 1.7 and its Admin plugin. The homepage uses native modular pages. The theme also includes a full programs page and a standard Markdown page template.

## Update an existing Nara site

1. Back up `user/themes/nara`, `user/pages` and `user/config/themes/nara.yaml` if present.
2. Move the old theme directory aside. Extract the new `nara` directory into `user/themes`. Keep the Nara theme active in Grav and clear the cache using Admin > Tools or `bin/grav clear-cache`.
3. Keep the existing pages and page media in place. Existing module templates and front matter fields for content retain their original names. The parent page should use the **Modular Homepage** template.
4. In the page tree, place **Statistics Strip** immediately after **Hero** and before **What We Offer**. Use **Add Modular Page** if the statistics module is missing. Provide both a value and a label for each metric. The strip appears once there is a complete metric.
5. Open the theme settings to set the wordmark, the header button and the footer links. Main navigation follows the visible pages and their ordering in Grav. Visible child pages appear in dropdowns.

The existing hero image remains a fallback for older pages. To update it, select the desired image under **Hero > Background > Background image**. Use **Background position** to set the crop. If both old and new image fields are populated, the Background tab selection takes priority. To remove a legacy image entirely, clear the new selector and remove the old `image` entry from the Hero front matter in Expert mode. The retired hero badge fields are absent from the editor.

## Edit media

- Each homepage module and the Programs page have a **Background** tab with an image selector, positioning and a tint slider.
- Upload assets to the current page's **Page Media**, save, then choose them in the relevant field. The same workflow applies to editable card images and the Philosophy and Education illustrations. WebP is supported.
- Set illustration alternative text for images that convey information. Section backgrounds and card photos are decorative.
- For the six-card What We Offer composition, place the two main offers first, the two compact offers third and fourth, the landscape card fifth, and the final illustrated card sixth. Choosing **Uniform grid** gives the cards equal widths. Setting any **wide** cards in the editorial variant creates custom widths.
- Display a testimonial by adding a genuine quote. Additional quotes enable the previous and next controls.

## Optional starter pages

For a fresh or disposable Grav installation, copy the two directories in `starter/pages` to `user/pages` and configure `/home` as the homepage. Copy `starter/nara.yaml` to `user/config/themes/nara.yaml` if you want the example header and footer links. Adjust the example site-root URLs if Grav is installed in a subdirectory.

The example includes editable English copy and separate WebP media. It leaves metrics, testimonial quotes, prices and external links for you to supply. Copy individual WebP images to existing modules through Page Media when updating a live site.

## Refine an existing homepage

- Open the parent homepage in Admin and enable **Use the Nara homepage order** to apply the design sequence. Custom module types follow the designed sections.
- If you copied starter pages into a populated homepage, use **Hide from homepage** inside each duplicate module you want to set aside. Keep the illustrated **What We Offer**, your chosen **Personal Programs**, and a single closing **Call to Action**. Move any final text, links or prices into the retained modules before hiding the originals.
- Enable **Show summary cards** in the retained Personal Programs module if you want short cards. Add the full offers in the separate Programs page and set the relevant card links. Existing detailed cards retain their feature lists unless this setting is enabled.
- The **Statistics Strip** needs a value and label for each displayed metric. Enter your actual data in that module. Set the hero video label and URL if you have a video, and set the header button and footer links in the theme settings.
- To remove the Typography link, set that page's **Visible** option to **No** in Grav. For the illustrated services from the design, use a dark background or select a darker tint in **Background**.
