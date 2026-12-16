/* v199 (16DEC2026): home Holiday Gift Guide carousel slide (link /holiday-gift-guide/) gets two hot spots, Santa's drill and Santa's hammer: white dot + label, hovering swaps the banner to that Santa pose (pictures atlas-santa-home-* in Image Manager), the drill opens /holiday-gift-guide/#santa-drill (that drill first), the hammer opens /holiday-gift-guide/#heirloom-hammers. Phones (square picture) play the poses in turn. Banner pictures themselves unchanged. Block fpSantaHot after fpWinterHot. Built on v198 (eca01beb). */
/* v198 (11DEC2026): SawStop Deals tabs get their own links. /flyers-and-deals/?section=sawstopDeals&tab=<tab name as words-with-dashes> (e.g. tab=contractor-saws) lands on the SawStop section with that tab picked; clicking a SawStop tab puts its link in the address bar. Turned on per tag section by links:true in TAG_SECS (SawStop only). Unknown tab name = first tab. Built on v196 (7b6a0788 master); v197 skipped (never live). */
/* v196 (09DEC2026): home Gear Up for Winter carousel slide (link /winter-gear/) gets 6 product hot spots over its existing Image Manager pictures: pulsing dot + name label, click opens the product (Milwaukee M200R hoodie, Mechanix CWKHT gloves, King KPH-125 heater, Husqvarna ST 269, DeWALT DCSNP2142Y2-CA, Makita SN400MP). Hover plays an effect drawn on a canvas: snow from the blowers and shovel, heat pulse on hoodie and gloves, glow and heat waves from the heater. Phones (square picture) play the effects one product at a time; dots are buttons so v137 one-tap skips them. Banner picture itself unchanged. Block fpWinterHot after fpHeroOneTap. */
/* v195 (07DEC2026): Holiday Gift Guide links and header tidy. Desktop: the Atlas logo moves to the left edge and a gold GIFT GUIDE pill (/holiday-gift-guide/) sits between the logo and the search bar; under 1200px wide it reads GIFTS so the search bar keeps its room. Phones and tablets: a gold GIFTS pill (gift icon + GIFTS) left of the HOLIDAY FLYER pill; on narrow phones the icon drops, and on the narrowest the flyer pill reads FLYER, so both always fit. A new Gifts item (gift icon) sits right after Deals in the bottom bar. All header pills (HOLIDAY FLYER and GIFT GUIDE, desktop and phone) now sit on whole pixels with a 2px outline, so the outlines look sharp (were soft). Top menu: the grey divider lines between items and the dark red lines around Flyers and Deals are removed, and the space above and below the category names is smaller (10px / 9px, was 16px / 15px). The search box has the same space on both sides (24px). Block v195 near the top of the file. */
/* v194 (04DEC2026): Flyers and Deals page top tiles (Flyer Tabs sheet tab) now honour optional 'Online Start' / 'Online End' columns, same as product rows: a tile outside its window is not shown (date only, or date + time like '2026-12-05 12:00', store time UTC-5). Blank cells or no such columns = always shown, as before. December flyer: new page /holiday-flyer/ (flip-book from Settings "holiday_flyer_flipbook_url", products from the new tab "Holiday Flyer Deals", gid 685510895, every row in sheet order); new deals page section HOLIDAY FLYER (Section ID holidayFlyer, rows of that tab marked yes in "Deals Page"; empty tab = hidden); /monthlyflyer/ and the BLACK FRIDAY section are unchanged. Header flyer pills follow window.ATLAS_FLYER_CHIP_URL when the chip label script sets it. Built from v193 (commit 569ed524). */
/* v193 (04DEC2026): New Arrivals page (/new-arrivals/) now also shows products set to Pre-order in BigCommerce, even with 0 stock. Out of stock products that are not pre-order (Notify Me) stay hidden, as before. Order and everything else unchanged. Built from v192 (commit f6e20edf). */
/* v192 (30NOV2026): Home "Continue where you left off" strip now reports to GA4 and Microsoft Clarity. Events: continue_strip_shown (tiles count), continue_strip_click (SKU, position, badge, what was clicked: photo, name, add_to_cart, checkout), continue_strip_clear. Clarity gets the same events plus a tag so recordings can be filtered to people who saw the strip. Nothing visible changes. Built from v191 (commit a5b58911). */
/* v191 (30NOV2026): Cyber landing page (/cyber-monday/). New sort "Biggest Discount": the page list now carries each product's percent off (raw.d, worked out from BigCommerce prices when the list was built); sort=discount puts the biggest first (items with no sale price last, in the page's own order). Opens from the home category banners as ?fcat=...&sort=discount. Nothing else changes. Built from v190 (commit 880c2f69). */
/* v190 (30NOV2026): Cyber landing page. The sale is extended one day, so the product list now stays on until Dec 2 9am ET (was Dec 1 9am). Nothing else changes. Built from v189 (commit 3d9fd18b). */
/* v189 (28NOV2026): Cyber landing page offers row. A banner click no longer scrolls the page; the list updates in place. Nothing else changes. Built from v188 (commit 759397c2). */
/* v188 (28NOV2026): Cyber landing page offers row. Clicking a banner scrolled too far and cut off the tops of the first tiles; it now stops with the "Showing:" line just under the site header and the products right below it. Nothing else changes. Built from v187 (commit 1000655d). */
/* v187 (28NOV2026): Cyber landing page offers row. The ToughBuilt banner showed other brands too (its flyers sheet tab also lists Bosch, Festool, Milwaukee and others); it now shows only the ToughBuilt products from that tab. Nothing else changes. Built from v186 (commit 74eb1a67). */
/* v186 (28NOV2026): Cyber landing page offers row. Clicking one of the 6 STACK CYBER SAVINGS banners shows only that offer's products in the page list (Black Friday = BLACKFRIDAY coupon SKUs, Milwaukee / DEWALT / Makita = the deals page kits tabs, ToughBuilt = BF features tab, Bosch = all Bosch); clicking it again or Show all products goes back. Lists read from the flyers sheet feed. Nothing else changes. Built from v185 (commit 3e201a6b). */
/* v185 (28NOV2026): Cyber landing page /cyber-monday/ product list shows from now (was from Nov 28 5:30pm ET). End unchanged (Dec 1 9am ET). Nothing else changes. Built from v184 (commit dc898d38). */
/* v184 (27NOV2026): Milwaukee Attach & Save box. Deal items are now left out too: any product showing a crossed-out price (retail price above the selling price, e.g. Black Friday deals) is skipped, as well as products with a sale price. Nothing else changes. Built from v183 (commit 56527a11). */
/* v183 (27NOV2026): product pages, Milwaukee Attach & Save box. The EXTRA 15% OFF and EXTRA 5% OFF rows were empty since the MILSAVE categories were hidden in BigCommerce (the theme drops products that do not list those categories). The rows are now filled by this script from the same store search: up to 10 in stock, buyable Milwaukee products per row (products with a sale price are left out, as the MILSAVE coupon does not apply to them), picked at random from the 50 best sellers of that list, shown as normal tiles. Categories stay hidden, nothing changes in BigCommerce. Built from v182 (commit 99f6ce07). */
/* v182 (27NOV2026): filter column. (1) It keeps its place after a pick: with one brand picked the Category and System lists load a moment later and the column ended back at the top; the position is put back when they arrive. (2) Category rows that have sub categories show a small arrow after the name (read from the store category tree, kept for a day). (3) Signed-in store admins no longer get the tall gap under the menu that the BigCommerce admin bar added (shoppers never had it). Built from v181 (commit 3d290d5a). */
/* v181 (27NOV2026): filter column. (1) Category rows are listed A to Z on every page (were listed by number of products); a picked category stays on top with its sub categories under it. (2) The System group now sits above the Brand list, so it is in view right after a brand is ticked (the open Brand list pushed it below). Built from v180 (commit 6fdb2829). */
/* v180 (27NOV2026): System filter with several brands picked. It showed only when exactly one brand was picked; with 2 to 4 brands picked the System group now lists each picked brand's systems in one list, named with the brand (Milwaukee M18, DEWALT 20V MAX ...). Picking one narrows the page to that system. Taking a brand off also takes off a System of that brand. One brand and brand pages are unchanged. Built from v179 (commit 0fdc3a36). */
/* v179 (26NOV2026): product tiles: the green savings ribbon (% Off / $ off) is hidden when the tile shows Out of Stock. In stock and Available to Order tiles unchanged. */
/* v178 (26NOV2026): Cyber Sale landing page (/cyber-monday/). The page's raw HTML carries its own product list (#fp-cyber-data, already ranked, exclusions out); this script adds the filter column (Category, Brand, System, Price, Sort) and the tiles, loaded in batches while scrolling. Filters and counts are worked out from the page's list (fpPlAnswer); Searchspring is not called on that page. Tiles are read from BigCommerce as everywhere. No change on any other page. */
/* v177 (26NOV2026): (1) Top menu: on desktop with a mouse, clicking Power Tools, Brands, Hand Tools, Accessories or Machinery opens that page (it only toggled the dropdown before); hover still opens the dropdown; touch screens and the phone menu are unchanged. (2) Category filter: the hammer builder part groups (Heads, Handles, Grips, Aluminum, Titanium) are left out; their BigCommerce categories stay visible because the builder reads them. Built from v176 (commit f79a8a70). */
/* v176 (26NOV2026): Bare /shop/ (no search term, no campaign tag) becomes "Shop All Products": the whole catalogue with the filter column (Category, Brand, Price, In stock only), Best Selling first. It showed a "Search results" page with a count of 0 and no filters, and gets a lot of outside visits. Searches (/shop/?search_query=) and campaign pages (/shop/?tag=) are unchanged. No BigCommerce redirect on /shop/ (a redirect there also catches every search and campaign link). Built from v175 (commit 6db65927). */
/* v175 (26NOV2026): (1) The four Lifestyle pages (/lifestyle/drinkware-coolers/, coffee-machines/, coffee-care-accessories/, pets-outdoor/) get the filter column; their parent is hidden, so the category tree lookup found nothing (same fix as Winter Gear in v140). (2) Lifestyle in the menu: once the Lifestyle category is made visible in BigCommerce, its top menu bar item is hidden (desktop and phone) and Lifestyle is added inside the Accessories dropdown in alphabetical order. While Lifestyle stays hidden, the menu does not change. Built from v174 (commit 12021980). */
/* v174 (26NOV2026): (1) New Arrivals gets a Category filter group with the main store categories (Power Tools, Hand Tools, Accessories, Machinery), counted inside the page; it had none because New Arrivals has no sub categories. (2) Voltage and Battery Ah are no longer offered on New Arrivals (only a few of its products carry them). Built from v173 (commit 79532531). */
/* v173 (26NOV2026): (1) New Arrivals result count now matches the list: it counts in-stock products only (the page leaves out-of-stock products out; the count read 368 while 365 were listed). (2) Filter groups (Category, Brand, System, Voltage, Battery Ah, Price) all start closed when a page opens; a group that already holds a pick opens by itself, System opens as soon as a brand is picked, and a group the shopper opens or closes stays that way while they filter. Built from v172 (commit cf529ea3). */
/* v172 (26NOV2026): filter bar. (1) Category shows one tag: picking a deeper category replaces its parent instead of stacking (was Brands, DEWALT, 20V Max Cordless System, Batteries); the x steps back one level. (2) "Brands" is no longer offered inside Category on search, sale and category pages. (3) New System filter (20V Max, M18, 40V MAX XGT ...) appears once exactly one brand is picked, read from that brand's branch of the Brands category tree; URL param fsys. (4) /search.php?search_query= (old search address: showed a second BigCommerce list and a wrong count) now lands on /shop/, the same page the search box uses. (5) Result count at the end of the filter bar wherever Searchspring supplies the list. (6) Filter and sort picks re-render the list in place, no page reload (fpFilterSoftNav; Back and Forward work; falls back to a normal load on any error). (7) GA4 event filter_used on every pick (filter_action, filter_type, filter_value, page_path). (8) Brand lists over 15 get a Find a brand box. (9) The Filters and Sort sheet stays open across picks and has a Show N results button. (10) New Arrivals is no longer offered inside Category. (11) Site-wide style fixes: desktop mega menu names wrap inside their column instead of running into the next one; header search hint no longer slides under the search button; SKU line on product tiles is darker (#767676, was #bbb). (12) Empty result message gets a Clear all filters button. (13) Desktop: the filter bar stays pinned under the fixed header (measured height), so the floating Filters and Sort button no longer needs to show there. (14) Price: a two-handle slider with typed min and max under the price bands (bounds = lowest and highest price in the current list, fetched when the Price menu is opened). (15) An open filter dropdown is kept on screen (on phones it ran off the right edge). (16) Sidebar filter layout (switch FP_FB_LAYOUT: sidebar, or bar to bring the dropdown bar back): desktop has the filters in a left column that stays on screen, with tags, count and Sort above the tiles (no hide or show toggle on desktop); phone opens the same panel as a full-screen Filter and Sort sheet with picked filters on top, Clear all and Show N results at the bottom. In stock only and On sale only are switches; Brand has checkboxes; Category stays one at a time; closed groups say what is picked; ticked rows go first; Show more after 9 rows. By Trade provision: FP_FB_TRADE_FIELD + ftrade param. (17) Brand-wise categories: once exactly one brand is picked (or on a brand page) the Category group shows the by Category tree of that brand, with the names of its brand page, nested as deep as the pick; URL param fbcat; map FP_BRAND_TREES (37 brands). System reads the same tree where the tree holds systems (Milwaukee, Makita, Bosch, ToughBuilt). Switches FP_FB_TAG_LABELS (tags read Brand: DEWALT) and FP_FB_ONSALE (On Sale filter, param fonsale). (18) Voltage and Battery Ah filter groups after Brand (BigCommerce custom fields Voltage and Battery Ah, Searchspring fields custom_voltage and custom_battery_ah; params fvolt, fah); each shows only when Searchspring sends that field. On Sale switch is off for now; In stock only sits at the bottom of the filters. (19) Header dropdowns keep the theme layout, desktop only: a Trending row of 8 deeper categories in Power Tools, Hand Tools, Accessories and Machinery; View all buttons are centred pills with a white hover; names in normal capitals with tighter rows; 4 columns under 1500 wide; Brands shows 45 brands in online sales order, written the way each brand writes its name (the 20 added ones are hidden in the phone menu). Built from v169; v170/v171 are not used. */
/* v169 (23NOV2026): New Arrivals page (/new-arrivals/) now shows only products in the BigCommerce New Arrivals category (id 2826), in the order saved on that category (latest go-lives on top), and leaves out-of-stock products out. Before, it showed the newest products from the whole store, in stock or not. Home page New Arrivals strip is unchanged. */
/* v168 (23NOV2026): HURRY UP countdown timer shows again on every tile. Tiles that carry a promo row (class "fp-rich apb-has-row", e.g. STIHL free watch label) did not match the old pattern, so no timer was added. */
/* v167 (20NOV2026): Winter Gear (/winter-gear/) default view puts snow blowers and generators first (FP_CAT_TOP + fpTopFirst, name match, covers/attachments/shovels excluded), biggest % off first among them; the rest keeps the v154 order. */
/* v166 (18NOV2026): fix v165 side effect - the availability-text fallback now only uses the "Coming Soon" stock line, so in-stock pages show the note under the store boxes again (ECOM-0069). */
/* v165 (18NOV2026): PDP availability text ("In-store pickup only" etc.) now also shows on pre-order / coming-soon products (no store boxes) under the stock line (ECOM-0069). */
/* v164 (18NOV2026): home BLACK FRIDAY FEATURES strip (HOME Featured tab) shows up to 100 products (was 40); the tab is now rebuilt daily by home-featured-daily.js. Shop Deals and You May Also Like stay at 40. */
/* v163 (14NOV2026): brand tags keep their rounded box again: white background, thin light grey border, black text (v162 had removed the box). Tiles and product pop up. */
/* v162 (14NOV2026): brand tags on tiles (top left) and in the product pop up are now plain black text, no background colour, no border. Brand Styles sheet colours are kept but no longer used for these tags. */
/* v161 (14NOV2026): new deals page section DEWALT BLACK FRIDAY ONLINE ONLY DEALS (Section ID dewaltBF, tab gid 1204222185, the same tab the promo engine reads; container built by fpEnsureSection, placed by the Section order tab). Rows can now carry a time in Online Start / Online End ('2026-11-14 18:00' or Sheets' '11/14/2026 18:00:00', store time UTC-5): such a row shows only inside that exact window (date-only cells work as before). Feed lookup accepts non-numeric gids. */
/* v160 (11NOV2026): product tiles everywhere: the regular black price now sits on the right of the tile, the same spot as the red sale price (was on the left). */
/* v159 (11NOV2026): /sale/ page rows keep loading more products as the shopper scrolls sideways (same as the deals page strips) instead of stopping at 12. */
/* v158 (11NOV2026): /sale/ page: removed the thin grey line above each section heading (site default divider that showed through in v157). Fixed "Product unavailable" tiles: when two sections asked BigCommerce for the same product at once, an empty answer could wipe the good data; now good data is never wiped, an empty answer is retried once, and a tile is only drawn when its data is good. */
/* v157 (11NOV2026): /sale/ page fixes: section heading no longer overlaps the top of the tiles (12px gap), and the brand tags on tiles keep their normal shape (page styles scoped with a class instead of an id, so they no longer beat the tile styles). */
/* v156 (11NOV2026): new /sale/ page renderer (fpSalePage block at the end of the file). Runs only on a page with <div id="atlas-sale-page"></div>: 5 sections from the SALE tabs of the flyers sheet (Doorbusters, Everyday Savings, Half Price & More, What Everyone’s Buying, Small Price Big Savings), each product re-checked live in BigCommerce (in stock, available, no options, real cross-off), site tiles via fpRichCard, daily shuffle in groups of 24, page hidden until the first rows are ready. Deals page init and quick view skip that page. GIDS gets the 5 sale tabs. */
/* v155 (10NOV2026): "Monthly Flyer Deals" tab gets a "Deals Page" column. The deals page BLACK FRIDAY section shows only rows marked yes (the coupon items); the /monthlyflyer/ landing page shows every row (the full flyer). Fixes the landing page showing only the coupon items since 04NOV2026. */
/* v154 (09NOV2026): Winter Gear default view goes back to biggest % off first, but no more than 2 Lighting products in any 6 tiles in a row (fpMixGroups); a light over that limit waits for the next free spot. Replaces the v153 one-from-each-group turns. */
/* v153 (09NOV2026): Winter Gear (/winter-gear/) default view mixes 5 groups in turn (Snow Blowers and Shovels, Clothing and Apparel, Gloves and Traction, Heaters Cords and Power, Lighting), biggest % off first inside each group (FP_CAT_MIX). Any chosen sort or filter goes back to plain Searchspring order. The Sort box there now reads "Biggest % Off" instead of "Featured". */
/* v152 (09NOV2026): BLACK FRIDAY DEAL diagonal ribbon (top right corner) is built INTO each fp-rich tile via fpPromoRibbonHtml(), asking the promo engine (window.promoEngine.tileRibbon(sku, % off)) the same way the sticker row works since v147. Ribbon arrives with the tile, no late pop-in. Ribbon CSS lives here too so it is styled before the engine loads. When the engine promo ends (after Dec 1 2026) the engine answers nothing and no ribbon is drawn. */
/* v151 (06NOV2026): out-of-stock product tiles (search, /shop/, deals and brand pages) show no price, matching the out-of-stock product page, which already hides it (ticket ECOM-0057: SIL-343-17 showed $63.99 in search but no price on its page). Notify Me stays. Contact for Pricing and in-stock tiles unchanged. */
/* v150 (06NOV2026): banner tiles and brand logos ask the BigCommerce CDN for the size they are shown at (srcset 300/450/900w from the same upload; sharp screens still get the 900 wide file) instead of the full original; flyer tabs after the first 4 load lazily. Deals page images were 7.5 MB / 200 MB decoded on phones. */
/* v149 (04NOV2026): the "Loading Atlas Deals Center" cover on ?section= links shows only on the first section link in a browser session; later section links in the same session go straight to the section (sessionStorage fp_deep_cover_seen). Also new manual section FREE AIR HOSE (hoseKits, tab gid 1888969864): Metabo HPT nailer/stapler kits with a free 50ft hose (flyer page 9), placed last before Recently Viewed by the Section order tab. */
/* v148 (04NOV2026): promo sticker on the flyers pages (/flyers-and-deals/, /monthlyflyer/) had no padding because the .flyers-page reset zeroes it; restored with a higher-specificity rule so it matches the home page sticker. */
/* v147 (04NOV2026): promo sticker row (BLACK FRIDAY SAVINGS, SPEND & SAVE...) now built INTO each fp-rich tile via fpPromoRowHtml(), asking the promo engine (window.promoEngine.eligible/active) which promos match the SKU. Stickers arrive with the tile, no late pop-in or tile height jump. Engine still draws rows on theme cards and as a fallback. */
/* v146 (04NOV2026): new SAWSTOP DEALS section (sawstopDeals, tab SAWSTOP DEALS gid 1483923011) built on the GIFTS tag engine, now shared: renderTagSection(key) + TAG_SECS. Card tabs (style C): coloured band with the saving on top, white body with saw type + photo. Tags: Contractor Saws / Industrial Cabinet Saws / Professional Cabinet Saws. Optional Eyebrow column (small line above the name). */
/* v145 (04NOV2026): kit section titles renamed (BLACK FRIDAY DEWALT KITS / MILWAUKEE KITS / BUNDLES (Makita) / FESTOOL BUNDLES). new GIFTS section (giftDeals, tab GIFTS gid 1000708554) from the back page of the Black Friday flyer. Styled like Battery Platforms: one row of gift-tag tiles (Under $10 / $25 / $50 / $100, colour from the sheet, cut-out photo of 'Hero Product ID' or the first product, or Tile Image URL) driving ONE product strip. Tiles keep sheet order. */
/* v144 (03NOV2026): 3 new manual sections for Black Friday kits: DEWALT KIT DEALS (dewaltKits, tab gid 792687229), MILWAUKEE KIT DEALS (milwaukeeKits, gid 117531773), FESTOOL KIT DEALS (festoolKits, gid 685088361). Containers built by fpEnsureSection; placed by the Section order tab. */
/* v143 (02NOV2026): the red bar on the "Loading Atlas Deals Center" cover now fills left to right like a progress bar, and reaches the end just before the page shows. */
/* v142 (02NOV2026): Winter Gear hides the 5 Snickers safety boots (Searchspring still lists them until its next re-index) and shows the 3 Southwire cold-weather extension cords at the very end of the page. */
/* v141 (02NOV2026): Winter Gear (/winter-gear/) opens with the crossed-off items first (biggest % off at the top), using Searchspring order. The shopper can still change the sort. */
/* v140 (02NOV2026): the hidden Winter Gear page (/winter-gear/) gets the filter bar and sort. It sits in the hidden folder, so the category tree lookup found nothing and the page had no filters at all. The ?section= loading cover is redesigned: black background, Atlas logo, red sweep bar, "Loading Atlas Deals Center". */
/* v139 (02NOV2026): the ?section= cover now reads "Loading Atlas Deals Center…" instead of "Loading deals…". */
/* v138 (02NOV2026): HOTFIX deals page stuck after a ?section= link (e.g. the STIHL home banner): once the page is shown, the script stops snapping back to the section, and any finger drag, wheel, key or click hands the page to the visitor right away. Before, a finger drag on a phone was not seen as "the visitor is scrolling", so the page kept being pulled back to the section for up to 45s. */
/* v137 (02NOV2026): home page banners open on the FIRST tap on phones (was two taps: the carousel's swipe code swallowed the first). A quick tap (under 500ms, under 10px of movement) on the carousel opens the slide that is showing; swipes, dots and arrows work as before. */
/* v136 (02NOV2026): ?section= deep links (home banners, ads, emails) no longer flicker on the deals page. The page stays under a plain white "Loading deals" cover while sections above the target load, and shows once the page height and the target have both held still for 1.2s (or after 5s, or as soon as the visitor scrolls or taps). */
/* v135 (30OCT2026): new BONUS GOODS section (Section ID bonusGoods, tab gid 1398708499; container built by fpEnsureSection). Filled every Friday only from the purchasing Deal / Bonus Good Tracker BONUS GOODS tab, online dates in columns P and Q; rows outside their Online Start / Online End are hidden by fpRowLive. */
/* v134 (29OCT2026): MAKITA STARTER KIT DEALS, STIHL CHAINSAW DEALS and TOOL STORAGE now get the left/right scroll arrows like every other section. Cause: these sections are built by the script (not in the page HTML) and were already wrapped in the scroll box, so the arrow code thought the arrows were there and skipped them. */
/* v133 (29OCT2026): deals page (/flyers-and-deals/), /monthlyflyer/ and home went blank because Google Sheets refused the ~30 separate tab downloads per visit (429 "too many requests"). Fix: the sheet is now published (Atlas > Publish to site menu, and after every Friday push) as ONE file on our own server, /content/atlas-flyers-feed.json, and the site reads only that file. If the file cannot be read, each tab falls back to the old Google download, and if that also fails, the last good copy saved in the browser is used instead of showing nothing. */
/* v132 (28OCT2026): filter bar (Brand / Price / Availability) now shows on 18 category pages that only had "Sort" (e.g. /safety-equipment/, /tool-belt-systems/, /concrete-masonry/rotary-hammers/). Cause: the BigCommerce category name ends in a space ("Safety Equipment "), SearchSpring stores the path without it, so the facet lookup found 0 products. Fix: trailing spaces are trimmed from the category path before asking SearchSpring. Covers any future category with the same typo. Also: on category layouts where the page name sits inside the product list box (e.g. /safety-equipment/), the filter bar is placed BELOW the page name instead of above it. */
/* v131 (27OCT2026): product pages with options no longer leave the previous option's crossed-out "was" price on screen when the shopper picks an option that is not on sale (ticket ECOM-0015: Tuck Tape Blue showed $11.49 crossed out next to $12.99; 51 live products affected). Rule: when the theme hides the SAVE badge (picked option not on sale), the crossed-out lines are hidden too. Product area + sticky bar only. No price changes. */
  // ==================== v195: HOLIDAY GIFT GUIDE LINKS + HEADER TIDY ====================
  // Desktop (991px and up): Atlas logo moves to the left edge and a gold GIFT GUIDE pill sits between the logo and the
  // search bar (label GIFTS under 1200px so the search keeps its room). Phones and tablets (990px and down): a gold GIFTS
  // pill left of the HOLIDAY FLYER pill (icon drops, then the flyer pill reads FLYER, only when space is tight), and a Gifts
  // item after Deals in the bottom bar. All header pills sit on whole pixels with a 2px outline. Top menu: no divider
  // lines, less padding. Own class on purpose: the chip code further down rewrites every a.atlas-flyer-chip to the flyer.
  (function () {
    var CONFIG = { url: '/holiday-gift-guide/', label: 'GIFT GUIDE', icon: 'redeem', gold: '#c9a55a', logoW: 240 };
    function add() {
      if (document.getElementById('gg-head-chip')) return true;
      var search = document.querySelector('.middle-header .header-search');
      var flyer = document.querySelector('.middle-header .atlas-flyer-chip');
      var head = document.querySelector('.middle-header');
      if (!search || !flyer || !head) return false;
      var st = document.createElement('style');
      st.textContent = [
        // desktop pill: same measurements as the Holiday Flyer pill (read off the live page), gold instead of red.
        // Own class on purpose: the flyers script rewrites the text and link of every a.atlas-flyer-chip to the flyer.
        '#gg-head-chip{order:-1;display:flex;align-items:center;gap:6px;height:38px;padding:0 14px;border:1px solid ' + CONFIG.gold + ';border-radius:18px!important;color:#fff;background:transparent;font:700 12px/12px Roboto,sans-serif;letter-spacing:.3px;text-transform:uppercase;white-space:nowrap;text-decoration:none;margin:0 14px 0 0;flex:0 0 auto;align-self:center;box-sizing:border-box}',
        '#gg-head-chip:hover{background:rgba(201,165,90,.15);color:#fff}',
        '#gg-head-chip .material-icons{font-size:16px;color:' + CONFIG.gold + '}',
        // smaller laptops (under 1200px): shorter label GIFTS so the search bar keeps its room (icon alone did not read, Brijesh)
        '#gg-head-chip .gg-s{display:none}',
        '@media(max-width:1199px){#gg-head-chip{padding:0 12px}#gg-head-chip .gg-t{display:none}#gg-head-chip .gg-s{display:inline}}',
        '.middle-header .header-search #quickSearch{min-width:0}',
        // equal space on both sides of the search box (was 14px left, 45px right): 24px each
        '@media(min-width:991px){#gg-head-chip{margin-right:24px!important}.middle-header .header-search #quickSearch{margin-right:0!important}' +
          '.middle-header .header-search .atlas-flyer-chip{margin-left:24px!important}}',
        // the search box hint ("Search the World's Best Tool Store") stays on one line when the box is narrower
        '#quickSearch span.title{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;display:block;max-width:100%}',
        // desktop: logo moves to the left edge and its box shrinks to the logo, so the pill and search get that space
        '@media(min-width:991px){.middle-header .container{display:flex;align-items:center}' +
          '.middle-header .logo-container{flex:0 0 auto!important;width:auto!important;padding-right:18px}' +
          // the logo picture is absolutely placed inside its link, so the box needs a real width (picture is 1000x243, drawn 70px tall)
          '.middle-header .header-logo--center{text-align:left!important;justify-content:flex-start!important;flex:0 0 ' + CONFIG.logoW + 'px!important;width:' + CONFIG.logoW + 'px!important;margin:0!important}' +
          '.middle-header .logo-container{align-self:stretch;display:flex!important;align-items:stretch}' +
          '.middle-header .header-logo--center{align-self:stretch;height:auto!important}' +
          '.middle-header .header-logo--center>a{display:flex!important;width:100%!important;height:100%!important;min-height:62px;margin-left:0!important}' +
          '.middle-header .header-search{flex:1 1 auto!important;width:auto!important;min-width:0}' +
          // top menu: no grey divider lines between items, and no dark red lines around Flyers and Deals (Brijesh 2026-12-07)
          '.navPages-list .navPages-item{border-left:0!important;border-right:0!important}' +
          // top menu: less space above and below the category names (was 16px / 15px, bar 54px tall)
          '.navPages-list .navPages-item>.navPages-action{padding-top:10px!important;padding-bottom:9px!important}}',
        // phone icon, placed left of the Holiday Flyer pill (that pill sits at right:98px)
        '#gg-mob-chip{display:none}',
        '@media(max-width:990px){#gg-head-chip{display:none!important}' +
          // sharper outline on the phone Holiday Flyer pill too (1.5px drew as a soft line)
          '#fp-mob-flyer{border-width:2px!important;box-sizing:border-box}' +
          // seven items in the bottom bar: keep labels on one line
          'ul.msb-new>li{flex:1 1 0!important;min-width:0}ul.msb-new .msb-l{white-space:nowrap;font-size:10px!important;letter-spacing:0!important}}',
        // phone pill: gift icon + GIFTS, same type as the HOLIDAY FLYER pill. When the gap is tight the icon drops (gg-tight),
        // and on the narrowest phones the flyer pill reads FLYER (gg-short) so both still fit between the logo and the search icon.
        '@media(max-width:990px){#gg-mob-chip{display:inline-flex;align-items:center;justify-content:center;gap:4px;position:absolute;top:50%;transform:translateY(-50%);height:30px;padding:0 9px;box-sizing:border-box;border:2px solid ' + CONFIG.gold + ';border-radius:18px!important;color:#fff;font:700 10.5px/1 Roboto,Arial,sans-serif;text-transform:uppercase;letter-spacing:.3px;white-space:nowrap;text-decoration:none;z-index:60}' +
          '#gg-mob-chip .material-icons{font-size:14px;color:' + CONFIG.gold + '}#gg-mob-chip.gg-tight .material-icons{display:none}#gg-mob-chip.gg-tight{padding:0 8px}}',
      ].join('\n');
      document.head.appendChild(st);
      var a = document.createElement('a');
      a.id = 'gg-head-chip'; a.className = 'gg-head-chip'; a.href = CONFIG.url; a.title = 'Holiday Gift Guide';
      a.innerHTML = '<i class="material-icons" aria-hidden="true">' + CONFIG.icon + '</i><span class="gg-t">' + CONFIG.label + '</span><span class="gg-s">GIFTS</span>';
      search.insertBefore(a, search.firstChild);
      var m = document.createElement('a');
      m.id = 'gg-mob-chip'; m.href = CONFIG.url; m.setAttribute('aria-label', 'Holiday Gift Guide');
      m.innerHTML = '<i class="material-icons" aria-hidden="true">' + CONFIG.icon + '</i><span>GIFTS</span>';
      head.appendChild(m);
      place();
      return true;
    }
    // keep the phone icon just left of the Holiday Flyer pill, whatever that pill's width is.
    // Both sit on whole pixels: the old translateY(-50%) put them on half pixels, which made the outlines look soft.
    function place() {
      var m = document.getElementById('gg-mob-chip'), f = document.getElementById('fp-mob-flyer'), h = document.querySelector('.middle-header');
      if (!m || !f || !f.offsetWidth || !h) return;
      var logo = document.querySelector('.middle-header .header-logo-image'), lr = logo && logo.offsetWidth ? logo.getBoundingClientRect().right : 98;
      // try: icon + GIFTS with full flyer label; then GIFTS only; then GIFTS only with the flyer pill shortened to FLYER
      // last step (very narrow phones, about 320px): the flyer pill also drops its tag icon
      var steps = [[false, false, false], [true, false, false], [true, true, false], [true, true, true]];
      for (var i = 0; i < steps.length; i++) {
        m.classList.toggle('gg-tight', steps[i][0]); shortFlyer(f, steps[i][1]);
        var fi = f.querySelector('.material-icons'); if (fi) fi.style.display = steps[i][2] ? 'none' : '';
        f.style.paddingLeft = f.style.paddingRight = steps[i][2] ? '8px' : '';
        f.style.width = ''; var fw = f.getBoundingClientRect().width; if (fw % 1 > 0.01) f.style.width = Math.ceil(fw) + 'px';
        m.style.width = ''; var mw = m.getBoundingClientRect().width; if (mw % 1 > 0.01) m.style.width = Math.ceil(mw) + 'px';
        var gap = innerWidth <= 340 ? 5 : 8, right = 98 + f.offsetWidth + gap;
        m.style.right = right + 'px';
        if (innerWidth - right - m.offsetWidth >= lr + 6) break;
      }
      var top = Math.round((h.clientHeight - 30) / 2) + 'px';
      [m, f].forEach(function (e) { e.style.setProperty('top', top, 'important'); e.style.setProperty('transform', 'none', 'important'); });
    }
    // phone flyer pill label: full text from data-bk-label (set by the flyer code), or just the last word when space is tight
    function shortFlyer(f, on) {
      var full = f.getAttribute('data-bk-label') || 'HOLIDAY FLYER', icon = f.querySelector('.material-icons');
      var want = on ? full.split(/\s+/).pop() : full;
      var node = [].filter.call(f.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })[0];
      if (node) { if (node.textContent !== want) node.textContent = want; } else if (icon) icon.insertAdjacentText('afterend', want);
    }
    // desktop pills (Gift Guide + Holiday Flyer): the header row is an odd height, so a 38px pill lands on a half pixel and its
    // 1px outline blurs. Nudge each pill onto a whole pixel and draw a 2px outline (same fix as on phones).
    function snap() {
      [].forEach.call(document.querySelectorAll('.middle-header .header-search .atlas-flyer-chip, #gg-head-chip'), function (e) {
        if (!e.offsetWidth) return;
        e.style.setProperty('border-width', '2px', 'important');
        e.style.position = 'relative'; e.style.top = '0px'; e.style.left = '0px';
        var b = e.getBoundingClientRect(), fy = b.top - Math.floor(b.top), fx = b.left - Math.floor(b.left);
        if (fy > 0.01) e.style.top = (fy >= 0.5 ? (1 - fy) : -fy).toFixed(3) + 'px';
        if (fx > 0.01) e.style.left = (fx >= 0.5 ? (1 - fx) : -fx).toFixed(3) + 'px';
        var w = e.getBoundingClientRect().width; if (w % 1 > 0.01) e.style.width = Math.ceil(w) + 'px';
      });
    }
    // phone bottom bar: "Gifts" right after "Deals"
    function bar() {
      if (document.getElementById('gg-msb')) return true;
      var deals = [].slice.call(document.querySelectorAll('ul.msb-new > li > a')).filter(function (a) { return /deals/i.test(a.textContent); })[0];
      if (!deals) return false;
      var li = document.createElement('li'); li.id = 'gg-msb';
      li.innerHTML = '<a href="' + CONFIG.url + '"><span class="msb-ic"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 7h-2.2A3 3 0 0 0 12 3.8 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h.2v8a1 1 0 0 0 1 1h13.6a1 1 0 0 0 1-1v-8H20a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1Zm-5-1.5A1 1 0 1 1 15 7h-2a1 1 0 0 1 2-1.5ZM9 5.5A1 1 0 0 1 11 7H9a1 1 0 0 1 0-1.5ZM5 9h6v1H5Zm1.2 3H11v7H6.2Zm11.6 7H13v-7h4.8ZM19 10h-6V9h6Z"/></svg></span><span class="msb-l">Gifts</span></a>';
      deals.parentNode.parentNode.insertBefore(li, deals.parentNode.nextSibling);
      return true;
    }
    var b = 0, bt = setInterval(function () { if (bar() || ++b > 60) clearInterval(bt); }, 250);
    var n = 0, t = setInterval(function () { if (add() || ++n > 60) clearInterval(t); }, 250);
    window.addEventListener('resize', function () { place(); [].forEach.call(document.querySelectorAll('#gg-head-chip, .middle-header .header-search .atlas-flyer-chip'), function (e) { e.style.width = ''; }); snap(); });
    setInterval(place, 1000); setTimeout(snap, 600); setInterval(snap, 2000);
  })();

  // ==================== v131: OPTION PRICE CROSS-OFF FIX ====================
  // Ticket ECOM-0015 (Tuck Tape): on a product with options where one option is on sale
  // and another is not, picking the not-on-sale option left the previous option's
  // crossed-out "was" price on screen (e.g. Blue: $11.49 crossed out next to $12.99).
  // The theme correctly hides the SAVE badge for a not-on-sale option but never hides
  // the old "was" price. Rule: in each product price box, when the SAVE badge is hidden,
  // hide the crossed-out "was" lines too. Watches the price boxes in the product area and
  // the sticky bar only (product tiles elsewhere are not touched). No prices are changed.
  (function fpOptionCrossOffFix(){
    var BOX = '.productView-price, .pv-stickybar';
    var WAS = '.rrp-price--withoutTax, .rrp-price--withTax, .non-sale-price--withoutTax, .non-sale-price--withTax';
    function shown(el){ return !!el && getComputedStyle(el).display !== 'none'; }
    function fixBox(box){
      var save = box.querySelector('.price-section--saving');
      if (!save || shown(save)) return;                 // on sale (or no badge at all): leave as the theme drew it
      // a price range (no option picked yet) keeps the theme's own display
      var now = box.querySelector('[data-product-price-without-tax], [data-product-price-with-tax]');
      if (now && /\s-\s/.test(now.textContent || '')) return;
      [].slice.call(box.querySelectorAll(WAS)).forEach(function(el){
        if (shown(el)) el.style.display = 'none';
      });
    }
    var queued = false;
    function scan(){
      queued = false;
      [].slice.call(document.querySelectorAll(BOX)).forEach(fixBox);
    }
    function queue(){ if (!queued) { queued = true; setTimeout(scan, 30); } }
    function boot(){
      var area = document.querySelector('.productView');
      if (!area) return;                                 // not a product page
      var obs = new MutationObserver(queue);
      [].slice.call(document.querySelectorAll(BOX)).forEach(function(box){
        obs.observe(box, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'] });
      });
      queue();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  })();
  // ==================== v137: HOME BANNER ONE-TAP ====================
  // On phones the home carousel's swipe code swallows the first tap, so shoppers had to tap
  // a banner twice. A quick tap (under 500ms, under 10px of movement) on the carousel now
  // opens the slide that is showing straight away. Swipes, dots and arrows are untouched.
  (function fpHeroOneTap(){
    var sx=0, sy=0, st=0, on=false;
    function hero(el){ return el && el.closest && el.closest('.heroCarousel, .heroCarousel-static-placeholder'); }
    document.addEventListener('touchstart', function(e){
      on=false;
      if(!e.touches || e.touches.length!==1 || !hero(e.target)) return;
      if(e.target.closest('button, .slick-dots, .slick-arrow')) return;
      on=true; st=Date.now(); sx=e.touches[0].clientX; sy=e.touches[0].clientY;
    }, {capture:true, passive:true});
    document.addEventListener('touchend', function(e){
      if(!on) return; on=false;
      var t=e.changedTouches && e.changedTouches[0]; if(!t) return;
      if(Date.now()-st>500 || Math.abs(t.clientX-sx)>10 || Math.abs(t.clientY-sy)>10) return;
      var a=document.querySelector('.heroCarousel .slick-current') || (e.target.closest && e.target.closest('a[href]'));
      var href=a && a.getAttribute('href');
      if(!href || href==='#') return;
      e.preventDefault();
      window.location.href=a.href;
    }, {capture:true, passive:false});
  })();
  // ==================== v196: HOME WINTER BANNER HOT SPOTS ====================
  // The Gear Up for Winter carousel slide (link /winter-gear/) keeps its own Image Manager
  // pictures. This only lays dots + hover effects over them: snow from the blowers/shovel,
  // heat pulse on hoodie/glove, glow + heat waves on the heater. Dots are <button>s so the
  // v137 one-tap code leaves them alone; a dot click opens that product. Phones (square
  // picture, no hover) play the effects one product at a time on their own.
  (function fpWinterHot(){
    var CFG = {
      slideHref: '/winter-gear/',
      // boxes = [left, top, right, bottom] as fractions of the picture; src = effect origins; dir = snow throw
      items: [
        { label:'Milwaukee M12 Heated Hoodie',  url:'/milwaukee/MIL-M200R-20XX/',    fx:'heat',
          d:{ box:[.287,.45,.399,.95], src:[[.326,.66],[.366,.66]] }, m:{ box:[.132,.68,.387,.99], src:[[.212,.827],[.286,.827]] } },
        { label:'Mechanix Heated Gloves',       url:'/mechanix/MEC-CWKHT-05-XXX/',   fx:'heat',
          d:{ box:[.400,.63,.464,.95], src:[[.430,.78]] },             m:{ box:[.414,.73,.548,.99], src:[[.48,.85]] } },
        { label:'King 125,000 BTU Heater',      url:'/king-industrial/KING-KPH-125/', fx:'hot',
          d:{ box:[.467,.70,.577,.95], src:[[.472,.78]] },             m:{ box:[.595,.78,.857,.99], src:[[.616,.833]] } },
        { label:'Husqvarna ST 269 Snow Blower', url:'/husqvarna/HUSQ-970787303/',     fx:'snow', dir:[1.6,-2.6],
          d:{ box:[.577,.45,.746,.96], src:[[.705,.49]] },             m:{ box:[.091,.36,.414,.62], src:[[.32,.376]] } },
        { label:'DeWALT 60V Snow Blower',       url:'/dewalt/DEW-DCSNP2142Y2-CA/',    fx:'snow', dir:[-1.4,-2.8],
          d:{ box:[.747,.48,.871,.96], src:[[.784,.66]] },             m:{ box:[.434,.38,.656,.63], src:[[.508,.477]] } },
        { label:'Makita Snow Shovel',           url:'/makita/MAK-SN400MP/',           fx:'snow', dir:[-2.2,-2.4],
          d:{ box:[.874,.44,.995,.96], src:[[.883,.696],[.894,.709],[.906,.726]] },             m:{ box:[.676,.36,.918,.62], src:[[.704,.498],[.723,.505],[.745,.513]] } }
      ],
      phoneCycleMs: 2600
    };
    if (location.pathname !== '/') return;
    var css = '.fpwh-wrap{position:relative}.heroCarousel .fpwh-wrap>div.fpwh-layer{max-height:none!important;position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100%!important;pointer-events:none;z-index:3}'
      + '.fpwh-cv{position:absolute;top:0;left:0;width:100%!important;height:100%!important}'
      + '.fpwh-hot{position:absolute;pointer-events:auto;cursor:pointer;background:none;border:0;padding:0;margin:0;-webkit-tap-highlight-color:transparent}'
      + '.fpwh-dot{position:absolute;left:50%;top:18%;width:var(--d);height:var(--d);margin:calc(var(--d)/-2);border-radius:50%!important;display:block;background:#fff;box-shadow:0 0 0 calc(var(--d)/4.5) #0d2550}'
      + '.fpwh-dot:after{content:"";position:absolute;inset:-3px;border-radius:50%!important;border:2px solid #9fd3ff;animation:fpwhRip 1.8s infinite}'
      + '@keyframes fpwhRip{from{transform:scale(1);opacity:1}to{transform:scale(2.6);opacity:0}}'
      + '.fpwh-lab{position:absolute;left:50%;top:18%;transform:translate(-50%,-150%);white-space:nowrap;background:#fff;color:#0d2550;font:700 13px Arial,sans-serif;padding:5px 10px;border-radius:20px;opacity:0;transition:opacity .2s;box-shadow:0 2px 8px rgba(0,0,0,.3);pointer-events:none}'
      + '.fpwh-hot:hover .fpwh-lab,.fpwh-hot:focus-visible .fpwh-lab{opacity:1}'
      + '@media (hover:none){.fpwh-lab{display:none}}';
    function run(){
      var link = document.querySelector('.heroCarousel a.slick-slide:not(.slick-cloned)[href*="' + CFG.slideHref + '"]');
      if (!link) return false;
      if (!document.getElementById('fpwh-css')) { var st = document.createElement('style'); st.id = 'fpwh-css'; st.textContent = css; document.head.appendChild(st); }
      var views = [];
      [['.desktop-only','d'],['.mobile-only','m']].forEach(function(pair){
        var box = link.querySelector('.heroCarousel-image-wrapper ' + pair[0]);
        if (!box || box.querySelector('.fpwh-layer')) return;
        box.classList.add('fpwh-wrap');
        var layer = document.createElement('div'); layer.className = 'fpwh-layer';
        var cv = document.createElement('canvas'); cv.className = 'fpwh-cv'; layer.appendChild(cv);
        var v = { box:box, layer:layer, cv:cv, cx:cv.getContext('2d'), map:pair[1], active:null, parts:[], W:0, H:0, t0:0 };
        CFG.items.forEach(function(it){
          var b = it[pair[1]].box, h = document.createElement('button');
          h.type = 'button'; h.className = 'fpwh-hot'; h.setAttribute('aria-label', 'Shop ' + it.label);
          h.style.cssText = 'left:' + b[0]*100 + '%;top:' + b[1]*100 + '%;width:' + (b[2]-b[0])*100 + '%;height:' + (b[3]-b[1])*100 + '%';
          h.innerHTML = '<span class="fpwh-dot"></span><span class="fpwh-lab">' + it.label + '</span>';
          var on = function(){ v.active = it; v.t0 = performance.now(); v.user = true; };
          var off = function(){ if (v.active === it) v.active = null; v.user = false; };
          h.addEventListener('mouseenter', on); h.addEventListener('mouseleave', off);
          h.addEventListener('focus', on); h.addEventListener('blur', off);
          h.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); window.location.href = it.url; });
          layer.appendChild(h);
        });
        box.appendChild(layer);
        views.push(v);
      });
      function size(v){
        var r = v.box.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
        if (r.width === v.W && r.height === v.H) return;
        v.W = r.width; v.H = r.height; v.cv.width = Math.round(v.W*dpr); v.cv.height = Math.round(v.H*dpr);
        v.cx.setTransform(dpr,0,0,dpr,0,0);
        v.layer.style.setProperty('--d', Math.max(7, Math.min(14, v.W/100)) + 'px');
      }
      var cyc = 0, cycAt = 0;
      function frame(now){
        var showing = link.classList.contains('slick-active') && !document.hidden;
        views.forEach(function(v){
          if (!v.box.offsetWidth) return;
          size(v);
          var cx = v.cx, W = v.W, H = v.H, k = W/1000;
          if (!v.user && v.map === 'm') {       // phone: products take turns
            if (!showing) v.active = null;
            else if (now - cycAt > CFG.phoneCycleMs || !v.active) { v.active = CFG.items[cyc++ % CFG.items.length]; v.t0 = now; cycAt = now; }
          }
          if (!showing && !v.parts.length && !v.active) { cx.clearRect(0,0,W,H); return; }
          cx.clearRect(0,0,W,H);
          var it = showing ? v.active : null;
          if (it) {
            var g = it[v.map], t = (now - v.t0)/1000;
            if (it.fx === 'snow') g.src.forEach(function(s){
              for (var i = 0, n = Math.ceil(4/g.src.length); i < n; i++) v.parts.push({ x:s[0]*W, y:s[1]*H, vx:(it.dir[0]+(Math.random()-.5)*1.4)*k, vy:(it.dir[1]+(Math.random()-.5)*1.2)*k, r:(1+Math.random()*2.2)*k, life:1 });
            });
            cx.globalCompositeOperation = 'screen';
            if (it.fx === 'heat') {
              var a = .45 + .35*Math.sin(t*5), R = (v.map === 'm' ? 60 : 26)*k;
              g.src.forEach(function(s){
                var x = s[0]*W, y = s[1]*H, gr = cx.createRadialGradient(x,y,0,x,y,R);
                gr.addColorStop(0,'rgba(255,190,60,'+a+')'); gr.addColorStop(.6,'rgba(255,110,20,'+a*.5+')'); gr.addColorStop(1,'rgba(255,80,0,0)');
                cx.fillStyle = gr; cx.beginPath(); cx.arc(x,y,R,0,7); cx.fill();
              });
            }
            if (it.fx === 'hot') {
              var s = g.src[0], x = s[0]*W, y = s[1]*H, sc = v.map === 'm' ? 2.2 : 1;
              var gr2 = cx.createRadialGradient(x,y,0,x,y,40*k*sc);
              gr2.addColorStop(0,'rgba(255,150,40,.85)'); gr2.addColorStop(1,'rgba(255,60,0,0)');
              cx.fillStyle = gr2; cx.beginPath(); cx.arc(x,y,40*k*sc,0,7); cx.fill();
              cx.lineWidth = 2*k*sc;
              for (var j = 0; j < 4; j++) {
                var ph = (t*1.2 + j/4) % 1, xx = x - ph*70*k*sc;
                cx.strokeStyle = 'rgba(255,170,90,' + (1-ph)*.7 + ')'; cx.beginPath();
                for (var yy = -14; yy <= 14; yy += 2) { var px = xx + Math.sin(yy*.35 + t*9)*3*k*sc; if (yy === -14) cx.moveTo(px, y+yy*k*sc); else cx.lineTo(px, y+yy*k*sc); }
                cx.stroke();
              }
            }
            cx.globalCompositeOperation = 'source-over';
          }
          for (var i = v.parts.length-1; i >= 0; i--) {
            var q = v.parts[i]; q.vy += .06*k; q.x += q.vx; q.y += q.vy; q.life -= .012;
            if (q.life <= 0 || q.y > H) { v.parts.splice(i,1); continue; }
            cx.fillStyle = 'rgba(255,255,255,' + Math.min(1, q.life*1.4) + ')'; cx.beginPath(); cx.arc(q.x,q.y,q.r,0,7); cx.fill();
          }
        });
        requestAnimationFrame(frame);
      }
      if (views.length) requestAnimationFrame(frame);
      return true;
    }
    var tries = 0;
    (function wait(){ if (run() || ++tries > 40) return; setTimeout(wait, 250); })();
  })();
  // ==================== v199: HOME SANTA BANNER HOT SPOTS ====================
  // The Holiday Gift Guide carousel slide (link /holiday-gift-guide/) keeps its own pictures.
  // This lays two hot spots over it: Santa's drill and Santa's hammer. Hovering one swaps the
  // banner to that pose (pictures in Image Manager). The drill opens the gift guide with that
  // drill first, the hammer opens Heirloom Hammers. Phones (square picture, no hover) play the
  // poses one after the other. Hot spots are <button>s so the v137 one-tap code leaves them alone.
  (function fpSantaHot(){
    var IM = 'https://cdn11.bigcommerce.com/s-c7n52h/images/stencil/original/image-manager/';
    var CFG = {
      slideHref: '/holiday-gift-guide/',
      // box = [left, top, right, bottom] as fractions of the picture; d = desktop 1920x550, m = phone square 1200
      items: [
        { key:'drill',  label:'Shop this drill',  url:'/holiday-gift-guide/#santa-drill',
          d:{ box:[.6357,.1203,.7828,.7101], pose:IM+'atlas-santa-home-desktop-drill-1920x550.jpg' },
          m:{ box:[.1826,.4346,.5125,.8137], pose:IM+'atlas-santa-home-square-drill-1200.jpg' } },
        { key:'hammer', label:'Heirloom Hammers', url:'/holiday-gift-guide/#heirloom-hammers',
          d:{ box:[.8964,.0501,.9898,.8605], pose:IM+'atlas-santa-home-desktop-hammer-1920x550.jpg' },
          m:{ box:[.7674,.3895,.9772,.9104], pose:IM+'atlas-santa-home-square-hammer-1200.jpg' } }
      ],
      phoneTurnMs: 2500
    };
    if (location.pathname !== '/') return;
    // pose layers are <span>s on purpose: the theme rule ".mainCarousel div{height:auto!important}" would flatten <div>s
    var css = '.fpsh-wrap{position:relative}.heroCarousel .fpsh-wrap>div.fpsh-layer{max-height:none!important;position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100%!important;pointer-events:none;z-index:3;overflow:hidden}'
      + '.fpsh-pose{position:absolute;top:0;left:0;width:100%;height:100%;display:block;background-size:100% 100%;background-repeat:no-repeat;opacity:0;transition:opacity .35s}'
      + '.fpsh-pose.on{opacity:1}'
      + '.fpsh-hot{position:absolute;pointer-events:auto;cursor:pointer;background:none;border:0;padding:0;margin:0;-webkit-tap-highlight-color:transparent}'
      + '.fpsh-dot{position:absolute;left:50%;top:50%;width:var(--d);height:var(--d);margin:calc(var(--d)/-2);border-radius:50%!important;display:block;background:#fff;box-shadow:0 0 0 calc(var(--d)/5) #14472f,0 2px 6px rgba(0,0,0,.35)}'
      + '.fpsh-dot:after{content:"";position:absolute;inset:-3px;border-radius:50%!important;border:2px solid #2e9a63;animation:fpshRip 1.8s infinite}'
      + '@keyframes fpshRip{from{transform:scale(1);opacity:1}to{transform:scale(2.6);opacity:0}}'
      + '.fpsh-lab{position:absolute;left:50%;top:50%;transform:translate(-50%,-190%);white-space:nowrap;background:#14472f;color:#fff;font:700 12px Roboto,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;padding:6px 12px;border-radius:20px!important;opacity:0;transition:opacity .2s;box-shadow:0 2px 8px rgba(0,0,0,.3);pointer-events:none}'
      + '.fpsh-hot:hover .fpsh-lab,.fpsh-hot:focus-visible .fpsh-lab{opacity:1}'
      + '.fpsh-hot:hover .fpsh-dot,.fpsh-hot:focus-visible .fpsh-dot{opacity:0}'
      + '.fpsh-hot.fpsh-r .fpsh-lab{left:auto;right:8%;transform:translate(0,-190%)}'
      + '@media (hover:none){.fpsh-lab{display:none}}';
    function run(){
      var link = document.querySelector('.heroCarousel a.slick-slide:not(.slick-cloned)[href*="' + CFG.slideHref + '"]');
      if (!link) return false;
      if (!document.getElementById('fpsh-css')) { var st = document.createElement('style'); st.id = 'fpsh-css'; st.textContent = css; document.head.appendChild(st); }
      var views = [];
      [['.desktop-only','d'],['.mobile-only','m']].forEach(function(pair){
        var box = link.querySelector('.heroCarousel-image-wrapper ' + pair[0]);
        if (!box || box.querySelector('.fpsh-layer')) return;
        box.classList.add('fpsh-wrap');
        var layer = document.createElement('div'); layer.className = 'fpsh-layer';
        var v = { box:box, layer:layer, map:pair[1], poses:{}, loaded:false, user:false };
        CFG.items.forEach(function(it){
          var po = document.createElement('span'); po.className = 'fpsh-pose'; layer.appendChild(po); v.poses[it.key] = po;
        });
        CFG.items.forEach(function(it){
          var b = it[pair[1]].box, h = document.createElement('button');
          h.type = 'button'; h.className = 'fpsh-hot' + (b[2] > .9 ? ' fpsh-r' : '');   // label of a spot at the right edge is right aligned so it stays inside the banner h.setAttribute('aria-label', it.label);
          h.style.cssText = 'left:' + b[0]*100 + '%;top:' + b[1]*100 + '%;width:' + (b[2]-b[0])*100 + '%;height:' + (b[3]-b[1])*100 + '%';
          h.innerHTML = '<span class="fpsh-dot"></span><span class="fpsh-lab">' + it.label + '</span>';
          var on = function(){ load(v); v.user = true; show(v, it.key); };
          var off = function(){ v.user = false; show(v, null); };
          h.addEventListener('mouseenter', on); h.addEventListener('mouseleave', off);
          h.addEventListener('focus', on); h.addEventListener('blur', off);
          h.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); window.location.href = it.url; });
          layer.appendChild(h);
        });
        box.appendChild(layer);
        views.push(v);
      });
      // pose pictures are fetched only once they are needed (first hover, or shortly after the page has loaded)
      function load(v){
        if (v.loaded) return; v.loaded = true;
        CFG.items.forEach(function(it){ v.poses[it.key].style.backgroundImage = 'url(' + it[v.map].pose + ')'; });
      }
      function show(v, key){ CFG.items.forEach(function(it){ v.poses[it.key].classList.toggle('on', it.key === key); }); }
      function size(){ views.forEach(function(v){ var w = v.box.offsetWidth; if (w) v.layer.style.setProperty('--d', Math.max(12, Math.min(18, w/90)) + 'px'); }); }
      size(); window.addEventListener('resize', size);
      function warm(){ views.forEach(function(v){ if (v.box.offsetWidth) load(v); }); size(); }
      if (document.readyState === 'complete') setTimeout(warm, 1500); else window.addEventListener('load', function(){ setTimeout(warm, 1500); });
      // phones: no hover, so the poses take turns while this slide is the one showing (normal, drill, hammer)
      if (window.matchMedia && matchMedia('(hover: none)').matches) {
        var step = 0;
        setInterval(function(){
          var showing = link.classList.contains('slick-active') && !document.hidden;
          views.forEach(function(v){
            if (v.user || !v.box.offsetWidth) return;
            if (!showing) { show(v, null); return; }
            load(v);
            show(v, [null, 'drill', 'hammer'][step % 3]);
          });
          if (showing) step++;
        }, CFG.phoneTurnMs);
      }
      return true;
    }
    var tries = 0;
    (function wait(){ if (run() || ++tries > 40) return; setTimeout(wait, 250); })();
  })();
/* v130 (26OCT2026): SearchSpring tag landing pages (/shop/?tag=...) no longer print the campaign name above the banner: the theme h1.page-heading, the SearchSpring h3.ss__title and the breadcrumbs are hidden there, so the page is banner then products (Brijesh). Style is injected immediately so the heading never flashes. Base: v129. */
/* v129 (26OCT2026): STIHL battery product pages no longer show gas-engine items (MotoMix fuel, 2-cycle engine oil, HP Ultra) in the SearchSpring "Customers Also Bought / Viewed" strips (ticket ECOM-0010: a customer bought MotoMix suggested on an MSA 220 battery saw). Battery page = brand STIHL and a STIHL battery model SKU (MSA/FSA/BGA/HSA/RMA/KMA/AP/AK/AL...) or battery/cordless/lithium in the name. Bar & chain oil still shows. Gas STIHL pages and other brands unchanged. */
/* v128 (23OCT2026): two Continue strip fixes. (1) The 15-min product cache (fp_prod2_*) was never pruned, so browser storage filled (~5.2M chars per site in Chrome) and every later write failed silently, including the strip's history: new product views stopped showing. Expired entries are now pruned once per page, and a full storage frees cache space (expired first, then oldest) and retries; the strip history write frees the whole product cache if needed. (2) "Added to cart just now" only shows while the product is still in the cart; after removal the tile says "Viewed ...". */
/* v127 (23OCT2026): the deals page HTML now carries the clean Section IDs (fp-sec-bareToolDeals, over20Off, seasonalDeals, top100Sellers, outdoorPower, tapeMeasures, framingTools) while the script keyed data on the old names (priceDrop, dealOfDay, ...), so those seven sections rendered empty and were hidden. Section containers and data-section grids now resolve through SECTION_ID_ALIAS either way. */
/* v126 (22OCT2026): window.fpRichCard = the standard product tile builder (richCard) exposed for the brand pages (STIHL/Festool/ToughBuilt/Metabo HPT), so they render the site's own tiles instead of a copy. */
/* v125 (22OCT2026): HOME PAGE "Continue where you left off" strip under Featured: products this browser last viewed / added to cart (localStorage fp_cw, 20 remembered), one badge per tile (Price dropped $/%, Back in stock, Only N left via SearchSpring inventory_level, Still in your cart -> green CHECKOUT NOW), bought/hidden/OOS/expired items drop off, Clear history link. OFF until Settings show_continue_strip=yes; preview with ?fpcw=1. */
/* v124 (20OCT2026): new STIHL CHAINSAW DEALS section (Section ID stihlSaws, tab gid 557208454; container built by fpEnsureSection). */
/* v123 (16OCT2026): HURRY UP (countdown) tiles now use the standard product tile (brand tag, SKU, stock, viewers, savings ribbon, linked name, same fonts) with the countdown bar on top. */
/* v122 (16OCT2026): HURRY UP (countdown) tiles - product name now links to the product page like every other tile. */
/* v121 (16OCT2026): gap under the flyer tiles = the gap between sections (18px desktop / 14px phones). */
/* v120 (16OCT2026): tile photos are ready-made cut-outs in BC Image Manager (product_images/uploaded_images/atlas-tile-*.png): Battery Image URL points at them and SHOP BY TRADE has a new Tile Image URLs column (3 per trade) - used as-is, no browser work. The in-browser cut-out only runs for a photo that is not one of those. */
/* v119 (16OCT2026): speed - (1) strips no longer load every product in the background (was ~1,100 cards / 23k elements on first visit); they load more as the shopper scrolls / taps Load More (Settings key background_fill_strips = yes turns the old behaviour back on); (2) tile cut-out photos are made one at a time in idle moments at 240px and cached in the browser for 7 days. */
/* v118 (16OCT2026): auto-scroll switched OFF on the flyer tiles, Battery Platforms and Shop by Trade rows (Brijesh) - rows are plain swipe/arrow rows again. fpPlatGlide kept but no longer called. (Replaces the uncommitted v117 phone-glide tweaks.) */
/* v116 (16OCT2026): new MAKITA STARTER KIT DEALS section (Section ID makitaKits, tab gid 1971726171; container built by fpEnsureSection). */
/* v115 (16OCT2026): flyer tiles at the top now actually glide - fpPlatGlide waits (up to 20s) until a row overflows before starting; the flyer row was still unsized when it rendered, so v114 skipped it. */
/* v114 (16OCT2026): hide the retired Carpenters / Electricians blocks (fp-sec-clearance, fp-sec-newArrivals) that are still in the BC page HTML - v113 stopped listing them, so they showed as two empty boxes at the top of the page. FAQs heading back to plain black text (no red tag). Battery row glide now moves an inner track with a GPU transform animation (was scrollLeft every frame - jittery on phones). Gap between the menu and the flyer tiles cut from ~35px to 8px. The flyer tiles at the top and the Shop by Trade tiles glide the same way as an endless one-way loop (a hidden copy of the tiles follows the first set) (fpPlatGlide(bar,host); pauses while hovering the row or its arrows). */
/* v113 (16OCT2026): page redesign + sheet clean-up. (1) BATTERY PLATFORMS: battery-shaped tiles in the platform colour with a cut-out battery photo (new 'Battery Image URL' column; #shadow / #trimleft=0.11 flags), sorted by deal count with similar colours kept apart, row glides until the shopper interacts, VIEW ALL under the tiles; setting show_battery_platforms. (2) SHOP BY TRADE: new section (Section ID tradeDeals, tab gid 2129344817): 'Top tools for <Trade>' cards with 3 cut-out hero photos (Hero Product IDs) driving one strip; replaces the Carpenters / Electricians sections (clearance / newArrivals removed). (3) TOOL STORAGE section (toolStorage, gid 1902185686), container built by fpEnsureSection. (4) Look: white section cards on light grey, red heading tag on the card edge, Roboto 700, full-width phone layout (fpPageCss). (5) Clean Section IDs (bareToolDeals, seasonalDeals, over20Off, outdoorPower, framingTools, tapeMeasures, top100Sellers, batteryPlatforms) via SECTION_ID_ALIAS; old IDs still accepted. */
/* v112 (16OCT2026): Battery Platform tiles now use the sheet brand colour for the whole battery body and show a real product photo (first in-stock product of that platform) in a white window; logo from Icon Image URL shown above the name if set. Inactive tiles slightly dimmed, active one gets white+brand ring and full charge bar. */
/* v111 (16OCT2026): Battery Platforms restyled — pills drawn as battery packs (dark body, terminal nub, charge bar + bolt in platform colour; active pack fills with colour, glows, bar fully charged) and a striped banner above the strip that fades into the active platform colour with 'BATTERY PLATFORM' eyebrow + big platform name. Still no deal counts. */
/* v110 (15OCT2026): CONTACT FOR PRICING tiles sink to the end of every strip/grid as well (everywhere v108/v109 sinks out-of-stock). Order within a section: in stock, then contact-for-pricing, then out-of-stock. Card button carries class fp-rich-cfp. */
/* v109 (15OCT2026): out-of-stock tiles also sink to the end on CATEGORY pages (fp-cat-grid, after every endless-scroll page), SALE / SEARCH takeover grids, and every HOME page strip (sweep over the first 18s so enriched cards are covered). Same fpSinkOos() as v108. */
/* v108 (15OCT2026): out-of-stock product tiles sink to the END of every section strip/grid (product sections, Top Brand Deals rows, Battery Platforms) — applied on first paint and after every lazy-loaded page via fpSinkOos(); in-stock tiles keep sheet/shuffle order. */
/* v107 (15OCT2026): product sections honour per-row 'Online Start' / 'Online End' columns (d-Mon-yyyy or yyyy-mm-dd, blank = no limit): a row outside its window is skipped on the page itself, so e.g. an expired Free Tool Kit promo disappears the day it ends, not at the next Friday refresh. Helpers fpParseSheetDate / fpRowLive. */
/* v106 (13OCT2026): /monthlyflyer/ — "Monthly Flyer" page heading hidden and the theme's top whitespace (.body/main margins, empty <p>) removed so the flip-book sits right under the header; style injected immediately so the heading never flashes. Base: v105. */
/* v105 (09OCT2026): Battery Platforms section — strip label shows just the platform name (no 'Deals' suffix); section/tab renamed to BATTERY PLATFORMS in the sheet. */
/* v104 (09OCT2026): Battery Platform pills redesigned per Brijesh: NO deal counts (badge and label), bigger box tiles (min 180x58, 12px radius, 15px bold, brand colour outline / filled when active), wrap to rows on desktop (>=900px) and scroll on phones; CSS scoped .flyers-page with !important because the widget reset was flattening them. */
/* v103 (09OCT2026): Battery Platform Deals redesigned as a TABBED section (Brijesh did not want a copy of Top Brand Deals): a row of coloured platform pills (Trade Name + deal count, Background/Text Color from the sheet) above ONE product strip; clicking a pill swaps the strip (fpPlatShow). Strip still uses the brand-strip engine (lazy load, VIEW ALL, Load More). Self-contained CSS injected as #fp-plat-css. */
/* v102 (09OCT2026): 'Shop by Trade' section (tab now 'Battery Platform Deals', same gid) renders like Top Brand Deals instead of chips — one row per sheet line: coloured tile (Trade Name / Icon Image URL / Background Color / Text Color) + lazy-loading product strip with VIEW ALL + Load More, driven by Product IDs. Reuses the brand-strip engine, so renderTrades() now runs after renderBrandRows(). Used for the weekly-refreshed Battery Platform Deals (M18, M12, 20V MAX, ...). */
/* v101 (09OCT2026): home 'Shop Deals' now repaints the page's EXISTING Shop Deals carousel (Page Builder region, found by its 'Shop Deals' heading, polled up to 14s for the legacy-carousel strip) from the HOME Shop Deals tab instead of inserting a second strip under Featured; the insert is now only the fallback when that region is absent. */
/* v100 (09OCT2026): HOME PAGE is now sheet-driven like the flyers page — three new tabs in the 'New Flyers & Deals Page' sheet (HOME Featured gid 1227425050, HOME Shop Deals gid 349775653, HOME You May Also Like gid 626322427), filled every Friday by weekly-refresh.js. On '/', the Featured strip ([data-product-type=featured]) is repainted from HOME Featured (server-rendered BC-flag cards stay as fallback when the tab is empty), a 'Shop Deals' strip is inserted right after it from HOME Shop Deals, and the SearchSpring recs block (.home-recommended) is replaced by a 'You May Also Like' strip from HOME You May Also Like. Titles via Settings home_featured_title / home_shop_deals_title / home_ymal_title. Row order honoured as-is. */
/* v99 (08OCT2026): Monthly Flyer is now a clean sheet-driven page at /monthlyflyer/ — products + order from the "Monthly Flyer Deals" tab (Product ID rows, top-to-bottom), flip-book from Settings "monthly_flyer_flipbook_url", same richCard tiles + endless scroll. /shop/?search_query&tag=monthly-flyer 301s there and header chips are rewritten, so nothing SearchSpring-side is needed any more. Base: v98. */
/* v98 (07OCT2026): 'Shop All <Brand>' on the designed brand landings works again — initCategoryTiles no longer strips '#/sort:...' (only stale '#/filter:'), because the landings' Page Builder script shows the product grid (#main-content) only when the URL has '#/sort'; and when '#/sort', our filter params or ?sort= are present we force the grid visible + landing hidden so filtering/sorting from that grid stays on the grid. Base: v97. */
/* v97 (07OCT2026): typing a brand name in search now lands on that brand's page — on /shop/?search_query=<q> (fresh search, no filters/page) fpBrandPathForQuery() matches q against the GraphQL brand list (normalized exact name, or the name minus a generic trailing word like Tools/Systems/Gloves; ambiguous short keys dropped; list cached 24h as fp_brandmap_v1) and location.replace()s to brand.path. Covers the ~35 brands BigCommerce's own brand-search redirect misses (Diablo, Metabo HPT, FLEX, Stanley, Occidental Leather, Velocity Pro Gear...). Base: v96. */
/* v96 (07OCT2026): brand pages (non-/brands/ URLs, e.g. /klein/, /graco/) get the full REFINE bar (Category/Price/Availability/Sort) — fpCatPathFromTree falls back to a GraphQL route lookup and returns 'ss:brand:<Name>' (ssSearchUrl -> bgfilter.brand); catPath now resolves tree/brand FIRST, breadcrumbs only as fallback (brand pages still render 'Home > Brand' crumbs, which mis-scoped SS to a nonexistent category); brand-scope Category facet drops Brands/New Arrivals/Sale/Hidden. Base: v95. */
/* v95 (06OCT2026): SALE view (/shop/ ?fsale=1 or #ss_on_sale) — new sort 'Biggest Discount' (sort=discount -> Searchspring sort.ss_pct_off=desc), made the SALE default (was bestselling) and listed first in its Sort menu; 'Search results' h1 hidden on the SALE view only. Base: v94. */
/* v94 (06OCT2026): richCard option-product CTA now stock-aware — tiles with optionsUrl where ALL variants are out of stock render NOTIFY ME (PDP link) instead of Choose Options; was dead-branch bcStatus==='Unavailable' check (Unavailable exits earlier via Contact for Pricing). Mixed-stock/preorder/in-stock tiles unchanged. Base: v93 (03OCT2026: glyphs escaped to \uXXXX, fixes mojibake) + v92 fast Shop-by-Brand coupon injection. */
(function(){
'use strict';

// ==================== CONFIG ====================
var SHEET_ID = '1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY';
var GIDS = {
  readme: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=15538392',
  settings: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1171524966',
  brandStyles: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=962762883',
  flyerTabs: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=424819375',
  shopByBrand: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1445162861',
  bundles: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=474417584',
  coupons: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1414086002',
  trendingProducts: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1873477847',
  trendingDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=944897374',
  newFeatured: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=277942993',
  topSearched: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1645931725',
  flashSales: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=837564454',
  priceDrop: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=262903610',
  bogo: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1459478364',
  hotDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1235088137',
  under99: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=233862134',
  freeKit: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=802382066',
  freeBattery: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=508008394',
  atlasExclusive: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=98700911',
  countdown: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=43270678',
  dealOfDay: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=836075056',
  staffPicks: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=764019041',
  lastChance: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1769613080',
  videoSection: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1630459149',
  shopByTrade: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1407344995',
  makitaKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1971726171',
  stihlSaws: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=557208454',
  dewaltKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=792687229',
  milwaukeeKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=117531773',
  festoolKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=685088361',
  hoseKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1888969864', // v149
  bonusGoods: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1398708499',
  toolStorage: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1902185686',
  tradeDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=2129344817',
  giftDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1000708554', // v145
  sawstopDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1483923011', // v146
  dewaltBF: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1204222185', // v161
  promoBanners: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=2007099777',
  faqs: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=807514654',
  sectionOrder: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1373796339',
  allCoupons: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1364979606',
  holidayCoupons: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=685510895', // v194: December flyer tab "Holiday Flyer Deals"
  saleDoorbusters: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=760549607', // v156 /sale/ page
  saleEveryday: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=391526627', // v156
  saleHalfPrice: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=653360992', // v156
  saleBestSellers: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1096079495', // v156
  saleSmallPrice: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1594260201', // v156
  homeFeatured: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1227425050',
  homeShopDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=349775653',
  homeYmal: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=626322427'
};
var STORE = window.location.origin;
var STORE_TOKEN = window.BC_STOREFRONT_TOKEN || '';

// ==================== STATE ====================
var SETTINGS = {};
var BRAND_STYLES = {};
var SECTION_DATA = {};
var PRODUCT_CACHE = {};
var BRANDS_DEALS = [];
var FAQS = [];
var FAQS_FALLBACK = [
  {q:'What deals does Atlas Tools & Machinery currently have?', a:'Check our active sections above \u2014 Flash Sales, Price Drop, BOGO Deals, Hot Deals, Under $99, Clearance, Free Tool Kit Deals, Free Battery promos, and Atlas Exclusive Deals. All are updated regularly.'},
  {q:'Where are Atlas Tools & Machinery store locations?', a:'Two GTA locations: 871 Islington Avenue, Toronto ON \u00b7 111 Creditview Road, Vaughan ON. Most deals are available at both stores and online at atlas-machinery.com.'},
  {q:'Does Atlas offer free shipping?', a:'Yes \u2014 free shipping on orders over $149 and under 50 lbs within Canada.'},
  {q:'Can I combine coupon codes?', a:'Only one coupon code can be applied per order. However, manufacturer promotions like free gift with purchase can still apply alongside a coupon code.'},
  {q:'How do I redeem the Veto Pro Pac bonus bag?', a:'1) Buy a qualifying Veto product from Atlas in-store or online. 2) Redeem at vetopropac.com. 3) Veto ships the bonus bag directly to your door.'}
];
var CART = {};
var CART_QTY = {}; // productId -> quantity currently in the live BigCommerce cart (read on load)
var PRODUCT_COUPONS = {}; // productId -> coupon code (from the "All Coupon Codes" tab)
var COUPON_PRODUCT_IDS = []; // ordered, de-duped product IDs that have a coupon
var WISHLIST = JSON.parse(localStorage.getItem('fp_wishlist') || '{}');
var RECENT = JSON.parse(localStorage.getItem('fp_recent') || '[]');
var OPEN_BRAND = null;
var BRAND_FILTER = 'all';
var TAG_CLS = {sale:'fp-t-drop',hot:'fp-t-hot',free:'fp-t-free',new:'fp-t-new',best:'fp-t-best',clearance:'fp-t-clr','99':'fp-t-99',excl:'fp-t-excl',flash:'fp-t-flash'};

// Section -> default deal tag
var SECTION_DEFAULTS = {
  flashSales: {tag:'FLASH SALE', cls:'fp-t-flash'},
  priceDrop: {tag:'PRICE DROP', cls:'fp-t-drop'},
  bogo: {tag:'BUY 1 GET 1', cls:'fp-t-best'},
  hotDeals: {tag:'HOT DEAL', cls:'fp-t-hot'},
  under99: {tag:'UNDER $99', cls:'fp-t-99'},
  clearance: {tag:'CLEARANCE', cls:'fp-t-clr'},
  freeKit: {tag:'\ud83c\udf81 FREE KIT', cls:'fp-t-free'},
  bonusGoods: {tag:'\ud83c\udf81 FREE BONUS', cls:'fp-t-free'},
  freeBattery: {tag:'\ud83d\udd0b FREE BATTERY', cls:'fp-t-free'},
  atlasExclusive: {tag:'ATLAS EXCLUSIVE', cls:'fp-t-excl'},
  trendingProducts: {tag:'TRENDING', cls:'fp-t-hot'},
  trendingDeals: {tag:'TRENDING', cls:'fp-t-hot'},
  newFeatured: {tag:'FEATURED', cls:'fp-t-new'},
  topSearched: {tag:'TOP PICK', cls:'fp-t-best'},
  newArrivals: {tag:'NEW', cls:'fp-t-new'},
  lastChance: {tag:'LOW STOCK', cls:'fp-t-clr'},
  monthlyFlyer: {tag:'COUPON DEAL', cls:'fp-t-hot'},
  holidayFlyer: {tag:'COUPON DEAL', cls:'fp-t-hot'}, // v194
  dealOfDay: {tag:"TODAY'S STEAL", cls:'fp-t-hot'}
};

// ==================== UTILS ====================
function $(id){return document.getElementById(id);}
function show(id){var e=$(id);if(e)e.classList.remove('fp-hidden');}
function hide(id){var e=$(id);if(e)e.classList.add('fp-hidden');}
function esc(s){if(s==null)return'';return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
// v150: BigCommerce CDN resizes on request. Swap the /images/stencil/<size>/ segment for '<w>w'; non BigCommerce URLs get no srcset.
function fpBcImg(u,w){u=u||'';return /cdn11\.bigcommerce\.com\/[^?]*\/images\/stencil\/[^/]+\//.test(u)?u.replace(/\/images\/stencil\/[^/]+\//,'/images/stencil/'+w+'w/'):'';}
function fpImgAttrs(u,sizes,ws){var ss=(ws||[300,450,900]).map(function(w){var r=fpBcImg(u,w);return r?r+' '+w+'w':'';}).filter(Boolean);return ss.length?' srcset="'+esc(ss.join(', '))+'" sizes="'+esc(sizes)+'"':'';}
function getSetting(k,def){var v=SETTINGS[k];if(v===undefined||v==='')return def;if(v==='yes')return true;if(v==='no')return false;var n=parseFloat(v);return isNaN(n)?v:n;}
function trueish(v){return v===true||v==='yes'||String(v).toLowerCase()==='true';}
function getBrand(key){if(!key)return null;var k=String(key).toLowerCase().trim();return BRAND_STYLES[k]||null;}

// Holds the sanitized full-HTML description for the currently open quick-view product.
var MODAL_DESC='';
// Sanitize a BigCommerce product description: keep structural/formatting tags
// (headings, paragraphs, lists, bold/italic, breaks), strip everything risky
// (scripts, styles, images, tables, iframes) and all attributes (style/class/on*).
function sanitizeDesc(html){
  if(!html)return '';
  var allowed={P:1,BR:1,H1:1,H2:1,H3:1,H4:1,H5:1,H6:1,UL:1,OL:1,LI:1,STRONG:1,B:1,EM:1,I:1,U:1,SPAN:1,DIV:1};
  var doc;
  try{doc=new DOMParser().parseFromString('<div>'+html+'</div>','text/html');}catch(e){return '';}
  var root=doc.body.firstChild;
  if(!root)return '';
  // Remove dangerous elements entirely
  root.querySelectorAll('script,style,img,table,thead,tbody,tr,td,th,iframe,form,input,button,svg,video,audio,link,meta,font').forEach(function(n){n.remove();});
  // Walk and unwrap disallowed tags; strip all attributes from allowed ones
  (function walk(node){
    var kids=Array.prototype.slice.call(node.children);
    kids.forEach(function(el){
      walk(el);
      if(!allowed[el.tagName]){
        // unwrap: replace element with its children
        var parent=el.parentNode;
        while(el.firstChild)parent.insertBefore(el.firstChild,el);
        parent.removeChild(el);
      }else{
        // strip all attributes
        for(var i=el.attributes.length-1;i>=0;i--)el.removeAttribute(el.attributes[i].name);
      }
    });
  })(root);
  return root.innerHTML.trim();
}

// Extract brand from BC product object. Returns brand style if matched in BRAND_STYLES, else a generic fallback.
function getBrandFromProduct(p){
  if(!p||!p.brand||!p.brand.name)return null;
  // Try matching by path slug (e.g., "/metabo-hpt/" -> "metabohpt" or "metabo-hpt")
  var path=(p.brand.path||'').replace(/^\/|\/$/g,'').toLowerCase();
  var keyNoHyphens=path.replace(/-/g,'');
  if(BRAND_STYLES[keyNoHyphens])return BRAND_STYLES[keyNoHyphens];
  if(BRAND_STYLES[path])return BRAND_STYLES[path];
  // Try matching by brand name (lowercase, no spaces/hyphens)
  var nameKey=p.brand.name.toLowerCase().replace(/[\s\-]+/g,'');
  if(BRAND_STYLES[nameKey])return BRAND_STYLES[nameKey];
  // Fallback: unknown brand, return generic style with the real name
  return {key:'',name:p.brand.name,accentBg:'#ffffff',accentText:'#0f0f0f',logoUrl:'',brandIconUrl:''};
}

// ==================== STOCK / AVAILABILITY ====================
// Single source of truth for whether a product should render on the page.
// Driven entirely by BigCommerce (CSV "Stock Status" column is ignored).
// Show if: in stock OR available to order (Preorder). Hide if: Unavailable,
// out of stock, or product missing/deleted (null).
function isShowable(p){
  // "Should this product appear at all?" \u2014 hide only truly dead products:
  // missing object (failed fetch / deleted) or BC status Unavailable. Genuine
  // out-of-stock products now SHOW (greyed, Add to Cart disabled \u2014 see isPurchasable).
  if(!p)return false;
  var av=p.availabilityV2&&p.availabilityV2.status;
  if(av==='Unavailable')return false;
  return true;
}
function isPurchasable(p){
  // "Can this be added to cart?" \u2014 false when out of stock (and not a preorder).
  if(!p)return false;
  var av=p.availabilityV2&&p.availabilityV2.status;
  if(av==='Preorder')return true;            // orderable
  return (p.inventory?p.inventory.isInStock:true)!==false;
}

// ==================== CSV PARSER ====================
function parseCSV(text){
  var lines=text.replace(/\r\n/g,'\n').replace(/\r/g,'\n').trim().split('\n');
  // Find header row
  var hi=0;
  for(var i=0;i<Math.min(6,lines.length);i++){
    var lo=lines[i].toLowerCase();
    if(lo.indexOf('brand id')!==-1||lo.indexOf('product id')!==-1||lo.indexOf('setting')!==-1||lo.indexOf('key')!==-1||lo.indexOf('flyer name')!==-1||lo.indexOf('bundle id')!==-1||lo.indexOf('brand name')!==-1||lo.indexOf('trade name')!==-1||lo.indexOf('banner')!==-1||lo.indexOf('end date')!==-1||lo.indexOf('staff name')!==-1||lo.indexOf('arrival date')!==-1||lo.indexOf('units left')!==-1||lo.indexOf('title')!==-1||lo.indexOf('headline')!==-1||lo.indexOf('question')!==-1){hi=i;break;}
  }
  function split(line){
    var f=[],c='',q=false;
    for(var i=0;i<line.length;i++){
      var ch=line[i];
      if(ch==='"'){if(q&&line[i+1]==='"'){c+='"';i++;}else{q=!q;}}
      else if(ch===','&&!q){f.push(c);c='';}
      else c+=ch;
    }
    f.push(c);
    return f.map(function(x){return x.trim();});
  }
  var headers=split(lines[hi]).map(function(h){return h.replace(/^"|"$/g,'').trim();});
  var rows=[];
  for(var i=hi+1;i<lines.length;i++){
    var l=lines[i].trim();if(!l)continue;
    var vals=split(l);
    var allEmpty=true;
    var obj={};
    headers.forEach(function(h,idx){
      var v=(vals[idx]||'').replace(/^"|"$/g,'').trim();
      obj[h]=v;
      if(v)allEmpty=false;
    });
    if(!allEmpty)rows.push(obj);
  }
  return rows;
}
function parseIds(raw){
  if(!raw)return[];
  return String(raw).split(',').map(function(x){return parseInt(x.trim());}).filter(function(n){return!isNaN(n)&&n>0;});
}

// ==================== CACHED FETCH ====================
// v133: one file on our own server holds every tab as CSV keyed by gid (written by the sheet's Publish to site).
// ?v= changes every 2 minutes so a new publish shows within ~2 minutes.
var FEED_URL='/content/atlas-flyers-feed.json';
function loadFeed(){
  if(window.__fpFeedP)return window.__fpFeedP;
  window.__fpFeedP=(async function(){
    try{
      var ac=('AbortController' in window)?new AbortController():null;
      var tk=ac?setTimeout(function(){ac.abort();},10000):null;
      var r=await fetch(FEED_URL+'?v='+Math.floor(Date.now()/120000),ac?{signal:ac.signal}:{});
      if(tk)clearTimeout(tk);
      if(!r.ok)return null;
      var j=await r.json();
      return (j&&j.tabs)?j.tabs:null;
    }catch(e){console.warn('[Atlas] feed failed',e.message);return null;}
  })();
  return window.__fpFeedP;
}
window.fpLoadFeed=loadFeed;
function staleCSV(key){
  try{var raw=localStorage.getItem('fp_csv_'+key);if(raw){var c=JSON.parse(raw);if(c.d)return parseCSV(c.d);}}catch(e){}
  return [];
}
async function fetchCSV(key,url){
  if(!url)return [];
  // Short cache (5 min) for section order so reorders show up fast.
  // Long cache (1 hour, configurable) for everything else.
  var cacheH=(key==='sectionOrder')?(5/60):getSetting('cache_duration_hours',1);
  if(cacheH>0){
    try{
      var raw=localStorage.getItem('fp_csv_'+key);
      if(raw){
        var c=JSON.parse(raw);
        if(c.t&&Date.now()-c.t<cacheH*3600000)return parseCSV(c.d);
      }
    }catch(e){}
  }
  var gm=/gid=(\w+)/.exec(url),feed=gm?await loadFeed():null;
  if(feed&&typeof feed[gm[1]]==='string'){
    var ft=feed[gm[1]];
    if(cacheH>0){try{localStorage.setItem('fp_csv_'+key,JSON.stringify({t:Date.now(),d:ft}));}catch(e){}}
    return parseCSV(ft);
  }
  try{
    var ac=('AbortController' in window)?new AbortController():null;
    var tk=ac?setTimeout(function(){ac.abort();},8000):null;
    var r=await fetch(url,ac?{signal:ac.signal}:{});
    if(tk)clearTimeout(tk);
    if(!r.ok){console.warn('[Atlas] CSV fetch failed',key,r.status);return staleCSV(key);}
    var text=await r.text();
    if(cacheH>0){
      try{localStorage.setItem('fp_csv_'+key,JSON.stringify({t:Date.now(),d:text}));}catch(e){}
    }
    return parseCSV(text);
  }catch(e){console.error('[Atlas] CSV error',key,e.message);return staleCSV(key);}
}

// ==================== BIGCOMMERCE FETCH (batched) ====================
async function fetchProducts(ids){
  if(!ids||!ids.length)return{};
  var unique=[];
  ids.forEach(function(id){if(unique.indexOf(id)===-1&&!PRODUCT_CACHE[id])unique.push(id);});
  if(!unique.length){
    var out={};ids.forEach(function(id){if(PRODUCT_CACHE[id])out[id]=PRODUCT_CACHE[id];});
    return out;
  }
  if(!STORE_TOKEN){
    console.warn('[Atlas] No BC_STOREFRONT_TOKEN set');
    var o={};ids.forEach(function(id){o[id]=null;});return o;
  }
  // Batch in chunks of 15. BC GraphQL enforces a complexity cap of 10,000 per
  // query and silently 400s above it (no data, only an errors array). With the
  // productOptions field each aliased product costs 539 complexity, so 18 is the
  // hard max (19+ = 400, ALL products in the chunk silently dropped); 15 leaves
  // headroom for future field additions.
  var chunks=[];
  for(var i=0;i<unique.length;i+=15)chunks.push(unique.slice(i,i+15));
  for(var c=0;c<chunks.length;c++){
    var chunk=chunks[c];
    var fields=chunk.map(function(id,i){
      return 'p'+i+':product(entityId:'+id+'){name entityId sku brand{name path} prices{price{value}salePrice{value}retailPrice{value}}defaultImage{url(width:400)} images{edges{node{urlOriginal url(width:800) isDefault altText}}} path description inventory{isInStock} availabilityV2{status} productOptions(first:1){edges{node{entityId}}}}';
    }).join(' ');
    var query='{site{'+fields+'}}';
    try{
      var r=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:query})});
      var d=await r.json();
      var site=d&&d.data&&d.data.site;
      if(site){
        chunk.forEach(function(id,i){
          var p=site['p'+i];
          if(p)PRODUCT_CACHE[id]=p;
        });
      }
    }catch(e){console.error('[Atlas] GraphQL batch error',e.message);}
  }
  var result={};
  ids.forEach(function(id){result[id]=PRODUCT_CACHE[id]||null;});
  return result;
}

// ==================== PRODUCT CARD ====================
function cleanName(name,sku){
  if(!name)return name;
  if(sku){
    var rx1=new RegExp('^\\w+\\s+'+sku.replace(/[-]/g,'[-]')+'\\s*','i');
    name=name.replace(rx1,'').trim();
    name=name.replace(new RegExp('^'+sku.replace(/[-]/g,'[-]')+'\\s*','i'),'').trim();
  }
  name=name.replace(/^[A-Z]{2,3}-[A-Z0-9-]+\s+/i,'').trim();
  return name;
}
// Deterministic pseudo-random in [0,1) from a numeric seed. Same seed \u2192 same
// value (stable for all visitors), but we fold in a 30-minute time bucket so
// the numbers rotate every half hour. No Math.random() \u2192 no per-reload flicker.
function fpSeeded(seed){
  var x=Math.sin(seed)*10000;
  return x-Math.floor(x);
}
function fpBucket(){
  var mins=parseInt(getSetting('live_visitor_window_min',30),10)||30;
  return Math.floor(Date.now()/(mins*60*1000));
}
// ---- Product freshness (per-section daily rotation) ----
// Same idea as fpBucket but in whole DAYS. days=rotation cadence (1..10) from the
// Section Order "Rotation Days" column. Returns an integer that stays constant for
// `days` days then ticks up \u2014 the rotating seed input for the section shuffle.
function fpDayBucket(days){
  var d=parseInt(days,10)||1; if(d<1)d=1; if(d>10)d=10;
  return Math.floor(Date.now()/(d*86400000));
}
// Cheap deterministic string hash (djb2) \u2192 stable number per section key, so each
// section shuffles independently (two sections don't reorder in lockstep).
function fpStrHash(s){
  s=String(s||''); var h=5381;
  for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;
  return h;
}
// Deterministic seeded shuffle (Fisher-Yates driven by fpSeeded). Same seed \u2192 same
// order for every visitor (no per-reload flicker); new day-bucket \u2192 fresh order.
// Returns a NEW array; the input is left untouched.
function fpSeededShuffle(arr,seed){
  var a=arr.slice();
  for(var i=a.length-1;i>0;i--){
    var j=Math.floor(fpSeeded(seed+i*2654435761)*(i+1));
    var t=a[i];a[i]=a[j];a[j]=t;
  }
  return a;
}
// Per-section base seed: stable per section + rotating day-bucket. Same for all
// visitors within the window; advances every "Rotation Days" days.
function fpFreshSeed(sectionKey){
  return fpStrHash(sectionKey)+fpDayBucket(SECTION_ROTATE_DAYS[sectionKey]||1);
}
// Apply per-section freshness to a raw sheet-row array. Returns rows unchanged when
// Sequencing is On/blank (default), or a daily seeded shuffle when Off. Shared by
// EVERY section renderer so the Section Order columns work everywhere, not just the
// generic product grids. Idempotent: always derives from the passed array + a
// deterministic seed, so calling a renderer twice yields the same order.
// v106: sheet rows can carry 'Online Start' / 'Online End' (d-Mon-yyyy or yyyy-mm-dd). A row is
// live only when today is inside that window; blank cells mean no limit. Used by every product
// section (Free Tool Kit Deals gets its dates from purchasing's tracker).
function fpParseSheetDate(v){
  v=String(v||'').trim();if(!v)return null;
  var m=v.match(/^(d{1,2})-([A-Za-z]{3})[a-z]*-(d{4})$/);
  if(m){var mo='jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').indexOf(m[2].toLowerCase());return mo<0?null:new Date(+m[3],mo,+m[1]);}
  m=v.match(/^(d{4})-(d{1,2})-(d{1,2})$/);
  if(m)return new Date(+m[1],+m[2]-1,+m[3]);
  var d=new Date(v);return isNaN(d)?null:new Date(d.getFullYear(),d.getMonth(),d.getDate());
}
// v161: a cell with a time ('2026-11-14 18:00' or '11/14/2026 18:00:00') = exact moment in store time (UTC-5).
function fpSheetTs(v){
  v=String(v||'').trim();var m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{2})/),y,mo,d;
  if(m){y=+m[1];mo=+m[2];d=+m[3];}else{m=v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})/);if(!m)return null;y=+m[3];mo=+m[1];d=+m[2];}
  return new Date(Date.UTC(y,mo-1,d,+m[4]+5,+m[5]));
}
function fpRowLive(r){
  var rs=r['Online Start']||r['onlineStart'],re=r['Online End']||r['onlineEnd'],ts=fpSheetTs(rs),te=fpSheetTs(re),nw=new Date();
  if(ts&&nw<ts)return false;if(te&&nw>=te)return false;if(ts)rs='';if(te)re='';
  var s=fpParseSheetDate(rs),e=fpParseSheetDate(re);
  if(!s&&!e)return true;
  var t=new Date();t=new Date(t.getFullYear(),t.getMonth(),t.getDate());
  if(s&&t<s)return false;
  if(e&&t>e)return false;
  return true;
}
// v108: out-of-stock tiles sink to the END of their strip/grid. Called after every
// render/page insert. Cards are moved after the pager/brand sentinel so later pages
// (inserted before the sentinel) always land ahead of the out-of-stock tail.
function fpSinkOos(grid){
  if(!grid)return;
  var cards=[].slice.call(grid.querySelectorAll('.fp-rich'));
  var cfp=cards.filter(function(c){return !c.querySelector('.fp-rich-stock-oos')&&(c.querySelector('.fp-rich-cfp,.ap-contact,[onclick*="fpContactForPricing"]'));});
  var oos=cards.filter(function(c){return c.querySelector('.fp-rich-stock-oos');});
  cfp.forEach(function(c){grid.appendChild(c);});   // v110: CONTACT FOR PRICING tiles after in-stock
  oos.forEach(function(c){grid.appendChild(c);});   // out-of-stock tiles last of all
  if((cfp.length||oos.length)&&typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
}
function fpFreshRows(sectionKey,rows){
  if(!rows||rows.length<2||SECTION_SEQUENCING[sectionKey]!==false)return rows||[];
  return fpSeededShuffle(rows,fpFreshSeed(sectionKey));
}
// Tiered "viewing now" count, correlated with the discount:
//   >30% off  \u2192 200\u2013450 (hot deals look busy)
//   1\u201330% off \u2192 40\u2013199
//   full price\u2192 1\u201390 (and only shown on a subset; see fpVisitorShow)
function visitorCount(p,savePct){
  var id=parseInt(p&&p.entityId,10)||0;
  var seed=id*31+fpBucket();
  var min,max;
  if(savePct>30){ min=200; max=450; }
  else if(savePct>0){ min=40; max=199; }
  else { min=1; max=90; }
  return Math.floor(fpSeeded(seed+13)*(max-min+1))+min;
}
// For full-price products, only show the counter on ~1/3 (rotates each window).
// Discounted products always show it.
function fpVisitorShow(p,savePct){
  if(savePct>0)return true;
  var id=parseInt(p&&p.entityId,10)||0;
  var ratio=parseInt(getSetting('live_visitor_show_ratio',3),10)||3;
  return Math.floor(fpSeeded(id*31+fpBucket()+7)*ratio)===0;
}
// Brand pages (brand-page-engine) render tiles through this so they always match the site's tiles.
window.fpRichCard=function(p,m){return richCard(p,m||{showTag:false,_sectionKey:"brandPage"})};
window.fpTileDataReady=function(){return fpEnsureTileData()}; // brand pages wait for brand styles / coupons before their first render
// v147: promo sticker row (e.g. BLACK FRIDAY SAVINGS, SPEND & SAVE) built INTO the tile, same markup as the
// promo engine (BK - ATLAS PROMO ENGINE v2), so it arrives with the tile instead of popping in later and
// making the tile taller. The engine stays the source of truth: we only ask it which promos match this SKU.
// If the engine is not ready yet, nothing is added here and the engine draws the row itself as before.
function fpPromoRowHtml(sku){
  var pe=window.promoEngine;if(!sku||!pe||!pe.active||!pe.eligible)return '';
  var names;try{names=pe.eligible(String(sku));}catch(e){return '';}
  if(!names||!names.length)return '';
  var rows=pe.active().filter(function(x){var L=x.loc&&x.loc.tile;return names.indexOf(x.name)>=0&&L&&L.show&&L.type==='row'&&x.where&&x.where.tiles==='sitewide';})
    .sort(function(a,b){return a.priority-b.priority;});
  if(!rows.length)return '';
  return '<div class="apb-row">'+rows.map(function(x){
    var L=x.loc.tile,st=L.style||'solid',col=esc(L.colour||'');
    var css=st==='dashed'?'color:'+col:(st==='outline'?'border-color:'+col:'background:'+col);
    return '<span class="apb-chip '+esc(st)+'" style="'+css+'">'+String(L.text||'').split(' | ').map(function(s,i){return (i?'<span class="sep">|</span>':'')+'<span class="seg">'+esc(s)+'</span>';}).join('')+'</span>';
  }).join('')+'</div>';
}
// v152: diagonal promo ribbon (e.g. BLACK FRIDAY DEAL), built into the tile. The promo engine decides (SKU lists, brands, % off rule).
function fpPromoRibbonHtml(sku,pct){
  var pe=window.promoEngine;if(!sku||!pe||!pe.tileRibbon)return '';
  var t;try{t=pe.tileRibbon(String(sku),Number(pct)||0);}catch(e){return '';}
  return t?'<div class="apb-rib-wrap"><div class="apb-rib">'+esc(t)+'</div></div>':'';
}
(function(){if(document.getElementById('fp-promo-rib-css'))return;var st=document.createElement('style');st.id='fp-promo-rib-css';
  st.textContent='.apb-rib-wrap{position:absolute;top:0;right:0;width:130px;height:110px;overflow:hidden;pointer-events:none;z-index:6;border-top-right-radius:inherit}'+
    '.apb-rib{position:absolute;top:24px;right:-44px;width:180px;transform:rotate(35deg);background:#111;color:#fff;text-align:center;font:800 10px/1 "Roboto Condensed",Roboto,Arial,sans-serif!important;letter-spacing:.4px;padding:5px 0;white-space:nowrap;box-shadow:0 2px 5px rgba(0,0,0,.35);border-top:2px solid #ffd07b;border-bottom:2px solid #ffd07b}'+
    '.fp-rich-prices .fp-rich-reg{margin-left:auto!important;text-align:right!important}'; // v160: regular (black) price sits on the right like the red sale price
  (document.head||document.documentElement).appendChild(st);})();
// v148: the flyers pages reset every element inside .flyers-page to margin:0;padding:0, which squashed the promo sticker
// (BLACK FRIDAY SAVINGS) on /flyers-and-deals/ and /monthlyflyer/ (no padding, no spacing around the | in SPEND & SAVE).
// Same values as the promo engine uses on the home page, with higher specificity so the reset cannot win.
(function(){if(document.getElementById('fp-promo-row-css'))return;var st=document.createElement('style');st.id='fp-promo-row-css';
  st.textContent='.flyers-page .apb-row{margin:6px 0;gap:5px}.flyers-page .apb-chip{padding:6px 10px;border-radius:6px}.flyers-page .apb-chip .sep{margin:0 6px}';
  (document.head||document.documentElement).appendChild(st);})();
function richCard(p,m){
  if(!p)return'<div class="fp-rich"><div style="padding:30px 10px;text-align:center;color:#bbb;font-size:11px">Product unavailable</div></div>';
  var pr=p.prices&&p.prices.price?p.prices.price.value:null;
  var sl=p.prices&&p.prices.salePrice?p.prices.salePrice.value:null;
  var rp=p.prices&&p.prices.retailPrice?p.prices.retailPrice.value:null;
  // Pricing modes:
  //   "sale"   = Sale Price set and lower than Default Price (current=sl, was=pr)
  //   "msrp"   = MSRP/retail set higher than Default Price (current=pr, was=rp)
  //   "normal" = no discount, just show price
  var priceMode='normal',currentPrice=pr,wasPrice=null,savePct=0,saveAmt=0;
  if(sl&&pr&&sl<pr){
    priceMode='sale';currentPrice=sl;wasPrice=pr;
    savePct=Math.round((1-sl/pr)*100);saveAmt=pr-sl;
  }else if(rp&&pr&&rp>pr){
    priceMode='msrp';currentPrice=pr;wasPrice=rp;
    savePct=Math.round((1-pr/rp)*100);saveAmt=rp-pr;
  }
  var hasDiscount=(priceMode!=='normal');
  // Savings ribbon: percent when >=10%, dollar amount (2 decimals) when <10%.
  // Pinned to the bottom-right of the product image (see .fp-rich-ribbon CSS).
  var ribbonHtml='';
  if(hasDiscount&&savePct>0){
    var ribbonLabel=(savePct<10)?('$'+saveAmt.toFixed(2)+' off'):(savePct+'% Off');
    ribbonHtml='<div class="fp-rich-ribbon">'+ribbonLabel+'<span class="fp-rich-ribbon-tail"></span></div>';
  }
  var img=p.defaultImage?p.defaultImage.url:null;
  // Per-product coupon code (from the "All Coupon Codes" tab). Shown as a
  // click-to-copy ticket on the top-right of the image. Blank/unmapped = none.
  var couponCode=PRODUCT_COUPONS[String(p.entityId)]||'';
  var couponHtml=couponCode?'<span class="fp-rich-coupon" data-code="'+esc(couponCode)+'" onclick="fpCopyProductCoupon(event,this)" title="Click to copy"><span class="cc-code">'+esc(couponCode)+'</span><span class="cc-hint">\u2702</span></span>':'';
  var bid='fpa-'+p.entityId+'-'+Math.random().toString(36).substr(2,4);
  var cn=cleanName(p.name,p.sku);
  var inWish=WISHLIST[p.entityId];
  // Master switch in Settings tab; if off, hide everywhere regardless of section column.
  var globalVisitors=getSetting('show_live_visitor_count',false);
  // Per-section column in Section Order tab.
  var _fpNoEye={categoryPage:1,themeCards:1,recsDirect:1,ssPage:1};
  var sectionVisitors=m._sectionKey?(_fpNoEye[m._sectionKey]?false:(SECTION_VISITOR_COUNT[m._sectionKey]!==false)):false;
  // Counter shows on all discounted products; on full-price products only a
  // rotating ~1/3 subset (see fpVisitorShow). Counts are tiered by discount and
  // rotate every 30 min (see visitorCount).
  var showVisitors=globalVisitors&&sectionVisitors&&fpVisitorShow(p,savePct);
  var showHeart=getSetting('enable_wishlist_heart',true);
  var quickView=getSetting('enable_quick_view',true)&&!!document.querySelector('.flyers-page')&&!document.getElementById('atlas-sale-page'); // v156: no quick view on the /sale/ page
  // Brand resolution priority:
  //   1) Sheet Brand ID column matched in Brand Styles (m.brand)
  //   2) BC product's own brand matched in Brand Styles
  //   3) BC product's brand with white-bg fallback
  var b=m.brand||getBrandFromProduct(p)||null;
  // For unknown-brand fallback (white bg), add a subtle border so the badge is visible
  var isUnknownBrand=b&&!b.key;
  var brandLabel=m.bl||(b&&b.name)||'';
  var brandBg='#ffffff'; // v163: white box, grey border, black text (sheet colours ignored)
  var brandTc='#0f0f0f';
  var brandBorder=';border:1px solid #ddd';
  var tag=m.tag||'DEAL';
  var tcls=m.tcls||'fp-t-hot';
  var heartSvg='<svg viewBox="0 0 24 24" width="22" height="22" style="display:block;fill:currentColor"><path d="M12 21s-7.5-4.7-9.5-9.5C1.1 7.8 3.6 4 7.5 4c2.1 0 3.5 1.2 4.5 2.5C13 5.2 14.4 4 16.5 4 20.4 4 22.9 7.8 21.5 11.5 19.5 16.3 12 21 12 21z"/></svg>';
  var heartHtml='';  // wishlist heart removed from flyer deal tiles (deals page = action, not save-for-later)
  // New tile layout (3 rows under the product name):
  //   Row 1: SKU (left) + stock badge (right)         -> .fp-rich-meta
  //   Row 2: viewing count (left) + savings ribbon (right, overhangs edge) -> .fp-rich-stats
  //   Row 3: coupon ticket, centered                   -> .fp-rich-couponrow
  var viewingHtml=showVisitors?'<span class="fp-rich-viewing">\ud83d\udc40 '+visitorCount(p,savePct)+' viewing</span>':'<span></span>';
  var couponRowHtml=couponHtml?'<div class="fp-rich-couponrow">'+couponHtml+'</div>':'';
  // Tag: hidden by default unless m.showTag is true. Custom color via m.customTagColor.
  var tagStyle=m.customTagColor?' style="background:'+m.customTagColor+';color:#fff"':'';
  var tagHtml=m.showTag?'<span class="fp-rich-tag '+tcls+'"'+tagStyle+'>'+esc(tag)+'</span>':'<span></span>';
  // Stock badge driven by BigCommerce availability (CSV "Stock Status" ignored).
  var bcStatus=p.availabilityV2&&p.availabilityV2.status;
  var canBuy=isPurchasable(p);
  if(!canBuy)ribbonHtml='';  // v179: no savings ribbon on Out of Stock tiles
  var stockHtml=!canBuy
    ? '<div class="fp-rich-stock fp-rich-stock-oos">Out of Stock</div>'
    : ((bcStatus==='Preorder')?'<div class="fp-rich-stock fp-rich-stock-ord">\u2713 Available to Order</div>':'<div class="fp-rich-stock">\u2713 In Stock</div>');
  // A scraped/heuristic optionsUrl (native card had no add-cart button) must not
  // override a CONFIRMED no-options preorder: those quick-add fine via fpAdd and
  // the button should read PRE ORDER NOW, matching the PDP. Only fires when
  // GraphQL productOptions data is present and says zero options \u2014 cached
  // products without the field keep today's behavior.
  var optionsUrl=m.optionsUrl;
  if(optionsUrl&&bcStatus==='Preorder'&&p.productOptions&&p.productOptions.edges&&p.productOptions.edges.length===0)optionsUrl=null;
  // Contact-for-Pricing = BigCommerce Purchasability "cannot be purchased in my
  // online store" -> availabilityV2.status === 'Unavailable'. Read from LIVE
  // BigCommerce (bcStatus), NOT SearchSpring's `availability` field: SS
  // re-indexes on a lag, so right after a backend change the tile would be stale
  // (e.g. show CONTACT FOR PRICING for a product just switched to Pre-Order)
  // while the PDP is instant. bcStatus tracks the PDP with no SS dependency.
  // Renders: no price, no ribbon, no stock/viewing \u2014 just a CONTACT FOR PRICING
  // button that opens the Klaviyo Special Order form.
  if(bcStatus==='Unavailable'){
    return '<div class="fp-rich" data-bk="'+esc((b&&b.key)||'')+'">'+
      '<div class="fp-rich-top">'+
        (brandLabel?'<span class="fp-rich-brand" style="background:'+brandBg+';color:'+brandTc+brandBorder+'">'+esc(brandLabel)+'</span>':'<span></span>')+
        tagHtml+
      '</div>'+
      (img?'<div class="fp-rich-img-wrap"'+(quickView?' onclick="fpQuickView('+p.entityId+')"':(p.path?' style="cursor:pointer" onclick="fpTrackRecent('+p.entityId+');location.href=\''+esc(p.path)+'\'"':''))+'><img src="'+img+'" alt="'+esc(p.name)+'" loading="lazy"></div>':'<div class="fp-rich-ph">\ud83d\udd27</div>')+
      '<a class="fp-rich-name" href="'+esc(p.path||'#')+'" onclick="fpTrackRecent('+p.entityId+')">'+esc(cn)+'</a>'+
      '<div class="fp-rich-meta"><div class="fp-rich-sku">SKU# '+esc(p.sku||p.entityId)+'</div></div>'+
      '<button type="button" class="fp-rich-add fp-rich-choose fp-rich-cfp" onclick="fpContactForPricing('+p.entityId+',\''+esc((cn||'').replace(/\\/g,'').replace(/\'/g,"&#39;"))+'\',\''+esc(String(p.sku||'').replace(/\\/g,'').replace(/\'/g,"&#39;"))+'\')">CONTACT FOR PRICING</button>'+
    '</div>';
  }
  var promoRowHtml=fpPromoRowHtml(p.sku); // v147
  // v152: exact % off (not rounded) from the same prices the tile shows; out-of-stock tiles show no price, so 0
  var promoRibHtml=fpPromoRibbonHtml(p.sku,(canBuy&&hasDiscount&&wasPrice>0)?(wasPrice-currentPrice)/wasPrice*100:0);
  return '<div class="fp-rich'+(promoRowHtml?' apb-has-row':'')+'" data-bk="'+esc((b&&b.key)||'')+'"'+(promoRibHtml?' data-apb-rib="1"':'')+'>'+promoRibHtml+
    '<div class="fp-rich-top">'+
      (brandLabel?'<span class="fp-rich-brand" style="background:'+brandBg+';color:'+brandTc+brandBorder+'">'+esc(brandLabel)+'</span>':'<span></span>')+
      tagHtml+
    '</div>'+
    (img?'<div class="fp-rich-img-wrap"'+(quickView?' onclick="fpQuickView('+p.entityId+')"':(p.path?' style="cursor:pointer" onclick="fpTrackRecent('+p.entityId+');location.href=\''+esc(p.path)+'\'"':''))+'><img src="'+img+'" alt="'+esc(p.name)+'" loading="lazy"></div>':'<div class="fp-rich-ph">\ud83d\udd27</div>')+
    '<a class="fp-rich-name" href="'+esc(p.path||'#')+'" onclick="fpTrackRecent('+p.entityId+')">'+esc(cn)+'</a>'+
    '<div class="fp-rich-meta"><div class="fp-rich-sku">SKU# '+esc(p.sku||p.entityId)+'</div>'+stockHtml+'</div>'+
    '<div class="fp-rich-stats">'+viewingHtml+ribbonHtml+'</div>'+
    couponRowHtml+promoRowHtml+
    // v151: out-of-stock tiles show no price, same as the out-of-stock product page (ECOM-0057)
    '<div class="fp-rich-prices">'+(!canBuy?'':hasDiscount?'<div class="fp-rich-sale">$'+currentPrice.toFixed(2)+'</div><div class="fp-rich-was">$'+wasPrice.toFixed(2)+'</div>':'<div class="fp-rich-reg">'+(pr?'$'+pr.toFixed(2):'See price')+'</div>')+'</div>'+
    (m.code?'<div class="fp-rich-code"><span class="fp-rich-code-lbl">Code:</span><span class="fp-rich-code-val">'+esc(m.code)+'</span></div>':'')+
    (optionsUrl
      ? (!canBuy
          /* has variants but ALL are out of stock -> Notify Me (links to PDP where the
             per-variant back-in-stock subscribes to the size the shopper picks).
             Mixed stock (some variants left) keeps isInStock true -> Choose Options.
             Preorder keeps canBuy true -> Choose Options. Unavailable never reaches
             here (early CONTACT FOR PRICING return above). */
          ? '<a class="fp-rich-add fp-rich-notify" href="'+esc(optionsUrl)+'">Notify Me</a>'
          : '<a class="fp-rich-add fp-rich-choose" href="'+esc(optionsUrl)+'">Choose Options</a>')
      : canBuy
      ? '<button type="button" class="fp-rich-add'+(inCartLabel(p.entityId)?' added':'')+'" id="'+bid+'" data-pid="'+p.entityId+'" data-lbl="'+((p.availabilityV2&&p.availabilityV2.status)==='Preorder'?'PRE ORDER NOW':'Add to Cart')+'" onclick="fpAdd('+p.entityId+','+(hasDiscount?currentPrice:pr)+',\''+esc((cn||'').replace(/\\/g,'').replace(/\'/g,"&#39;"))+'\',\''+bid+'\')">'+(inCartLabel(p.entityId)||((p.availabilityV2&&p.availabilityV2.status)==='Preorder'?'PRE ORDER NOW':'Add to Cart'))+'</button>'
      : '<button type="button" class="fp-rich-add fp-rich-notify" onclick="fpNotifyMe('+p.entityId+',this)">Notify Me</button>')+
  '</div>';
}

// ==================== SECTION RENDERER ====================
async function renderProductSection(sectionKey,gridId){
  var grid=$(gridId);if(!grid)return;
  // v127: the grid may carry the clean Section ID (data-section="bareToolDeals"); data is keyed on the old name.
  sectionKey=(typeof fpSectionKey==='function')?fpSectionKey(sectionKey):sectionKey;
  var secEl=grid.closest?grid.closest('.fp-section'):null;
  // Legacy global toggle for Deal of the Day still works.
  if(sectionKey==='dealOfDay'&&!getSetting('show_deal_of_the_day',true)){if(secEl)secEl.classList.add('fp-hidden');hide('fp-sec-dod');return;}
  var rows=(SECTION_DATA[sectionKey]||[]).filter(fpRowLive); // v106: drop rows outside their Online Start/End
  if(!rows.length){if(secEl)secEl.classList.add('fp-hidden');hide('fp-sec-'+sectionKey);return;}
  rows=fpFreshRows(sectionKey,rows); // per-section daily freshness (Sequencing=Off)
  // Show skeleton
  if(getSetting('enable_skeleton_screens',true)){
    grid.innerHTML='<div class="fp-skel"></div><div class="fp-skel"></div><div class="fp-skel"></div><div class="fp-skel"></div>';
  }
  var def=SECTION_DEFAULTS[sectionKey]||{tag:'DEAL',cls:'fp-t-hot'};
  var items=rows.map(function(r){
    var ids=parseIds(r['Product ID']||r['productId']||'');
    if(!ids.length)return null;
    var b=getBrand(r['Brand ID']||r['brandKey']||r['brandId']);
    var showTagRaw=(r['Show Tag']||r['showTag']||'').toString().toLowerCase().trim();
    var showTag=(showTagRaw==='yes'||showTagRaw==='true');
    var customTagText=(r['Custom Tag Text']||r['customTagText']||r['Custom Deal Label']||'').trim();
    var customTagColor=(r['Custom Tag Color']||r['customTagColor']||'').trim();
    return {
      id:ids[0],
      brand:b,
      bl:r['Custom Brand Name']||'',
      bbg:r['Custom Background Color']||'',
      btc:r['Custom Text Color']||'',
      tag:customTagText||def.tag,
      tcls:def.cls,
      showTag:showTag,
      customTagColor:customTagColor,
      code:r['Custom Coupon Code']||'',
      st:(r['Stock Status']||'in').toLowerCase(),
      _row:r,
      _sectionKey:sectionKey
    };
  }).filter(Boolean);
  if(!items.length){hide('fp-sec-'+sectionKey);return;}

  var pagingOn=getSetting('enable_section_paging',true);

  // Small sections (or paging off): fetch all, filter, render at once \u2014 identical
  // to the original behaviour.
  if(!pagingOn || items.length<=PAGE_SIZE){
    await fetchProducts(items.map(function(x){return x.id;}));
    var visible=items.filter(function(m){return isShowable(PRODUCT_CACHE[m.id]);});
    if(!visible.length){hide('fp-sec-'+sectionKey);return;}
    grid.innerHTML=visible.map(function(m){return richCard(PRODUCT_CACHE[m.id],m);}).join('');
    fpSinkOos(grid);
    show('fp-sec-'+sectionKey);
    applyBrandFilter();
    if(typeof setupScrollArrows==='function')setupScrollArrows();
    return;
  }

  // Large sections: fetch only the first page up front (keeps the page fast and
  // avoids the big-batch GraphQL 400s); the shared pager fetches later pages on
  // scroll. Out-of-stock items within a page are skipped, preserving sheet order.
  var firstIds=items.slice(0,PAGE_SIZE).map(function(x){return x.id;});
  await fetchProducts(firstIds);
  var firstHtml=items.slice(0,PAGE_SIZE).map(function(m){
    var p=PRODUCT_CACHE[m.id];return isShowable(p)?richCard(p,m):'';
  }).join('');
  // Nothing in the first page in stock? fall back to hiding only if the whole
  // section has no items at all (later pages may still have stock, so render the
  // sentinel and let the pager pull them in).
  grid.innerHTML=firstHtml+'<span class="fp-pager-sentinel" data-gid="'+gridId+'"></span>';
  fpSinkOos(grid);
  registerPager(gridId, items, function(m){
    var p=PRODUCT_CACHE[m.id];
    return isShowable(p)?richCard(p,m):'';
  }, function(m){return m.id;});
  PAGERS[gridId].shown=PAGE_SIZE; // first page already attempted
  show('fp-sec-'+sectionKey);
  applyBrandFilter();
  wirePagerLazyLoad();
  if(typeof setupScrollArrows==='function')setupScrollArrows();
}

// v113: product sections added after the BC page HTML was written get their container
// built here (same markup as the page's own sections); applySectionOrder then places it.
function fpEnsureSection(key,title){
  if($('fp-sec-'+key))return;
  var page=document.querySelector('.flyers-page');if(!page)return;
  var d=document.createElement('div');d.className='fp-section fp-hidden';d.id='fp-sec-'+key;
  d.innerHTML='<div class="fp-section-head"><span class="fp-section-title">'+esc(title)+'</span><button class="fp-section-btn" onclick="fpToggleSection(\'fp-'+key+'\',this)">VIEW ALL</button></div>'+
    '<div class="fp-rich-grid" id="fp-'+key+'" data-section="'+key+'"></div>'; // v134: no fp-scroll-wrap here; setupScrollArrows wraps it AND adds the arrows
  page.appendChild(d);
}

// ==================== LAZY LOAD ====================
var lazyObserver=null;
function setupLazyLoad(){
  if(!getSetting('enable_lazy_load_sections',true)||!('IntersectionObserver' in window)){
    // Load everything immediately
    document.querySelectorAll('[data-section]').forEach(function(g){
      renderProductSection(g.dataset.section,g.id);
    });
    return;
  }
  lazyObserver=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        var g=en.target;
        renderProductSection(g.dataset.section,g.id);
        lazyObserver.unobserve(g);
      }
    });
  },{rootMargin:'400px 0px'});
  document.querySelectorAll('[data-section]').forEach(function(g){lazyObserver.observe(g);});
}

// ==================== FLYER TABS ====================
function renderFlyerTabs(){
  var el=$('fp-flyer-tabs');
  var rows=(SECTION_DATA.flyerTabs||[]).filter(fpRowLive); // v194: tiles honour Online Start / Online End
  if(!rows.length){var w=$('fp-flyer-tabs-wrap');if(w)w.style.display='none';return;}
  rows=fpFreshRows('flyerTabs',rows); // freshness (Sequencing=Off)
  el.innerHTML=rows.map(function(r,ti){
    var t=r['Flyer Name']||r['title']||'';
    var im=r['Flyer Image URL']||r['imageUrl']||'';
    var lk=r['Link When Clicked']||r['linkUrl']||'#';
    // Optional: scroll to a brand strip in Brand Deals instead of following the
    // link. Put the brand's Brand ID (same value as the Shop by Brand Deals
    // sheet) in the "Scroll to Section" column. At click time we look for that
    // brand's strip on the page (.fp-brow[data-bk="..."]). If it's present we
    // scroll to it; if the brand isn't featured that day, we fall back to the
    // normal Link When Clicked URL. Nothing is brand-specific in the code.
    var sc=(r['Scroll to Section']||r['Scroll To Section']||r['scrollTo']||'').trim();
    var dataAttr=sc?' data-scroll-bk="'+esc(sc)+'"':'';
    return '<a class="fp-flyer-tab" href="'+esc(lk)+'"'+dataAttr+'>'+(im?'<img src="'+esc(im)+'"'+fpImgAttrs(im,'(max-width:599px) 44vw, (max-width:899px) 32vw, 23vw')+' alt="'+esc(t)+'" loading="'+(ti<4?'eager':'lazy')+'">':'')+'<div class="fp-flyer-tab-title">'+esc(t)+'</div></a>';
  }).join('');
  // Delegated click: if a tab targets a brand and that brand's strip exists on
  // the page, smooth-scroll to it; otherwise let the normal link proceed.
  el.addEventListener('click',function(ev){
    var a=ev.target.closest('.fp-flyer-tab[data-scroll-bk]');
    if(!a)return;
    var bk=a.getAttribute('data-scroll-bk');
    // Resolve the scroll target from the cell value (column E). Try, in order:
    //   1) a brand strip in Brand Deals (.fp-brow[data-bk]) \u2014 e.g. "Bosch","Wiha"
    //   2) a section by its Display Name \u2014 e.g. "June Flyer Deals"
    //   3) a section by its Section ID \u2014 e.g. "monthlyFlyer"
    // If none is on the page, let the tab's normal link run. Case/space-forgiving.
    var key=bk.toLowerCase().replace(/\s+/g,' ').trim();
    var target=document.querySelector('.fp-brow[data-bk="'+key+'"]');
    if(!target && SECTION_NAME_TO_DOM[key]){
      target=document.getElementById(SECTION_NAME_TO_DOM[key]);
    }
    if(!target && SECTION_ID_TO_DOM[bk]){
      target=document.getElementById(SECTION_ID_TO_DOM[bk]);
    }
    if(!target)return; // nothing on page to scroll to -> normal link runs
    ev.preventDefault();
    var strip=target;
    // Offset for the sticky site header so the strip lands just below it.
    // The theme's header is .sticky-header (~110px). Fall back to scanning for
    // the bottom-most top-pinned sticky/fixed bar if that class isn't found.
    var offset=0;
    var hdr=document.querySelector('.sticky-header');
    if(hdr){
      offset=hdr.getBoundingClientRect().bottom;
    }
    if(offset<=0){
      var els=document.querySelectorAll('body *');
      for(var i=0;i<els.length;i++){
        var s=getComputedStyle(els[i]);
        if(s.position==='fixed'||s.position==='sticky'){
          var rect=els[i].getBoundingClientRect();
          if(rect.top<=2 && rect.height>0 && rect.height<200 && rect.width>window.innerWidth*0.5 && rect.bottom>offset){
            offset=rect.bottom;
          }
        }
      }
    }
    var y=window.pageYOffset+strip.getBoundingClientRect().top-offset-8;
    window.scrollTo({top:y<0?0:y,behavior:'smooth'});
  });
  setupFlyerArrows();
  // fpPlatGlide(el,$('fp-flyer-tabs-wrap')); // v114: flyer tiles glide like the battery row  -- v118: auto-scroll switched off (Brijesh)
}
// Horizontal scroll row + arrow controls. Arrows scroll ~80% of a view and
// auto-hide at each end so users see the row is scrollable.
function setupFlyerArrows(){
  var row=$('fp-flyer-tabs');
  var L=$('fp-flyer-arrow-l'), R=$('fp-flyer-arrow-r');
  if(!row||!L||!R)return;
  function update(){
    var max=row.scrollWidth-row.clientWidth-2;
    var scrollable=row.scrollWidth>row.clientWidth+4;
    L.hidden = !scrollable || row.scrollLeft<=2;
    R.hidden = !scrollable || row.scrollLeft>=max;
  }
  function page(dir){ row.scrollBy({left:dir*Math.round(row.clientWidth*0.8),behavior:'smooth'}); }
  L.onclick=function(){page(-1);};
  R.onclick=function(){page(1);};
  row.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  setTimeout(update,60);
  // Re-check once images have loaded (scrollWidth changes as they size in).
  row.querySelectorAll('img').forEach(function(img){
    if(!img.complete)img.addEventListener('load',update,{once:true});
  });
}

// ==================== DEAL OF THE DAY ====================
// Deal of the Day is now a standard product section: it renders through
// renderProductSection (via data-section="dealOfDay") showing ALL products from
// the Deal of the Day tab as tiles, and is positioned via the Section Order tab.
// The old single-product daily-rotation banner has been retired. The legacy
// show_deal_of_the_day setting is still honoured (see renderProductSection).
function renderDealOfDay(){ /* retired \u2014 see renderProductSection */ }

// ==================== COUNTDOWN TIMER ====================
var COUNTDOWN_TIMERS=[];
async function renderCountdown(){
  if(!getSetting('show_countdown_timers',true)){hide('fp-sec-countdown');return;}
  var rows=SECTION_DATA.countdown||[];
  if(!rows.length){hide('fp-sec-countdown');return;}
  rows=fpFreshRows('countdown',rows); // freshness (Sequencing=Off)
  var items=rows.map(function(r){
    var pid=parseIds(r['Product ID']||r['productId']||'')[0];
    if(!pid)return null;
    var end=new Date(r['End Date & Time']||r['endDate']||'');
    if(isNaN(end.getTime()))return null;
    return {id:pid,end:end,color:r['Urgency Color']||'#DB2026',brand:getBrand(r['Brand ID']),st:(r['Stock Status']||'in').toLowerCase()};
  }).filter(Boolean);
  if(!items.length){hide('fp-sec-countdown');return;}
  var grid=$('fp-countdown');
  grid.innerHTML=items.map(function(){return'<div class="fp-skel" style="width:220px;height:280px"></div>';}).join('');
  await fetchProducts(items.map(function(x){return x.id;}));
  // Drop any out-of-stock / unavailable items; hide section if none remain.
  items=items.filter(function(it){return isShowable(PRODUCT_CACHE[it.id]);});
  if(!items.length){hide('fp-sec-countdown');return;}
  COUNTDOWN_TIMERS=[];
  grid.innerHTML=items.map(function(it,i){
    var p=PRODUCT_CACHE[it.id];
    if(!p)return'';
    // v123: the standard product tile (brand tag, SKU, stock, viewers, ribbon,
    // linked name, Add to Cart) with the countdown bar on top, so HURRY UP
    // matches every other section.
    COUNTDOWN_TIMERS.push({end:it.end,el:'cd-t-'+i,color:it.color});
    var timer='<div class="fp-cd-timer" id="cd-t-'+i+'" style="background:'+it.color+'">'+
        '<div class="fp-cd-unit"><div class="fp-cd-num" data-u="d">0</div><div class="fp-cd-lbl">Days</div></div>'+
        '<div class="fp-cd-unit"><div class="fp-cd-num" data-u="h">0</div><div class="fp-cd-lbl">Hrs</div></div>'+
        '<div class="fp-cd-unit"><div class="fp-cd-num" data-u="m">0</div><div class="fp-cd-lbl">Min</div></div>'+
        '<div class="fp-cd-unit"><div class="fp-cd-num" data-u="s">0</div><div class="fp-cd-lbl">Sec</div></div>'+
      '</div>';
    return richCard(p,{brand:it.brand,st:'in',_sectionKey:'countdown',showTag:false}).replace(/^(<div class="fp-rich[^"]*"[^>]*>)/,'$1'+timer); // v168: also match "fp-rich apb-has-row" (promo engine row), else no timer
  }).filter(Boolean).join('');
  grid.classList.remove('fp-countdown-grid');grid.classList.add('fp-rich-grid');
  show('fp-sec-countdown');
  tickCountdowns();
  setInterval(tickCountdowns,1000);
  if(typeof setupScrollArrows==='function')setupScrollArrows();
}
function tickCountdowns(){
  var now=Date.now();
  COUNTDOWN_TIMERS.forEach(function(t){
    var el=$(t.el);if(!el)return;
    var diff=t.end.getTime()-now;
    if(diff<=0){
      el.parentElement.classList.add('fp-cd-expired');
      el.innerHTML='<div style="text-align:center;width:100%;padding:6px;font-size:11px;font-weight:700">DEAL ENDED</div>';
      return;
    }
    var d=Math.floor(diff/86400000),h=Math.floor((diff%86400000)/3600000),m=Math.floor((diff%3600000)/60000),s=Math.floor((diff%60000)/1000);
    var units=el.querySelectorAll('.fp-cd-num');
    if(units.length===4){
      units[0].textContent=d;units[1].textContent=h;units[2].textContent=m;units[3].textContent=s;
    }
  });
}

// ==================== SHOP BY BRAND ====================
function parseShopByBrand(rows){
  var byBrand={};var order=[];
  rows.forEach(function(r){
    var k=(r['Brand ID']||r['brandKey']||r['key']||'').toLowerCase().trim();
    if(!k)return;
    if(!byBrand[k]){
      byBrand[k]={key:k,deals:[],
        // Read per-brand display toggle from the brand's FIRST row. Blank = hide.
        showCount:trueish(r['Show Deal Count']||r['showDealCount']||'')
      };
      order.push(k);
    }
    byBrand[k].deals.push({
      offer:r['Deal Headline']||r['dealOffer']||'',
      exp:(r['Deal Expiry']||r['dealExpiry']||'').trim(), // blank stays blank -> hidden
      urgent:trueish(r['Urgent']||r['urgent']),
      where:r['Where Available']||r['where']||'Online & in-store',
      type:(r['Deal Type']||r['dealType']||'sale').toLowerCase(),
      ids:parseIds(r['Product IDs']||r['productIds']||'')
    });
  });
  return order.map(function(k){
    var b=byBrand[k];var style=getBrand(k);
    return {key:k,name:style?style.name:k,style:style,deals:b.deals,showCount:b.showCount};
  });
}
// Shop by Brand \u2014 per brand, render each DEAL as: a headline box on top, then a
// product strip. The brand's FIRST deal leads its strip with a product-sized
// brand tile (logo, brand image, deal count, expiry); later deals start straight
// from products. Each strip reuses the standard .fp-rich cards + VIEW ALL, and
// lazy-loads 30 at a time on scroll. Fully sheet-driven; empty deals/brands hidden.
var BRAND_STRIP_STATE={}; // gid -> {ids:[...], shown:N, brand, loading}
var BRAND_PAGE=30;
// Products fetched + rendered per brand strip on FIRST paint, so the whole Shop
// by Brand section appears immediately with the rest of the page. The remaining
// products stream in afterwards in the background (see backgroundFillBrandStrips).
var BRAND_FIRST_PAINT=8;

// Inject coupon products into their brand's "Shop All" group in Brand Deals.
// Rules: only if the brand has a "Shop All" group AND the product isn't already
// anywhere in Brand Deals (no duplication). Brand is detected from the product's
// BigCommerce data. Products with no matching brand group are left out (they
// still appear in the Monthly Flyer section).
// v92 (fast): only brands with a "Shop All" group can receive injections, and we
// only need each candidate's BRAND to place it \u2014 so fetch brand-only in big
// parallel batches (cheap GraphQL) with a 24h localStorage cache, instead of
// fetching FULL product data for every coupon product (~4,700, 15/batch,
// sequential) which blocked the page for ~45s. Injected tiles' full data is then
// fetched lazily by the strip pager, only for the ones actually displayed.
async function injectCouponProductsIntoBrandDeals(){
  if(!COUPON_PRODUCT_IDS.length||!BRANDS_DEALS.length)return;
  STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
  if(!STORE_TOKEN)return;

  // "Shop All" group per brand key \u2014 if no brand has one, nothing can be injected.
  var shopAllByKey={};
  BRANDS_DEALS.forEach(function(b){
    for(var j=0;j<b.deals.length;j++){
      var label=((b.deals[j].offer||'')+' '+(b.deals[j].type||'')).toLowerCase();
      if(label.indexOf('shop all')!==-1){shopAllByKey[b.key]=b.deals[j];break;}
    }
  });
  if(!Object.keys(shopAllByKey).length)return;

  // Candidates = coupon products not already anywhere in Brand Deals.
  var existing={};
  BRANDS_DEALS.forEach(function(b){ b.deals.forEach(function(d){ (d.ids||[]).forEach(function(id){ existing[String(id)]=1; }); }); });
  var candidates=COUPON_PRODUCT_IDS.filter(function(id){return !existing[String(id)];});
  if(!candidates.length)return;

  // Resolve each candidate's BRAND only \u2014 24h cache first, then lightweight
  // brand-only GraphQL (50/batch, 8 workers in parallel).
  var brandOf={},need=[];
  candidates.forEach(function(id){
    var c=fpCacheGet('fp_brand_'+id,86400000);
    if(c!==null&&c!==undefined)brandOf[id]=c; else need.push(id);
  });
  if(need.length){
    var batches=[];
    for(var i=0;i<need.length;i+=50)batches.push(need.slice(i,i+50));
    var bi=0;
    async function worker(){
      while(bi<batches.length){
        var chunk=batches[bi++];
        var fields=chunk.map(function(id,i){return 'p'+i+':product(entityId:'+id+'){brand{name path}}';}).join(' ');
        try{
          var r=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{'+fields+'}}'})});
          var d=await r.json();var site=d&&d.data&&d.data.site;
          chunk.forEach(function(id,i){var p=site&&site['p'+i];var br=(p&&p.brand)||null;brandOf[id]=br;fpCacheSet('fp_brand_'+id,br);});
        }catch(e){}
      }
    }
    await Promise.all([worker(),worker(),worker(),worker(),worker(),worker(),worker(),worker()]);
  }

  // Place each candidate into its brand's "Shop All" group (brand matched the same
  // way getBrandFromProduct does).
  candidates.forEach(function(id){
    var brand=brandOf[id];
    if(!brand||!brand.name)return;
    var path=(brand.path||'').replace(/^\/|\/$/g,'').toLowerCase();
    var style=BRAND_STYLES[path.replace(/-/g,'')]||BRAND_STYLES[path]||BRAND_STYLES[brand.name.toLowerCase().replace(/[\s\-]+/g,'')];
    if(!style||!style.key)return;
    var shopAll=shopAllByKey[style.key];
    if(!shopAll)return;
    shopAll.ids.push(id);                     // append (de-dup already guaranteed)
    existing[String(id)]=1;
  });
}

async function renderBrandRows(){
  var host=$('fp-brand-rows');
  if(!host)return;
  if(!BRANDS_DEALS.length){hide('fp-sec-shopByBrand-wrap');return;}

  // Per-section freshness: when shopByBrand is Sequencing=Off, shuffle ONLY the
  // products inside each brand's strips (daily seed). Brand-card ORDER is left as-is.
  // Non-mutating \u2014 a fresh copy is derived from BRANDS_DEALS each call, so it's stable
  // within the day and the strip pager (BRAND_STRIP_STATE below) stays consistent.
  var brands=BRANDS_DEALS;
  if(SECTION_SEQUENCING['shopByBrand']===false){
    var bseed=fpFreshSeed('shopByBrand');
    brands=BRANDS_DEALS.map(function(b){
      var bcopy={};for(var bk in b)bcopy[bk]=b[bk];
      bcopy.deals=b.deals.map(function(d,i){
        var dcopy={};for(var dk in d)dcopy[dk]=d[dk];
        dcopy.ids=fpSeededShuffle(d.ids||[],bseed+fpStrHash(b.key||'')+i);
        return dcopy;
      });
      return bcopy;
    });
  }

  // Fetch only the small first-paint batch per deal up front, so the section
  // appears fast even for brands with hundreds of IDs. The rest stream later.
  var firstPageIds=[];
  brands.forEach(function(b){
    b.deals.forEach(function(d){ firstPageIds=firstPageIds.concat(d.ids.slice(0,BRAND_FIRST_PAINT)); });
  });
  if(firstPageIds.length)await fetchProducts(firstPageIds);

  var rowsHtml='';
  brands.forEach(function(b){
    var bg=b.style?b.style.accentBg:'#1a1a1a';
    var tc=b.style?b.style.accentText:'#fff';

    // Keep deals that have at least one in-stock product in their first batch.
    var liveDeals=b.deals.filter(function(d){
      return d.ids.slice(0,BRAND_FIRST_PAINT).some(function(id){return isShowable(PRODUCT_CACHE[id]);});
    });
    if(!liveDeals.length)return;

    var dc=liveDeals.length;
    var fd=liveDeals[0];
    // Expiry: only when the sheet cell is non-blank. Count: only when Show Deal
    // Count is yes for this brand. Both fully sheet-driven (blank = hide).
    var expRaw=fd&&fd.exp?fd.exp:'';
    var expTxt=expRaw?(fd.urgent?'\u26a0 Ends '+esc(expRaw):esc(expRaw)):'';
    var countHtml=b.showCount?('<div class="fp-btile-count">'+dc+' deal'+(dc>1?'s':'')+'</div>'):'';
    var expHtml=expTxt?('<div class="fp-btile-exp">'+expTxt+'</div>'):'';
    var metaHtml=(countHtml||expHtml)?('<div class="fp-btile-meta">'+countHtml+expHtml+'</div>'):'';

    var logo=b.style&&b.style.logoUrl
      ? '<img class="fp-brow-logo" src="'+esc(b.style.logoUrl)+'"'+fpImgAttrs(b.style.logoUrl,'340px',[400,800])+' alt="'+esc(b.name)+'">'
      : '<span class="fp-brow-logotext" style="color:'+tc+'">'+esc(b.name)+'</span>';
    var img=b.style&&b.style.brandIconUrl
      ? '<div class="fp-btile-imgwrap"><img class="fp-btile-img" src="'+esc(b.style.brandIconUrl)+'"'+fpImgAttrs(b.style.brandIconUrl,'360px',[400,800])+' alt="" loading="lazy"></div>'
      : '';

    // The brand tile (same footprint as a product card) \u2014 first cell of deal 1.
    var brandTile='<div class="fp-btile" style="background:'+bg+';color:'+tc+'">'+
        '<div class="fp-btile-logo">'+logo+'</div>'+
        img+
        metaHtml+
      '</div>';

    var groups=liveDeals.map(function(d,i){
      var gid='fpbrow-'+b.key+'-'+i;
      var visIds=d.ids.filter(function(id){
        var p=PRODUCT_CACHE[id];
        return p===undefined || isShowable(p); // keep un-fetched (later pages) + showable
      });
      // Record state for lazy-loading.
      BRAND_STRIP_STATE[gid]={ids:d.ids,shown:0,brand:b.style,loading:false};

      var label=d.offer||d.type||'Deals';
      var lead=(i===0)?brandTile:''; // only first deal gets the brand tile

      return '<div class="fp-brow-deal">'+
          '<div class="fp-brow-dealhead">'+
            '<span class="fp-brow-deallabel" style="background:'+bg+';color:'+tc+'">'+esc(label)+'</span>'+
            '<button class="fp-section-btn" onclick="fpToggleSection(\''+gid+'\',this)">VIEW ALL</button>'+
          '</div>'+
          '<div class="fp-rich-grid" id="'+gid+'" data-lead="'+(lead?'1':'0')+'">'+lead+
            '<span class="fp-brow-sentinel" data-gid="'+gid+'"></span>'+
          '</div>'+
        '</div>';
    }).join('');

    rowsHtml+='<div class="fp-brow" data-bk="'+esc(b.key)+'">'+groups+'</div>';
  });

  if(!rowsHtml.trim()){hide('fp-sec-shopByBrand-wrap');return;}
  host.innerHTML=rowsHtml;
  show('fp-sec-shopByBrand-wrap');

  // First paint: render the small initial batch for every strip right away
  // (data already fetched above), so the whole section shows with the page.
  Object.keys(BRAND_STRIP_STATE).forEach(function(gid){ loadBrandPage(gid, BRAND_FIRST_PAINT); });
  wireBrandLazyLoad();
  // Then quietly stream the remaining products in the background so the strips
  // fill out without the user having to scroll to each one.
  backgroundFillBrandStrips();
  if(typeof setupScrollArrows==='function')setupScrollArrows();
}

// Background loader: after first paint, walk each collapsed strip page by page
// until all its products are loaded. Throttled so it never floods the BC API or
// blocks interaction. Expanded strips are left to their Load More button.
function backgroundFillBrandStrips(){
  // v119: switched off for speed. Loading every product of every strip in the
  // background meant ~1,100 product cards / 23k page elements on first visit
  // (Top Brand Deals alone ~800). Strips now load the next page only when the
  // shopper scrolls near its end (sentinel, wireBrandLazyLoad) or taps Load More.
  if(!getSetting('background_fill_strips',false))return;
  Object.keys(BRAND_STRIP_STATE).forEach(function(gid){
    (function pump(){
      var st=BRAND_STRIP_STATE[gid];
      if(!st||st.shown>=st.ids.length)return;     // done
      var grid=$(gid);
      if(grid&&grid.getAttribute('data-ex')==='1'){ setTimeout(pump,800); return; } // expanded: wait
      loadBrandPage(gid).then(function(){ setTimeout(pump,150); });
    })();
  });
}

// Append the next page of products (in CSV order) to a strip. `size` overrides
// the default page size (used for the small first-paint batch).
async function loadBrandPage(gid, size){
  var st=BRAND_STRIP_STATE[gid];
  if(!st||st.loading)return;
  var grid=$(gid);if(!grid)return;
  if(st.shown>=st.ids.length)return;
  st.loading=true;

  var next=st.ids.slice(st.shown, st.shown+(size||pageSize()));
  await fetchProducts(next);
  var sentinel=grid.querySelector('.fp-brow-sentinel');
  var html='';
  var rendered=0;
  next.forEach(function(id){
    var p=PRODUCT_CACHE[id];
    if(!isShowable(p))return; // skip OOS / failed, preserve order of the rest
    html+=richCard(p,{brand:st.brand,st:'in',_sectionKey:'shopByBrand',showTag:false});
    rendered++;
  });
  if(sentinel)sentinel.insertAdjacentHTML('beforebegin',html);
  else grid.insertAdjacentHTML('beforeend',html);
  fpSinkOos(grid);
  st.shown+=next.length;            // cursor through the ID list (for paging)
  st.rendered=(st.rendered||0)+rendered; // tiles actually displayed (for label)
  st.loading=false;
  if(typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
  updateBrandLoadMore(gid);
}

// Load More button for brand strips (expanded only); collapsed keeps infinite scroll.
function updateBrandLoadMore(gid){
  var grid=$(gid);if(!grid)return;
  var st=BRAND_STRIP_STATE[gid];if(!st)return;
  var host=grid.closest('.fp-brow-deal')||grid.parentNode;
  var btn=host.querySelector('.fp-loadmore[data-gid="'+gid+'"]');
  var expanded=grid.getAttribute('data-ex')==='1';
  var more=st.shown<st.ids.length;
  if(expanded){
    if(!btn){
      btn=document.createElement('button');
      btn.className='fp-loadmore';
      btn.setAttribute('data-gid',gid);
      var anchor=(grid.parentNode&&grid.parentNode.classList.contains('fp-scroll-wrap'))?grid.parentNode:grid;
      anchor.parentNode.insertBefore(btn,anchor.nextSibling);
    }
    if(more){
      btn.textContent='Load More';
      btn.classList.remove('fp-loadmore-less');
      btn.onclick=function(){ loadBrandPage(gid); };
    }else{
      btn.textContent='Show Less';
      btn.classList.add('fp-loadmore-less');
      btn.onclick=function(){ fpCollapseSection(gid); };
    }
    btn.style.display='';
  }else if(btn){
    btn.style.display='none';
  }
}

// IntersectionObserver: when a strip's end sentinel scrolls into view, load more.
function wireBrandLazyLoad(){
  var sentinels=document.querySelectorAll('.fp-brow-sentinel');
  if(!sentinels.length)return;
  if(!('IntersectionObserver' in window)){
    // Fallback: just load everything.
    Object.keys(BRAND_STRIP_STATE).forEach(function(gid){
      var st=BRAND_STRIP_STATE[gid];
      (function pump(){ if(st.shown<st.ids.length){ loadBrandPage(gid).then(pump); } })();
    });
    return;
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting)return;
      var gid=e.target.getAttribute('data-gid');
      var grid=$(gid);
      // Infinite scroll only while collapsed; expanded uses Load More button.
      if(grid&&grid.getAttribute('data-ex')==='1')return;
      loadBrandPage(gid);
    });
  },{root:null,rootMargin:'300px',threshold:0});
  sentinels.forEach(function(s){io.observe(s);});
}

// ==================== SHARED PAGER (lazy "load 30 more on scroll") ====================
// Generic engine used by the standard product sections. Each registered pager
// knows its full item list and a renderItem(item) -> html callback. Renders one
// page (PAGE_SIZE) at a time, appending before an end sentinel; a single shared
// IntersectionObserver loads the next page when the sentinel scrolls into view.
// Page size for lazy-load / Load More. Smaller on mobile (2 tiles/row) so a
// "page" is roughly the same number of rows as desktop (4 tiles/row).
function pageSize(){ return (window.innerWidth<600)?12:24; }
var PAGE_SIZE=pageSize();
var PAGERS={};        // gridId -> {items, shown, renderItem, fetchIds, loading}
var pagerObserver=null;

function registerPager(gridId, items, renderItem, fetchIds){
  PAGERS[gridId]={items:items, shown:0, renderItem:renderItem, fetchIds:fetchIds||null, loading:false};
}

async function loadPagerPage(gridId){
  var st=PAGERS[gridId];
  if(!st||st.loading)return;
  var grid=$(gridId);if(!grid)return;
  if(st.shown>=st.items.length)return;
  st.loading=true;

  var sz=pageSize();
  var next=st.items.slice(st.shown, st.shown+sz);
  if(st.fetchIds){
    var ids=next.map(st.fetchIds).filter(function(x){return x!=null;});
    if(ids.length)await fetchProducts(ids);
  }
  var sentinel=grid.querySelector('.fp-pager-sentinel');
  var html='';
  var rendered=0;
  next.forEach(function(item){
    var card=st.renderItem(item);
    if(card){html+=card;rendered++;}
  });
  if(sentinel)sentinel.insertAdjacentHTML('beforebegin',html);
  else grid.insertAdjacentHTML('beforeend',html);
  fpSinkOos(grid);
  st.shown+=next.length;
  st.rendered=(st.rendered||0)+rendered;
  st.loading=false;
  if(typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
  updateLoadMore(gridId);
}

// Load More button: shown only while a section is EXPANDED (VIEW ALL). While
// collapsed, the IntersectionObserver handles infinite horizontal scroll instead.
function updateLoadMore(gridId){
  var grid=$(gridId);if(!grid)return;
  var st=PAGERS[gridId];if(!st)return;
  var sec=grid.closest('.fp-section');
  var host=sec||grid.parentNode;
  var btn=host.querySelector('.fp-loadmore[data-gid="'+gridId+'"]');
  var expanded=grid.getAttribute('data-ex')==='1';
  var more=st.shown<st.items.length;
  // While expanded: "Load More" if there's more to load, otherwise "Show Less"
  // (fully collapse the section back to the strip). While collapsed: hide button.
  if(expanded){
    if(!btn){
      btn=document.createElement('button');
      btn.className='fp-loadmore';
      btn.setAttribute('data-gid',gridId);
      var anchor=(grid.parentNode&&grid.parentNode.classList.contains('fp-scroll-wrap'))?grid.parentNode:grid;
      anchor.parentNode.insertBefore(btn,anchor.nextSibling);
    }
    if(more){
      btn.textContent='Load More';
      btn.classList.remove('fp-loadmore-less');
      btn.onclick=function(){ loadPagerPage(gridId); };
    }else{
      btn.textContent='Show Less';
      btn.classList.add('fp-loadmore-less');
      btn.onclick=function(){ fpCollapseSection(gridId); };
    }
    btn.style.display='';
  }else if(btn){
    btn.style.display='none';
  }
}

// Shared "Show Less" action: fully collapse a section back to its horizontal
// strip (same end state as the header VIEW ALL/COLLAPSE toggle) and scroll it to
// the top so the user isn't stranded at the bottom of a long expanded grid.
// We set state directly and locate the section's OWN header button by matching
// the gid in its onclick (querySelector('.fp-section-btn') can match the wrong
// section's button when several share a container), then sync its label.
function fpCollapseSection(gridId){
  var grid=$(gridId);if(!grid)return;
  // Collapse the grid itself.
  grid.setAttribute('data-ex','0');
  // Find THIS section's header toggle button (its onclick references this gid)
  // and reset it to the collapsed label, instead of trusting DOM proximity.
  var headBtn=null;
  var btns=document.querySelectorAll('.fp-section-btn');
  for(var i=0;i<btns.length;i++){
    var oc=btns[i].getAttribute('onclick')||'';
    if(oc.indexOf("'"+gridId+"'")!==-1){ headBtn=btns[i]; break; }
  }
  if(headBtn){ headBtn.textContent='VIEW ALL'; headBtn.classList.remove('expanded'); }
  // Refresh the horizontal scroll arrows now that it's a strip again.
  if(typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
  // Hide/relabel the Load More / Show Less button for this section.
  if(typeof PAGERS!=='undefined'&&PAGERS[gridId]){ updateLoadMore(gridId); }
  else if(typeof BRAND_STRIP_STATE!=='undefined'&&BRAND_STRIP_STATE[gridId]){ updateBrandLoadMore(gridId); }
  // Scroll the section back into view at its top. Check the narrow brand-strip
  // container (.fp-brow-deal) BEFORE the broad .fp-section \u2014 brand strips live
  // inside the single Shop-by-Brand .fp-section wrapper, so closest('.fp-section')
  // would scroll all the way up to the wrapper instead of this specific strip.
  var sec=grid.closest('.fp-brow-deal')||grid.closest('.fp-section');
  if(sec)sec.scrollIntoView({behavior:'smooth',block:'start'});
}

function wirePagerLazyLoad(){
  var sentinels=document.querySelectorAll('.fp-pager-sentinel');
  if(!sentinels.length)return;
  if(!('IntersectionObserver' in window)){
    Object.keys(PAGERS).forEach(function(gid){
      var st=PAGERS[gid];
      (function pump(){ if(st.shown<st.items.length){ loadPagerPage(gid).then(pump); } })();
    });
    return;
  }
  if(!pagerObserver){
    pagerObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(!e.isIntersecting)return;
        var gid=e.target.getAttribute('data-gid');
        var grid=$(gid);
        // Infinite scroll only while collapsed. When expanded (VIEW ALL), the
        // Load More button drives paging instead, so the observer stays quiet.
        if(grid&&grid.getAttribute('data-ex')==='1')return;
        loadPagerPage(gid);
      });
    },{root:null,rootMargin:'400px',threshold:0});
  }
  sentinels.forEach(function(s){pagerObserver.observe(s);});
}
// Kept as a no-op shim: renderHero() still calls fpOpenBrandPanel for the
// featured banner click. With the accordion layout gone, just scroll to the
// Shop by Brand section instead.
window.fpOpenBrandPanel=function(key){
  var sec=$('fp-sec-shopByBrand-wrap');
  if(sec)sec.scrollIntoView({behavior:'smooth',block:'start'});
};

// ==================== HERO (featured urgent brand deal) ====================
function renderHero(){
  var wrap=$('fp-hero-wrap');
  var urgent=null;
  for(var i=0;i<BRANDS_DEALS.length&&!urgent;i++){
    var b=BRANDS_DEALS[i];
    for(var j=0;j<b.deals.length;j++){
      if(b.deals[j].urgent){urgent={brand:b,deal:b.deals[j]};break;}
    }
  }
  // No fallback: if no deal is marked Urgent, hide the banner entirely.
  if(!urgent){ if(wrap)wrap.innerHTML=''; return; }
  if(!wrap)return;
  var b=urgent.brand,d=urgent.deal;
  var bg=b.style?b.style.accentBg:'#1a1a1a';
  var tc=b.style?b.style.accentText:'#fff';
  var logo=b.style&&b.style.logoUrl?'<img src="'+esc(b.style.logoUrl)+'"'+fpImgAttrs(b.style.logoUrl,'140px',[300,600])+' alt="'+esc(b.name)+'" style="height:36px;max-width:140px;object-fit:contain;margin-right:16px">':'';
  wrap.innerHTML='<a class="fp-featured" style="background:'+bg+';border-color:'+bg+'" onclick="fpOpenBrandPanel(\''+b.key+'\');return false;" href="#">'+
    '<div style="display:flex;align-items:center;flex:1;min-width:0">'+logo+
      '<div style="min-width:0">'+
        '<span class="fp-feat-badge" style="background:rgba(0,0,0,0.25);color:'+tc+'">'+((d.urgent&&d.exp)?'\u26a0 Ends '+esc(d.exp)+' \u2014 Hurry':'Active Deal')+'</span>'+
        '<div class="fp-feat-title" style="color:'+tc+'">'+esc(d.offer)+'</div>'+
        '<div class="fp-feat-sub" style="color:'+tc+';opacity:0.8">'+esc(d.where)+'</div>'+
      '</div>'+
    '</div>'+
    '<span class="fp-feat-arr" style="color:'+tc+'">\u2192</span>'+
  '</a>';
}

// ==================== BRAND CHIPS (REMOVED) ====================
// The top brand-filter chip row has been removed \u2014 brand browsing now lives
// only in the "Shop by Brand" section. renderChips() is still called from init
// but now just strips the chip bar from the page if the markup is still present
// in the HTML widget. fpFilter() and applyBrandFilter() are kept as no-ops so
// any leftover references (e.g. renderProductSection, a stray "All" chip) stay
// harmless and never hide product cards.
function renderChips(){
  var wrap=document.querySelector('.fp-chips-wrap');
  if(wrap&&wrap.parentNode)wrap.parentNode.removeChild(wrap);
}
window.fpFilter=function(){ /* brand chip filtering removed */ };
function applyBrandFilter(){ /* brand chip filtering removed */ }

// ==================== BUNDLES ====================
async function renderBundles(){
  var rows=SECTION_DATA.bundles||[];
  if(!rows.length){hide('fp-sec-bundles');return;}
  rows=fpFreshRows('bundles',rows); // freshness (Sequencing=Off)
  var bundles=rows.map(function(r){
    return {
      id:(r['Bundle ID']||r['bundleId']||'').trim()||'b'+Math.random().toString(36).substr(2,5),
      title:r['Bundle Title']||r['title']||'Bundle',
      tag:r['Tag']||r['tag']||'BUNDLE',
      tbg:r['Tag Background']||r['tagBg']||'#0f0f0f',
      ttc:r['Tag Text Color']||r['tagText']||'#fff',
      sub:r['Subtitle']||r['subtitle']||'',
      price:parseFloat(r['Bundle Price']||r['bundlePrice']||r['price']||0),
      ids:parseIds(r['Product IDs in Bundle']||r['productIds']||'')
    };
  }).filter(function(b){return b.ids.length;});
  if(!bundles.length){hide('fp-sec-bundles');return;}
  var allIds=[];bundles.forEach(function(b){b.ids.forEach(function(id){allIds.push(id);});});
  await fetchProducts(allIds);
  var html=bundles.map(function(bundle){
    var prods=bundle.ids.map(function(id){return PRODUCT_CACHE[id];}).filter(Boolean);
    if(!prods.length)return'';
    // Hide the whole bundle if ANY component is out of stock / unavailable.
    var allShowable=bundle.ids.every(function(id){return isShowable(PRODUCT_CACHE[id]);});
    if(!allShowable)return'';
    var was=prods.reduce(function(a,p){return a+(p.prices&&p.prices.price?p.prices.price.value:0);},0);
    var save=was>bundle.price?(was-bundle.price).toFixed(0):'?';
    var ph=prods.map(function(p,pi){
      var pr=p.prices&&p.prices.price?p.prices.price.value:null;
      var img=p.defaultImage?p.defaultImage.url:'';
      return (pi>0?'<span style="font-size:18px;color:#ccc;align-self:center">+</span>':'')+
        '<div class="fp-bundle-prod">'+(img?'<div class="fp-bundle-prod-img"><img src="'+img+'" loading="lazy"></div>':'<div class="fp-bundle-prod-img">\ud83d\udd27</div>')+
        '<div class="fp-bundle-prod-name">'+esc((p.name||'').substring(0,28))+'</div>'+
        (pr?'<div class="fp-bundle-prod-price">$'+pr.toFixed(2)+'</div>':'')+'</div>';
    }).join('');
    return '<div class="fp-bundle"><div class="fp-bundle-head" onclick="fpToggleBundle(\''+bundle.id+'\')"><div><span class="fp-bundle-tag" style="background:'+bundle.tbg+';color:'+bundle.ttc+'">'+esc(bundle.tag)+'</span><div class="fp-bundle-title">'+esc(bundle.title)+'</div><div class="fp-bundle-sub">'+esc(bundle.sub)+'</div></div><div style="text-align:right"><div class="fp-bundle-save">Save $'+save+'</div><div class="fp-bundle-save-lbl">vs buying separate</div></div></div><div class="fp-bundle-body" id="fpbd-'+bundle.id+'"><div class="fp-bundle-prods">'+ph+'</div><div class="fp-bundle-foot"><div>'+(was>0?'<div class="fp-bundle-was">Was $'+was.toFixed(2)+'</div>':'')+'<div class="fp-bundle-price">$'+bundle.price.toFixed(2)+'</div></div><button class="fp-bundle-add" id="fpba-'+bundle.id+'" onclick="fpAddBundle(\''+bundle.id+'\',['+bundle.ids.join(',')+'])">Add Bundle</button></div></div></div>';
  }).join('');
  if(!html.trim()){hide('fp-sec-bundles');return;}
  $('fp-bundles').innerHTML=html;
  show('fp-sec-bundles');
}
window.fpToggleBundle=function(id){var e=$('fpbd-'+id);if(e)e.classList.toggle('open');};
window.fpAddBundle=async function(bid,ids){
  var btn=$('fpba-'+bid);if(btn){btn.disabled=true;btn.textContent='Adding...';}
  var anyFailed=false;
  for(var i=0;i<ids.length;i++){var ok=await addToCartSilent(ids[i]);if(!ok)anyFailed=true;}
  if(anyFailed){
    if(btn){btn.textContent='Add Bundle';btn.disabled=false;}
    toast('Couldn\u2019t add the full bundle \u2014 please try again');
    return;
  }
  ids.forEach(function(id){
    var p=PRODUCT_CACHE[id];if(!p)return;
    if(!CART[id])CART[id]={name:p.name,price:p.prices&&p.prices.price?p.prices.price.value:0,qty:0};
    CART[id].qty++;
    CART_QTY[id]=(CART_QTY[id]||0)+1;
    refreshCartButtons(id);
  });
  if(btn){btn.textContent='Added!';btn.classList.add('added');btn.disabled=false;}
  await loadServerCart();
  updateCartBar();toast('Bundle added!');
};

// ==================== COUPONS ====================
function renderCoupons(){
  var rows=SECTION_DATA.coupons||[];
  if(!rows.length){hide('fp-sec-coupons');return;}
  rows=fpFreshRows('coupons',rows); // freshness (Sequencing=Off)
  $('fp-coupons').innerHTML=rows.map(function(c,i){
    var brand=c['Brand Name']||c['brand']||'';
    var bg=c['Brand Background']||c['brandBg']||'#0f0f0f';
    var tc=c['Brand Text Color']||c['brandText']||'#fff';
    var save=c['Savings Text']||c['save']||c['saveText']||'';
    var desc=c['Description']||c['desc']||'';
    var code=c['Coupon Code']||c['code']||'';
    var exp=c['Expiry Date']||c['expiry']||c['expires']||'';
    if(!brand||!code)return'';
    return '<div class="fp-coupon"><div class="fp-coupon-top"><span class="fp-coupon-brand" style="background:'+bg+';color:'+tc+'">'+esc(brand)+'</span><span class="fp-coupon-save">'+esc(save)+'</span></div><div class="fp-coupon-desc">'+esc(desc)+'</div><div class="fp-coupon-code-row"><span class="fp-coupon-code">'+esc(code)+'</span><button class="fp-coupon-copy-btn" id="fpc-'+i+'" onclick="fpCopyCoupon(\''+esc(code)+'\','+i+')">Copy</button></div><div class="fp-coupon-expiry">'+esc(exp)+'</div></div>';
  }).filter(Boolean).join('');
  show('fp-sec-coupons');
}
window.fpCopyCoupon=function(code,i){
  if(navigator.clipboard)navigator.clipboard.writeText(code);
  var b=$('fpc-'+i);if(b){b.textContent='Copied!';b.classList.add('copied');setTimeout(function(){b.textContent='Copy';b.classList.remove('copied');},2000);}
  toast('"'+code+'" copied!');
};

// ==================== STAFF PICKS ====================
async function renderStaff(){
  if(!getSetting('show_staff_picks',true)){hide('fp-sec-staff');return;}
  var rows=SECTION_DATA.staffPicks||[];
  if(!rows.length){hide('fp-sec-staff');return;}
  rows=fpFreshRows('staffPicks',rows); // freshness (Sequencing=Off)
  var staff=rows.map(function(r){
    return {
      name:r['Staff Name']||'',
      title:r['Staff Title']||'',
      photo:r['Photo URL']||'',
      quote:r['Quote']||'',
      ids:parseIds(r['Product IDs']||'')
    };
  }).filter(function(s){return s.name;});
  if(!staff.length){hide('fp-sec-staff');return;}
  var allIds=[];staff.forEach(function(s){s.ids.forEach(function(id){allIds.push(id);});});
  await fetchProducts(allIds);
  // Build only staff cards that still have at least one in-stock product.
  var cardsHtml=staff.map(function(s){
    var prods=s.ids.map(function(id){return{id:id,p:PRODUCT_CACHE[id]};}).filter(function(x){return isShowable(x.p);});
    if(!prods.length)return'';
    return '<div class="fp-staff-card">'+
      '<div class="fp-staff-head">'+
        '<div class="fp-staff-photo">'+(s.photo?'<img src="'+esc(s.photo)+'" alt="'+esc(s.name)+'" loading="lazy">':'\ud83d\udc77')+'</div>'+
        '<div><div class="fp-staff-name">'+esc(s.name)+'</div><div class="fp-staff-title">'+esc(s.title)+'</div></div>'+
      '</div>'+
      '<div class="fp-staff-quote">'+esc(s.quote)+'</div>'+
      '<div class="fp-staff-prods">'+prods.map(function(x){
        var img=x.p.defaultImage?x.p.defaultImage.url:'';
        return '<div class="fp-staff-prod" onclick="fpQuickView('+x.id+')">'+(img?'<div class="fp-staff-prod-img"><img src="'+img+'" loading="lazy"></div>':'<div class="fp-staff-prod-img">\ud83d\udd27</div>')+'<div class="fp-staff-prod-name">'+esc((x.p.name||'').substring(0,30))+'</div></div>';
      }).join('')+'</div>'+
    '</div>';
  }).join('');
  if(!cardsHtml.trim()){hide('fp-sec-staff');return;}
  $('fp-staff').innerHTML=cardsHtml;
  show('fp-sec-staff');
}

// ==================== VIDEOS ====================
function ytId(url){var m=url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&\s]+)/);return m?m[1]:null;}
function vimeoId(url){var m=url.match(/vimeo\.com\/(\d+)/);return m?m[1]:null;}
function renderVideos(){
  if(!getSetting('show_video_section',true)){hide('fp-sec-videos');return;}
  var rows=SECTION_DATA.videoSection||[];
  if(!rows.length){hide('fp-sec-videos');return;}
  rows=fpFreshRows('videoSection',rows); // freshness (Sequencing=Off)
  $('fp-videos').innerHTML=rows.map(function(r){
    var title=r['Title']||'';
    var url=r['Video URL']||'';
    var thumb=r['Thumbnail URL']||'';
    var type=(r['Video Type']||'').toLowerCase();
    if(!url||!title)return'';
    if(!thumb){
      if(type==='youtube'||url.indexOf('youtube')!==-1||url.indexOf('youtu.be')!==-1){
        var id=ytId(url);if(id)thumb='https://img.youtube.com/vi/'+id+'/hqdefault.jpg';
      }
    }
    return '<a class="fp-video-card" href="'+esc(url)+'" target="_blank" rel="noopener"><div class="fp-video-thumb">'+(thumb?'<img src="'+esc(thumb)+'" alt="'+esc(title)+'" loading="lazy">':'')+'<div class="fp-video-play">\u25b6</div></div><div class="fp-video-title">'+esc(title)+'</div></a>';
  }).filter(Boolean).join('');
  if($('fp-videos').innerHTML.trim())show('fp-sec-videos');else hide('fp-sec-videos');
}

// ==================== BATTERY PLATFORMS + SHOP BY TRADE (v113) ====================
// Two tile rows that each drive ONE product strip (brand-strip engine: lazy load,
// VIEW ALL, Load More, scroll arrows).
//  - BATTERY PLATFORMS (Section ID batteryPlatforms, internal key shopByTrade, tab
//    BATTERY PLATFORMS): battery-shaped tiles in the platform colour (Background /
//    Text Color) with a cut-out battery photo (Battery Image URL). Tiles sort by
//    number of deals (most first) and never put two similar colours side by side.
//    The row glides slowly on its own until a shopper hovers / touches / picks one.
//  - SHOP BY TRADE (Section ID tradeDeals, tab SHOP BY TRADE): light rounded cards
//    "Top tools for <Trade>" with 3 cut-out tool photos (Hero Product IDs).
var PLAT_ROWS=[], PLAT_GID='fp-plat-strip';
var TRADE_ROWS=[], TRADE_GID='fp-trade-strip';

// ---- cut-out photos: remove the white studio background so the product sits on
// the tile. Runs in the browser on BC CDN images (CORS allowed). Hash flags on a
// Battery Image URL: #shadow also removes a grey floor shadow, #trimleft=0.11 crops
// 11% off the left (e.g. a badge printed next to the product).
var FP_CUT_CACHE={};
// v120: an image already cut out and uploaded to Image Manager needs no work
function fpReadyCut(url){return /\/product_images\/uploaded_images\//.test(url||'');}
function fpCutout(url){
  if(!url)return Promise.resolve('');
  if(FP_CUT_CACHE[url])return FP_CUT_CACHE[url];
  var parts=url.split('#'), src=parts[0], flags=parts[1]||'';
  var shadow=/shadow/.test(flags), trim=parseFloat((flags.match(/trimleft=([\d.]+)/)||[])[1]||0);
  // v119: (1) finished cut-outs are kept in the browser (localStorage, 7 days) so
  // repeat visits skip the work; (2) new ones are made one at a time in idle
  // moments (requestIdleCallback) instead of all at once while the page loads.
  var key='fp_cut_'+fpStrHash(url);
  try{var hit=JSON.parse(localStorage.getItem(key)||'null');if(hit&&Date.now()-hit.t<7*864e5)return(FP_CUT_CACHE[url]=Promise.resolve(hit.d));}catch(e){}
  FP_CUT_CACHE[url]=new Promise(function(res){
    var im=new Image();im.crossOrigin='anonymous';
    im.onload=function(){fpIdle(function(){
      var out;try{out=fpCutCanvas(im,shadow,trim);}catch(e){out=src;}
      if(out.indexOf('data:')===0){try{localStorage.setItem(key,JSON.stringify({t:Date.now(),d:out}));}catch(e){}}
      res(out);
    });};
    im.onerror=function(){res(src);};
    im.src=src;
  });
  return FP_CUT_CACHE[url];
}
// one cut-out job per idle slot, in order
var FP_IDLE_Q=[], FP_IDLE_ON=false;
function fpIdle(fn){
  FP_IDLE_Q.push(fn);if(FP_IDLE_ON)return;FP_IDLE_ON=true;
  var ric=window.requestIdleCallback||function(cb){return setTimeout(cb,30);};
  (function next(){
    if(!FP_IDLE_Q.length){FP_IDLE_ON=false;return;}
    ric(function(){var f=FP_IDLE_Q.shift();try{f();}catch(e){}next();},{timeout:1500});
  })();
}
function fpCutCanvas(im,shadow,trim){
  var sc=Math.min(1,240/Math.max(im.naturalWidth,im.naturalHeight)); // v119: 240px is plenty for 80px tiles on 2x screens
  var w=Math.max(1,Math.round(im.naturalWidth*sc)), h=Math.max(1,Math.round(im.naturalHeight*sc));
  var c=document.createElement('canvas');c.width=w;c.height=h;
  var x=c.getContext('2d');x.drawImage(im,0,0,w,h);
  var d=x.getImageData(0,0,w,h), p=d.data, n=w*h, i, j;
  function mn(i){return Math.min(p[i*4],p[i*4+1],p[i*4+2]);}
  function sat(i){return Math.max(p[i*4],p[i*4+1],p[i*4+2])-mn(i);}
  function bg(i){return p[i*4+3]<10||(shadow?(mn(i)>150&&sat(i)<22):mn(i)>232);}
  // 1) flood-fill the background in from the edges
  var seen=new Uint8Array(n), st=[];
  for(i=0;i<w;i++)st.push(i,(h-1)*w+i);
  for(j=0;j<h;j++)st.push(j*w,j*w+w-1);
  while(st.length){
    i=st.pop();if(seen[i]||!bg(i))continue;seen[i]=1;p[i*4+3]=0;
    var X=i%w,Y=(i/w)|0;
    if(X>0)st.push(i-1);if(X<w-1)st.push(i+1);if(Y>0)st.push(i-w);if(Y<h-1)st.push(i+w);
  }
  // 2) white pockets the fill can't reach (between plier handles, inside a saw frame)
  var lab=new Uint8Array(n), minA=Math.max(25,n*0.0015);
  function wh(i){return p[i*4+3]>0&&mn(i)>228&&sat(i)<18;}
  for(var s=0;s<n;s++){
    if(lab[s]||!wh(s))continue;
    var q=[s],reg=[];lab[s]=1;
    while(q.length){
      i=q.pop();reg.push(i);var X2=i%w,Y2=(i/w)|0;
      var nb=[X2>0?i-1:-1,X2<w-1?i+1:-1,Y2>0?i-w:-1,Y2<h-1?i+w:-1];
      for(var k=0;k<4;k++){j=nb[k];if(j>=0&&!lab[j]&&wh(j)){lab[j]=1;q.push(j);}}
    }
    if(reg.length>=minA)for(k=0;k<reg.length;k++)p[reg[k]*4+3]=0;
  }
  // 3) soften the light fringe left around the product
  for(i=0;i<n;i++){
    if(p[i*4+3]===0)continue;var X3=i%w,Y3=(i/w)|0;
    if((X3>0&&p[(i-1)*4+3]===0)||(X3<w-1&&p[(i+1)*4+3]===0)||(Y3>0&&p[(i-w)*4+3]===0)||(Y3<h-1&&p[(i+w)*4+3]===0)){if(mn(i)>200)p[i*4+3]=120;}
  }
  x.putImageData(d,0,0);
  // 4) trim to the product (and the optional left crop)
  var a=w,b=h,e=0,f=0;
  for(i=0;i<n;i++)if(p[i*4+3]>0){var X4=i%w,Y4=(i/w)|0;if(X4<a)a=X4;if(Y4<b)b=Y4;if(X4>e)e=X4;if(Y4>f)f=Y4;}
  if(e<a)return c.toDataURL('image/png');
  a+=Math.round((e-a)*trim);
  var o=document.createElement('canvas');o.width=e-a+1;o.height=f-b+1;
  o.getContext('2d').drawImage(c,a,b,o.width,o.height,0,0,o.width,o.height);
  return o.toDataURL('image/png');
}

// ---- shared: point one strip at a new ID list
async function fpStripShow(gid,ids){
  var grid=$(gid);if(!grid)return;
  delete BRAND_STRIP_STATE[gid];
  var wrap=grid.closest('.fp-scroll-wrap');
  var host=(wrap||grid).parentNode;
  if(host){var lm=host.querySelector('.fp-loadmore[data-gid="'+gid+'"]');if(lm)lm.parentNode.removeChild(lm);}
  grid.removeAttribute('data-ex');
  grid.innerHTML='<span class="fp-brow-sentinel" data-gid="'+gid+'"></span>';
  grid.scrollLeft=0;
  BRAND_STRIP_STATE[gid]={ids:ids,shown:0,brand:null,loading:false};
  await loadBrandPage(gid,BRAND_FIRST_PAINT);
  wireBrandLazyLoad();
  backgroundFillBrandStrips();
  if(typeof setupScrollArrows==='function')setupScrollArrows();
  if(typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
}
function fpTabsOn(bar,i){
  [].forEach.call(bar.querySelectorAll('.fp-plat-tab'),function(t){
    var on=+t.getAttribute('data-i')===i;
    t.classList.toggle('fp-plat-on',on);t.setAttribute('aria-selected',on?'true':'false');
  });
}
// tiles never put two similar colours next to each other (keeps the given order otherwise)
function fpHexRgb(h){h=String(h||'').trim().replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');var v=parseInt(h,16);return isNaN(v)?[0,0,0]:[v>>16&255,v>>8&255,v&255];}
function fpColourGap(rows){
  var left=rows.slice(),out=[];if(!left.length)return out;out.push(left.shift());
  while(left.length){
    var pv=fpHexRgb(out[out.length-1].bg),k=0;
    for(var j=0;j<left.length;j++){var c=fpHexRgb(left[j].bg);if(Math.sqrt(Math.pow(c[0]-pv[0],2)+Math.pow(c[1]-pv[1],2)+Math.pow(c[2]-pv[2],2))>120){k=j;break;}}
    out.push(left.splice(k,1)[0]);
  }
  return out;
}
// the battery row glides slowly back and forth until the shopper interacts.
// v114: the tiles sit in an inner track that is moved with a GPU transform
// animation (was: scrollLeft set every frame, which stuttered on phones).
// Hover / touch hands the spot back to normal scrolling; it resumes 1.5s
// after the shopper lets go, and stops for good once a tile is picked.
// Also used for the flyer tiles at the top (host = the wrap holding their arrows,
// so hovering an arrow pauses too). The track keeps the row's own width, so tiles
// sized in % of the row stay the same size inside it.
function fpPlatGlide(bar,host){
  if(!bar||bar._glide)return;bar._glide=1;
  if(!bar.animate||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  host=host||bar;
  var track=document.createElement('div');track.className='pt-track';
  var cs=getComputedStyle(bar);track.style.gap=cs.columnGap||cs.gap;
  while(bar.firstChild)track.appendChild(bar.firstChild);
  bar.appendChild(track);
  // v117: the theme sets scroll-behavior:smooth on these rows, which turned every
  // pause/restart below into a visible slide. Arrow buttons ask for smooth explicitly.
  bar.style.scrollBehavior='auto';
  function fit(){var c=getComputedStyle(bar);track.style.width=Math.max(0,bar.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight))+'px';}
  fit();
  var SPEED=0.035, anim=null, stopped=false, timer=0, dist=0, orig=null, tries=0;
  // v114b: the row can still be hidden / unsized when this runs (the flyer tiles
  // render before the page is laid out), so wait until it actually overflows.
  (function arm(){
    fit();
    if(bar.scrollWidth-bar.clientWidth<5){ if(++tries<40)setTimeout(arm,500); return; }
    // Endless one-way loop: a second (hidden-from-screen-readers) copy of the tiles
    // follows the first, and the track slides exactly one set width, then repeats.
    orig=[].slice.call(track.children);
    orig.forEach(function(n){var c=n.cloneNode(true);c.setAttribute('aria-hidden','true');c.setAttribute('tabindex','-1');c.classList.add('fp-glide-copy');track.appendChild(c);});
    measure();
    requestAnimationFrame(start);
  })();
  function measure(){if(!orig)return;var a=orig[0],b=track.children[orig.length];dist=(a&&b)?b.offsetLeft-a.offsetLeft:0;}
  function curX(){var m=getComputedStyle(track).transform;if(!m||m==='none')return 0;try{return new DOMMatrixReadOnly(m).m41;}catch(e){return 0;}}
  function hold(){
    clearTimeout(timer);if(!anim)return;
    var x=curX();anim.cancel();anim=null;track.style.transform='';bar.scrollLeft=-x;
  }
  function start(){
    if(stopped||anim||document.hidden||dist<5)return;
    var cur=bar.scrollLeft%dist;
    bar.scrollLeft=0;
    anim=track.animate([{transform:'translateX(0px)'},{transform:'translateX('+(-dist)+'px)'}],{duration:dist/SPEED,easing:'linear',iterations:Infinity});
    anim.currentTime=cur/SPEED;
  }
  function later(){clearTimeout(timer);timer=setTimeout(start,1500);}
  var over=false;
  function enter(){over=true;hold();}
  function leave(){over=false;later();}
  host.addEventListener('mouseenter',enter,{passive:true});
  host.addEventListener('touchstart',enter,{passive:true});
  host.addEventListener('mouseleave',leave,{passive:true});
  host.addEventListener('touchend',leave,{passive:true});
  // v117: a swipe keeps coasting after the finger lifts - restart only once the row has been still for 1.5s
  bar.addEventListener('scroll',function(){if(!anim&&!over&&!stopped)later();},{passive:true});
  bar.addEventListener('click',function(e){if(e.target.closest('.fp-plat-tab')){stopped=true;hold();}});
  // v117: phones fire 'resize' whenever the address bar shows/hides while scrolling the
  // page; only re-measure when the width really changes (that was pausing the row).
  var lastW=window.innerWidth;
  window.addEventListener('resize',function(){if(window.innerWidth===lastW)return;lastW=window.innerWidth;var on=!!anim;hold();fit();measure();if(on)later();});
  document.addEventListener('visibilitychange',function(){if(document.hidden)hold();else later();});
}

// ---- BATTERY PLATFORMS
async function fpPlatShow(i){
  var p=PLAT_ROWS[i];if(!p)return;
  var host=$('fp-trades');if(!host)return;
  var bar=host.querySelector('.fp-plat-tabs');
  fpTabsOn(bar,i);
  await fpStripShow(PLAT_GID,p.ids);
}
window.fpPlatShow=fpPlatShow;
async function renderTrades(){
  if(!getSetting('show_battery_platforms',true)){hide('fp-sec-trades');return;}
  var rows=SECTION_DATA.shopByTrade||[];
  if(!rows.length){hide('fp-sec-trades');return;}
  rows=fpFreshRows('shopByTrade',rows); // freshness (Sequencing=Off)
  var host=$('fp-trades');
  if(!host)return;
  var seqOff=SECTION_SEQUENCING['shopByTrade']===false;
  var seed=seqOff?fpFreshSeed('shopByTrade'):0;
  PLAT_ROWS=rows.map(function(r,i){
    var name=(r['Trade Name']||'').trim();
    var ids=parseIds(r['Product IDs']||'');
    if(!name||!ids.length)return null;
    if(seqOff)ids=fpSeededShuffle(ids,seed+fpStrHash(name)+i);
    return {name:name,img:(r['Battery Image URL']||'').trim(),bg:r['Background Color']||'#1a1a1a',tc:r['Text Color']||'#fff',ids:ids};
  }).filter(Boolean);
  if(!PLAT_ROWS.length){hide('fp-sec-trades');return;}
  // Drop platforms whose first batch has nothing showable.
  var firstIds=[];
  PLAT_ROWS.forEach(function(p){firstIds=firstIds.concat(p.ids.slice(0,BRAND_FIRST_PAINT));});
  if(firstIds.length)await fetchProducts(firstIds);
  PLAT_ROWS=PLAT_ROWS.filter(function(p){return p.ids.slice(0,BRAND_FIRST_PAINT).some(function(id){return isShowable(PRODUCT_CACHE[id]);});});
  if(!PLAT_ROWS.length){hide('fp-sec-trades');return;}
  // Most deals first, then keep matching colours apart.
  PLAT_ROWS.sort(function(a,b){return b.ids.length-a.ids.length;});
  PLAT_ROWS=fpColourGap(PLAT_ROWS);
  host.className='fp-plat';
  host.innerHTML=
    '<div class="fp-plat-tabs" role="tablist">'+PLAT_ROWS.map(function(p,i){
      return '<button type="button" role="tab" class="fp-plat-tab" data-i="'+i+'" style="--pc:'+esc(p.bg)+';--pt:'+esc(p.tc)+'" onclick="fpPlatShow('+i+')">'+
        '<span class="pt-name">'+esc(p.name)+'</span>'+(p.img?'<span class="pt-img"><img alt=""></span>':'')+'</button>';
    }).join('')+'</div>'+
    '<div class="pt-vab"><button class="fp-section-btn" onclick="fpToggleSection(\''+PLAT_GID+'\',this)">VIEW ALL</button></div>'+
    '<div class="fp-rich-grid" id="'+PLAT_GID+'" data-lead="0"><span class="fp-brow-sentinel" data-gid="'+PLAT_GID+'"></span></div>';
  var bar=host.querySelector('.fp-plat-tabs');
  PLAT_ROWS.forEach(function(p,i){
    if(!p.img)return;
    // querySelectorAll: the glide loop's copy of each tile needs the photo too
    var set=function(u){if(u)[].forEach.call(bar.querySelectorAll('.fp-plat-tab[data-i="'+i+'"] img'),function(im){im.src=u;});};
    // v120: ready-made cut-outs in Image Manager are used as-is; only other photos get cut in the browser
    if(fpReadyCut(p.img))set(p.img);else fpCutout(p.img).then(set);
  });
  show('fp-sec-trades');
  await fpPlatShow(0);
  // fpPlatGlide(bar);  -- v118: auto-scroll switched off (Brijesh)
}

// ---- SHOP BY TRADE
function fpEnsureTradeSection(){
  if($('fp-sec-tradeDeals'))return;
  var page=document.querySelector('.flyers-page');if(!page)return;
  var d=document.createElement('div');d.className='fp-section fp-hidden';d.id='fp-sec-tradeDeals';
  d.innerHTML='<div class="fp-section-head"><span class="fp-section-title">SHOP BY TRADE</span></div><div id="fp-tradeDeals"></div>';
  page.appendChild(d);
}
async function fpTradeShow(i){
  var t=TRADE_ROWS[i];if(!t)return;
  var host=$('fp-tradeDeals');if(!host)return;
  fpTabsOn(host.querySelector('.fp-plat-tabs'),i);
  await fpStripShow(TRADE_GID,t.ids);
}
window.fpTradeShow=fpTradeShow;
async function renderTradeDeals(){
  if(!getSetting('show_trade_deals',true)){hide('fp-sec-tradeDeals');return;}
  var rows=SECTION_DATA.tradeDeals||[];
  var host=$('fp-tradeDeals');
  if(!rows.length||!host){hide('fp-sec-tradeDeals');return;}
  rows=fpFreshRows('tradeDeals',rows);
  var seqOff=SECTION_SEQUENCING['tradeDeals']===false;
  var seed=seqOff?fpFreshSeed('tradeDeals'):0;
  TRADE_ROWS=rows.map(function(r,i){
    var name=(r['Trade Name']||'').trim();
    var ids=parseIds(r['Product IDs']||'');
    if(!name||!ids.length)return null;
    if(seqOff)ids=fpSeededShuffle(ids,seed+fpStrHash(name)+i);
    var hero=parseIds(r['Hero Product IDs']||'');
    // v120: 'Tile Image URLs' = the 3 ready-made cut-outs (Image Manager), comma separated
    var tiles=(r['Tile Image URLs']||'').split(/\s*,\s*/).filter(Boolean).slice(0,3);
    return {name:name,ids:ids,hero:hero.length?hero.slice(0,3):ids.slice(0,3),tiles:tiles};
  }).filter(Boolean);
  if(!TRADE_ROWS.length){hide('fp-sec-tradeDeals');return;}
  var need=[];
  TRADE_ROWS.forEach(function(t){need=need.concat(t.ids.slice(0,BRAND_FIRST_PAINT),t.tiles.length?[]:t.hero);});
  await fetchProducts(need);
  TRADE_ROWS=TRADE_ROWS.filter(function(t){return t.ids.slice(0,BRAND_FIRST_PAINT).some(function(id){return isShowable(PRODUCT_CACHE[id]);});});
  if(!TRADE_ROWS.length){hide('fp-sec-tradeDeals');return;}
  host.className='fp-plat';
  host.innerHTML=
    '<div class="fp-plat-tabs pt-trade" role="tablist">'+TRADE_ROWS.map(function(t,i){
      return '<button type="button" role="tab" class="fp-plat-tab pt-tr" data-i="'+i+'" onclick="fpTradeShow('+i+')">'+
        '<span class="pt-name"><small>Top tools for</small>'+esc(t.name)+'</span><span class="pt-fan"></span></button>';
    }).join('')+'</div>'+
    '<div class="pt-vab"><button class="fp-section-btn" onclick="fpToggleSection(\''+TRADE_GID+'\',this)">VIEW ALL</button></div>'+
    '<div class="fp-rich-grid" id="'+TRADE_GID+'" data-lead="0"><span class="fp-brow-sentinel" data-gid="'+TRADE_GID+'"></span></div>';
  var bar=host.querySelector('.fp-plat-tabs');
  TRADE_ROWS.forEach(function(t,i){
    var fan=bar.querySelector('.fp-plat-tab[data-i="'+i+'"] .pt-fan');
    if(t.tiles.length){
      t.tiles.forEach(function(u,k){var im=document.createElement('img');im.alt='';im.className='f'+k;im.src=u;fan.appendChild(im);});
      return;
    }
    t.hero.forEach(function(id,k){
      var p=PRODUCT_CACHE[id];var u=p&&p.defaultImage&&p.defaultImage.url;if(!u)return;
      var im=document.createElement('img');im.alt='';im.className='f'+k;fan.appendChild(im);
      // fill this tile and its glide-loop copy
      fpCutout(u).then(function(c){if(c)[].forEach.call(bar.querySelectorAll('.fp-plat-tab[data-i="'+i+'"] .pt-fan img.f'+k),function(x){x.src=c;});});
    });
  });
  show('fp-sec-tradeDeals');
  await fpTradeShow(0);
  // fpPlatGlide(bar); // v114: trade tiles glide too  -- v118: auto-scroll switched off (Brijesh)
}

// ---- TAG SECTIONS (v145 GIFTS, v146 SAWSTOP): a row of hanging-tag tiles driving ONE product
// strip, same engine as Battery Platforms. One sheet tab per section with columns:
// Trade Name, Background Color, Text Color, Product IDs, Hero Product ID, Tile Image URL,
// Eyebrow (optional small line above the name; defaults to the section's own).
var TAG_SECS={
  giftDeals:{title:'GIFTS',eyebrow:'Gifts',setting:'show_gift_deals',ico:'gift'},
  sawstopDeals:{title:'SAWSTOP DEALS',eyebrow:'SawStop',setting:'show_sawstop_deals',ico:'tag',style:'card',links:true} // v198 links:true = each tab has its own ?section=&tab= link
};
var TAG_ROWS={};
var FP_TAG_ICO={
  gift:'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M2 9h20M12 9v12M12 9C10 5 6.5 4.5 6.5 7S10 9 12 9zM12 9c2-4 5.5-4.5 5.5-2S14 9 12 9z"/></svg>',
  tag:'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>'
};
function fpEnsureTagSection(key){
  if($('fp-sec-'+key))return;
  var page=document.querySelector('.flyers-page');if(!page)return;
  var d=document.createElement('div');d.className='fp-section fp-hidden';d.id='fp-sec-'+key;
  d.innerHTML='<div class="fp-section-head"><span class="fp-section-title">'+esc(TAG_SECS[key].title)+'</span></div><div id="fp-'+key+'"></div>';
  page.appendChild(d);
}
// v198: tab link name = tab name in lower case words joined by dashes ("CONTRACTOR SAWS" -> contractor-saws)
function fpTabSlug(name){return String(name||'').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
// v198: which tab the page link asks for (only when ?section= names this section), else -1
function fpTabFromUrl(key){
  try{var sp=new URLSearchParams(location.search),sec=(sp.get('section')||'').trim().toLowerCase(),tab=fpTabSlug(sp.get('tab'));
    if(!tab||(sec!==key.toLowerCase()&&sec!=='fp-sec-'+key.toLowerCase()))return -1;
    var list=TAG_ROWS[key]||[];for(var i=0;i<list.length;i++)if(fpTabSlug(list[i].name)===tab)return i;}catch(e){}
  return -1;
}
async function fpTagShow(key,i,fromClick){
  var g=(TAG_ROWS[key]||[])[i];if(!g)return;
  var host=$('fp-'+key);if(!host)return;
  fpTabsOn(host.querySelector('.fp-plat-tabs'),i);
  // v198: a click on a linked tab writes that tab's link into the address bar (no reload, no new history entry)
  if(fromClick&&TAG_SECS[key]&&TAG_SECS[key].links){
    try{var sp=new URLSearchParams(location.search);sp.set('section',key);sp.set('tab',fpTabSlug(g.name));
      history.replaceState(history.state,'',location.pathname+'?'+sp.toString()+location.hash);}catch(e){}
  }
  await fpStripShow('fp-'+key+'-strip',g.ids);
}
window.fpTagShow=fpTagShow;
// "Under $10" -> icon + "GIFTS UNDER" eyebrow + big "$10"; other names -> icon + eyebrow, name below
// (long names get the smaller two-line size)
function fpTagLabel(key,g){
  var sec=TAG_SECS[key], ico=FP_TAG_ICO[sec.ico]||'', eb=g.eyebrow||sec.eyebrow;
  var m=String(g.name).match(/^\s*under\s+(.+)$/i);
  if(m)return '<small>'+ico+esc(eb)+' under</small><b>'+esc(m[1])+'</b>';
  return '<small>'+ico+esc(eb)+'</small><b'+(g.name.length>9?' class="pt-long"':'')+'>'+esc(g.name)+'</b>';
}
async function renderTagSection(key){
  var sec=TAG_SECS[key], sid='fp-sec-'+key, gid='fp-'+key+'-strip';
  if(!getSetting(sec.setting,true)){hide(sid);return;}
  var rows=SECTION_DATA[key]||[];
  var host=$('fp-'+key);
  if(!rows.length||!host){hide(sid);return;}
  var list=rows.map(function(r){
    var name=(r['Trade Name']||'').trim();
    var ids=parseIds(r['Product IDs']||'');
    if(!name||!ids.length)return null;
    return {name:name,ids:ids,hero:parseIds(r['Hero Product ID']||'')[0],img:(r['Tile Image URL']||'').trim(),eyebrow:(r['Eyebrow']||'').trim(),bg:r['Background Color']||'#c8102e',tc:r['Text Color']||'#fff'};
  }).filter(Boolean);
  if(!list.length){hide(sid);return;}
  var need=[];
  list.forEach(function(g){need=need.concat(g.ids.slice(0,BRAND_FIRST_PAINT),g.hero?[g.hero]:[]);});
  await fetchProducts(need);
  list=list.filter(function(g){return g.ids.slice(0,BRAND_FIRST_PAINT).some(function(id){return isShowable(PRODUCT_CACHE[id]);});});
  TAG_ROWS[key]=list;
  if(!list.length){hide(sid);return;}
  host.className='fp-plat';
  host.innerHTML=
    '<div class="fp-plat-tabs pt-gifts" role="tablist">'+list.map(function(g,i){
      // v146 'card' style (SawStop): coloured band on top with the Eyebrow, white body with name + photo
      if(sec.style==='card')return '<button type="button" role="tab" class="fp-plat-tab pt-tr pt-card" data-i="'+i+'" style="--pc:'+esc(g.bg)+';--pt:'+esc(g.tc)+';--n:'+i+'" onclick="fpTagShow(\''+key+'\','+i+',true)">'+
        '<span class="pc-band">'+(FP_TAG_ICO[sec.ico]||'')+esc(g.eyebrow||sec.eyebrow)+'</span><span class="pc-body"><span class="pt-name"><b>'+esc(g.name)+'</b></span><span class="pt-img"><img alt=""></span></span></button>';
      return '<button type="button" role="tab" class="fp-plat-tab pt-tr pt-gift'+(g.name.length>9&&!/^\s*under\s/i.test(g.name)?' pt-wide':'')+'" data-i="'+i+'" style="--pc:'+esc(g.bg)+';--pt:'+esc(g.tc)+';--n:'+i+'" onclick="fpTagShow(\''+key+'\','+i+')">'+
        '<span class="pt-name">'+fpTagLabel(key,g)+'</span><span class="pt-img"><img alt=""></span></button>';
    }).join('')+'</div>'+
    '<div class="pt-vab"><button class="fp-section-btn" onclick="fpToggleSection(\''+gid+'\',this)">VIEW ALL</button></div>'+
    '<div class="fp-rich-grid" id="'+gid+'" data-lead="0"><span class="fp-brow-sentinel" data-gid="'+gid+'"></span></div>';
  var bar=host.querySelector('.fp-plat-tabs');
  // drop-in animation once, when the row first scrolls into view
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;io.disconnect();
      bar.classList.add('pt-enter');setTimeout(function(){bar.classList.remove('pt-enter');},list.length*110+700);},{threshold:.4});
    io.observe(bar);
  }
  list.forEach(function(g,i){
    var im=bar.querySelector('.fp-plat-tab[data-i="'+i+'"] img');
    if(g.img){im.src=g.img;return;}
    // photo = 'Hero Product ID' if set, else the first in-stock product, cut out of its white background
    var pid=(g.hero&&isShowable(PRODUCT_CACHE[g.hero]))?g.hero:g.ids.filter(function(id){return isShowable(PRODUCT_CACHE[id]);})[0];
    var p=PRODUCT_CACHE[pid];var u=p&&p.defaultImage&&p.defaultImage.url;
    if(u)fpCutout(u).then(function(c){if(c)im.src=c;});
  });
  show(sid);
  // v198: open on the tab the page link asks for (linked sections only) and slide it into view in the tab row
  var start=sec.links?fpTabFromUrl(key):-1;
  if(start>0){var tb=bar.querySelector('.fp-plat-tab[data-i="'+start+'"]');if(tb)bar.scrollLeft=Math.max(0,bar.scrollLeft+tb.getBoundingClientRect().left-bar.getBoundingClientRect().left-12);}
  await fpTagShow(key,start>0?start:0);
}
function renderTagSections(){
  return Object.keys(TAG_SECS).reduce(function(pr,k){return pr.then(function(){return renderTagSection(k);});},Promise.resolve());
}

// ---- page look (v113): white section cards on light grey, red heading tag on
// the card's top edge, battery / trade tiles, full-width layout on phones.
// !important because the theme's widget reset flattens buttons and spacing.
function fpPageCss(){
  if($('fp-page-css'))return;
  var F='.flyers-page', T=F+' .fp-plat-tab', I='!important';
  var css=[
    F+'{background:#f2f2f0'+I+';padding-top:6px'+I+'}',
    F+'>.fp-flyer-wrap{margin-bottom:18px'+I+'}', // v121: same gap under the flyer tiles as between sections
    F+'>.fp-section{background:#fff;border-radius:16px;margin:0 10px 18px'+I+';padding:0 0 14px'+I+';box-shadow:0 2px 10px rgba(0,0,0,.06);overflow:hidden}',
    F+' .fp-section-head{border-top:0'+I+';padding:0 var(--p,16px) 6px'+I+';margin:0 0 4px'+I+';display:flex;align-items:flex-start;justify-content:space-between}',
    F+' .fp-section-title{display:inline-block'+I+';background:#e31b23'+I+';color:#fff'+I+';padding:6px 16px'+I+';border-radius:0 0 6px 6px;box-shadow:3px 3px 0 #111;font-family:Roboto,sans-serif'+I+';font-size:20px'+I+';font-weight:700'+I+';letter-spacing:1.2px'+I+'}',
    F+' .fp-section-head .fp-section-btn{margin-top:10px'+I+'}',
    // FAQs keep the old plain black heading (v114)
    '#fp-sec-faqs .fp-section-head{padding-top:18px'+I+'}',
    '#fp-sec-faqs .fp-section-title{background:none'+I+';color:#111'+I+';box-shadow:none'+I+';border-radius:0'+I+';padding:0'+I+'}',
    // tile rows
    F+' .fp-plat-tabs{display:flex'+I+';flex-wrap:nowrap'+I+';gap:14px'+I+';overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:10px var(--p,16px) 14px'+I+';margin:0'+I+'}',
    F+' .fp-plat-tabs::-webkit-scrollbar{display:none}',
    F+' .pt-track{display:flex;flex:0 0 auto;gap:14px;will-change:transform}',
    T+'{all:unset;box-sizing:border-box;position:relative;flex:0 0 auto;cursor:pointer;display:flex'+I+';align-items:center;justify-content:space-between;gap:10px;font-family:Roboto,sans-serif;transition:transform .2s,opacity .2s,box-shadow .2s}',
    F+' .pt-name{display:flex;flex-direction:column;line-height:1.15;font-weight:700'+I+';font-size:14px;letter-spacing:.3px;text-transform:uppercase}',
    F+' .pt-vab{display:flex;justify-content:flex-end;margin:0 var(--p,16px) 10px}',
    F+' .pt-vab .fp-section-btn{background:#fff'+I+';color:#111'+I+';border:1.5px solid #111'+I+'}',
    // battery tiles
    T+':not(.pt-tr){width:230px;height:74px;padding:6px 14px 6px 30px;margin-right:12px;border-radius:14px'+I+';border:1.5px solid color-mix(in srgb,var(--pc) 65%,#000);background:linear-gradient(150deg,color-mix(in srgb,var(--pc) 80%,#fff) 0%,var(--pc) 40%,color-mix(in srgb,var(--pc) 75%,#000) 100%);color:var(--pt,#fff);opacity:.9}',
    T+':not(.pt-tr):hover{opacity:1;transform:translateY(-2px)}',
    T+':not(.pt-tr):before{content:"";position:absolute;left:11px;top:12px;bottom:12px;width:8px;border-radius:3px;background:repeating-linear-gradient(to top,var(--pt,#fff) 0 12%,transparent 12% 20%);opacity:.35}',
    T+':not(.pt-tr):after{content:"";position:absolute;right:-11px;top:50%;width:9px;height:30px;margin-top:-15px;background:color-mix(in srgb,var(--pc) 75%,#000);border:1.5px solid color-mix(in srgb,var(--pc) 65%,#000);border-left:0;border-radius:0 6px 6px 0}',
    T+':not(.pt-tr).fp-plat-on{opacity:1;border-color:#fff;box-shadow:0 0 0 2px var(--pc),0 0 8px color-mix(in srgb,var(--pc) 45%,transparent)}',
    T+':not(.pt-tr).fp-plat-on:before{opacity:1;animation:fpCharge 1.4s steps(5) infinite}',
    T+':not(.pt-tr).fp-plat-on:after{background:#fff;border-color:#fff}',
    '@keyframes fpCharge{0%{clip-path:inset(100% 0 0 0)}100%{clip-path:inset(0 0 0 0)}}',
    F+' .pt-img{flex:0 0 80px;width:80px;height:54px;display:flex;align-items:center;justify-content:center}',
    F+' .pt-img img{width:100%'+I+';height:100%'+I+';object-fit:contain;filter:drop-shadow(0 6px 8px rgba(0,0,0,.4));transition:transform .3s}',
    T+':hover .pt-img img{transform:scale(1.06)}',
    // trade tiles
    T+'.pt-tr{width:230px;height:74px;padding:0 8px 0 14px;gap:4px;border-radius:14px'+I+';border:1px solid #e4e2dd;background:#f4f3f0;color:#111;overflow:hidden}',
    T+'.pt-tr:hover{transform:translateY(-2px)}',
    T+'.pt-tr.fp-plat-on{background:#1c1c1c;border-color:#1c1c1c;box-shadow:0 8px 20px rgba(0,0,0,.18)}',
    F+' .pt-tr .pt-name{font-size:15px;font-weight:900'+I+';color:#111;letter-spacing:.2px;line-height:1.05}',
    F+' .pt-tr .pt-name small{display:block;font-size:8.5px;letter-spacing:1.4px;font-weight:800;color:#e31b23;margin-bottom:3px}',
    F+' .pt-tr.fp-plat-on .pt-name{color:#fff}',
    F+' .pt-tr.fp-plat-on .pt-name small{color:#ff6b70}',
    F+' .pt-fan{flex:0 0 104px;display:flex;align-items:center;justify-content:flex-end;gap:1px}',
    F+' .pt-fan img{width:34px'+I+';height:48px'+I+';object-fit:contain;filter:drop-shadow(0 5px 6px rgba(0,0,0,.28));transition:transform .35s}',
    T+'.pt-tr:hover .pt-fan img{transform:translateY(-3px)}',
    // v145 gift tiles: hanging gift tag (pointed left end + string hole) in the sheet colour,
    // gift icon + "GIFTS UNDER" eyebrow, big price, cut-out photo. Picked tag = full colour, lifted.
    T+'.pt-gift{background:var(--pc)'+I+';border:0'+I+';border-radius:6px'+I+';box-shadow:none'+I+';color:var(--pt);padding:0 10px 0 40px;opacity:.72;'+
      'clip-path:polygon(26px 0,100% 0,100% 100%,26px 100%,0 50%)}',
    T+'.pt-gift:before{content:"";position:absolute;left:15px;top:50%;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:#fff}',
    // motion: tags drop in one after another, swing on their string hole on hover (the picked
    // one too), photo pops, and the picked tag gets a light shine sweeping across every few seconds
    T+'.pt-gift{transform-origin:20px 50%;transition:opacity .2s,transform .25s}',
    T+'.pt-gift:hover{opacity:1;transform:translateY(-3px);animation:fpTagSwing .9s ease-out}',
    T+'.pt-gift.fp-plat-on{opacity:1;transform:translateY(-3px)}',
    T+'.pt-gift:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.38) 50%,transparent 62%);transform:translateX(-130%)}',
    T+'.pt-gift.fp-plat-on:after{animation:fpTagShine 3.2s ease-in-out infinite}',
    T+'.pt-gift:hover:after{animation:fpTagShine .9s ease-out}',
    T+'.pt-gift:hover .pt-img img{transform:scale(1.14) rotate(-5deg)}',
    F+' .pt-gifts.pt-enter .pt-gift{animation:fpTagIn .55s cubic-bezier(.2,1.4,.4,1) both;animation-delay:calc(var(--n,0)*110ms)}',
    // v146 card tabs (SawStop): coloured band with the saving on top, white body with name + photo
    T+'.pt-card{flex-direction:column'+I+';align-items:stretch'+I+';justify-content:flex-start'+I+';gap:0'+I+';padding:0'+I+';width:230px;height:86px;background:#fff'+I+';border:1.5px solid #d6d6d6'+I+';border-radius:12px'+I+';overflow:hidden;opacity:.86;transition:transform .25s,box-shadow .25s,opacity .2s,border-color .2s}',
    T+'.pt-card:hover{opacity:1;transform:translateY(-3px);box-shadow:0 8px 18px rgba(0,0,0,.14)}',
    T+'.pt-card.fp-plat-on{opacity:1;background:#fff'+I+';border:2px solid var(--pc)'+I+';transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,0,0,.18)}',
    F+' .pc-band{display:flex;align-items:center;justify-content:center;gap:5px;flex:0 0 auto;background:var(--pc);color:var(--pt);font-size:12px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;padding:4px 0}',
    F+' .pc-body{flex:1;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 8px 0 12px}',
    F+' .pt-card .pt-name,'+F+' .pt-card.fp-plat-on .pt-name{color:#1a1a1a'+I+';font-size:14px;font-weight:900'+I+';line-height:1.1;text-shadow:none}',
    F+' .pt-card .pt-name b{font-size:15px;font-weight:900'+I+';letter-spacing:.2px}',
    F+' .pt-card .pt-img{flex:0 0 72px;width:72px;height:52px}',
    T+'.pt-card:hover .pt-img img{transform:scale(1.12)}',
    T+'.pt-card:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.45) 50%,transparent 62%);transform:translateX(-130%)}',
    T+'.pt-card.fp-plat-on:after{animation:fpTagShine 3.2s ease-in-out infinite}',
    T+'.pt-card:hover:after{animation:fpTagShine .9s ease-out}',
    F+' .pt-gifts.pt-enter .pt-card{animation:fpTagIn .55s cubic-bezier(.2,1.4,.4,1) both;animation-delay:calc(var(--n,0)*110ms)}',
    '@keyframes fpTagSwing{0%{transform:translateY(-3px) rotate(0)}22%{transform:translateY(-4px) rotate(-6deg)}48%{transform:translateY(-4px) rotate(4deg)}72%{transform:translateY(-3px) rotate(-2deg)}100%{transform:translateY(-3px) rotate(0)}}',
    '@keyframes fpTagShine{0%,55%{transform:translateX(-130%)}100%{transform:translateX(130%)}}',
    '@keyframes fpTagIn{0%{opacity:0;transform:translateY(-22px) rotate(-8deg)}100%{transform:none}}',
    '@media(prefers-reduced-motion:reduce){'+T+'.pt-gift,'+T+'.pt-gift:after,'+T+'.pt-gift:hover,'+T+'.pt-gift:hover:after,'+F+' .pt-gifts.pt-enter .pt-gift{animation:none'+I+'}}',
    F+' .pt-gift .pt-name,'+F+' .pt-gift.fp-plat-on .pt-name{color:var(--pt);text-shadow:0 1px 2px rgba(0,0,0,.25)}',
    F+' .pt-gift .pt-name small,'+F+' .pt-gift.fp-plat-on .pt-name small{display:flex;align-items:center;gap:4px;color:var(--pt);opacity:.9;font-size:9.5px;letter-spacing:1.3px;margin-bottom:2px}',
    F+' .pt-gift .pt-name b{font-size:28px;font-weight:900;line-height:1;letter-spacing:.5px}',
    F+' .pt-gift .pt-img{flex:0 0 78px;width:78px;height:60px}',
    F+' .pt-gift .pt-name b.pt-long{font-size:17px;line-height:1.05;max-width:150px;white-space:normal}', // v146 long names (SawStop)
    T+'.pt-gift.pt-wide{width:290px}',
    // phones: use the full width (the theme pads the page) and smaller tiles so the next one peeks in
    '@media(max-width:600px){'+
      F+'{width:100vw'+I+';max-width:100vw'+I+';margin-left:calc(50% - 50vw)'+I+';margin-right:0'+I+'}'+
      F+'>.fp-section{margin:0 8px 14px'+I+'}'+
      F+'>.fp-flyer-wrap{margin-bottom:14px'+I+'}'+
      F+' .fp-section-title{font-size:15px'+I+';padding:5px 12px'+I+';letter-spacing:.6px'+I+'}'+
      F+' .fp-plat-tabs{gap:10px'+I+';padding-left:14px'+I+';padding-right:14px'+I+'}'+
      F+' .pt-track{gap:10px}'+
      T+':not(.pt-tr){width:190px;height:62px;padding-left:26px}'+
      F+' .pt-img{flex-basis:62px;width:62px;height:44px}'+
      T+':not(.pt-tr) .pt-name{font-size:12.5px}'+
      T+'.pt-tr{width:190px;height:62px;padding:0 6px 0 12px}'+
      F+' .pt-tr .pt-name{font-size:13.5px}'+
      F+' .pt-fan{flex-basis:84px}'+
      F+' .pt-fan img{width:27px'+I+';height:40px'+I+'}'+
      F+' .pt-gift .pt-name b{font-size:23px}'+
      F+' .pt-gift .pt-name b.pt-long{font-size:14px;max-width:120px}'+
      T+'.pt-gift.pt-wide{width:236px}'+
      T+'.pt-card{width:200px;height:78px}'+
      F+' .pt-card .pt-name b{font-size:13px}'+
      F+' .pt-card .pt-img{flex-basis:58px;width:58px;height:44px}'+
      T+'.pt-gift{padding-left:34px;clip-path:polygon(22px 0,100% 0,100% 100%,22px 100%,0 50%)}'+
      T+'.pt-gift:before{left:12px;width:8px;height:8px;margin-top:-4px}'+
      F+' .pt-gift .pt-img{flex-basis:60px;width:60px;height:46px}'+
      // v146: narrower battery / gift / SawStop tabs on phones, so about 2.5 fit across and the
      // next one peeks in at the edge (shoppers could not tell there were more tabs to swipe to)
      T+':not(.pt-tr){width:calc((100vw - 60px)/2.45);height:58px;padding:4px 6px 4px 20px;gap:4px;margin-right:10px}'+
      T+':not(.pt-tr):before{left:8px;top:11px;bottom:11px;width:6px}'+
      T+':not(.pt-tr):after{right:-9px;width:7px;height:24px;margin-top:-12px}'+
      T+':not(.pt-tr) .pt-name{font-size:11px;letter-spacing:.1px}'+
      T+':not(.pt-tr) .pt-img{flex-basis:42px;width:42px;height:38px}'+
      T+'.pt-gift,'+T+'.pt-gift.pt-wide{width:calc((100vw - 48px)/2.4);height:58px;padding:0 6px 0 28px;gap:2px}'+
      F+' .pt-gift .pt-name small{font-size:8px;letter-spacing:.3px;gap:3px;white-space:nowrap}'+
      F+' .pt-gift .pt-name small svg{display:none}'+
      F+' .pt-gift .pt-name{min-width:0;flex:1 1 auto}'+
      F+' .pt-gift .pt-img,'+F+' .pt-card .pt-img{flex-shrink:0}'+
      F+' .pt-gift .pt-name b{font-size:19px}'+
      F+' .pt-gift .pt-name b.pt-long{font-size:11.5px;max-width:none}'+
      F+' .pt-gift .pt-img{flex-basis:36px;width:36px;height:34px}'+
      // Shop by Trade cards: same narrower width, 1 photo instead of 3 so the trade name has room
      T+'.pt-tr:not(.pt-gift):not(.pt-card){width:calc((100vw - 48px)/2.4);height:58px;padding:0 4px 0 10px;gap:2px}'+
      F+' .pt-tr:not(.pt-gift):not(.pt-card) .pt-name{font-size:11.5px;min-width:0;flex:1 1 auto}'+
      F+' .pt-tr .pt-name small{font-size:7.5px;letter-spacing:.8px;margin-bottom:2px}'+
      F+' .pt-fan{flex:0 0 32px}'+
      F+' .pt-fan img{width:30px'+I+';height:40px'+I+'}'+
      F+' .pt-fan img.f1,'+F+' .pt-fan img.f2{display:none'+I+'}'+
      T+'.pt-card{width:calc((100vw - 48px)/2.4);height:72px}'+
      F+' .pc-band{font-size:10px;letter-spacing:.8px;padding:3px 0;gap:3px}'+
      F+' .pc-body{padding:0 4px 0 8px;gap:3px}'+
      F+' .pt-card .pt-name b{font-size:11px}'+
      F+' .pt-card .pt-img{flex-basis:40px;width:40px;height:36px}'+
    '}'
  ].join('\n');
  var st=document.createElement('style');st.id='fp-page-css';st.textContent=css;
  document.head.appendChild(st);
  // v114: tighter gap under the menu (theme gives the page a 29px top margin, plus our 6px)
  var fp=document.querySelector('.flyers-page'), pg=fp&&fp.closest('.page');
  if(pg)pg.style.marginTop='8px';
  if(fp)fp.style.setProperty('padding-top','0','important');
}

// ==================== PROMO BANNERS ====================
// ==================== SECTION ORDER ====================
// Maps Section IDs (from the Section Order sheet) to actual DOM element IDs.
// FAQs and sticky cart bar are LOCKED at the bottom \u2014 not reorderable.
// Populated by applySectionOrder() from "Show Visitor Count" column. Section key -> bool.
var SECTION_VISITOR_COUNT = {};
// Product-freshness config from the Section Order tab, keyed by Section ID.
// SECTION_SEQUENCING[id]: true = keep sheet order (default), false = randomise.
// SECTION_ROTATE_DAYS[id]: 1..10, how often the randomised order reshuffles.
var SECTION_SEQUENCING = {};
var SECTION_ROTATE_DAYS = {};
var SECTION_ID_TO_DOM = {
  flyerTabs:'fp-flyer-tabs-wrap',
  dealOfDay:'fp-sec-dod',
  recentlyViewed:'fp-sec-recent',
  countdown:'fp-sec-countdown',
  flashSales:'fp-sec-flashSales',
  priceDrop:'fp-sec-priceDrop',
  bogo:'fp-sec-bogo',
  hotDeals:'fp-sec-hotDeals',
  under99:'fp-sec-under99',
  freeKit:'fp-sec-freeKit',
  freeBattery:'fp-sec-freeBattery',
  atlasExclusive:'fp-sec-atlasExclusive',
  lastChance:'fp-sec-lastChance',
  shopByBrand:'fp-sec-shopByBrand-wrap',
  trendingProducts:'fp-sec-trendingProducts',
  trendingDeals:'fp-sec-trendingDeals',
  newFeatured:'fp-sec-newFeatured',
  topSearched:'fp-sec-topSearched',
  bundles:'fp-sec-bundles',
  shopByTrade:'fp-sec-trades',
  staffPicks:'fp-sec-staff',
  videoSection:'fp-sec-videos',
  coupons:'fp-sec-coupons',
  monthlyFlyer:'fp-sec-monthlyFlyer',
  holidayFlyer:'fp-sec-holidayFlyer', // v194
  endingSoon:'fp-sec-ending',
  toolStorage:'fp-sec-toolStorage',
  makitaKits:'fp-sec-makitaKits',
  stihlSaws:'fp-sec-stihlSaws',
  dewaltKits:'fp-sec-dewaltKits',
  milwaukeeKits:'fp-sec-milwaukeeKits',
  festoolKits:'fp-sec-festoolKits',
  hoseKits:'fp-sec-hoseKits', // v149
  bonusGoods:'fp-sec-bonusGoods',
  tradeDeals:'fp-sec-tradeDeals',
  dewaltBF:'fp-sec-dewaltBF', // v161
  giftDeals:'fp-sec-giftDeals', // v145
  sawstopDeals:'fp-sec-sawstopDeals' // v146
};
// v113: clean Section IDs for the sheet. The Section Order tab may use either
// the new name (left) or the old one (right); internally the old key is used,
// so section data, freshness and visitor-count settings all keep working.
var SECTION_ID_ALIAS = {
  bareToolDeals:'priceDrop',
  seasonalDeals:'bogo',
  over20Off:'dealOfDay',
  outdoorPower:'trendingProducts',
  framingTools:'topSearched',
  tapeMeasures:'newFeatured',
  top100Sellers:'atlasExclusive',
  batteryPlatforms:'shopByTrade'
};
for(var _al in SECTION_ID_ALIAS){SECTION_ID_TO_DOM[_al]=SECTION_ID_TO_DOM[SECTION_ID_ALIAS[_al]];}
function fpSectionKey(id){return SECTION_ID_ALIAS[id]||id;}
// v127: the page HTML may use the clean id as the container id (fp-sec-bareToolDeals) instead of the
// old one (fp-sec-priceDrop). Point both keys at whichever container actually exists in the DOM.
function fpResolveSectionDom(){
  for(var a in SECTION_ID_ALIAS){
    var old=SECTION_ID_ALIAS[a],oldDom=SECTION_ID_TO_DOM[old],newDom='fp-sec-'+a;
    if(!document.getElementById(oldDom)&&document.getElementById(newDom)){SECTION_ID_TO_DOM[old]=newDom;SECTION_ID_TO_DOM[a]=newDom;}
  }
}
// Display Name (lowercased) -> DOM id, populated as sections are placed. Lets
// flyer-tab banners scroll to a section by its Display Name (column E).
var SECTION_NAME_TO_DOM = {};

function applySectionOrder(){
  fpResolveSectionDom(); // v127
  var rows=SECTION_DATA.sectionOrder||[];
  if(!rows.length){console.log('[Atlas Flyers] No Section Order data \u2014 using default DOM order');return;}

  // Parse rows into entries with order
  var entries=rows.map(function(r){
    var id=fpSectionKey((r['Section ID']||r['sectionId']||r['section_id']||'').trim());
    var name=(r['Display Name']||r['displayName']||r['name']||'').trim();
    var order=parseFloat(r['Order']||r['order']||0);
    var active=(r['Active']||r['active']||'yes').toString().toLowerCase();
    var svc=(r['Show Visitor Count']||r['showVisitorCount']||r['show_visitor_count']||'').toString().toLowerCase().trim();
    // Default: if blank, treat as no (opt-in)
    SECTION_VISITOR_COUNT[id]=(svc==='yes'||svc==='true');
    // Product freshness. "Sequencing" On (default) = keep sheet order; Off = randomise.
    // Blank \u2192 On, so freshness is opt-in and nothing changes until a section is flipped.
    var seq=(r['Sequencing']||r['sequencing']||'').toString().toLowerCase().trim();
    SECTION_SEQUENCING[id]=!(seq==='off'||seq==='no'||seq==='false'||seq==='0');
    // "Rotation Days" 1..10 (blank/invalid \u2192 1). Only used when Sequencing = Off.
    var rot=parseInt(r['Rotation Days']||r['rotationDays']||r['rotation_days']||'',10);
    if(isNaN(rot)||rot<1)rot=1; if(rot>10)rot=10;
    SECTION_ROTATE_DAYS[id]=rot;
    return {id:id,name:name,order:isNaN(order)?9999:order,active:active!=='no'&&active!=='false'};
  }).filter(function(e){return e.id;});
  entries.sort(function(a,b){return a.order-b.order;});

  // Find the page container and the locked footer sections (FAQs + cart bar)
  var page=document.querySelector('.flyers-page');
  if(!page)return;
  var faqsSection=document.getElementById('fp-sec-faqs');
  var cartBar=document.querySelector('.fp-cart-bar');
  var pad=page.querySelector('.fp-pad');

  // Detach all reorderable sections (everything except FAQs + cart bar + pad)
  var fragment=document.createDocumentFragment();

  // Lookup promo banners by Banner ID
  var bannerRows=SECTION_DATA.promoBanners||[];
  var bannerById={};
  bannerRows.forEach(function(b){
    var bid=(b['Banner ID']||b['bannerId']||b['id']||'').trim();
    if(bid)bannerById[bid.toLowerCase()]=b;
  });

  // First, hide ALL sections (we'll show only those listed in Section Order)
  // v114: plus the retired Carpenters / Electricians blocks still in the BC page HTML
  Object.values(SECTION_ID_TO_DOM).concat(['fp-sec-clearance','fp-sec-newArrivals']).forEach(function(domId){
    var el=document.getElementById(domId);
    if(el)el.classList.add('fp-hidden');
  });
  // Remove any existing promo banner DOM nodes (will recreate from order)
  document.querySelectorAll('.fp-promo-banner').forEach(function(b){b.remove();});

  // Build the new order
  entries.forEach(function(e){
    if(!e.active)return;

    // Banner row: "banner:banner-id"
    if(e.id.toLowerCase().indexOf('banner:')===0){
      var bid=e.id.substring(7).toLowerCase().trim();
      var b=bannerById[bid];
      if(!b)return;
      if(!trueish(b['Active']))return;
      var img=b['Image URL']||b['imageUrl']||'';
      if(!img)return;
      var link=b['Link URL']||b['linkUrl']||'#';
      var alt=b['Alt Text']||b['altText']||b['Banner Name']||e.name||'';
      var a=document.createElement('a');
      a.className='fp-promo-banner';
      a.href=link;
      a.innerHTML='<img src="'+esc(img)+'" alt="'+esc(alt)+'" loading="lazy">';
      fragment.appendChild(a);
      return;
    }

    // Regular section row
    var domId=SECTION_ID_TO_DOM[e.id];
    if(!domId)return;
    var el=document.getElementById(domId);
    if(!el)return;
    // Sheet-driven heading: use the Display Name from Section Order when provided.
    // The hardcoded title in the HTML acts as a fallback when the cell is blank.
    if(e.name){
      var titleEl=el.querySelector('.fp-section-title');
      if(titleEl)titleEl.textContent=e.name;
      // Map Display Name -> DOM id so flyer-tab banners can scroll by section name.
      SECTION_NAME_TO_DOM[e.name.toLowerCase().replace(/\s+/g,' ').trim()]=domId;
    }
    // For product-grid sections, don't reveal a section that has no data rows.
    // This stops an empty header (e.g. "Under $99") from showing before lazy
    // render runs. The section is still placed in order; if it has rows,
    // renderProductSection later hides it only if everything is out of stock.
    var pgrid=el.querySelector('[data-section]');
    if(pgrid){
      var sk=fpSectionKey(pgrid.getAttribute('data-section')); // v127: grid may carry the clean id
      if(!(SECTION_DATA[sk]&&SECTION_DATA[sk].length)){
        fragment.appendChild(el); // keep position in order, but leave hidden
        return;
      }
    }
    // Same emptiness guard for custom (non-grid) sections that are driven by their
    // own sheet tab \u2014 trades, coupons, videos. If the tab has no rows, keep the
    // section hidden so we don't show a lonely header with no content.
    var customDataKey={ 'fp-sec-trades':'shopByTrade', 'fp-sec-tradeDeals':'tradeDeals', 'fp-sec-giftDeals':'giftDeals', 'fp-sec-sawstopDeals':'sawstopDeals', 'fp-sec-coupons':'coupons', 'fp-sec-videos':'videoSection' }[domId];
    if(customDataKey){
      if(!(SECTION_DATA[customDataKey]&&SECTION_DATA[customDataKey].length)){
        fragment.appendChild(el); // keep position, leave hidden
        return;
      }
    }
    el.classList.remove('fp-hidden');
    fragment.appendChild(el);
  });

  // Now place fragment BEFORE the FAQs section (which stays locked at bottom)
  if(faqsSection){
    page.insertBefore(fragment,faqsSection);
  }else if(pad){
    page.insertBefore(fragment,pad);
  }else{
    page.appendChild(fragment);
  }

  console.log('[Atlas Flyers] Section order applied: '+entries.filter(function(e){return e.active;}).length+' active sections');
}

// ==================== RECENTLY VIEWED ====================
window.fpTrackRecent=function(pid){
  if(!getSetting('show_recently_viewed',true))return;
  RECENT=RECENT.filter(function(x){return x!==pid;});
  RECENT.unshift(pid);
  RECENT=RECENT.slice(0,10);
  try{localStorage.setItem('fp_recent',JSON.stringify(RECENT));}catch(e){}
};
async function renderRecent(){
  if(!getSetting('show_recently_viewed',true)||!RECENT.length){hide('fp-sec-recent');return;}
  await fetchProducts(RECENT);
  // Use the same full product card as other sections (price/stock/Add to Cart),
  // no deal tag since these are simply items the visitor has viewed.
  // Freshness: normally recency-ordered; when Sequencing=Off, daily-shuffle instead.
  var recentIds=SECTION_SEQUENCING['recentlyViewed']===false?fpSeededShuffle(RECENT,fpFreshSeed('recentlyViewed')):RECENT;
  var html=recentIds.map(function(id){
    var p=PRODUCT_CACHE[id];
    if(!isShowable(p))return'';
    return richCard(p,{showTag:false,_sectionKey:'recentlyViewed'});
  }).filter(Boolean).join('');
  if(html.trim()){
    $('fp-recent').innerHTML=html;
    show('fp-sec-recent');
    if(typeof setupScrollArrows==='function')setupScrollArrows();
  }else{hide('fp-sec-recent');}
}

// ==================== WISHLIST ====================
window.fpToggleWish=function(ev,pid,el){
  ev.preventDefault();ev.stopPropagation();
  if(WISHLIST[pid]){delete WISHLIST[pid];el.classList.remove('active');el.dataset.tooltip='Add to Wishlist';toast('Removed from wishlist');}
  else{WISHLIST[pid]=Date.now();el.classList.add('active');el.dataset.tooltip='Remove from Wishlist';toast('Added to wishlist');}
  try{localStorage.setItem('fp_wishlist',JSON.stringify(WISHLIST));}catch(e){}
};

// ==================== QUICK VIEW MODAL ====================
window.fpQuickView=async function(pid){
  if(!getSetting('enable_quick_view',true)){return;}
  fpTrackRecent(pid);
  var modal=$('fp-modal');var c=$('fp-modal-content');
  c.innerHTML='<div style="padding:40px;text-align:center;color:#999">Loading...</div>';
  modal.classList.add('open');
  document.body.style.overflow='hidden';
  await fetchProducts([pid]);
  var p=PRODUCT_CACHE[pid];if(!p){c.innerHTML='<p style="padding:20px">Product not available.</p>';return;}
  // If the product went out of stock / unavailable, don't show the buy UI.
  if(!isShowable(p)){c.innerHTML='<div style="padding:30px 20px;text-align:center"><div style="font-size:16px;font-weight:700;margin-bottom:6px">'+esc(cleanName(p.name,p.sku))+'</div><p style="font-size:13px;color:#777">This item is no longer available.</p><a class="fp-modal-view" href="'+esc(p.path||'#')+'">View product page \u2192</a></div>';return;}
  var pr=p.prices&&p.prices.price?p.prices.price.value:null;
  var sl=p.prices&&p.prices.salePrice?p.prices.salePrice.value:null;
  var rp=p.prices&&p.prices.retailPrice?p.prices.retailPrice.value:null;
  var qvCurrent=pr,qvWas=null,qvPct=0,qvHasDiscount=false;
  if(sl&&pr&&sl<pr){qvCurrent=sl;qvWas=pr;qvPct=Math.round((1-sl/pr)*100);qvHasDiscount=true;}
  else if(rp&&pr&&rp>pr){qvCurrent=pr;qvWas=rp;qvPct=Math.round((1-pr/rp)*100);qvHasDiscount=true;}
  var img=p.defaultImage?p.defaultImage.url:'';
  // Build images array: default image first, then others
  var allImgs=[];
  if(p.images&&p.images.edges){
    p.images.edges.forEach(function(e){
      if(e.node&&e.node.url)allImgs.push({url:e.node.url,alt:e.node.altText||p.name});
    });
  }
  // Sort: default first
  allImgs.sort(function(a,b){return (b.url===img?1:0)-(a.url===img?1:0);});
  // Fallback: if no images array, use defaultImage
  if(!allImgs.length&&img)allImgs.push({url:img,alt:p.name});
  var descPlain=p.description?p.description.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim():'';
  var descIsLong=descPlain.length>150;
  var descTeaser=descIsLong?descPlain.substring(0,150):descPlain;
  MODAL_DESC=descIsLong?sanitizeDesc(p.description):'';
  // Build carousel HTML
  var galleryHtml='';
  if(allImgs.length>1){
    var slidesHtml=allImgs.map(function(im,idx){return '<div class="fp-modal-slide'+(idx===0?' active':'')+'" data-idx="'+idx+'"><img src="'+esc(im.url)+'" alt="'+esc(im.alt)+'"></div>';}).join('');
    var dotsHtml=allImgs.map(function(im,idx){return '<span class="fp-modal-dot'+(idx===0?' active':'')+'" data-idx="'+idx+'" onclick="fpModalGoto('+idx+')"></span>';}).join('');
    var thumbsHtml=allImgs.map(function(im,idx){return '<div class="fp-modal-thumb'+(idx===0?' active':'')+'" data-idx="'+idx+'" onclick="fpModalGoto('+idx+')"><img src="'+esc(im.url)+'" alt=""></div>';}).join('');
    galleryHtml='<div class="fp-modal-img fp-modal-gallery" id="fp-modal-gallery">'+
      '<div class="fp-modal-slides" id="fp-modal-slides">'+slidesHtml+'</div>'+
      '<button class="fp-modal-arrow fp-modal-arrow-prev" onclick="fpModalPrev()" aria-label="Previous">\u2039</button>'+
      '<button class="fp-modal-arrow fp-modal-arrow-next" onclick="fpModalNext()" aria-label="Next">\u203a</button>'+
      '<div class="fp-modal-dots">'+dotsHtml+'</div>'+
    '</div>'+
    '<div class="fp-modal-thumbs">'+thumbsHtml+'</div>';
  } else {
    galleryHtml='<div class="fp-modal-img">'+(img?'<img src="'+img+'" alt="'+esc(p.name)+'">':'\ud83d\udd27')+'</div>';
  }
  window._fpModalImgCount=allImgs.length;
  window._fpModalImgIdx=0;
  // Brand resolution for modal \u2014 same priority as cards
  var modalBrand=getBrandFromProduct(p)||null;
  var modalBrandLabel=modalBrand?modalBrand.name:'';
  var modalBrandBg='#ffffff'; // v163: white box, grey border, black text
  var modalBrandTc='#0f0f0f';
  var modalBrandBorder=';border:1px solid #ddd';
  c.innerHTML=galleryHtml+
    '<div class="fp-modal-brand-row">'+
      (modalBrandLabel?'<span class="fp-modal-brand-badge" style="background:'+modalBrandBg+';color:'+modalBrandTc+modalBrandBorder+'">'+esc(modalBrandLabel)+'</span>':'')+
      '<span class="fp-modal-sku">SKU# '+esc(p.sku||p.entityId)+'</span>'+
    '</div>'+
    '<div class="fp-modal-name">'+esc(cleanName(p.name,p.sku))+'</div>'+
    '<div class="fp-modal-prices"><div class="fp-modal-sale">$'+(qvCurrent?qvCurrent.toFixed(2):'?')+'</div>'+(qvHasDiscount?'<div class="fp-modal-was">$'+qvWas.toFixed(2)+'</div><div class="fp-modal-off">'+qvPct+'% Off</div>':'')+'</div>'+
    (descPlain?'<div class="fp-modal-desc" id="fp-modal-desc" data-teaser="'+esc(descTeaser)+'" style="font-size:13px;color:#555;line-height:1.5;margin-bottom:10px">'+esc(descTeaser)+(descIsLong?'\u2026 <a href="#" class="fp-modal-readmore" onclick="fpToggleDesc(event)">Read more</a>':'')+'</div>':'')+
    '<div class="fp-modal-actions">'+
      (isPurchasable(p)
        ? '<div class="fp-modal-qty"><button class="fp-modal-qty-btn" onclick="fpQtyChg(-1)">\u2212</button><div class="fp-modal-qty-val" id="fp-qty">1</div><button class="fp-modal-qty-btn" onclick="fpQtyChg(1)">+</button></div>'+
          '<button type="button" class="fp-modal-add'+(inCartLabel(pid)?' added':'')+'" id="fp-modal-add" onclick="fpModalAdd('+pid+','+qvCurrent+',\''+esc((cleanName(p.name,p.sku)||'').replace(/\\/g,'').replace(/\'/g,"&#39;"))+'\')">'+(inCartLabel(pid)||((p.availabilityV2&&p.availabilityV2.status)==='Preorder'?'PRE ORDER NOW':'Add to Cart'))+'</button>'
        : '<button type="button" class="fp-modal-add fp-rich-notify" onclick="fpNotifyMe('+pid+',this)">Notify Me</button>')+
    '</div>'+
    '<a class="fp-modal-view" href="'+esc(p.path||'#')+'">View full product details \u2192</a>';
  // Enable finger-swipe on the image gallery (touch devices)
  var gal=document.getElementById('fp-modal-slides');
  if(gal){
    var sx=0,sy=0,swiping=false;
    gal.addEventListener('touchstart',function(e){
      var t=e.changedTouches[0];sx=t.clientX;sy=t.clientY;swiping=true;
    },{passive:true});
    gal.addEventListener('touchend',function(e){
      if(!swiping)return;swiping=false;
      var t=e.changedTouches[0];
      var dx=t.clientX-sx,dy=t.clientY-sy;
      // horizontal swipe only (ignore mostly-vertical scrolls), min 40px
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){
        if(dx<0)fpModalNext();else fpModalPrev();
      }
    },{passive:true});
  }
};
window.fpModalGoto=function(idx){
  var slides=document.querySelectorAll('#fp-modal-slides .fp-modal-slide');
  var dots=document.querySelectorAll('#fp-modal-gallery .fp-modal-dot');
  var thumbs=document.querySelectorAll('.fp-modal-thumb');
  if(!slides.length)return;
  idx=((idx%slides.length)+slides.length)%slides.length;
  slides.forEach(function(s,i){s.classList.toggle('active',i===idx);});
  dots.forEach(function(d,i){d.classList.toggle('active',i===idx);});
  thumbs.forEach(function(t,i){t.classList.toggle('active',i===idx);});
  window._fpModalImgIdx=idx;
  var ts=document.querySelector('#fp-modal-slides');if(ts)ts.style.transform='translateX(-'+(idx*100)+'%)';
};
window.fpModalNext=function(){fpModalGoto((window._fpModalImgIdx||0)+1);};
window.fpModalPrev=function(){fpModalGoto((window._fpModalImgIdx||0)-1);};
window.fpToggleDesc=function(ev){
  if(ev){ev.preventDefault();ev.stopPropagation();}
  var el=document.getElementById('fp-modal-desc');if(!el)return;
  var expanded=el.getAttribute('data-expanded')==='1';
  var teaser=el.getAttribute('data-teaser')||'';
  function dec(s){var t=document.createElement('textarea');t.innerHTML=s;return t.value;}
  function escTxt(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  if(expanded){
    el.classList.remove('fp-modal-desc-expanded');
    el.innerHTML=escTxt(dec(teaser))+'\u2026 <a href="#" class="fp-modal-readmore" onclick="fpToggleDesc(event)">Read more</a>';
    el.setAttribute('data-expanded','0');
  }else{
    el.classList.add('fp-modal-desc-expanded');
    el.innerHTML=(MODAL_DESC||escTxt(dec(teaser)))+'<a href="#" class="fp-modal-readmore" onclick="fpToggleDesc(event)" style="display:inline-block;margin-top:8px">Show less</a>';
    el.setAttribute('data-expanded','1');
  }
};

window.fpCloseModal=function(){$('fp-modal').classList.remove('open');document.body.style.overflow='';};
window.fpQtyChg=function(d){var el=$('fp-qty');var v=parseInt(el.textContent)||1;v=Math.max(1,v+d);el.textContent=v;};
window.fpModalAdd=async function(pid,price,name){
  var btn=$('fp-modal-add');var qty=parseInt($('fp-qty').textContent)||1;
  btn.disabled=true;btn.textContent='Adding...';
  var anyFailed=false;
  for(var i=0;i<qty;i++){var ok=await addToCartSilent(pid);if(!ok)anyFailed=true;}
  if(anyFailed){
    btn.textContent='Add to Cart';btn.disabled=false;
    toast('Couldn\u2019t add to cart \u2014 item may be unavailable');
    return;
  }
  if(!CART[pid])CART[pid]={name:name,price:price,qty:0};
  CART[pid].qty+=qty;
  CART_QTY[pid]=(CART_QTY[pid]||0)+qty;
  refreshCartButtons(pid);
  btn.textContent=inCartLabel(pid)||'Added!';btn.classList.add('added');btn.disabled=false;
  await loadServerCart();
  updateCartBar();toast(qty+' added to cart');
  setTimeout(fpCloseModal,800);
};
async function fpMultiQuickView(ids,title){
  var modal=$('fp-modal');var c=$('fp-modal-content');
  c.innerHTML='<div style="padding:40px;text-align:center;color:#999">Loading...</div>';
  modal.classList.add('open');document.body.style.overflow='hidden';
  await fetchProducts(ids);
  var items=ids.map(function(id){return PRODUCT_CACHE[id];}).filter(isShowable);
  if(!items.length){c.innerHTML='<h3 style="margin-bottom:14px;font-size:18px">'+esc(title)+'</h3><p style="font-size:13px;color:#777;padding:8px">These items are currently sold out.</p>';return;}
  c.innerHTML='<h3 style="margin-bottom:14px;font-size:18px">'+esc(title)+'</h3>'+items.map(function(p){
    var pr=p.prices&&p.prices.price?p.prices.price.value:null;
    var sl=p.prices&&p.prices.salePrice?p.prices.salePrice.value:null;
    var os=sl&&sl<pr;
    var img=p.defaultImage?p.defaultImage.url:'';
    return '<a href="'+esc(p.path||'#')+'" style="display:flex;gap:10px;padding:8px;border-bottom:1px solid #eee;text-decoration:none;color:inherit">'+
      '<div style="width:60px;height:60px;background:#f7f7f5;border-radius:6px;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0">'+(img?'<img src="'+img+'" style="width:100%;height:100%;object-fit:contain;padding:4px">':'\ud83d\udd27')+'</div>'+
      '<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600">'+esc(cleanName(p.name,p.sku).substring(0,60))+'</div><div style="font-size:14px;font-weight:700;margin-top:2px">$'+(os?sl.toFixed(2):pr?pr.toFixed(2):'?')+'</div></div>'+
    '</a>';
  }).join('');
}

// ==================== CART ====================
// Read the live BigCommerce cart (guest or logged-in; cookie/session based) so
// tiles can show "\u2713 IN CART (x)" persistently across refreshes/visits.
var CART_TOTAL_QTY=0;   // total item count in the real BC cart
var CART_TOTAL_AMT=0;   // grand total ($) of the real BC cart
async function loadServerCart(){
  CART_QTY={};CART_TOTAL_QTY=0;CART_TOTAL_AMT=0;
  try{
    var r=await fetch('/api/storefront/carts',{credentials:'same-origin'});
    if(!r.ok)return;
    var carts=await r.json();
    if(!carts||!carts.length)return;
    var cart=carts[0];
    var li=cart.lineItems||{};
    var all=(li.physicalItems||[]).concat(li.digitalItems||[]);
    all.forEach(function(item){
      var pid=item.productId;
      if(pid==null)return;
      var q=item.quantity||0;
      CART_QTY[pid]=(CART_QTY[pid]||0)+q;
      CART_TOTAL_QTY+=q;
      // sum line totals (extendedSalePrice is the per-line total after discounts)
      CART_TOTAL_AMT+=(item.extendedSalePrice!=null?item.extendedSalePrice:(item.salePrice||item.listPrice||0)*q);
    });
    // prefer the cart's own grand total if present
    if(cart.cartAmount!=null)CART_TOTAL_AMT=cart.cartAmount;
    else if(cart.baseAmount!=null)CART_TOTAL_AMT=cart.baseAmount;
  }catch(e){/* no cart / not available -> leave empty */}
}
// Returns the "in cart" button label for a product, or null if not in cart.
function inCartLabel(id){
  var q=CART_QTY[id];
  return q>0?('\u2713 IN CART ('+q+')'):null;
}
// Re-apply "in cart" state to every add button for a product (it can appear in
// multiple sections). Call after a successful add.
function refreshCartButtons(id){
  var lbl=inCartLabel(id);
  document.querySelectorAll('.fp-rich-add[data-pid="'+id+'"],.fp-cd-add[data-pid="'+id+'"]').forEach(function(b){
    if(lbl){b.textContent=lbl;b.classList.add('added');}
    else{b.textContent=b.getAttribute('data-lbl')||'Add to Cart';b.classList.remove('added');}
  });
}
// Sweep all currently-rendered add buttons and apply in-cart state.
// Resets buttons for items no longer in the cart too (so a removal elsewhere \u2014
// e.g. the theme's cart drawer \u2014 reverts the tile to "Add to Cart").
function applyCartStateToButtons(){
  document.querySelectorAll('.fp-rich-add[data-pid],.fp-cd-add[data-pid]').forEach(function(b){
    if(b.disabled)return; // leave out-of-stock buttons alone
    var lbl=inCartLabel(b.getAttribute('data-pid'));
    if(lbl){b.textContent=lbl;b.classList.add('added');}
    else{b.textContent=b.getAttribute('data-lbl')||'Add to Cart';b.classList.remove('added');}
  });
}
// Returns true if the item was successfully added, false otherwise.
// Checks for an existing cart FIRST and adds to it; only creates a new cart if
// none exists. (Creating-first caused a 422 "cart already exists" error on every
// add after the first, flooding the console.)
async function addToCartSilent(id){
  try{
    var ex=await fetch('/api/storefront/carts',{credentials:'same-origin'}).then(function(x){return x.ok?x.json():null;}).catch(function(){return null;});
    if(ex&&ex.length){
      // Add to the existing cart
      var r2=await fetch('/api/storefront/carts/'+ex[0].id+'/items',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({lineItems:[{quantity:1,productId:id}]})});
      return r2.ok;
    }
    // No cart yet \u2014 create one
    var r=await fetch('/api/storefront/carts',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({lineItems:[{quantity:1,productId:id}]})});
    return r.ok;
  }catch(e){return false;}
}
window.fpAdd=async function(id,price,name,bid){
  var b=$(bid);if(b){b.disabled=true;b.textContent='Adding...';}
  var ok=await addToCartSilent(id);
  if(!ok){
    if(b){b.textContent=b.getAttribute('data-lbl')||'Add to Cart';b.disabled=false;}
    toast('Couldn\u2019t add to cart \u2014 item may be unavailable');
    return;
  }
  if(!CART[id])CART[id]={name:name,price:price,qty:0};
  CART[id].qty++;
  CART_QTY[id]=(CART_QTY[id]||0)+1;
  if(b)b.disabled=false;
  refreshCartButtons(id);
  await loadServerCart();   // re-read the real cart so the bar shows the true total
  updateCartBar();toast('Added to cart');
};
function updateCartBar(){
  // Use the real BigCommerce cart totals (loaded via loadServerCart), which
  // include items added in this session AND items already in the cart / added
  // elsewhere \u2014 not just the session-only CART object.
  var c=CART_TOTAL_QTY,t=CART_TOTAL_AMT;
  [].slice.call(document.querySelectorAll('.cart-quantity')).forEach(function(el){
    el.textContent=c;
    el.classList.toggle('countPill--positive',c>0);
  });
  $('fp-cart-count').textContent=c+(c===1?' item':' items');
  $('fp-cart-total').textContent='$'+(t||0).toFixed(2);
  $('fp-checkout').classList.toggle('visible',c>0);
}
function toast(msg){var t=$('fp-toast');t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},2200);}
// ==================== CONTACT FOR PRICING ====================
// Call-for-pricing products (BigCommerce availability=disabled) get a "CONTACT
// FOR PRICING" tile/PDP button that opens the Klaviyo "Special Order" form
// (form id YyRARa \u2014 the SAME form the theme's .klaviyo_form_trigger uses).
// Best-effort prefill of the form's "Product Name and SKU" field from the
// clicked product (on a PDP the theme also prefills it, harmless if both run).
window.fpContactForPricing=function(pid,name,sku){
  window._klOnsite=window._klOnsite||[];
  window._klOnsite.push(['openForm','YyRARa']);
  var val=((sku?sku+' - ':'')+(name||'')).trim();
  if(!val)return;
  var tries=0,iv=setInterval(function(){
    if(++tries>25){clearInterval(iv);return;}
    var form=[].slice.call(document.querySelectorAll('form.klaviyo-form')).filter(function(f){
      return /product\s*name/i.test(f.innerText||'')&&f.offsetParent!==null;
    })[0];
    if(!form)return;
    var input=form.querySelector('input[type="text"],input[type="search"],input:not([type])');
    if(!input)return;
    try{
      var setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
      setter.call(input,val);
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.dispatchEvent(new Event('change',{bubbles:true}));
    }catch(e){input.value=val;}
    clearInterval(iv);
  },150);
};
// The theme's PDP "Contact For Pricing" button is a DEAD mailto: link
// (a.custom-contact-us-btn) \u2014 clicking it does nothing on desktops with no mail
// handler. Intercept it (plus the hidden "Special Order" trigger) and open the
// Klaviyo Special Order form instead. Delegated + capture so it wins the click.
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('a.custom-contact-us-btn');
  if(!t)return;
  if(!/contact\s*for\s*pric|special\s*order/i.test((t.textContent||'').replace(/\s+/g,' ')))return;
  e.preventDefault();
  var skuEl=document.querySelector('.title-sku span,.productView-info [data-product-sku],.productView .sku');
  var nameEl=document.querySelector('h1.productView-title,.productView-title');
  window.fpContactForPricing(0,(nameEl?nameEl.textContent:''),(skuEl?skuEl.textContent:''));
},true);
// Copy a product's coupon code to the clipboard with brief "Copied!" feedback.
window.fpCopyProductCoupon=function(e,el){
  e.stopPropagation();           // don't trigger the tile's quick-view
  e.preventDefault();
  var code=el.getAttribute('data-code')||'';
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(code).catch(function(){});
  }
  var codeEl=el.querySelector('.cc-code');
  var hintEl=el.querySelector('.cc-hint');
  if(codeEl&&hintEl){
    var pc=codeEl.textContent, ph=hintEl.textContent;
    el.classList.add('copied');
    codeEl.textContent='\u2713 Copied!';
    hintEl.textContent='';
    setTimeout(function(){codeEl.textContent=pc;hintEl.textContent=ph;el.classList.remove('copied');},1200);
  }
  toast('Coupon '+code+' copied');
};

// ==================== FAQS ====================
function renderFAQs(){
  var w=$('fp-faqs');
  if(!w)return; // not on the flyer page
  var list=FAQS.length?FAQS:FAQS_FALLBACK;
  if(!list.length){if(w.parentNode)w.parentNode.style.display='none';return;}
  w.innerHTML=list.map(function(f,i){
    return '<div class="fp-faq"><div class="fp-faq-q" onclick="fpFAQ('+i+')">'+esc(f.q)+'<span class="fp-faq-icon" id="fpfi-'+i+'">+</span></div><div class="fp-faq-a" id="fpfa-'+i+'"><div class="fp-faq-inner">'+f.a+'</div></div></div>';
  }).join('');
}
window.fpFAQ=function(i){$('fpfa-'+i).classList.toggle('open');$('fpfi-'+i).classList.toggle('open');};

// ==================== SECTION VIEW ALL TOGGLE ====================
window.fpToggleSection=function(gid,btn){
  // Expand/collapse is driven by CSS off the data-ex attribute
  // (see .fp-rich-grid[data-ex="1"]). No inline widths here \u2014 the old code forced
  // every tile to a fixed 200px on desktop, which shrank and left-aligned them on
  // wide screens. CSS now lays out a responsive grid on expand instead.
  var g=$(gid);if(!g)return;
  var ex=g.getAttribute('data-ex')==='1';
  if(!ex){
    g.setAttribute('data-ex','1');
    btn.textContent='COLLAPSE';btn.classList.add('expanded');
  }else{
    g.setAttribute('data-ex','0');
    btn.textContent='VIEW ALL';btn.classList.remove('expanded');
  }
  // Arrows only make sense on a collapsed horizontal strip \u2014 refresh this one.
  refreshScrollArrows(g);
  // Show/hide the Load More button for this section (expanded = button mode).
  if(PAGERS[gid]){ if(typeof updateLoadMore==='function')updateLoadMore(gid); }
  else if(typeof BRAND_STRIP_STATE!=='undefined'&&BRAND_STRIP_STATE[gid]){ if(typeof updateBrandLoadMore==='function')updateBrandLoadMore(gid); }
};

// ==================== SHARED SCROLL ARROWS ====================
// Overlays left/right chevrons on every horizontal product strip (.fp-rich-grid),
// reusing the flyer-arrow style. Arrows show only when the strip overflows AND is
// collapsed; they hide when expanded (VIEW ALL) and auto-hide at each end. Runs
// once after render and is idempotent (safe to re-run after lazy-load appends).
//
// FIX (right-arrow-missing-for-mouse-users): product sections render skeletons
// first, then inject the real tiles asynchronously. The old code ran its single
// refreshScrollArrows() while the strip was still empty/skeleton (so scrollWidth
// didn't overflow yet \u2192 right arrow hidden), early-returned for already-wrapped
// grids on later runs, and only re-checked on 'scroll'/'resize'. A trackpad's
// tiny horizontal nudge fired 'scroll' and revealed the arrow, but a regular
// mouse never did. We now (1) re-check already-wrapped strips on every run,
// (2) watch each strip's childList so the arrows re-check the instant tiles are
// injected/lazy-loaded, and (3) bind the resize handler once.
function setupScrollArrows(){
  if(!getSetting('enable_scroll_arrows',true))return;

  // Attach load-listeners to any not-yet-wired images so the arrows re-check as
  // images size in (idempotent \u2014 each <img> is wired at most once).
  function wireImgs(grid){
    grid.querySelectorAll('img').forEach(function(img){
      if(img.getAttribute('data-fp-arrowimg'))return;
      img.setAttribute('data-fp-arrowimg','1');
      if(!img.complete)img.addEventListener('load',function(){refreshScrollArrows(grid);},{once:true});
    });
  }

  document.querySelectorAll('.fp-rich-grid, .fp-countdown-grid').forEach(function(grid){
    // Already wrapped: tiles may have been injected/lazy-loaded since the last
    // run \u2014 re-check (and wire any new images), then bail.
    if(grid.parentNode&&grid.parentNode.classList.contains('fp-scroll-wrap')){
      wireImgs(grid);
      refreshScrollArrows(grid);
      return;
    }
    var wrap=document.createElement('div');
    wrap.className='fp-scroll-wrap';
    grid.parentNode.insertBefore(wrap,grid);
    wrap.appendChild(grid);
    var L=document.createElement('button');
    L.className='fp-scroll-arrow fp-scroll-arrow-l';L.setAttribute('aria-label','Scroll left');L.innerHTML='\u2039';L.hidden=true;
    var R=document.createElement('button');
    R.className='fp-scroll-arrow fp-scroll-arrow-r';R.setAttribute('aria-label','Scroll right');R.innerHTML='\u203a';R.hidden=true;
    wrap.appendChild(L);wrap.appendChild(R);
    L.onclick=function(){grid.scrollBy({left:-Math.round(grid.clientWidth*0.8),behavior:'smooth'});};
    R.onclick=function(){grid.scrollBy({left:Math.round(grid.clientWidth*0.8),behavior:'smooth'});};
    grid.addEventListener('scroll',function(){refreshScrollArrows(grid);},{passive:true});
    wireImgs(grid);

    // THE FIX: re-check whenever the strip's contents change. Sections render
    // skeletons first, then inject the real tiles async, so the initial refresh
    // ran on an empty/skeleton strip and hid the right arrow until a scroll/resize
    // fired. Watching childList catches the tile injection directly (also lazy-load
    // appends, brand filtering, and VIEW ALL expand/collapse).
    if('MutationObserver' in window){
      var mo=new MutationObserver(function(){ wireImgs(grid); refreshScrollArrows(grid); });
      mo.observe(grid,{childList:true});
    }

    refreshScrollArrows(grid);
    // Belt-and-suspenders: re-check after the first layout/paint in case tiles
    // were injected synchronously right before this ran.
    if(window.requestAnimationFrame)requestAnimationFrame(function(){refreshScrollArrows(grid);});
    setTimeout(function(){refreshScrollArrows(grid);},80);
  });

  // Bind the global resize handler ONCE (setupScrollArrows is called ~7\u00d7; the old
  // code re-added a duplicate resize listener every time it ran).
  if(!setupScrollArrows._resizeBound){
    setupScrollArrows._resizeBound=true;
    window.addEventListener('resize',function(){
      document.querySelectorAll('.fp-rich-grid, .fp-countdown-grid').forEach(refreshScrollArrows);
    });
  }
}

function refreshScrollArrows(grid){
  if(!grid)return;
  var wrap=grid.parentNode;
  if(!wrap||!wrap.classList.contains('fp-scroll-wrap'))return;
  var L=wrap.querySelector('.fp-scroll-arrow-l'), R=wrap.querySelector('.fp-scroll-arrow-r');
  if(!L||!R)return;
  var expanded=grid.getAttribute('data-ex')==='1';
  var overflow=grid.scrollWidth>grid.clientWidth+4;
  if(expanded||!overflow){ L.hidden=true; R.hidden=true; return; }
  var max=grid.scrollWidth-grid.clientWidth-2;
  L.hidden = grid.scrollLeft<=2;
  R.hidden = grid.scrollLeft>=max;
}

// ==================== ENDING SOON ====================
function renderEndingSoon(){
  var urgent=[];
  BRANDS_DEALS.forEach(function(b){b.deals.forEach(function(d){if(d.urgent)urgent.push(b.name+' \u2014 '+d.offer+(d.exp?' ends '+d.exp:''));});});
  if(SECTION_SEQUENCING['endingSoon']===false)urgent=fpSeededShuffle(urgent,fpFreshSeed('endingSoon')); // rotate which surface
  var el=$('fp-ending-sub');if(el)el.textContent=urgent.length?urgent.slice(0,3).join(' \u00b7 '):'Check current deals for expiry dates';
}

// ==================== SAVE SCROLL POSITION ====================
function setupScrollSave(){
  if(!getSetting('enable_save_scroll_position',true))return;
  // Restore
  try{
    var pos=sessionStorage.getItem('fp_scroll');
    if(pos){var n=parseInt(pos);if(!isNaN(n))setTimeout(function(){window.scrollTo(0,n);},800);}
  }catch(e){}
  // Save throttled
  var st=null;
  window.addEventListener('scroll',function(){
    if(st)clearTimeout(st);
    st=setTimeout(function(){try{sessionStorage.setItem('fp_scroll',window.scrollY);}catch(e){}},300);
  });
}

// ==================== CONTAINER FIX ====================
function fixContainer(){
  var el=document.querySelector('.flyers-page');if(!el)return;
  var node=el;
  for(var i=0;i<10;i++){
    node=node.parentElement;if(!node||node.tagName==='BODY')break;
    if(node.classList&&node.classList.contains('container')){
      node.style.setProperty('max-width','100%','important');
      node.style.setProperty('margin-left','0','important');
      node.style.setProperty('margin-right','0','important');
      var pad=window.innerWidth>=768?'30px':'0px';
      node.style.setProperty('padding-left',pad,'important');
      node.style.setProperty('padding-right',pad,'important');
      break;
    }
  }
}

// ==================== INIT ====================
async function init(){
  // The flyer script is loaded site-wide via Script Manager, but the flyer
  // markup only exists on the flyer page. Bail early everywhere else so we
  // don't fetch CSVs or run renderers against elements that aren't present
  // (which throws "Cannot set properties of null" on category/product/etc.).
  if(!document.querySelector('.flyers-page')){return;}
  if(document.getElementById('atlas-sale-page')){return;} // v156: the /sale/ page has its own renderer (fpSalePage, end of file)
  console.log('[Atlas Flyers] Starting...');
  fixContainer();
  // 1) Fetch settings + brand styles first (needed everywhere)
  var [settingsRows,brandStylesRows]=await Promise.all([
    fetchCSV('settings',GIDS.settings),
    fetchCSV('brandStyles',GIDS.brandStyles)
  ]);
  // Parse settings
  settingsRows.forEach(function(r){
    var k=(r['Setting Name']||r['setting']||r['key']||'').trim();
    var v=(r['Value']||r['value']||'').trim();
    if(k)SETTINGS[k]=v;
  });
  // Parse brand styles
  brandStylesRows.forEach(function(r){
    var k=(r['Brand ID']||r['brandKey']||r['key']||'').toLowerCase().trim();
    if(!k)return;
    BRAND_STYLES[k]={
      key:k,
      name:r['Brand Name']||r['name']||k,
      logoUrl:r['Logo Image URL']||r['logoUrl']||'',
      brandIconUrl:r['Brand Icon URL']||r['imageUrl']||'',
      accentBg:r['Background Color']||r['accentBg']||'#1a1a1a',
      accentText:r['Text Color']||r['accentText']||'#ffffff'
    };
  });
  console.log('[Atlas Flyers] Settings:',Object.keys(SETTINGS).length,'Brand styles:',Object.keys(BRAND_STYLES).length);

  // Apply global colors
  if(SETTINGS.global_accent_color)document.documentElement.style.setProperty('--accent',SETTINGS.global_accent_color);
  if(SETTINGS.global_dark_color)document.documentElement.style.setProperty('--dark',SETTINGS.global_dark_color);

  renderFAQs();
  setupScrollSave();

  // 2) Fetch all other CSVs in parallel (plus the live cart, so tiles can show "in cart")
  var keys=['flyerTabs','shopByBrand','bundles','coupons','trendingProducts','trendingDeals','newFeatured','topSearched','flashSales','priceDrop','bogo','hotDeals','under99','freeKit','freeBattery','atlasExclusive','countdown','dealOfDay','staffPicks','lastChance','videoSection','shopByTrade','tradeDeals','toolStorage','makitaKits','stihlSaws','bonusGoods','dewaltKits','milwaukeeKits','festoolKits','hoseKits','giftDeals','sawstopDeals','dewaltBF','promoBanners','faqs','sectionOrder','allCoupons','holidayCoupons'];
  var promises=keys.map(function(k){return fetchCSV(k,GIDS[k]);});
  var results=await Promise.all(promises.concat([loadServerCart()]));
  keys.forEach(function(k,i){SECTION_DATA[k]=results[i]||[];});
  console.log('[Atlas Flyers] All CSVs loaded');

  // 2.1) Build the per-product coupon lookup from the "All Coupon Codes" tab.
  // Columns: "Big Commerce Product ID" + "Coupon Code". The ID cell may contain
  // a SINGLE id or a COMMA-SEPARATED LIST of ids (like the brand tabs) \u2014 every
  // id in the list gets mapped to that row's code. Blank ids are ignored.
  PRODUCT_COUPONS={};
  var couponIdOrder=[];           // preserves sheet order, de-duped
  var seenCoupon={};
  (SECTION_DATA.allCoupons||[]).forEach(function(r){
    var idCell=(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').toString();
    var code=(r['Coupon Code']||'').toString().trim();
    idCell.split(',').forEach(function(pid){
      pid=pid.trim();
      if(!pid)return;
      if(code)PRODUCT_COUPONS[pid]=code; // \u2702 sticker only when a code is typed
      if(!seenCoupon[pid]){seenCoupon[pid]=1;couponIdOrder.push(pid);} // product shows regardless
    });
  });
  COUPON_PRODUCT_IDS=couponIdOrder;
  // Synthetic rows so the Monthly Flyer section renders through the generic
  // section renderer (paging, scroll, View All) exactly like other sections.
  // v155: the deals page BLACK FRIDAY section shows only rows marked "yes" in the tab's "Deals Page" column
  // (the coupon items); /monthlyflyer/ still shows every row. No "Deals Page" column or no "yes" anywhere = all rows, as before.
  var mfDealIds=[],mfDealSeen={},mfHasFlag=false;
  (SECTION_DATA.allCoupons||[]).forEach(function(r){
    if(!/^y(es)?$/i.test(String(r['Deals Page']||'').trim()))return;mfHasFlag=true;
    String(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').split(',').forEach(function(pid){pid=pid.trim();if(pid&&!mfDealSeen[pid]){mfDealSeen[pid]=1;mfDealIds.push(pid);}});
  });
  SECTION_DATA.monthlyFlyer=(mfHasFlag?mfDealIds:couponIdOrder).map(function(id){return {'Product ID':id};});
  // v194: HOLIDAY section (December flyer) from the "Holiday Flyer Deals" tab. Same rule as above: rows marked "yes" in
  // "Deals Page", or every row when none is marked. An empty tab = no section.
  var hfDealIds=[],hfAllIds=[],hfSeenDeal={},hfSeenAll={},hfHasFlag=false;
  (SECTION_DATA.holidayCoupons||[]).forEach(function(r){
    var yes=/^y(es)?$/i.test(String(r['Deals Page']||'').trim());if(yes)hfHasFlag=true;
    String(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').split(',').forEach(function(pid){pid=pid.trim();if(!pid)return;
      if(!hfSeenAll[pid]){hfSeenAll[pid]=1;hfAllIds.push(pid);}
      if(yes&&!hfSeenDeal[pid]){hfSeenDeal[pid]=1;hfDealIds.push(pid);}});
  });
  SECTION_DATA.holidayFlyer=(hfHasFlag?hfDealIds:hfAllIds).map(function(id){return {'Product ID':id};});

  // (Brand injection runs later, after BRANDS_DEALS is parsed \u2014 see below.)

  // 2.5) Parse FAQs from sheet (overrides hardcoded fallback)
  var faqRows=SECTION_DATA.faqs||[];
  var parsedFaqs=faqRows.map(function(r){
    return {
      q:r['Question']||r['question']||'',
      a:r['Answer']||r['answer']||'',
      order:parseFloat(r['Order']||r['order']||0)||9999,
      active:(r['Active']||r['active']||'yes').toString().toLowerCase()
    };
  }).filter(function(f){return f.q&&f.a&&f.active!=='no'&&f.active!=='false';});
  parsedFaqs.sort(function(a,b){return a.order-b.order;});
  if(parsedFaqs.length){FAQS=parsedFaqs;renderFAQs();}

  // 3) Process Shop by Brand
  BRANDS_DEALS=parseShopByBrand(SECTION_DATA.shopByBrand||[]);
  // Inject coupon products into matching brand "Shop All" groups (no dup) before render.
  await injectCouponProductsIntoBrandDeals();

  // 4) Render synchronous bits (no product fetching needed yet)
  renderFlyerTabs();
  renderHero();
  renderChips();
  renderEndingSoon();
  renderCoupons();
  renderVideos();
  // renderTrades() moved: v102 renders it after renderBrandRows (shared strip engine)
  fpPageCss();
  fpEnsureSection('toolStorage','TOOL STORAGE'); // v113: sections with no container in the page HTML
  fpEnsureSection('makitaKits','BLACK FRIDAY BUNDLES'); // v116
  fpEnsureSection('stihlSaws','STIHL CHAINSAW DEALS'); // v124
  fpEnsureSection('dewaltBF','DEWALT BLACK FRIDAY ONLINE ONLY DEALS'); // v161
  fpEnsureSection('holidayFlyer','HOLIDAY FLYER'); // v194: December flyer section (title + order come from the Section order tab)
  fpEnsureSection('dewaltKits','BLACK FRIDAY DEWALT KITS'); // v144
  fpEnsureSection('milwaukeeKits','BLACK FRIDAY MILWAUKEE KITS'); // v144
  fpEnsureSection('festoolKits','BLACK FRIDAY FESTOOL BUNDLES'); // v144
  fpEnsureSection('hoseKits','FREE AIR HOSE'); // v149
  fpEnsureSection('bonusGoods','BONUS GOODS'); // v135
  fpEnsureTradeSection();
  fpEnsureTagSection('giftDeals'); // v145
  fpEnsureTagSection('sawstopDeals'); // v146
  applySectionOrder();

  // Sections are now ordered and the empty ones hidden \u2014 reveal the page (it was
  // held at opacity:0 by the .flyers-page:not(.fp-ready) rule in the widget CSS).
  // This stops the flash where default-order headers (e.g. "Deal of the Day")
  // briefly appeared before the JS reordered/hid them. Product grids inside still
  // fill in via their skeletons/lazy-load; brand deals still arrive last by design.
  var fpPage=document.querySelector('.flyers-page');
  if(fpPage)fpPage.classList.add('fp-ready');
  try{window.__fpDeepAlign&&window.__fpDeepAlign(true);}catch(e){}

  // 5) Render product-heavy sections (above-fold first, lazy rest)
  await Promise.all([
    renderCountdown(),
    renderRecent()
  ]);

  // 6) Lazy-load remaining product grids
  setupLazyLoad();

  // 7) Async: bundles, staff picks, shop-by-brand rows (don't block)
  renderBundles();
  renderStaff();
  renderBrandRows().then(function(){return renderTrades();}).then(function(){return renderTradeDeals();}).then(function(){return renderTagSections();}).catch(function(e){console.warn("[Atlas Flyers] trades/platform rows:",e&&e.message);});

  // Wrap any horizontal product strips with scroll arrows (idempotent; also
  // called by the section/brand renderers as they populate on scroll).
  setupScrollArrows();

  // Reflect the real cart total in the sticky bar on load (in case the visitor
  // arrived with items already in their cart).
  updateCartBar();

  console.log('[Atlas Flyers] Init complete');

  // ---- Keep the flyer's cart UI (footer + tile buttons) in sync when the cart
  // changes outside the flyer \u2014 e.g. an item removed in the theme's own cart
  // drawer. Re-reads the real BC cart and re-paints. Debounced + guarded so it
  // never piles up requests or slows the page.
  var _resyncing=false, _resyncT=null;
  async function resyncCart(){
    if(_resyncing)return;            // never overlap reads
    _resyncing=true;
    try{ await loadServerCart(); updateCartBar(); applyCartStateToButtons(); }
    catch(e){}
    _resyncing=false;
  }
  function resyncSoon(){             // collapse rapid triggers into one read
    clearTimeout(_resyncT);
    _resyncT=setTimeout(resyncCart,400); // ~400ms: lets BC settle the cart server-side first
  }
  // Re-sync when the shopper returns to the page (covers drawer edits, other
  // tabs, and back-from-checkout). Reliable, costs nothing until it fires.
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState==='visible')resyncSoon();
  });
  window.addEventListener('pageshow',resyncSoon);
  // Detect cart-changing API calls (add/remove/update) and re-sync shortly
  // after. Only acts on cart URLs with a non-GET method; everything else passes
  // straight through, so no overhead is added to other requests.
  function isCartMutation(url,method){
    return typeof url==='string'
      && url.indexOf('/api/storefront/cart')!==-1
      && String(method||'GET').toUpperCase()!=='GET';
  }
  // PRIMARY trigger \u2014 the theme's cart drawer (add/remove) uses XHR, so this is
  // the path that actually fires on a drawer edit.
  if(window.XMLHttpRequest&&XMLHttpRequest.prototype){
    var _xhrOpen=XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open=function(method,url){
      try{ if(isCartMutation(url,method)) this.addEventListener('loadend',resyncSoon); }catch(e){}
      return _xhrOpen.apply(this,arguments);
    };
  }
  // Secondary trigger \u2014 covers any cart calls made via fetch().
  if(window.fetch){
    var _origFetch=window.fetch;
    window.fetch=function(){
      var u=(arguments[0]&&arguments[0].url)||arguments[0]||'';
      var m=(arguments[1]&&arguments[1].method)||(arguments[0]&&arguments[0].method)||'GET';
      var p=_origFetch.apply(this,arguments);
      try{ if(isCartMutation(u,m)) p.then(function(){resyncSoon();},function(){}); }catch(e){}
      return p;
    };
  }
}

// Run
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();


// ==================== DEEP-LINK: ?section= (ad / email landing) ====================
// Jump straight to a section on load \u2014 even one with NO flyer tab and even one not
// listed in SECTION_ID_TO_DOM (e.g. faqs). URL: /flyers-and-deals/?section=<key>
//   <key> = Section ID (hotDeals), a DOM key (faqs -> #fp-sec-faqs), a Display Name,
//   or a Brand ID. Case/space-forgiving.
// Sections render async AND shift as more load above, AND the page restores a saved
// scroll pos (fp_scroll) ~800ms after load. So we CONTINUOUSLY re-align to the target
// until it holds \u2014 lands fast and overrides both the drift and the restore.
function fpResolveSection(bk){
  if(!bk) return null;
  var raw=String(bk).trim(), key=raw.toLowerCase().replace(/\s+/g,' ').trim();
  var t=document.querySelector('.fp-brow[data-bk="'+key+'"]');
  if(!t && SECTION_NAME_TO_DOM[key]) t=document.getElementById(SECTION_NAME_TO_DOM[key]);
  if(!t && SECTION_ID_TO_DOM[raw])   t=document.getElementById(SECTION_ID_TO_DOM[raw]);
  if(!t){ for(var k in SECTION_ID_TO_DOM){ if(k.toLowerCase()===key){ t=document.getElementById(SECTION_ID_TO_DOM[k]); break; } } }
  if(!t) t=document.getElementById('fp-sec-'+raw);   // direct DOM-id fallback (covers sections not in the map)
  if(!t) t=document.getElementById(raw);             // last resort: literal id
  return t;
}
function fpSectionOffset(){
  var offset=0, hdr=document.querySelector('.sticky-header');
  if(hdr) offset=hdr.getBoundingClientRect().bottom;
  if(offset<=0){
    var els=document.querySelectorAll('body *');
    for(var i=0;i<els.length;i++){
      var s=getComputedStyle(els[i]);
      if(s.position==='fixed'||s.position==='sticky'){
        var rc=els[i].getBoundingClientRect();
        if(rc.top<=2 && rc.height>0 && rc.height<200 && rc.width>window.innerWidth*0.5 && rc.bottom>offset) offset=rc.bottom;
      }
    }
  }
  return Math.max(0,Math.min(offset,300));
}
function fpScrollToSectionKey(bk){
  var t=fpResolveSection(bk); if(!t) return false;
  var y=Math.max(0, window.pageYOffset+t.getBoundingClientRect().top-fpSectionOffset()-8);
  window.scrollTo({top:y,behavior:'smooth'});
  return true;
}
window.fpScrollToSectionKey=fpScrollToSectionKey;
(function initSectionDeepLink(){
  var m=/[?&]section=([^&#]+)/.exec(location.search); if(!m) return;
  var bk=decodeURIComponent(m[1].replace(/\+/g,' '));
  try{ sessionStorage.removeItem('fp_scroll'); }catch(e){}
  var done=false,t0=Date.now(),lastRun=0,lastInputAt=0,ourWriteAt=0,userScrolled=false,mo=null,ro=null;
  // v138: ANY visitor input (finger drag, wheel, key, click) hands the page back for good.
  ['wheel','touchstart','touchmove','keydown','mousedown','pointerdown'].forEach(function(ev){window.addEventListener(ev,function(){lastInputAt=Date.now();userScrolled=true;},{passive:true,capture:true});});
  window.addEventListener('scroll',function(){var now=Date.now();if(now-ourWriteAt<120)return;if(now-lastInputAt<800)userScrolled=true;},{passive:true});
  function align(force){
    if(userScrolled||(!force&&(done||Date.now()-t0>45000))){done=true;if(mo)mo.disconnect();if(ro)ro.disconnect();return;}
    if(!force){var n=performance.now();if(n-lastRun<50)return;lastRun=n;}
    var el=fpResolveSection(bk); if(!el)return;
    var r=el.getBoundingClientRect(); if(r.height<40)return;
    var maxY=Math.max(0,(document.documentElement.scrollHeight||0)-window.innerHeight);
    var want=Math.min(maxY,Math.max(0,r.top+window.pageYOffset-fpSectionOffset()-8));
    if(Math.abs(window.pageYOffset-want)>4){ourWriteAt=Date.now();window.scrollTo({top:want,behavior:'auto'});}
  }
  window.__fpDeepAlign=align;
  // v136: hide the page under a plain cover while it settles, so the visitor sees one clean
  // landing instead of the 2-3 jumps as sections above the target load. Lifts once the
  // page height and target have held still for 1.2s, on any user input, or after 5s at most.
  // v149: the branded cover shows only on the visitor's FIRST section link in a browser session.
  // Later section links in the same session skip it (the page data is already saved in the browser,
  // so it builds fast); the page still lands on the section.
  var covSeen=false;try{covSeen=sessionStorage.getItem('fp_deep_cover_seen')==='1';sessionStorage.setItem('fp_deep_cover_seen','1');}catch(e){}
  var cov=document.createElement('div');
  cov.id='fp-deep-cover';
  // v140: branded cover (black, Atlas logo, red sweep bar) instead of the plain grey text
  cov.style.cssText='position:fixed;inset:0;background:radial-gradient(circle at 50% 40%,#2a2a2a 0,#0d0d0d 70%);z-index:2147483000;opacity:1;transition:opacity .25s ease;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;font:700 15px/1.2 Arial,sans-serif;color:#fff;letter-spacing:2px;text-transform:uppercase';
  // v143: the red bar fills left to right like a progress bar (timer below, eases toward 92%), then fills to 100% when the page shows
  cov.innerHTML='<style>@keyframes fpCovPulse{0%,100%{opacity:.55}50%{opacity:1}}</style>'+
    '<img src="https://cdn11.bigcommerce.com/s-c7n52h/product_images/atlas_tools_machinery_logo_primary_1752526051__27052.png" alt="Atlas Tools and Machinery" style="width:220px;max-width:60vw;height:auto">'+
    '<div style="position:relative;width:240px;max-width:62vw;height:4px;border-radius:2px;background:rgba(255,255,255,.15);overflow:hidden"><div id="fp-cov-fill" style="position:absolute;top:0;left:0;width:0;height:100%;border-radius:2px;background:#e31b23;transition:width .2s linear"></div></div>'+
    '<div style="animation:fpCovPulse 1.6s ease-in-out infinite">Loading Atlas Deals Center</div>';
  if(covSeen)cov.style.display='none'; // v149: repeat section link in this session: no cover
  (document.body||document.documentElement).appendChild(cov);
  var covT0=Date.now(),covTick=setInterval(function(){
    var f=document.getElementById('fp-cov-fill');
    if(!f||lifted){clearInterval(covTick);return;}
    f.style.width=(92*(1-Math.exp(-(Date.now()-covT0)/1700))).toFixed(1)+'%';
  },100);
  var stableSince=0,lifted=false,lastH=0;
  // v138: once the page is shown, stop re-aligning entirely (it was snapping the page back while the visitor scrolled).
  function lift(){ if(lifted)return; lifted=true; done=true; if(mo)mo.disconnect(); if(ro)ro.disconnect();
    var fill=document.getElementById('fp-cov-fill');
    if(fill){ fill.style.transition='width .25s ease-out'; fill.style.width='100%'; }
    setTimeout(function(){ cov.style.opacity='0'; },fill?260:0);
    setTimeout(function(){ if(cov.parentNode)cov.parentNode.removeChild(cov); },fill?520:250); }
  ['wheel','touchstart','keydown','mousedown'].forEach(function(ev){window.addEventListener(ev,lift,{passive:true,once:true});});
  setTimeout(lift,5000);
  (function watch(){
    if(lifted)return;
    var el=fpResolveSection(bk), h=document.documentElement.scrollHeight||0;
    if(el && el.getBoundingClientRect().height>=40 && h===lastH){
      var maxY=Math.max(0,h-window.innerHeight);
      var want=Math.min(maxY,Math.max(0,el.getBoundingClientRect().top+window.pageYOffset-fpSectionOffset()-8));
      if(Math.abs(window.pageYOffset-want)<=4){ if(!stableSince)stableSince=Date.now(); else if(Date.now()-stableSince>=1200){lift();return;} }
      else stableSince=0;
    } else stableSince=0;
    lastH=h;
    setTimeout(watch,100);
  })();
  mo=new MutationObserver(function(){align(false);});
  mo.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','hidden']});
  if('ResizeObserver' in window){ro=new ResizeObserver(function(){align(false);});ro.observe(document.body||document.documentElement);}
  document.addEventListener('load',function(){align(false);},true);
  align(false);
})();


// ==================== FAIL-OPEN REVEAL ====================
// Never leave the flyer page blank: init() only reveals the page after the
// Google Sheets CSVs load, so a Google outage (9 Jul 2026) blanked the page.
// If the page is still hidden 6s after this script runs, reveal it as-is.
setTimeout(function(){
  var fp=document.querySelector('.flyers-page');
  if(fp&&!fp.classList.contains('fp-ready')){
    fp.classList.add('fp-ready');
    console.warn('[Atlas Flyers] fail-open reveal (init incomplete)');
  }
},6000);

// Site-wide fixes (every page this script runs on):
// - The Brands mega-menu template ships its OWN "View All Brands" item
//   (li.view-all-brands -> /brands/), so the header-injected .mega-view-all
//   pill duplicated it there. Hide ours in the Brands menu only.
// - The floating Express Checkout cart bar (.fp-checkout) is DESKTOP-ONLY:
//   hidden below 992px (the theme's desktop breakpoint). !important beats the
//   JS that toggles the bar's inline display when the cart has items.
(function(){
  if(document.getElementById('fp-brands-vab-fix'))return;
  var st=document.createElement('style');
  st.id='fp-brands-vab-fix';
  // mobile right-sway fix (console-proven 14 Jul): the hero slick's next
  // arrow sits 80px past the right edge (uncontained ancestors), letting the
  // page pan right. Belongs in theme fp-tile-css at the next theme rev.
  st.textContent='@media(max-width:767px){html,body{overflow-x:hidden}}'
    // v172 (a) desktop mega menu: long names ran into the next column at narrower
    // window widths (each name is kept on one line, and the links are auto width, so
    // nothing held them inside their 20% column). Names now wrap inside their own
    // column and the rows stay level.
    +'@media(min-width:992px){.nav-pages-container .navPage-subMenu .navPage-subMenu-list{display:flex!important;flex-wrap:wrap;max-height:none!important;overflow:visible!important}'
    +'.nav-pages-container .navPage-subMenu .navPage-subMenu-list>.navPage-subMenu-item{float:none!important;white-space:normal!important}'
    +'.nav-pages-container .navPage-subMenu .navPage-subMenu-list>.navPage-subMenu-item>.navPages-action{white-space:normal!important;max-width:100%}'
    +'.nav-pages-container .navPage-subMenu .navPage-subMenu-list>.navPage-subMenu-item>.navPages-action>.sub-categories-title{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;padding-right:14px}}'
    // v172 (b) header search hint ("Search the World's Best Tool Store"): the end of
    // the first line slid under the red search button at some widths. Keep it clear.
    +'.form-field>.placeholder>.title{box-sizing:border-box!important;padding-right:16px!important}'
    // v172 (c) SKU line on product tiles: darker grey so it can be read (was #bbb)
    +'.fp-rich-sku{color:#767676!important}'
    +'.navPages-item.Brands .mega-view-all{display:none!important}'
    +'.fp-checkout{display:none!important}'
    // brand pages' Page Builder content ships a legacy mobile rule
    // (.brand-title-section-container div:not(.shortcode-layout){order:1})
    // written for the OLD tile markup \u2014 it scrambles richCard internals on
    // mobile (name+button jump above the pill/image). Pin our tiles' children
    // back to DOM order.
    +'@media(max-width:1023px){.brand-title-section-container .fp-rich>div,'
    +'.brand-title-section-container .fp-rich>a,'
    +'.brand-title-section-container .fp-rich>button{order:0!important}}'
    // mobile header MONTHLY FLYER chip: fills the empty gap between the Atlas
    // logo and the search icon (search-mobile is absolute right:50px w:60px).
    // Compact twin of the desktop .atlas-flyer-chip; drops "Monthly" <=430px.
    +'#fp-mob-flyer{display:none}'
    +'@media(max-width:990px){.middle-header{position:relative}'
    +'#fp-mob-flyer{display:inline-flex;align-items:center;gap:5px;position:absolute;right:98px;top:50%;transform:translateY(-50%);'
    +'border:1.5px solid #c10200;color:#fff;font:700 10.5px/1 Arial,sans-serif;text-transform:uppercase;letter-spacing:.3px;'
    +'padding:0 10px;height:30px;border-radius:18px!important;text-decoration:none;white-space:nowrap;z-index:60}'
    +'#fp-mob-flyer .material-icons{font-size:14px;color:#c10200}}'
    +'@media(max-width:430px){#fp-mob-flyer .fp-mf-long{display:none}}'
    // NOTIFY ME (Klaviyo back-in-stock) button + email modal
    +'.fp-rich-notify{background:#fff!important;color:#0f0f0f!important;border:1.5px solid #0f0f0f!important;cursor:pointer!important;opacity:1!important}'
    +'.fp-rich-notify.done{background:#e8f5ec!important;border-color:#1a8a3c!important;color:#1a8a3c!important;cursor:default!important}'
    +'#fp-notify-modal{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483002;display:flex;align-items:center;justify-content:center}'
    +'#fp-notify-modal .fp-nm-back{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.5)}'
    +'#fp-notify-modal .fp-nm-card{position:relative;background:#fff;border-radius:16px!important;box-shadow:0 20px 60px rgba(0,0,0,.3);padding:22px;width:420px;max-width:92vw;font-family:Roboto,Arial,sans-serif}'
    +'#fp-notify-modal h3{margin:0 0 4px;font-size:17px;font-weight:800}'
    +'#fp-notify-modal p{margin:0 0 14px;font-size:13px;color:#555}'
    +'#fp-notify-modal input{width:100%;padding:12px;border:1.5px solid #d5d5d2;border-radius:10px!important;font-size:14px;margin:0 0 12px;box-sizing:border-box}'
    +'#fp-notify-modal .fp-nm-err{color:#c10200;font-size:12px;margin:-6px 0 10px;display:none}'
    +'#fp-notify-modal .fp-nm-btns{display:flex;gap:10px;justify-content:flex-end}'
    +'#fp-notify-modal .fp-nm-btns button{border:none;border-radius:999px!important;padding:10px 20px;font-weight:700;cursor:pointer}'
    +'#fp-notify-modal .fp-nm-go{background:#0f0f0f;color:#fff}'
    +'#fp-notify-modal .fp-nm-x{background:#eee;color:#333}'
    +'.klaviyo-bis-trigger,[class*="klaviyo-bis"]{display:none!important}'
    +'body.fp-pdp-unavail #form-action-addToCart{display:none!important}'
    // the theme's OWN legacy notify button (custom-notification-btn) also pops
    // in the unavailable state \u2014 ours is the only notify UI (console-proven)
    +'.notify-me-btn-wrapper,.custom-notification-btn{display:none!important}'
    // /our-store/ ad landing: no breadcrumb (the WYSIWYG sanitizer strips
    // <style> from page bodies, so the hide lives here, path-scoped)
    +(location.pathname.indexOf('/our-store/')===0?'.breadcrumbs{display:none!important}.body{margin-top:8px!important}main.page{margin-top:0!important}':'');
  (document.head||document.documentElement).appendChild(st);
})();

// ==================== NOTIFY ME (Klaviyo Back in Stock) ====================
// Out-of-stock tiles/quick-view/PDP get a working NOTIFY ME: email -> Klaviyo
// client back-in-stock subscription (company M8tCJj; live "Back In Stock Flow
// - Standard" sends the email when BigCommerce inventory returns). The
// subscription needs the BC VARIANT entityId \u2014 resolved per click via GraphQL.
(function(){
  var KLAVIYO_COMPANY='M8tCJj';
  async function bcFirstVariantId(pid){
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN)return null;
    try{
      var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'query($p:Int!){site{product(entityId:$p){variants(first:1){edges{node{entityId}}}}}}',variables:{p:pid}})}).then(function(r){return r.ok?r.json():null;});
      var ed=d&&d.data&&d.data.site&&d.data.site.product&&d.data.site.product.variants.edges;
      return (ed&&ed[0])?ed[0].node.entityId:null;
    }catch(e){return null;}
  }
  // resolve the SELECTED variant on a PDP: selected option-value ids from the
  // form, matched against the product's variants via GraphQL
  async function fpSelectedVariantId(pid){
    try{
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      if(!STORE_TOKEN)return null;
      var sel=[];
      [].slice.call(document.querySelectorAll('[name^="attribute["]')).forEach(function(inp){
        if(inp.tagName==='SELECT'){if(inp.value&&/^\d+$/.test(inp.value))sel.push(parseInt(inp.value,10));}
        else if(inp.type==='radio'||inp.type==='checkbox'){if(inp.checked&&/^\d+$/.test(inp.value))sel.push(parseInt(inp.value,10));}
      });
      sel=sel.filter(function(n){return n>0;});
      if(!sel.length)return null;
      var q='query($p:Int!){site{product(entityId:$p){variants(first:250){edges{node{entityId options{edges{node{values{edges{node{entityId}}}}}}}}}}}}';
      var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:q,variables:{p:pid}})}).then(function(r){return r.ok?r.json():null;});
      var eds=(d&&d.data&&d.data.site&&d.data.site.product&&d.data.site.product.variants.edges)||[];
      var selSet={};
      sel.forEach(function(v){selSet[v]=1;});
      for(var i=0;i<eds.length;i++){
        var v=eds[i].node,vals=[];
        (v.options.edges||[]).forEach(function(o){(o.node.values.edges||[]).forEach(function(x){vals.push(x.node.entityId);});});
        if(vals.length&&vals.every(function(id){return selSet[id];}))return v.entityId;
      }
      return null;
    }catch(e){return null;}
  }
  window.fpNotifyMe=function(pid,btn,vidOverride){
    if(document.getElementById('fp-notify-modal'))return;
    var wrap=document.createElement('div');
    wrap.id='fp-notify-modal';
    wrap.innerHTML='<div class="fp-nm-back"></div><div class="fp-nm-card"><h3>Get notified</h3><p>Drop your email and we&#39;ll let you know the moment this is back in stock.</p><input type="email" placeholder="you@email.com" autocomplete="email"><div class="fp-nm-err">Please enter a valid email.</div><div class="fp-nm-btns"><button type="button" class="fp-nm-x">Cancel</button><button type="button" class="fp-nm-go">Notify Me</button></div></div>';
    document.body.appendChild(wrap);
    var input=wrap.querySelector('input');
    try{input.value=localStorage.getItem('fp_notify_email')||'';}catch(e){}
    function close(){if(wrap.parentNode)wrap.parentNode.removeChild(wrap);}
    wrap.querySelector('.fp-nm-back').addEventListener('click',close);
    wrap.querySelector('.fp-nm-x').addEventListener('click',close);
    try{input.focus();}catch(e){}
    async function submit(){
      var em=(input.value||'').trim();
      var err=wrap.querySelector('.fp-nm-err');
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}
      var go=wrap.querySelector('.fp-nm-go');
      go.disabled=true;go.textContent='Saving...';
      var vid=vidOverride||await bcFirstVariantId(parseInt(pid,10));
      var ok=false;
      if(vid){
        try{
          var r=await fetch('https://a.klaviyo.com/client/back-in-stock-subscriptions/?company_id='+KLAVIYO_COMPANY,{
            method:'POST',
            headers:{'Content-Type':'application/json','revision':'2024-10-15'},
            body:JSON.stringify({data:{type:'back-in-stock-subscription',attributes:{channels:['EMAIL'],profile:{data:{type:'profile',attributes:{email:em}}}},relationships:{variant:{data:{type:'catalog-variant',id:'$bigcommerce:::$default:::'+vid}}}}})
          });
          ok=(r.status===202||r.ok);
        }catch(e){}
      }
      if(ok){
        try{localStorage.setItem('fp_notify_email',em);}catch(e){}
        close();
        try{toast("You're on the list \u2014 we'll email you when it's back!");}catch(e){}
        if(btn){btn.textContent="\u2713 We'll Notify You";btn.classList.add('done');btn.disabled=true;btn.onclick=null;}
      }else{
        go.disabled=false;go.textContent='Notify Me';
        err.textContent='Something went wrong \u2014 please try again.';
        err.style.display='block';
      }
    }
    wrap.querySelector('.fp-nm-go').addEventListener('click',submit);
    input.addEventListener('keydown',function(e){if(e.key==='Enter')submit();});
  };
  // PDP notify \u2014 ONE owner, driven purely by BigCommerce state (v68):
  // Klaviyo's onsite button proved flaky (renders on some variant PDPs, not
  // others, disappears between loads), so its UI is hidden via CSS and OUR
  // button covers every case. Unavailable = the theme's own "combination
  // unavailable" alert (variant products) or a disabled/OOS add button
  // (simple products). Subscriptions go to the SELECTED variant.
  // v70 (console-proven on THE FRAMERR, 13 Jul): the theme renders THREE add
  // buttons with the same id (main + sticky clones), re-shows them from JS,
  // and styles them display:flex!important at ID specificity \u2014 so the hide is
  // a body class + `body.fp-pdp-unavail #form-action-addToCart{display:none
  // !important}` (wins the cascade, covers every clone, survives re-renders).
  function pdpAddButtons(){
    return [].slice.call(document.querySelectorAll('[id="form-action-addToCart"]'));
  }
  // v78: the theme DISABLES the add button while an add-to-cart request is in
  // flight (and swaps its text to data-wait-message "Adding to cart..."), so a
  // bare `disabled` check flashes NOTIFY ME for the duration of every add.
  // Distrust `disabled` while in flight, for 6s after a real add click, and
  // never flip on a single observation (see pdpSync confirm-twice).
  var fpAddClickAt=0,fpUnFirst=0;
  document.addEventListener('click',function(e){
    if(e.target&&e.target.closest&&e.target.closest('[id="form-action-addToCart"]'))fpAddClickAt=Date.now();
  },true);
  function pdpUnavailable(){
    var alertEl=[].slice.call(document.querySelectorAll('.alertBox,[class*="ttributes-message"],.alertMessage')).filter(function(el){
      return /currently unavailable/i.test(el.textContent||'')&&el.offsetParent!==null&&getComputedStyle(el).display!=='none';
    })[0];
    if(alertEl)return true;
    var graced=Date.now()-fpAddClickAt<6000;
    var abs=pdpAddButtons();
    for(var i=0;i<abs.length;i++){
      var t=((abs[i].textContent||abs[i].value)||'').trim();
      if(/out of stock|unavailable|sold out/i.test(t))return true;
      var inFlight=/adding/i.test(t)||t===((abs[i].getAttribute('data-wait-message')||'').trim());
      if(abs[i].disabled&&!inFlight&&!graced)return true;
    }
    return false;
  }
  // v91: the CTA on a PDP is owned by BigCommerce Purchasability, not by the DOM.
  // Radio 3 ("This product cannot be purchased in my online store") =>
  // availabilityV2.status 'Unavailable' => the theme renders Contact For Pricing
  // and NO add button - which the !abs.length test in pdpSync reads as "0
  // inventory" and answers with a second, wrong NOTIFY ME button.
  // Resolved ONCE per PDP and PRODUCT-LEVEL on purpose: picking an unavailable
  // variant on a normal product must still get Notify Me, and a product-level
  // read cannot be flipped by variant selection the way
  // BCData.product_attributes.purchasable can (it goes false on an unavailable
  // combination) - which is why that flag is only the offline fallback below.
  //   'Unavailable' + Track inventory OFF  -> theme SHOWS Contact For Pricing (just drop our button)
  //   'Unavailable' + Track inventory ON/0 -> theme HIDES it, leaving no CTA   (restore it too)
  var fpPdpUnavail=null;   // null = not resolved yet, true/false once known
  function fpBootPurchasable(){
    try{
      var a=window.BCData&&BCData.product_attributes;
      return (a&&typeof a.purchasable!=='undefined')?a.purchasable:null;
    }catch(e){return null;}
  }
  function fpResolvePdpStatus(pid,done){
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    var fallback=function(){
      // GraphQL unreachable: fall back to the page-load purchasable flag, which
      // is still product-level before the shopper has touched any option.
      // Worst case this resolves false and we behave exactly as v90 did.
      fpPdpUnavail=(fpBootPurchasable()===false);
      if(done)done();
    };
    if(!STORE_TOKEN||!pid)return fallback();
    try{
      fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'query($p:Int!){site{product(entityId:$p){availabilityV2{status}}}}',variables:{p:pid}})})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(d){
          var pr=d&&d.data&&d.data.site&&d.data.site.product;
          var st=pr&&pr.availabilityV2&&pr.availabilityV2.status;
          if(st){fpPdpUnavail=(st==='Unavailable');if(done)done();}
          else fallback();
        })
        .catch(fallback);
    }catch(e){fallback();}
  }
  // Track-inventory ON + 0 stock: the theme sets an inline display:none on its
  // own Contact For Pricing wrapper, so ours must be inline + important to win.
  function fpShowContactBtn(form){
    if(!form)return;
    var w=form.querySelector('.product-contact-us-btn-wrapper');
    if(w&&getComputedStyle(w).display==='none')w.style.setProperty('display','inline-block','important');
  }
  function pdpSync(){
    try{
      var pidEl=document.querySelector('input[name="product_id"]');
      if(!pidEl)return;
      var abs=pdpAddButtons();
      var addForm=document.querySelector('form[data-cart-item-add]');
      if(!abs.length&&!addForm)return;
      // v91: Purchasability radio 3 - the theme owns this CTA, we stay out of it
      if(fpPdpUnavail===true){
        var mineU=document.getElementById('fp-pdp-notify');
        if(mineU&&mineU.parentNode)mineU.parentNode.removeChild(mineU);
        document.body.classList.remove('fp-pdp-unavail');   // only gates #form-action-addToCart, which does not exist here
        fpShowContactBtn(addForm);
        return;
      }
      // v91: status not resolved yet AND no add button rendered is ambiguous
      // (could be 'Unavailable', could be a genuine 0-stock product) - wait for
      // the answer instead of flashing the wrong CTA for a few hundred ms.
      if(fpPdpUnavail===null&&!abs.length)return;
      var un=!abs.length||pdpUnavailable();   // v79: no add button rendered = 0 inventory
      if(un&&!document.body.classList.contains('fp-pdp-unavail')){
        var nowT=Date.now();
        if(!fpUnFirst){fpUnFirst=nowT;un=false;}
        else if(nowT-fpUnFirst<550){un=false;}
      }else if(!un){fpUnFirst=0;}
      document.body.classList.toggle('fp-pdp-unavail',un);
      var mine=document.getElementById('fp-pdp-notify');
      if(un){
        if(!mine){
          var b=document.createElement('button');
          b.type='button';
          b.id='fp-pdp-notify';
          b.className='button fp-rich-notify';
          var st={'padding':'14px 28px','border-radius':'18px','font-weight':'700','font-size':'15px','background':'#0f0f0f','color':'#fff','border':'none','cursor':'pointer','text-decoration':'none','text-transform':'uppercase','letter-spacing':'0.4px','line-height':'1.2','display':'inline-block','width':'auto','box-shadow':'none'};
          Object.keys(st).forEach(function(k){b.style.setProperty(k,st[k],'important');});   // v80: theme styles form buttons with !important \u2014 ours must too
          b.textContent='Notify Me When Available';
          b.addEventListener('click',function(){
            fpSelectedVariantId(parseInt(pidEl.value,10)).then(function(vid){
              window.fpNotifyMe(parseInt(pidEl.value,10),b,vid);
            });
          });
          if(abs.length)abs[0].parentNode.insertBefore(b,abs[0].nextSibling);else addForm.appendChild(b);
        }
      }else if(mine&&mine.parentNode){
        mine.parentNode.removeChild(mine);
      }
    }catch(e){}
  }
  function nmBoot(){
    var pidEl0=document.querySelector('input[name="product_id"]');
    if(!pidEl0)return;   // PDPs only
    fpResolvePdpStatus(parseInt(pidEl0.value,10),pdpSync);   // v91: resolve BC Purchasability, then re-sync
    pdpSync();
    [800,2000,4000].forEach(function(ms){setTimeout(pdpSync,ms);});
    document.addEventListener('change',function(){setTimeout(pdpSync,150);setTimeout(pdpSync,700);},true);
    if('MutationObserver' in window){
      var t=null;
      new MutationObserver(function(){clearTimeout(t);t=setTimeout(pdpSync,150);}).observe(document.body||document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style','disabled']});
    }
    setInterval(pdpSync,700);   // enforcement heartbeat (class toggle is cheap)
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nmBoot);else nmBoot();
})();

// ==================== PDP AVAILABILITY TEXT ====================
// The theme authors the product's "Availability Text" (BC availability_description)
// inside a hidden `dl.productView-info` ("Availability:" row) but never shows it.
// Surface it right AFTER the two in-store-location boxes (ul.stock-status-list),
// as a plain muted line. Shows only when the field is filled (blank => nothing).
(function(){
  function availText(){
    var dts=document.querySelectorAll('dt.productView-info-name');
    for(var i=0;i<dts.length;i++){
      if(/^availability\s*:?\s*$/i.test((dts[i].textContent||'').trim())){
        var dd=dts[i].nextElementSibling;
        if(dd&&/productView-info-value/.test(dd.className||'')) return (dd.textContent||'').trim();
      }
    }
    return '';
  }
  function inject(){
    // v165: pre-order / coming-soon products have no store boxes; fall back to the visible stock line (ECOM-0069)
    var ul=document.querySelector('ul.stock-status-list');
    if(!ul){ var sl=document.querySelector('.pv-stock-line.pv-stock-coming'); if(sl&&sl.offsetParent!==null) ul=sl; }   // v166: only coming-soon lines, so in-stock pages keep the note under the store boxes
    if(!ul) return;                                        // store-box list / stock line not rendered yet
    if(document.getElementById('fp-avail-note')) return;   // already placed (idempotent)
    var txt=availText();
    if(!txt) return;                                       // no availability text on this product
    if(!document.getElementById('fp-avail-note-css')){
      var st=document.createElement('style'); st.id='fp-avail-note-css';
      st.textContent='#fp-avail-note{margin:10px 0 0;font:500 13.5px/1.45 Roboto,Arial,sans-serif;color:#5a5a5a;display:flex;gap:7px;align-items:flex-start}'
        +'#fp-avail-note svg{flex:0 0 auto;width:15px;height:15px;margin-top:1px;fill:#8a8a8a}';
      document.head.appendChild(st);
    }
    var note=document.createElement('div');
    note.id='fp-avail-note';
    note.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg><span></span>';
    note.querySelector('span').textContent=txt;           // textContent -> no escaping needed
    ul.insertAdjacentElement('afterend', note);            // directly after the two store boxes
  }
  function boot(){
    if(!document.querySelector('input[name="product_id"]')) return;  // PDPs only
    inject();
    var tries=0, iv=setInterval(function(){ inject(); if(document.getElementById('fp-avail-note')||++tries>30) clearInterval(iv); },400); // store boxes may render late
    if('MutationObserver' in window){
      var pend=false;
      new MutationObserver(function(){ if(pend)return; pend=true; requestAnimationFrame(function(){pend=false; inject();}); })
        .observe(document.body||document.documentElement,{childList:true,subtree:true});  // re-inject if the section re-renders
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

// ==================== CATEGORY PAGE TILES ====================
// Renders native BigCommerce category listings with the flyer's rich product
// cards (same richCard as /flyers-and-deals/). Runs ONLY on native-rendered
// listings: any page that still has a #searchspring-content target (search,
// /shop/ landing, brand pages) is SearchSpring-rendered and is skipped, as is
// the flyer page itself. Fail-safe: on any error the native grid stays.
window.__fpCatTileCss = null; // v156: set right below, used by the /sale/ page
var CAT_TILE_CSS = ".flyers-page *{box-sizing:border-box;margin:0;padding:0}.flyers-page{font-family:inherit;background:#fff;color:#0f0f0f;width:100%;overflow-x:hidden;-webkit-font-smoothing:antialiased;font-display:optional}.flyers-page:not(.fp-ready){opacity:0}.flyers-page.fp-ready{opacity:1;transition:opacity 0.2s ease}:root{--p:0px;--accent:#FEBD17;--dark:#1a1a1a}@media(min-width:768px){:root{--p:0px}}.fp-flyer-wrap{position:relative}.fp-flyer-tabs{display:flex;gap:10px;overflow-x:auto;scroll-behavior:smooth;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:-4px 0 -20px;padding:14px var(--p) 26px}.fp-flyer-tabs::-webkit-scrollbar{display:none}.fp-flyer-tab{flex:0 0 44%;position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:#f7f7f5;border:1.5px solid #e5e5e3;cursor:pointer;display:block;transition:transform 0.12s,box-shadow 0.12s;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,0.15)}.fp-flyer-tab:active{transform:scale(0.97)}.fp-flyer-tab img{width:100%;height:100%;object-fit:cover;display:block}.fp-flyer-tab-title{position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,0.85));color:#fff;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.3px;padding:14px 8px 8px;text-align:center;line-height:1.2}.fp-flyer-arrow{position:absolute;top:calc(50% - 19px);width:38px;height:38px;border-radius:50%;border:none;background:rgba(15,15,15,0.6);color:#fff;font-size:24px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:4;transition:opacity .15s,transform .12s;box-shadow:0 2px 8px rgba(0,0,0,0.25)}.fp-flyer-arrow:active{transform:scale(0.92)}.fp-flyer-arrow[hidden]{display:none}.fp-flyer-arrow-l{left:6px}.fp-flyer-arrow-r{right:6px}.fp-scroll-wrap{position:relative}.fp-scroll-arrow{position:absolute;top:calc(50% - 19px);width:38px;height:38px;border-radius:50%;border:none;background:rgba(15,15,15,0.6);color:#fff;font-size:24px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:4;transition:opacity .15s,transform .12s;box-shadow:0 2px 8px rgba(0,0,0,0.25)}.fp-scroll-arrow:active{transform:scale(0.92)}.fp-scroll-arrow[hidden]{display:none}.fp-scroll-arrow-l{left:6px}.fp-scroll-arrow-r{right:6px}@media(min-width:900px){.fp-scroll-arrow{width:46px;height:46px;top:calc(50% - 23px);font-size:26px}}.fp-loadmore{display:block;margin:14px auto 4px;padding:11px 26px;border-radius:999px;border:1.5px solid #0f0f0f;background:#fff;color:#0f0f0f;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;cursor:pointer;transition:background .12s,color .12s}.fp-loadmore:hover{background:#0f0f0f;color:#fff}.fp-loadmore:active{transform:scale(0.97)}@media(min-width:600px){.fp-flyer-tab{flex-basis:calc((100% - 20px)/3)}}@media(min-width:900px){.fp-flyer-tab{flex-basis:calc((100% - 30px)/4)}.fp-flyer-tab-title{font-size:14px;padding:18px 10px 10px}.fp-flyer-arrow{width:46px;height:46px;top:calc(50% - 23px);font-size:26px}}.fp-dod{margin:12px var(--p) 0;border-radius:14px;overflow:hidden;background:#1a1a1a;color:#fff;position:relative;cursor:pointer;display:flex;align-items:stretch;min-height:160px;box-shadow:0 4px 16px rgba(0,0,0,0.15)}.fp-dod-img{width:140px;flex-shrink:0;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}.fp-dod-img img{width:100%;height:100%;object-fit:contain;padding:10px}.fp-dod-body{flex:1;padding:14px 16px;display:flex;flex-direction:column;justify-content:center;gap:6px}.fp-dod-tag{display:inline-block;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:3px 8px;border-radius:4px;background:var(--accent);color:var(--dark);align-self:flex-start}.fp-dod-head{font-size:20px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;line-height:1.1}.fp-dod-sub{font-size:12px;opacity:0.8;line-height:1.3}.fp-dod-name{font-size:13px;font-weight:600;line-height:1.3;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fp-dod-price{font-size:22px;font-weight:800;color:var(--accent);margin-top:4px}.fp-dod-was{font-size:12px;color:#888;text-decoration:line-through;margin-left:6px;font-weight:400}@media(min-width:768px){.fp-dod-img{width:200px}.fp-dod-head{font-size:26px}.fp-dod-name{font-size:15px}}.fp-countdown-grid{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-countdown-grid::-webkit-scrollbar{display:none}.fp-cd-card{flex-shrink:0;width:220px;background:#fff;border:1.5px solid #e5e5e3;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:6px;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-cd-timer{display:flex;gap:4px;justify-content:center;background:#1a1a1a;border-radius:6px;padding:8px;color:#fff;margin-bottom:4px}.fp-cd-unit{text-align:center;min-width:38px}.fp-cd-num{font-size:18px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}.fp-cd-lbl{font-size:8px;text-transform:uppercase;letter-spacing:0.5px;opacity:0.7;margin-top:2px}.fp-cd-img-wrap{aspect-ratio:1;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden}.fp-cd-img-wrap img{width:100%;height:100%;object-fit:contain;padding:6px}.fp-cd-name{font-size:12px;font-weight:600;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:32px}.fp-cd-prices{display:flex;align-items:baseline;gap:6px}.fp-cd-sale{font-size:16px;font-weight:800}.fp-cd-was{font-size:11px;color:#999;text-decoration:line-through}.fp-cd-add{width:100%;padding:8px;border:none;border-radius:6px;background:#1a1a1a;color:#fff;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;cursor:pointer}.fp-cd-add.added{background:#2d6a4f}.fp-cd-expired{opacity:0.5;pointer-events:none}.fp-section-head{display:flex;align-items:center;justify-content:space-between;padding:16px var(--p) 8px;border-top:2px solid #e5e5e3;margin-top:8px;gap:10px}.fp-section-title{font-size:14px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#0f0f0f;flex-shrink:1;min-width:0}.fp-section-btn{font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;color:#185FA5;border:1.5px solid #185FA5;padding:4px 14px;border-radius:20px;background:#fff;flex-shrink:0;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.12)}.fp-section-btn.expanded{color:#DB2026;border-color:#DB2026}@media(min-width:768px){.fp-section-head{padding-left:12px;padding-right:12px}.fp-section-title{font-size:20px;letter-spacing:3px}}.fp-section.fp-hidden{display:none}.fp-hidden{display:none!important}.fp-chips-wrap{background:#fff;padding:10px var(--p)}.fp-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.fp-chips::-webkit-scrollbar{display:none}.fp-chip{flex-shrink:0;padding:5px 14px;border-radius:20px;font-size:12px;font-family:inherit;letter-spacing:0.5px;border:1.5px solid #e5e5e3;background:#fff;color:#666;cursor:pointer;text-transform:uppercase;font-weight:600}.fp-chip.active{background:#0f0f0f;color:#fff;border-color:#0f0f0f}.fp-rich-grid{display:flex;flex-direction:row;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;align-items:stretch;min-height:340px}.fp-rich-grid::-webkit-scrollbar{display:none}.fp-rich{background:#fff;border-radius:14px;border:1px solid #e5e5e3;padding:10px;display:flex;flex-direction:column;gap:5px;flex-shrink:0;width:200px;box-shadow:0 2px 8px rgba(0,0,0,0.08);position:relative;overflow:visible}.fp-rich-heart{position:static;width:auto;height:auto;font-size:26px;background:transparent;border:none;padding:0;margin:0;line-height:1;cursor:pointer;color:#bbb;display:inline-flex;align-items:center;flex-shrink:0;box-shadow:none;transition:transform 0.15s}.fp-rich-heart:active{transform:scale(0.9)}.fp-rich-heart.active{color:#DB2026}.fp-rich-heart:hover::after{content:attr(data-tooltip);position:absolute;bottom:calc(100% + 6px);right:0;background:#0f0f0f;color:#fff;font-size:11px;padding:5px 9px;border-radius:4px;white-space:nowrap;font-weight:500;z-index:10;pointer-events:none}.fp-rich-top{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:-6px;margin-left:-6px}.fp-rich-brand{font-size:clamp(10px,2.8vw,12px);padding:6px 10px;border-radius:8px;text-transform:uppercase;font-weight:700;letter-spacing:0.3px;display:inline-flex;align-items:center;line-height:1.2}.fp-rich-tag{font-size:11px;font-weight:700;text-transform:uppercase;padding:3px 8px;border-radius:4px;white-space:nowrap}.fp-t-drop{color:#fff;background:#2d6a4f}.fp-t-flash{color:#fff;background:#ff6b00}.fp-t-new{color:#fff;background:#185FA5}.fp-t-hot{color:#fff;background:#DB2026}.fp-t-best{color:#fff;background:#7c3aed}.fp-t-free{color:#fff;background:#2d6a4f}.fp-t-clr{color:#fff;background:#8B0000}.fp-t-99{color:#1a1a1a;background:#FEBD17}.fp-t-excl{color:#fff;background:#1a1a1a}.fp-rich-img-wrap{position:relative;aspect-ratio:1;width:100%;max-width:100%;height:auto;min-height:0;overflow:visible;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center;align-self:center;cursor:pointer}.fp-rich-img-wrap img{width:100%;height:100%;object-fit:contain;padding:6px;display:block;border-radius:8px}.fp-rich-ph{position:relative;width:100%;aspect-ratio:1;height:auto;background:#f0f0ee;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:30px;align-self:center}.fp-rich-name{font-size:13px;font-weight:700;color:#0f0f0f;line-height:1.3;text-decoration:none;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:50px}.fp-rich-name:hover{text-decoration:underline}.fp-rich-sku{font-size:10px;color:#767676;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4}.fp-rich-stock{font-size:10px;color:#2d6a4f;line-height:1.4;white-space:nowrap;flex-shrink:0}.fp-rich-stock-ord{color:#185FA5}.fp-rich-stock-oos{color:#b00020;font-weight:700}.fp-rich-meta{display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%}.fp-rich-stats{display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;position:relative;padding-right:62px;min-height:1.6em}.fp-rich-viewing{font-size:10px;color:#ff6b00;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fp-rich-couponrow{display:flex;justify-content:center;width:100%;margin-top:3px}.fp-rich-prices{display:flex;flex-direction:row;align-items:baseline;justify-content:space-between;gap:8px;margin-top:4px;flex-wrap:nowrap}.fp-rich-sale{font-size:22px;font-weight:800;color:#DB2026;line-height:1;order:2;white-space:nowrap}.fp-rich-off{display:none}.fp-rich-ribbon{position:absolute;right:-10px;top:50%;transform:translateY(-50%);background:rgba(26,138,60,0.92);color:#fff;font-size:13px;font-weight:800;line-height:1.2;padding:3px 12px;white-space:nowrap;border:1px solid rgba(255,255,255,0.45);box-shadow:0 2px 5px rgba(0,0,0,0.22);text-shadow:0 1px 1px rgba(0,0,0,0.35);flex-shrink:0;margin:0}.fp-rich-ribbon-tail{display:none}.fp-rich-coupon{background:#fff;color:#1a8a3c;border:1.5px dashed #1a8a3c;font-weight:700;letter-spacing:0.2px;padding:3px 10px;cursor:pointer;text-align:center;line-height:1.1;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,0.12);display:flex;flex-direction:row-reverse;align-items:center;justify-content:center;gap:5px;white-space:nowrap}.fp-rich-coupon .cc-code{font-size:clamp(9px,1.1vw + 6px,13px);line-height:1.1}.fp-rich-coupon .cc-hint{font-size:inherit;font-weight:700;line-height:1}.fp-rich-coupon.copied{background:#1a8a3c;color:#fff;border-color:#1a8a3c}.fp-rich-was{font-size:14px;color:#888;font-weight:500;line-height:1;order:1;white-space:nowrap;position:relative;display:inline-block;text-decoration:none;padding:0 2px}.fp-rich-was::after{content:\"\";position:absolute;top:50%;left:-1px;right:-1px;height:1px;background:#888;transform:rotate(-8deg);transform-origin:center;pointer-events:none}.fp-rich-reg{font-size:22px;font-weight:800;color:#0f0f0f;line-height:1}.fp-rich-code{display:flex;align-items:center;gap:4px;border:1px dashed #ddd;border-radius:6px;padding:4px 6px;background:#fafafa;flex-wrap:wrap}.fp-rich-code-lbl{font-size:9px;color:#888}.fp-rich-code-val{font-size:11px;font-weight:700;color:#DB2026;letter-spacing:1px}.fp-rich-add{width:100%;padding:8px;border-radius:7px;border:none;background:#0f0f0f;color:#fff;font-size:11px;letter-spacing:0.5px;text-transform:uppercase;cursor:pointer;margin-top:auto;margin-bottom:-6px;font-weight:600}.fp-rich-add-oos{background:#d0d0cd;color:#6b6b67;cursor:not-allowed;pointer-events:none}.fp-rich-add:active{opacity:0.8}.fp-rich-add.added{background:#2d6a4f}.fp-skel{flex-shrink:0;width:200px;height:340px;background:linear-gradient(90deg,#f0f0ee 25%,#f7f7f5 50%,#f0f0ee 75%);background-size:200% 100%;animation:fpskel 1.5s infinite;border-radius:10px}@keyframes fpskel{0%{background-position:200% 0}100%{background-position:-200% 0}}@media(max-width:767px){.fp-rich-grid > .fp-rich, .fp-rich-grid > .fp-skel{width:calc(50% - 6px);flex-shrink:0}.fp-rich-grid[data-ex=\"1\"]{flex-wrap:wrap;overflow-x:visible}}@media(min-width:768px){.fp-rich-grid[data-ex=\"1\"]{flex-wrap:wrap;justify-content:center;overflow-x:visible}}.fp-brand-rows{display:flex;flex-direction:column;gap:22px;padding:0 var(--p) 8px}.fp-brow{display:flex;flex-direction:column;gap:16px}.fp-brow-deal{min-width:0}.fp-brow-dealhead{display:flex;align-items:stretch;justify-content:space-between;gap:10px;margin-bottom:10px}.fp-brow-deallabel{font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;padding:10px 16px;border-radius:14px;line-height:1.25;flex:1;min-width:0;display:flex;align-items:center;box-shadow:0 2px 8px rgba(0,0,0,0.10)}.fp-brow-sentinel{flex:0 0 1px;width:1px;align-self:stretch;pointer-events:none}.fp-pager-sentinel{flex:0 0 1px;width:1px;align-self:stretch;pointer-events:none}.fp-btile{flex-shrink:0;width:200px;border-radius:14px;padding:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-btile-logo{width:calc(100% + 20px);margin-left:-10px;margin-right:-10px;margin-top:-14px;display:flex;align-items:center;justify-content:center}.fp-btile-logo .fp-brow-logo{width:100%;height:auto;object-fit:contain}.fp-btile-logo .fp-brow-logotext{font-size:22px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px}.fp-btile-imgwrap{width:calc(100% + 20px);margin-left:-10px;margin-right:-10px;flex:0 1 auto;display:flex;align-items:center;justify-content:center;overflow:hidden}.fp-btile-img{width:100%;height:auto;object-fit:contain}.fp-btile-meta{margin-top:2px}.fp-btile-count{font-size:14px;font-weight:800}.fp-btile-exp{font-size:11px;opacity:0.9;margin-top:2px}@media(max-width:767px){.fp-btile{width:calc(50% - 6px)}.fp-brow-deallabel{font-size:12px;padding:8px 12px}}.fp-featured{margin:12px var(--p) 0;border-radius:12px;padding:16px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;background:#1a1a1a;border:2px solid #FEBD17;position:relative;overflow:hidden;text-decoration:none;color:inherit}.fp-feat-badge{display:inline-block;background:#FEBD17;color:#1a1a1a;font-size:10px;letter-spacing:1px;text-transform:uppercase;padding:2px 8px;border-radius:4px;margin-bottom:6px;font-weight:700}.fp-feat-title{font-size:20px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:0.5px;line-height:1.1}.fp-feat-sub{font-size:12px;color:#888;margin-top:3px}.fp-feat-arr{font-size:26px;color:#FEBD17;flex-shrink:0;margin-left:10px}.fp-bundles{padding:0 var(--p) 8px;display:flex;flex-direction:column;gap:8px}.fp-bundle{background:#fff;border-radius:14px;border:1.5px solid #e5e5e3;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-bundle-head{padding:12px 14px;display:flex;align-items:center;justify-content:space-between;cursor:pointer}.fp-bundle-tag{display:inline-block;font-size:10px;letter-spacing:1px;text-transform:uppercase;padding:2px 8px;border-radius:4px;margin-bottom:4px;font-weight:700}.fp-bundle-title{font-size:18px;font-weight:700;text-transform:uppercase;line-height:1}.fp-bundle-sub{font-size:12px;color:#888;margin-top:3px}.fp-bundle-save{font-size:20px;font-weight:700;color:#2d6a4f;line-height:1}.fp-bundle-save-lbl{font-size:10px;color:#888;text-transform:uppercase}.fp-bundle-body{border-top:1px solid #e5e5e3;padding:12px;display:none}.fp-bundle-body.open{display:block}.fp-bundle-prods{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-bottom:10px;flex-wrap:wrap}.fp-bundle-prod{flex-shrink:0;width:90px;text-align:center}.fp-bundle-prod-img{width:90px;height:90px;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:4px}.fp-bundle-prod-img img{width:100%;height:100%;object-fit:contain;padding:4px}.fp-bundle-prod-name{font-size:10px;color:#555;line-height:1.3}.fp-bundle-prod-price{font-size:12px;color:#bbb;text-decoration:line-through;margin-top:2px}.fp-bundle-foot{display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px solid #e5e5e3}.fp-bundle-was{font-size:11px;color:#bbb;text-decoration:line-through}.fp-bundle-price{font-size:22px;font-weight:700;color:#0f0f0f;line-height:1}.fp-bundle-add{background:#0f0f0f;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-size:13px;letter-spacing:0.5px;text-transform:uppercase;cursor:pointer;font-weight:600}.fp-bundle-add.added{background:#2d6a4f}.fp-coupons-row{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-coupon{background:#fff;border-radius:14px;border:1.5px solid #e5e5e3;padding:12px 14px;display:flex;flex-direction:column;gap:6px;flex-shrink:0;width:calc(100% - 60px);min-width:240px;max-width:280px;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-coupon-top{display:flex;align-items:center;justify-content:space-between}.fp-coupon-brand{font-size:11px;font-weight:700;padding:2px 8px;border-radius:4px;text-transform:uppercase}.fp-coupon-save{font-size:13px;font-weight:700;color:#DB2026}.fp-coupon-desc{font-size:11px;color:#555;line-height:1.3}.fp-coupon-code-row{display:flex;align-items:center;gap:6px}.fp-coupon-code{font-size:13px;letter-spacing:2px;border:1.5px dashed #ccc;padding:4px 8px;border-radius:6px;background:#fafafa;color:#0f0f0f;flex:1}.fp-coupon-copy-btn{background:#0f0f0f;color:#fff;border:none;padding:4px 10px;border-radius:6px;font-size:10px;text-transform:uppercase;cursor:pointer;white-space:nowrap;font-weight:600}.fp-coupon-copy-btn.copied{background:#2d6a4f}.fp-coupon-expiry{font-size:10px;color:#bbb}.fp-trades{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-trades::-webkit-scrollbar{display:none}.fp-trade{flex-shrink:0;padding:10px 18px;border-radius:24px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;cursor:pointer;border:none;display:flex;align-items:center;gap:6px}.fp-trade img{width:18px;height:18px;object-fit:contain}.fp-staff-grid{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-staff-grid::-webkit-scrollbar{display:none}.fp-staff-card{flex-shrink:0;width:260px;background:#fff;border:1.5px solid #e5e5e3;border-radius:14px;padding:14px;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-staff-head{display:flex;align-items:center;gap:10px;margin-bottom:8px}.fp-staff-photo{width:48px;height:48px;border-radius:50%;background:#f7f7f5;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:20px;border:2px solid #FEBD17}.fp-staff-photo img{width:100%;height:100%;object-fit:cover}.fp-staff-name{font-size:14px;font-weight:700}.fp-staff-title{font-size:11px;color:#888}.fp-staff-quote{font-size:13px;line-height:1.4;color:#333;font-style:italic;margin-bottom:10px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.fp-staff-prods{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.fp-staff-prods::-webkit-scrollbar{display:none}.fp-staff-prod{flex-shrink:0;width:70px;text-align:center}.fp-staff-prod-img{width:70px;height:70px;background:#fff;border-radius:6px;overflow:hidden;display:flex;align-items:center;justify-content:center}.fp-staff-prod-img img{width:100%;height:100%;object-fit:contain;padding:4px}.fp-staff-prod-name{font-size:9px;line-height:1.2;margin-top:3px;color:#666;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fp-videos{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-videos::-webkit-scrollbar{display:none}.fp-video-card{flex-shrink:0;width:280px;background:#fff;border-radius:14px;overflow:hidden;border:1.5px solid #e5e5e3;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-video-thumb{position:relative;aspect-ratio:16/9;background:#000;overflow:hidden}.fp-video-thumb img{width:100%;height:100%;object-fit:cover}.fp-video-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:50px;height:50px;background:rgba(0,0,0,0.7);border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px}.fp-video-title{padding:10px 12px;font-size:13px;font-weight:600;line-height:1.3}.fp-promo-banner{margin:8px var(--p);border-radius:10px;overflow:hidden;display:block;box-shadow:0 2px 10px rgba(0,0,0,0.1)}.fp-promo-banner img{width:100%;height:auto;display:block}.fp-recent-grid{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-recent-grid::-webkit-scrollbar{display:none}.fp-recent{flex-shrink:0;width:120px;background:#fff;border:1px solid #e5e5e3;border-radius:14px;overflow:hidden;cursor:pointer;text-decoration:none;color:inherit}.fp-recent-img{aspect-ratio:1;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}.fp-recent-img img{width:100%;height:100%;object-fit:contain;padding:6px}.fp-recent-name{font-size:11px;font-weight:600;padding:6px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fp-modal{position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:99998;display:none;align-items:flex-end;justify-content:center;padding:0}.fp-modal.open{display:flex}.fp-modal-box{background:#fff;width:100%;max-width:560px;max-height:90vh;border-radius:16px 16px 0 0;overflow-y:auto;position:relative;padding:20px;-webkit-overflow-scrolling:touch}.fp-modal-close{position:absolute;top:12px;right:12px;width:36px;height:36px;background:#f0f0ee;border:none;border-radius:50%;font-size:20px;cursor:pointer;z-index:2}.fp-modal-img{aspect-ratio:1;background:#fff;border-radius:10px;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:8px}.fp-modal-img img{width:100%;height:100%;object-fit:contain;padding:20px}.fp-modal-brand-row{margin-bottom:6px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}.fp-modal-brand-badge{display:inline-block;font-size:12px;font-weight:700;text-transform:uppercase;padding:3px 9px;border-radius:14px;letter-spacing:0.3px}.fp-modal-sku{font-size:11px;color:#888;margin-bottom:4px}.fp-modal-gallery{position:relative;padding:0!important;display:block!important}.fp-modal-slides{display:flex;width:100%;height:100%;transition:transform 0.3s ease}.fp-modal-slide{flex:0 0 100%;display:flex;align-items:center;justify-content:center;background:#fff}.fp-modal-slide img{width:100%;height:100%;object-fit:contain;padding:8px;display:block}.fp-modal-arrow{position:absolute;top:50%;transform:translateY(-50%);width:22px;height:40px;background:rgba(255,255,255,0.55);border:none;border-radius:6px;cursor:pointer;font-size:20px;line-height:1;color:#0f0f0f;display:flex;align-items:center;justify-content:center;z-index:2;font-family:inherit;font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,0.12);transition:background 0.15s}.fp-modal-arrow:hover{background:rgba(255,255,255,0.85)}.fp-modal-arrow-prev{left:2px}.fp-modal-arrow-next{right:2px}.fp-modal-dots{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:5px;z-index:2}.fp-modal-dot{width:7px;height:7px;border-radius:50%;background:rgba(0,0,0,0.3);cursor:pointer;transition:background 0.15s}.fp-modal-dot.active{background:#0f0f0f}.fp-modal-thumbs{display:flex;gap:6px;overflow-x:auto;margin-bottom:14px;scrollbar-width:thin}.fp-modal-thumb{flex:0 0 56px;width:56px;height:56px;background:#fff;border-radius:6px;cursor:pointer;border:2px solid transparent;overflow:hidden;transition:border-color 0.15s}.fp-modal-thumb.active{border-color:#0f0f0f}.fp-modal-thumb img{width:100%;height:100%;object-fit:contain;padding:4px;display:block}@media(max-width:767px){.fp-modal-arrow{width:20px;height:36px;font-size:18px}.fp-modal-thumb{flex:0 0 48px;width:48px;height:48px}}.fp-modal-brand{font-size:11px;font-weight:700;text-transform:uppercase;color:#888;letter-spacing:1px}.fp-modal-name{font-size:20px;font-weight:700;margin:4px 0 8px;line-height:1.2}.fp-modal-sku{font-size:11px;color:#999;margin-bottom:8px}.fp-modal-prices{display:flex;align-items:baseline;gap:10px;margin-bottom:10px}.fp-modal-sale{font-size:28px;font-weight:800}.fp-modal-was{font-size:14px;color:#999;text-decoration:line-through}.fp-modal-off{font-size:12px;color:#2d6a4f;font-weight:600}.fp-modal-qty{display:flex;align-items:center;gap:0;margin:14px 0}.fp-modal-qty-btn{width:40px;height:40px;border:1.5px solid #ddd;background:#fff;font-size:18px;cursor:pointer;font-weight:600}.fp-modal-qty-btn:first-child{border-radius:8px 0 0 8px}.fp-modal-qty-btn:last-child{border-radius:0 8px 8px 0}.fp-modal-qty-val{width:60px;height:40px;border:1.5px solid #ddd;border-left:none;border-right:none;text-align:center;font-size:16px;font-weight:600;display:flex;align-items:center;justify-content:center}.fp-modal-add{width:100%;padding:14px;background:#1a1a1a;color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;cursor:pointer;margin-bottom:8px}.fp-modal-add.added{background:#2d6a4f}.fp-modal-view{display:block;text-align:center;padding:12px;color:#185FA5;font-size:13px;text-decoration:none;font-weight:600}.fp-checkout{position:fixed;bottom:0;left:0;right:0;background:#0f0f0f;padding:12px 16px;z-index:9999;transform:translateY(100%);transition:transform 0.25s;display:flex;align-items:center;justify-content:center;gap:20px;border-top:2px solid #1a8a3c}.fp-checkout.visible{transform:translateY(0)}.fp-cart-count{font-size:11px;color:#666;text-transform:uppercase;letter-spacing:0.5px}.fp-cart-total{font-size:20px;font-weight:700;color:#fff;line-height:1}.fp-checkout-btn{background:#1a8a3c;color:#fff;border:none;padding:11px 20px;border-radius:18px;font-size:15px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;cursor:pointer}.fp-toast{position:fixed;top:16px;left:50%;transform:translateX(-50%) translateY(-80px);background:#1a1a1a;color:#fff;padding:9px 16px;border-radius:8px;font-size:13px;z-index:99999;transition:transform 0.25s;white-space:nowrap;border:1px solid #333}.fp-toast.show{transform:translateX(-50%) translateY(0)}.fp-ending{margin:8px var(--p);border-radius:12px;overflow:hidden;display:flex}.fp-ending-left{background:#0f0f0f;padding:16px 18px;flex:1;display:flex;align-items:center;gap:10px}.fp-ending-title{font-size:22px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:1px;line-height:1}.fp-ending-sub{font-size:12px;color:#888;margin-top:3px}.fp-ending-right{background:#DB2026;padding:16px 20px;display:flex;align-items:center;justify-content:center;flex-shrink:0}.fp-ending-cta{font-size:16px;font-weight:700;color:#fff;text-transform:uppercase;text-align:center;line-height:1.2}.fp-faqs{padding:0 var(--p) 8px;display:flex;flex-direction:column;gap:6px}.fp-faq{background:#fff;border-radius:14px;border:1px solid #e5e5e3;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-faq-q{padding:14px 16px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-size:13px;color:#0f0f0f;font-weight:600}.fp-faq-icon{font-size:20px;color:#aaa;transition:transform 0.2s;flex-shrink:0;margin-left:8px}.fp-faq-icon.open{transform:rotate(45deg)}.fp-faq-a{max-height:0;overflow:hidden;transition:max-height 0.3s ease}.fp-faq-a.open{max-height:400px}.fp-faq-inner{padding:0 16px 14px;font-size:13px;color:#666;line-height:1.6;border-top:1px solid #e5e5e3}.fp-pad{height:90px}@media(min-width:768px){.fp-section-head{padding-left:12px;padding-right:12px}.fp-chips-wrap{padding-left:12px;padding-right:12px}.fp-featured,.fp-ending{margin-left:12px;margin-right:12px}.fp-faqs,.fp-bundles{padding-left:12px;padding-right:12px}}@media(min-width:1600px){:root{--p:40px}.fp-rich,.fp-skel{width:260px}.fp-btile{width:260px}.fp-cd-card{width:280px}.fp-staff-card{width:320px}.fp-video-card{width:340px}.fp-coupon{width:340px;max-width:340px}.fp-section-title{font-size:24px}.fp-rich-name{font-size:15px}.fp-rich-sale,.fp-rich-reg{font-size:24px}}@media(min-width:2200px){:root{--p:80px}.fp-rich,.fp-skel{width:340px}.fp-btile{width:340px}.fp-cd-card{width:360px}.fp-staff-card{width:400px}.fp-video-card{width:440px}.fp-coupon{width:420px;max-width:420px}.fp-section-title{font-size:30px}.fp-rich-name{font-size:18px}.fp-rich-sku{font-size:13px}.fp-rich-stock,.fp-rich-viewing{font-size:13px}.fp-rich-sale,.fp-rich-reg{font-size:30px}.fp-rich-was{font-size:18px}.fp-rich-add,.fp-cd-add{font-size:14px;padding:12px}}.flyers-page .fp-rich, .flyers-page .fp-cd-card, .flyers-page .fp-brow, .flyers-page .fp-btile, .flyers-page .fp-staff-card, .flyers-page .fp-video-card, .flyers-page .fp-bundle, .flyers-page .fp-coupon, .flyers-page .fp-faq, .flyers-page .fp-recent, .flyers-page .fp-brow-deallabel, .flyers-page .fp-flyer-tab{border-radius:14px!important}.flyers-page .fp-loadmore{border-radius:999px!important}.flyers-page .fp-rich-ribbon{border-radius:12px 0 0 12px!important}.flyers-page .fp-rich-img-wrap, .flyers-page .fp-cd-img-wrap, .flyers-page .fp-recent-img{border-radius:8px!important}.flyers-page .fp-rich-brand, .flyers-page .fp-section-btn, .flyers-page .fp-rich-add, .flyers-page .fp-cd-add{border-radius:14px!important}.fp-checkout-btn{border-radius:18px!important}.flyers-page .fp-rich-coupon{border-radius:8px!important}.flyers-page .fp-cd-card{overflow:hidden}.flyers-page .fp-cd-timer{margin:-10px -10px 8px -10px!important;border-radius:14px 14px 0 0!important}.fp-modal.open{display:flex!important;align-items:center!important;justify-content:center!important}.fp-modal{align-items:center!important;padding:24px!important}.fp-modal-box{max-height:70vh!important;max-width:440px!important;border-radius:16px!important;overflow:hidden!important;padding:0!important;display:flex!important;flex-direction:column!important;margin:auto!important}.fp-modal-box #fp-modal-content{overflow-y:auto!important;overflow-x:hidden!important;padding:20px!important;-webkit-overflow-scrolling:touch!important;flex:1 1 auto!important;min-height:0!important}.fp-modal-close{top:14px!important;right:14px!important;z-index:5!important}.fp-modal-thumbs{display:none!important}.fp-modal-gallery,.fp-modal-img,.fp-modal-slide{max-height:300px!important;aspect-ratio:auto!important}.fp-modal-slide img,.fp-modal-img img{max-height:300px!important}.fp-modal-prices{display:flex!important;align-items:baseline!important;gap:10px!important;position:relative!important}.fp-modal-was{order:1!important}.fp-modal-sale{order:2!important;color:#DB2026!important}.fp-modal-off{order:3!important;position:absolute!important;right:-20px!important;top:50%!important;transform:translateY(-50%)!important;margin:0!important;background:rgba(26,138,60,0.92)!important;color:#fff!important;font-size:13px!important;font-weight:800!important;line-height:1.2!important;padding:4px 14px!important;white-space:nowrap!important;border:1px solid rgba(255,255,255,0.45)!important;border-right:none!important;border-radius:18px 0 0 18px!important;box-shadow:0 2px 5px rgba(0,0,0,0.22)!important;text-shadow:0 1px 1px rgba(0,0,0,0.35)!important}.fp-modal-actions{display:flex!important;gap:12px!important;align-items:stretch!important;margin:10px 0 4px 0!important}.fp-modal-qty{margin:0!important;flex:0 0 auto!important}.fp-modal-qty-btn{height:44px!important;width:44px!important}.fp-modal-qty-val{height:44px!important}.fp-modal-add{flex:1 1 auto!important;width:auto!important;height:44px!important;margin:0!important;padding:0 16px!important;border-radius:14px!important;display:flex!important;align-items:center!important;justify-content:center!important;white-space:nowrap!important}.fp-modal-view{margin-top:4px!important;padding-bottom:0!important}.fp-modal-readmore{color:#185FA5!important;font-weight:600!important;text-decoration:none!important;white-space:nowrap!important;cursor:pointer!important}.fp-modal-readmore:hover{text-decoration:underline!important}.fp-modal-desc-expanded{color:#444!important}.fp-modal-desc-expanded p{margin:0 0 10px 0!important;line-height:1.55!important}.fp-modal-desc-expanded h1,.fp-modal-desc-expanded h2,.fp-modal-desc-expanded h3,.fp-modal-desc-expanded h4,.fp-modal-desc-expanded h5,.fp-modal-desc-expanded h6{font-size:14px!important;font-weight:700!important;color:#0f0f0f!important;margin:14px 0 6px 0!important;text-transform:none!important;letter-spacing:0!important;line-height:1.3!important}.fp-modal-desc-expanded ul,.fp-modal-desc-expanded ol{margin:0 0 10px 0!important;padding-left:20px!important}.fp-modal-desc-expanded li{margin:0 0 4px 0!important;line-height:1.5!important}.fp-modal-desc-expanded strong,.fp-modal-desc-expanded b{font-weight:700!important;color:#0f0f0f!important}.fp-modal-desc-expanded br{display:block!important;content:\"\"!important;margin-top:4px!important}.fp-modal-brand-badge{border-radius:14px!important}@media(max-width:380px){.fp-modal-actions{flex-direction:column!important;align-items:stretch!important}.fp-modal-qty{align-self:flex-start!important}}@media(min-width:1600px){.fp-modal-box{max-width:520px!important}.fp-modal-gallery,.fp-modal-img,.fp-modal-slide,.fp-modal-slide img,.fp-modal-img img{max-height:300px!important}}@media(min-width:2200px){.fp-modal-box{max-width:620px!important}.fp-modal-box #fp-modal-content{padding:28px!important}.fp-modal-gallery,.fp-modal-img,.fp-modal-slide,.fp-modal-slide img,.fp-modal-img img{max-height:380px!important}.fp-modal-name{font-size:24px!important}.fp-modal-sale{font-size:34px!important}.fp-modal-add,.fp-modal-qty-btn,.fp-modal-qty-val{height:52px!important}.fp-modal-qty-btn{width:52px!important}}.flyers-page .fp-rich{transition:transform .16s ease, box-shadow .16s ease}.flyers-page .fp-flyer-tab img, .flyers-page .fp-promo-banner img{transition:transform .45s ease}.flyers-page .fp-featured{transition:transform .16s ease, box-shadow .16s ease}@media (hover:hover) and (pointer:fine){.flyers-page .fp-rich:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(0,0,0,0.18)}.flyers-page .fp-flyer-tab:hover{box-shadow:0 12px 26px rgba(0,0,0,0.28)}.flyers-page .fp-flyer-tab:hover img{transform:scale(1.06)}.flyers-page .fp-promo-banner:hover{box-shadow:0 14px 30px rgba(0,0,0,0.22)}.flyers-page .fp-promo-banner:hover img{transform:scale(1.04)}.flyers-page .fp-featured:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(0,0,0,0.28)}}@media (prefers-reduced-motion: reduce){.flyers-page .fp-rich, .flyers-page .fp-flyer-tab img, .flyers-page .fp-promo-banner img, .flyers-page .fp-featured{transition:none}.flyers-page .fp-rich:hover, .flyers-page .fp-featured:hover{transform:none}.flyers-page .fp-flyer-tab:hover img, .flyers-page .fp-promo-banner:hover img{transform:none}}@media(max-width:767px){.fp-rich-grid{-webkit-overflow-scrolling:touch}}.fp-cat-grid{display:grid !important;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;overflow:visible;padding:4px 2px}@media(min-width:1600px){.fp-cat-grid{grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}}@media(min-width:2200px){.fp-cat-grid{grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:18px}}.fp-cat-grid .fp-rich{width:auto;min-width:0}.fp-rich-choose{display:flex;align-items:center;justify-content:center;text-decoration:none}@media(max-width:600px){.fp-cat-grid{grid-template-columns:repeat(2,1fr);gap:10px}}.fp-rich{border-radius:14px!important}.fp-rich-img-wrap,.fp-rich-ph{border-radius:8px!important}.fp-rich-img-wrap img{border-radius:8px!important}.fp-rich-brand,.fp-rich-add,.fp-cd-add{border-radius:14px!important}.fp-rich-coupon{border-radius:8px!important}.fp-rich-ribbon{border-radius:12px 0 0 12px!important}.fp-rich-tag{border-radius:6px!important}.fp-cat-grid .fp-rich{transition:transform .16s ease,box-shadow .16s ease}@media (hover:hover) and (pointer:fine){.fp-cat-grid .fp-rich:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(0,0,0,0.18)}}@media (prefers-reduced-motion:reduce){.fp-cat-grid .fp-rich{transition:none}.fp-cat-grid .fp-rich:hover{transform:none}}#fp-filter-bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:6px 0 16px}#fp-filter-bar .fp-fb-label{background:#0f0f0f;color:#fff;font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;padding:9px 18px;border-radius:999px!important}.fp-fb-group{position:relative}.fp-fb-btn{background:#fff;border:1.5px solid #d5d5d2;border-radius:999px!important;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px}.fp-fb-btn:after{content:\"\\25BE\";font-size:11px;color:#888}.fp-fb-group.open .fp-fb-btn{border-color:#0f0f0f}.fp-fb-menu{display:none;position:absolute;top:calc(100% + 6px);left:0;z-index:60;background:#fff;border:1.5px solid #e5e5e3;border-radius:14px!important;box-shadow:0 10px 30px rgba(0,0,0,0.16);min-width:230px;max-height:340px;overflow:auto;padding:8px}.fp-fb-group.open .fp-fb-menu{display:block}.fp-fb-menu a{display:block;padding:8px 12px;font-size:13px;color:#222;text-decoration:none;border-radius:8px!important}.fp-fb-menu a:hover{background:#f4f4f2}.fp-fb-chip{background:#0f0f0f;color:#fff;font-size:12px;font-weight:600;padding:8px 14px;border-radius:999px!important;text-decoration:none;display:inline-flex;align-items:center;gap:8px}.fp-fb-chip:after{content:\"\\00D7\";font-weight:800}.fp-fb-chip.fp-fb-clear{background:#fff;color:#0f0f0f;border:1.5px solid #0f0f0f}.fp-fb-ct{color:#999;font-size:12px;margin-left:8px}.fp-fb-none{grid-column:1/-1;font-size:15px;font-weight:600;padding:26px 4px}#searchspring-content ul.productGrid>li{display:flex}#searchspring-content ul.productGrid .fp-rich{flex:1 1 auto}#fp-filter-float{position:fixed;bottom:30px;right:85px;z-index:2147483000;padding:12px 18px;background:#000;color:#fff;border:none;border-radius:8px!important;box-shadow:0 6px 18px rgba(0,0,0,.2);cursor:pointer;letter-spacing:.08em;font-weight:600;font-size:12px;display:none}@media(max-width:1024px){#fp-filter-float{bottom:78px;right:12px}}#fp-filter-sheet{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483001}#fp-filter-sheet .fp-fs-backdrop{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.45)}#fp-filter-sheet .fp-fs-panel{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0!important;box-shadow:0 -8px 30px rgba(0,0,0,.25);padding:14px 16px 22px;height:80vh;height:80dvh;overflow:auto}#fp-filter-sheet .fp-fb-group{flex:1 1 100%}#fp-filter-sheet .fp-fb-btn{width:100%;justify-content:space-between}#fp-filter-sheet .fp-fb-menu{position:static;width:100%;min-width:0;max-height:40vh;box-shadow:none;border-radius:12px!important;margin-top:6px}#fp-filter-sheet .fp-fs-head{display:flex;align-items:center;justify-content:space-between;margin:0 0 12px}#fp-filter-sheet .fp-fs-head span{font-weight:800;font-size:14px;letter-spacing:.6px;text-transform:uppercase}#fp-filter-sheet .fp-fs-close{background:#0f0f0f;color:#fff;border:none;border-radius:999px!important;padding:8px 18px;font-weight:700;cursor:pointer}@media(min-width:1025px){#fp-filter-sheet .fp-fs-panel{left:auto;right:30px;bottom:30px;width:820px;max-width:calc(100vw - 60px);height:auto;min-height:340px;max-height:80vh;border-radius:16px!important}}@media(max-width:1024px){#backToTopButton{bottom:150px!important}}.custom-product-carousel-slider .slick-slide .fp-rich{margin-left:auto!important;margin-right:auto!important}";
window.__fpCatTileCss = CAT_TILE_CSS; // v156
var CAT_TILE_MODAL = "<div class=\"fp-modal\" id=\"fp-modal\" onclick=\"if(event.target===this)fpCloseModal()\"> <div class=\"fp-modal-box\" id=\"fp-modal-box\"> <button class=\"fp-modal-close\" onclick=\"fpCloseModal()\">\u00d7</button> <div id=\"fp-modal-content\"></div> </div> </div> <!-- Cart Bar --> <div class=\"fp-checkout\" id=\"fp-checkout\"> <div style=\"text-align:center\"> <div class=\"fp-cart-count\" id=\"fp-cart-count\">0 items</div> <div class=\"fp-cart-total\" id=\"fp-cart-total\">$0.00</div> </div> <button class=\"fp-checkout-btn\" onclick=\"location.href='/checkout'\">Express Checkout \u2192</button> </div><div class=\"fp-toast\" id=\"fp-toast\"></div>";
var CAT_SIDEBAR_HIDE = "#searchspring-sidebar,#facetedSearch,.facetedSearch,.ss__sidebar,.floating-filter-btn,.floating-mobile-filter-btn,.ssc-slideout-button,form.actionBar,.breadcrumbs,.atlas-filter-bar{display:none!important}";

function catInjectInfra(){
  if(!document.getElementById('fp-cat-style')){
    var st=document.createElement('style');
    st.id='fp-cat-style';st.textContent=CAT_TILE_CSS;
    document.head.appendChild(st);
  }
  if(!document.getElementById('fp-modal')){
    var host=document.createElement('div');
    host.innerHTML=CAT_TILE_MODAL;
    while(host.firstChild)document.body.appendChild(host.firstChild);
  }
}

function catWidenContainer(){
  // The theme caps page content in a centered .container; the flyer page removes
  // that cap (fixContainer) and spreads edge-to-edge. Category pages get the same.
  // category pages NEST two .container divs \u2014 widen EVERY one up the chain
  var node=document.getElementById('product-listing-container')||document.querySelector('.page');
  var pad=window.innerWidth>=768?'30px':'10px';
  for(var i=0;i<12&&node;i++){
    node=node.parentElement;
    if(!node||node.tagName==='BODY')break;
    if(node.classList&&node.classList.contains('container')){
      node.style.setProperty('max-width','100%','important');
      node.style.setProperty('width','100%','important');
      node.style.setProperty('margin-left','0','important');
      node.style.setProperty('margin-right','0','important');
      node.style.setProperty('padding-left',pad,'important');
      node.style.setProperty('padding-right',pad,'important');
    }
  }
  // release the grid's column (col-lg-10) to full width \u2014 the theme's filter
  // aside is position:fixed z-index:-9 (permanently out of flow), so nothing
  // else occupies that space
  var mainCol=document.querySelector('.page-main-content');
  if(mainCol){
    mainCol.style.setProperty('width','100%','important');
    mainCol.style.setProperty('max-width','100%','important');
    mainCol.style.setProperty('flex','0 0 100%','important');
  }
}
// ---- SearchSpring-as-data-feed filters ----
// SS supplies facet options + filtered product ids ONLY; the UI (bar, chips,
// tiles) is ours. Live has NO server-rendered facets (the whole old filter UI
// was Snap's), so facets come from search.json scoped to the current category.
// Filter state lives in our own query params (a reload applies them):
//   fbrand=<Brand Name> (repeatable)   fprice=<low:high>   fstock=1
// v85: V63 removed breadcrumbs from category pages, starving ssCatPath's DOM
// read \u2014 every category page silently lost the filter bar/pill and URL-filter
// application (NA survived via its hardcode). Resolve the hierarchy from the
// GraphQL categoryTree instead (one query, 24h-cached per path).
async function fpCatPathFromTree(){
  try{
    var ck='fp_catpath_'+location.pathname;
    var hit=fpCacheGet(ck,86400000);
    if(hit)return String(hit).replace(/\s+$/,'');   // v132: old cached paths may end in a space
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN)return null;
    var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{categoryTree{name path children{name path children{name path children{name path}}}}}}'})}).then(function(r){return r.ok?r.json():null;});
    var tree=d&&d.data&&d.data.site&&d.data.site.categoryTree;
    if(!tree)return null;
    function find(nodes,trail){
      for(var i=0;i<(nodes||[]).length;i++){
        var n=nodes[i],t2=trail.concat(n.name);
        if(n.path===location.pathname)return t2;
        var r=find(n.children,t2);
        if(r)return r;
      }
      return null;
    }
    var names=find(tree,[]);
    if(!names||!names.length){
      // v96: not a category -- a brand page gets the same filter bar, scoped by brand
      var rb=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{route(path:'+JSON.stringify(location.pathname)+'){node{__typename ... on Brand{name}}}}}'})}).then(function(r){return r.ok?r.json():null;});
      var bn=rb&&rb.data&&rb.data.site&&rb.data.site.route&&rb.data.site.route.node;
      if(!bn||bn.__typename!=='Brand'||!bn.name)return null;
      var pb='ss:brand:'+bn.name;
      fpCacheSet(ck,pb);
      return pb;
    }
    var p=names.join('>').replace(/\s+$/,'');   // v132: SS stores the path with trailing spaces trimmed
    fpCacheSet(ck,p);
    return p;
  }catch(e){return null;}
}
// v97: brand-name search -> brand page. Brand list from GraphQL, cached 24h.
function fpBrandNorm(s){return String(s||'').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();}
async function fpBrandPathForQuery(q){
  try{
    var nq=fpBrandNorm(q).replace(/ /g,'');
    if(nq.length<2)return null;
    var map=fpCacheGet('fp_brandmap_v1',86400000);
    if(!map){
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      if(!STORE_TOKEN)return null;
      var list=[],after=null;
      for(var i=0;i<10;i++){
        var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{brands(first:50'+(after?',after:'+JSON.stringify(after):'')+'){pageInfo{hasNextPage endCursor} edges{node{name path}}}}}'})}).then(function(r){return r.ok?r.json():null;});
        var c=d&&d.data&&d.data.site&&d.data.site.brands;
        if(!c)break;
        c.edges.forEach(function(e){list.push(e.node);});
        if(!c.pageInfo.hasNextPage)break;
        after=c.pageInfo.endCursor;
      }
      if(!list.length)return null;
      var GENERIC=/ (tools?|systems|abrasives|industries|industrial|power|equipment|co|company|inc|ltd|gloves|tapes|machinery|workwear|clamps|hand tools|toolbelts|marker)$/;
      var full={},short={},dup={};
      list.forEach(function(b){
        var n=fpBrandNorm(b.name);
        full[n.replace(/ /g,'')]=b.path;
        var t=n;
        while(GENERIC.test(t)){t=t.replace(GENERIC,'');}
        var k=t.replace(/ /g,'');
        if(k&&k!==n.replace(/ /g,'')){if(short[k]&&short[k]!==b.path)dup[k]=1;short[k]=b.path;}
      });
      Object.keys(dup).forEach(function(k){delete short[k];});
      map={full:full,short:short};
      fpCacheSet('fp_brandmap_v1',map);
    }
    return map.full[nq]||(map.full[nq]===undefined?map.short[nq]:null)||null;
  }catch(e){return null;}
}
// v141: category pages that open in Searchspring order instead of the BigCommerce grid
// (Winter Gear: crossed-off items first, biggest % off at the top)
var FP_SS_DEFAULT_SORT={'/winter-gear/':'discount'};
// v142: per-page product ids to drop, or to hold back until the very end of the grid
//   Winter Gear: hide = 5 Snickers safety boots (not winter), last = 3 Southwire cold-weather cords
var FP_CAT_RULES={'/winter-gear/':{hide:[66308,66315,66319,66320,66321],last:[65065,65067,90757]}};
// v153: default view (no ?sort, no filters) mixes groups: one product from each group in turn,
//   biggest % off first inside each group. Groups tested IN ORDER against "categories | name";
//   anything unmatched goes to the last group.
var FP_CAT_MIX={'/winter-gear/':[
  {name:'Snow Blowers and Shovels',re:/snow|shovel|scraper/i},
  {name:'Clothing and Apparel',re:/Clothing & Apparel/i},
  {name:'Gloves and Traction',re:/glove|footwear|icetred|traction/i},
  {name:'Heaters, Cords and Power',re:/\|[^|]*(heater|BTU|extension cord|SJEOOW|power source|power bank)[^|]*$/i},   // name part only
  {name:'Lighting',re:/./}
]};
function fpMixGroups(results,groups){
  var buckets=groups.map(function(){return [];});
  results.forEach(function(x){
    var txt=(x.categories_hierarchy||[]).join(' | ').replace(/&gt;/g,'>').replace(/&amp;/g,'&')+' | '+String(x.name||'').replace(/&amp;/g,'&');
    for(var i=0;i<groups.length;i++){if(groups[i].re.test(txt)){buckets[i].push(x);return;}}
    buckets[buckets.length-1].push(x);
  });
  // v154: keep the biggest % off order, but no more than CAP items of the LAST group
  //   (Lighting) in any PER tiles in a row; a light over the cap waits for the next free spot.
  var CAP=2,PER=6,isLast={},rest=[];
  buckets[buckets.length-1].forEach(function(x){isLast[x.uid]=1;});
  results.forEach(function(x){rest.push(x);});   // results arrive sorted by % off
  var out=[];
  while(rest.length){
    var win=out.slice(-(PER-1)),n=0;
    win.forEach(function(x){if(isLast[x.uid])n++;});
    var pick=0;
    if(n>=CAP&&isLast[rest[0].uid]){
      for(var k=0;k<rest.length;k++){if(!isLast[rest[k].uid]){pick=k;break;}}
    }
    out.push(rest.splice(pick,1)[0]);
  }
  return out;
}
// v167: products to pin at the very top of the default view (name match), keeping their % off order
var FP_CAT_TOP={'/winter-gear/':{re:/snow ?blower|snow thrower|generator/i,not:/cover|attachment|shovel/i}};
function fpTopFirst(list,rule){
  if(!rule||!list)return list;
  var top=[],rest=[];
  list.forEach(function(x){var n=String(x.name||'');(rule.re.test(n)&&!rule.not.test(n)?top:rest).push(x);});
  return top.concat(rest);
}
function ssCatPath(){
  if(/^\/new-arrivals\//.test(location.pathname))return 'New Arrivals';
  var names=[].slice.call(document.querySelectorAll('.breadcrumbs li')).map(function(li){
    return (li.textContent||'').replace(/\s+/g,' ').trim();
  }).filter(Boolean);
  if(names.length&&/^home$/i.test(names[0]))names.shift();
  return names.length?names.join('>'):null;
}
function ssFParams(){
  var brands=[],cats=[],price=null,stock=false,sys=null,onsale=false,trades=[],bcat=null,specs={};
  try{
    var sp=new URLSearchParams(location.search);
    brands=sp.getAll('fbrand').filter(Boolean);
    cats=sp.getAll('fcat').filter(Boolean);
    // v172: one category filter. Old stacked links (parent + child + grandchild) keep
    // only the deepest value -- Searchspring returns the same products for both.
    cats=cats.filter(function(c,i){
      if(cats.indexOf(c)!==i)return false;
      return !cats.some(function(o){return o!==c&&o.indexOf(c+'>')===0;});
    });
    sys=sp.get('fsys')||null;   // v172: System filter = full path in the Brands tree
    bcat=sp.get('fbcat')||null;  // v172: brand category = full path in that brand's own tree
    onsale=FP_FB_ONSALE&&sp.get('fonsale')==='1';
    trades=FP_FB_TRADE_FIELD?sp.getAll('ftrade').filter(Boolean):[];
    specs=fpSpecRead(sp);   // v172: Voltage, Battery Ah
    price=sp.get('fprice')||null;
    stock=sp.get('fstock')==='1';
  }catch(e){}
  return {brands:brands,cats:cats,bcat:bcat,sys:sys,price:price,stock:stock,onsale:onsale,trades:trades,specs:specs,any:fpSpecAny(specs)||brands.length>0||cats.length>0||!!bcat||!!sys||!!price||stock||onsale||trades.length>0};
}
// v172: switches
var FP_FB_TAG_LABELS=true;   // tags read "Brand: DEWALT" instead of "DEWALT"
var FP_FB_ONSALE=false;       // "On Sale" filter (Searchspring ss_on_sale), URL param fonsale=1
var FP_FB_LAYOUT='sidebar';   // 'sidebar' = filters in a left column (desktop) and a full-screen sheet (phone); 'bar' = the dropdown bar
// v172: spec filters. fields = Searchspring field names to look for, first match wins.
var FP_FB_SPECS=[
  {name:'Voltage',param:'fvolt',fields:['custom_voltage','voltage']},
  {name:'Battery Ah',param:'fah',fields:['custom_battery_ah','battery_ah']}
];
function fpSpecRead(sp){var o={};FP_FB_SPECS.forEach(function(s){o[s.param]=sp.getAll(s.param).filter(Boolean);});return o;}
function fpSpecAny(o){return FP_FB_SPECS.some(function(s){return o&&o[s.param]&&o[s.param].length>0;});}
var FP_SPEC_FIELD={};   // the field Searchspring actually uses, remembered once seen in the filter data
function fpSpecField(s){return FP_SPEC_FIELD[s.param]||s.fields[0];}
// numbers first ("4.0Ah" before "12.0Ah"), then text
function fpSpecSort(a,b){var x=parseFloat(a),y=parseFloat(b);if(!isNaN(x)&&!isNaN(y)&&x!==y)return x-y;return String(a).localeCompare(String(b));}
var FP_FB_TRADE_FIELD='';        // "By Trade": set this to the Searchspring field once the trade data exists. The group, the tags and the ftrade URL param then switch on by themselves.
var FP_SIDE_MORE=9;              // rows a group shows before "Show more"
// v172: "Clear all filters" button beside the empty-result message (only when a filter is on)
function fpNoneClear(){
  if(!ssFParams().any)return '';
  var u=ssUrlWith(function(sp){['fbrand','fcat','fbcat','fsys','fprice','fstock','fonsale','ftrade','fvolt','fah'].forEach(function(k){sp.delete(k);});});
  return ' <a class="fp-fb-none-clear" data-fpf="clear||" href="'+String(u).replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">Clear all filters</a>';
}
document.addEventListener('click',function(ev){
  var a=ev.target&&ev.target.closest?ev.target.closest('a.fp-fb-none-clear'):null;
  if(!a||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
  fpFilterTrack(a);
  if(fpFilterSoftNav(a.getAttribute('href')))ev.preventDefault();
});
// v172: desktop keeps the filter bar pinned under the fixed header while the list scrolls.
// The header's height is measured (promo bar + sticky header), never assumed.
function fpBarPin(){
  if(window.__fpBarPinBound)return;
  window.__fpBarPinBound=1;
  var setTop=function(){
    var h=0;
    [].slice.call(document.querySelectorAll('.atlas-promo-bar,.sticky-header')).forEach(function(el){
      var c=getComputedStyle(el);
      if(c.position!=='fixed'||c.display==='none'||c.visibility==='hidden')return;
      var r=el.getBoundingClientRect();
      if(r.height>0&&r.top<200&&r.bottom>h)h=r.bottom;
    });
    document.documentElement.style.setProperty('--fp-bar-top',Math.round(h)+'px');
    var bg=getComputedStyle(document.body).backgroundColor;
    if(bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent')document.documentElement.style.setProperty('--fp-bar-bg',bg);
  };
  var tk=null;
  var later=function(){if(tk)return;tk=setTimeout(function(){tk=null;setTop();},100);};
  window.addEventListener('scroll',later,{passive:true});
  window.addEventListener('resize',later);
  setTop();
}
// v172: lowest and highest price in the current list, with the price filter left out
async function ssPriceBounds(catPath,f){
  try{
    var ck='fp_pb_'+catPath+'|'+location.search.replace(/([?&])fprice=[^&]*&?/,'$1');
    var hit=fpCacheGet(ck,900000);
    if(hit)return hit;
    var p={brands:f.brands,cats:f.cats,bcat:f.bcat,sys:f.sys,price:null,stock:f.stock,onsale:f.onsale,trades:f.trades,specs:f.specs};
    var base=ssSearchUrl(catPath,p,1,2).replace(/&sort\.[^&]+/g,'');
    var r=await Promise.all(['asc','desc'].map(function(d){
      return fetch(base+'&sort.calculated_price='+d).then(function(x){return x.ok?x.json():null;});
    }));
    var a=r[0]&&r[0].results&&r[0].results[0],b=r[1]&&r[1].results&&r[1].results[0];
    var lo=a?Number(a.price):NaN,hi=b?Number(b.price):NaN;
    if(isNaN(lo)||isNaN(hi)||hi<=lo)return null;
    var out=[lo,hi];
    fpCacheSet(ck,out);
    return out;
  }catch(e){return null;}
}
// v172: "set your own range" under the price bands -- a two-handle slider plus typed boxes
function ssPriceRange(g,catPath,f,now){
  var menu=g&&g.querySelector('.fp-fb-menu');
  if(!menu||!catPath)return;
  g.classList.add('fp-fb-group-price');   // lets the css give this menu room for the slider
  var box=document.createElement('div');
  box.className='fp-fb-range';
  box.innerHTML='<div class="fp-fb-range-h">Or set your own range</div>'
    +'<div class="fp-fb-range-track"><div class="fp-fb-range-fill"></div>'
    +'<input type="range" class="fp-fb-range-lo" aria-label="Minimum price">'
    +'<input type="range" class="fp-fb-range-hi" aria-label="Maximum price"></div>'
    +'<div class="fp-fb-range-row"><label><span>$</span><input type="number" inputmode="numeric" class="fp-fb-range-min" aria-label="Minimum price"></label>'
    +'<span class="fp-fb-range-to">to</span>'
    +'<label><span>$</span><input type="number" inputmode="numeric" class="fp-fb-range-max" aria-label="Maximum price"></label></div>'
    +'<button type="button" class="fp-fb-range-go">Apply price range</button>';
  box.addEventListener('click',function(ev){ev.stopPropagation();});   // clicks in here must not close the menu
  menu.appendChild(box);
  var lo=box.querySelector('.fp-fb-range-lo'),hi=box.querySelector('.fp-fb-range-hi');
  var mn=box.querySelector('.fp-fb-range-min'),mx=box.querySelector('.fp-fb-range-max');
  var fill=box.querySelector('.fp-fb-range-fill'),go=box.querySelector('.fp-fb-range-go');
  var ready=false,A=0,B=0,STEPS=1000,CURVE=2.6;
  // The handles move on a curved scale: most products sit at the low end of a price
  // range, so the low end gets most of the slider's travel (a straight scale would
  // squeeze $100 and $350 onto the same spot of a $10 to $4,000 slider).
  function nice(v){var s=v<200?5:(v<1000?10:(v<5000?50:100));return Math.round(v/s)*s;}
  function clamp(v){v=Number(v);if(isNaN(v))return null;return Math.min(Math.max(v,A),B);}
  function toVal(pos){
    pos=Number(pos);
    if(pos<=0)return A;
    if(pos>=STEPS)return B;
    return clamp(nice(A+(B-A)*Math.pow(pos/STEPS,CURVE)));
  }
  function toPos(v){return Math.round(Math.pow((clamp(v)-A)/((B-A)||1),1/CURVE)*STEPS);}
  function paint(){
    fill.style.left=(Number(lo.value)/STEPS*100)+'%';
    fill.style.right=((STEPS-Number(hi.value))/STEPS*100)+'%';
  }
  function setBounds(a,b){
    A=Math.floor(a);B=Math.ceil(b);
    if(B<=A)B=A+1;
    [lo,hi].forEach(function(r){r.min=0;r.max=STEPS;r.step=1;});
    var cur=String(f.price||'').split(':');
    var l=(cur[0]&&cur[0]!=='*')?clamp(cur[0]):A,h=(cur[1]&&cur[1]!=='*')?clamp(cur[1]):B;
    if(l===null)l=A;if(h===null)h=B;
    lo.value=toPos(l);hi.value=toPos(h);mn.value=l;mx.value=h;
    paint();
    ready=true;box.classList.add('is-ready');
  }
  lo.addEventListener('input',function(){if(Number(lo.value)>Number(hi.value))lo.value=hi.value;mn.value=toVal(lo.value);paint();});
  hi.addEventListener('input',function(){if(Number(hi.value)<Number(lo.value))hi.value=lo.value;mx.value=toVal(hi.value);paint();});
  mn.addEventListener('change',function(){var v=clamp(mn.value);if(v===null)v=A;if(v>Number(mx.value))v=Number(mx.value);mn.value=v;lo.value=toPos(v);paint();});
  mx.addEventListener('change',function(){var v=clamp(mx.value);if(v===null)v=B;if(v<Number(mn.value))v=Number(mn.value);mx.value=v;hi.value=toPos(v);paint();});
  function apply(){
    if(!ready)return;
    var l=clamp(mn.value),h=clamp(mx.value);
    if(l===null)l=A;if(h===null)h=B;
    if(l>h){var t=l;l=h;h=t;}
    var url=ssUrlWith(function(sp){sp.set('fprice',l+':'+h);});
    var tag=document.createElement('a');
    tag.setAttribute('data-fpf','add|Price|$'+l+' - $'+h);
    fpFilterTrack(tag);
    if(!fpFilterSoftNav(url))location.href=url;
  }
  go.addEventListener('click',apply);
  [mn,mx].forEach(function(i){i.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();i.blur();apply();}});});
  // the two price calls are made only when the shopper opens the Price menu
  var asked=false;
  function load(){
    if(asked)return;
    asked=true;
    ssPriceBounds(catPath,f).then(function(b){if(b)setBounds(b[0],b[1]);else box.style.display='none';});
  }
  g.querySelector('.fp-fb-btn').addEventListener('click',load);
  if(now)load();   // the group is already open (sidebar layout)
}
// v172: one GA4 event per filter pick (the page no longer reloads, so GA4 would see nothing).
// data-fpf on each link = action|type|value, e.g. add|Brand|DEWALT, remove|Category|Saws, sort|Sort|Newest, clear||
function fpFilterTrack(a){
  try{
    var p=String(a.getAttribute('data-fpf')||'').split('|');
    if(!p[0])return;
    var data={filter_action:p[0],filter_type:p[1]||'',filter_value:p.slice(2).join('|'),page_path:location.pathname};
    if(typeof window.gtag==='function')window.gtag('event','filter_used',data);
    else if(window.dataLayer&&window.dataLayer.push)window.dataLayer.push(Object.assign({event:'filter_used'},data));
  }catch(e){}
}
// v172: the Filters & Sort sheet stays open across picks. A rebuilt bar moves
// into the open sheet and leaves a placeholder where it belongs on the page.
function fpSheetAdopt(bar){
  var panel=document.querySelector('#fp-filter-sheet .fp-fs-panel');
  if(!panel||!bar||!bar.parentNode)return;
  var old=document.getElementById('fp-filter-ph');
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var ph=document.createElement('div');
  ph.id='fp-filter-ph';ph.style.display='none';
  bar.parentNode.replaceChild(ph,bar);
  panel.insertBefore(bar,panel.querySelector('.fp-fs-show'));
  fpSheetShowText();
}
function fpSheetShowText(busy){
  var btn=document.querySelector('#fp-filter-sheet .fp-fs-show,#fp-filter-side .fp-fs-show');
  if(!btn)return;
  var ct=document.querySelector('#fp-filter-bar .fp-fb-count');
  btn.textContent=busy?'Updating...':(ct?'Show '+ct.textContent:'Show results');
}
// v172: filter and sort picks update the list in place, without a page reload.
// A page that can re-render itself registers window.__fpSoftRender. If none is
// registered, or anything throws, the link simply loads as before.
function fpFilterSoftNav(href){
  try{
    if(typeof window.__fpSoftRender!=='function'||!history.pushState)return false;
    var u=new URL(href,location.href);
    if(u.origin!==location.origin||u.pathname!==location.pathname)return false;
    fpSheetShowText(true);   // the Filters & Sort sheet, if open, stays open; its button shows progress
    var top=document.querySelector('.fp-cat-grid');
    if(top){
      var y=top.getBoundingClientRect().top+window.pageYOffset-260;
      if(window.pageYOffset>y)window.scrollTo(0,Math.max(0,y));   // back up to the top of the list
    }
    // v172: the entry being left gets marked too, so Back to it is handled the same way
    if(!history.state||!history.state.fpSoft)history.replaceState({fpSoft:1,q:location.search},'',location.pathname+location.search+location.hash);
    history.pushState({fpSoft:1,q:u.search},'',u.pathname+u.search);
    window.__fpSoftSearch=location.search;
    fpSideStale();
    window.__fpSoftRender();
    return true;
  }catch(e){return false;}
}
window.addEventListener('popstate',function(e){   // browser Back / Forward between picks
  var st=e.state;
  if(!st||!st.fpSoft)return;   // not one of our entries: the theme keeps its own behaviour
  // The theme's Back handler would rewrite this address (first page-load address + page=1) and
  // re-draw its own list over ours. Stop it here, and put the address back if it ran first.
  e.stopImmediatePropagation();
  if(typeof st.q==='string'&&location.search!==st.q){
    try{history.replaceState(st,'',location.pathname+st.q);}catch(x){}
  }
  if(typeof window.__fpSoftRender!=='function'){location.reload();return;}   // nothing here can re-draw: load the address as it stands
  if(window.__fpSoftSearch===location.search)return;
  window.__fpSoftSearch=location.search;
  fpSideStale();
  try{window.__fpSoftRender();}catch(x){location.reload();}
},true);   // capture: runs before the theme's own listener
// v172: taking a System off also takes off any category picked inside it
function ssDropSys(sp){
  var s=sp.get('fsys');
  if(!s)return;
  sp.delete('fsys');
  var keep=sp.getAll('fcat').filter(function(x){return x!==s&&x.indexOf(s+'>')!==0;});
  sp.delete('fcat');
  keep.forEach(function(x){sp.append('fcat',x);});
}
// v172: the x on the Category tag steps back one level. Returns the parent to
// keep, or null when the step back leaves the category filter (top level, the
// page's own category, the System level, or the hidden "Brands" root).
function ssCatStepBack(c,scope,sys){
  c=String(c||'');
  var i=c.lastIndexOf('>');
  if(i<0)return null;
  var p=c.slice(0,i);
  if(p==='Brands')return null;
  if(sys&&(p===sys||String(sys).indexOf(p+'>')===0))return null;
  if(scope&&String(scope).indexOf('ss:')!==0&&(p===scope||String(scope).indexOf(p+'>')===0))return null;
  return p;
}
// v172: which children of Brands > <brand> count as a System
var FP_SYS_RE=/\b\d{2,3}\s?V\b|\bsystem\b|\bM12\b|\bM18\b|MX FUEL|\bXGT\b|\bLXT\b|\bCXT\b|powershift/i;
var FP_SYS_NOT=/system support/i;
// v182: which categories have sub categories (for the small arrow in the Category filter)
var FP_KIDS_TTL=86400000,FP_KIDS_VER="v1",FP_KIDS_BASE=null,FP_KIDS_ROOTS={};
function fpPathKey(p){return String(p||'').split('>').map(function(s){return s.replace(/\s+/g,' ').trim().toLowerCase();}).join('>');}
function fpKidsQuery(q){
  STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
  if(!STORE_TOKEN)return Promise.resolve(null);
  return fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:q})})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(d){return (d&&d.data&&d.data.site&&d.data.site.categoryTree)||null;})
    .catch(function(){return null;});
}
// levels 1 to 3 of the store tree: k = paths that have sub categories, i = id of each level 3 path that has them
function fpKidsBase(){
  if(FP_KIDS_BASE)return FP_KIDS_BASE;
  FP_KIDS_BASE=(async function(){
    var ck='fp_catkids_'+FP_KIDS_VER;
    var hit=fpCacheGet(ck,FP_KIDS_TTL);
    if(hit&&hit.k)return hit;
    var tree=await fpKidsQuery('{site{categoryTree{name children{name children{entityId name children{name}}}}}}');
    if(!tree)return {k:{},i:{}};
    var out={k:{},i:{}};
    (function walk(nodes,trail){
      (nodes||[]).forEach(function(nd){
        var t2=trail.concat(fpPathKey(nd.name));
        if(nd.children&&nd.children.length){
          out.k[t2.join('>')]=1;
          if(t2.length===3&&nd.entityId)out.i[t2.join('>')]=nd.entityId;
          walk(nd.children,t2);
        }
      });
    })(tree,[]);
    fpCacheSet(ck,out);
    return out;
  })();
  return FP_KIDS_BASE;
}
// deeper levels under one level 3 category (a brand's "by Category" tree): paths that have sub categories
function fpKidsRoot(id,rootKey){
  if(FP_KIDS_ROOTS[id])return FP_KIDS_ROOTS[id];
  FP_KIDS_ROOTS[id]=(async function(){
    var ck='fp_catkids_'+FP_KIDS_VER+'_'+id;
    var hit=fpCacheGet(ck,FP_KIDS_TTL);
    if(hit)return hit;
    var tree=await fpKidsQuery('{site{categoryTree(rootEntityId:'+parseInt(id,10)+'){name children{name children{name children{name}}}}}}');
    var out={};
    if(!tree||!tree[0])return out;
    (function walk(nodes,trail){
      (nodes||[]).forEach(function(nd){
        var t2=trail.concat(fpPathKey(nd.name));
        if(nd.children&&nd.children.length){out[t2.join('>')]=1;walk(nd.children,t2);}
      });
    })(tree[0].children,rootKey.split('>'));
    fpCacheSet(ck,out);
    return out;
  })();
  return FP_KIDS_ROOTS[id];
}
async function fpKidsHas(path){
  try{
    var key=fpPathKey(path),parts=key.split('>');
    var base=await fpKidsBase();
    if(parts.length<=3)return !!base.k[key];
    var rootKey=parts.slice(0,3).join('>'),id=base.i[rootKey];
    if(!id)return false;
    var sub=await fpKidsRoot(id,rootKey);
    return !!sub[key];
  }catch(e){return false;}
}
// marks the rows of one filter group that have sub categories
function fpKidsMark(g){
  try{
    [].slice.call(g.querySelectorAll('a.fp-fo[data-p]')).forEach(function(a){
      fpKidsHas(a.getAttribute('data-p')).then(function(yes){if(yes)a.classList.add('fp-fo-kids');}).catch(function(){});
    });
  }catch(e){}
}
// v181: Category rows are listed A to Z (were listed by number of products)
function fpAZ(a,b){return String((a&&(a.label||a.t))||'').localeCompare(String((b&&(b.label||b.t))||''),'en',{sensitivity:'base',numeric:true});}
var FP_SYS_MULTI_MAX=4;   // v180: System list offered for 2 up to this many picked brands
// v172: top level names that are not real categories (merchandising lists)
var FP_CAT_HIDE={'Brands':1,'New Arrivals':1,'Best Selling Products':1};
["Heads","Handles","Grips","Aluminum","Titanium"].forEach(function(nm){FP_CAT_HIDE[nm]=1;});   // v177: hammer builder part groups
// v174: pages that have no sub categories of their own (New Arrivals) offer the store's main categories.
var FP_TOPCAT_PATHS=["/new-arrivals/"];
// v174: pages where Voltage and Battery Ah are not offered.
var FP_SPEC_OFF_PATHS=["/new-arrivals/"];
async function fpTopCatRows(catPath,f){
  try{
    var ck='fp_topcats_'+catPath+'|'+location.search;
    var hit=fpCacheGet(ck,900000);
    if(hit)return hit;
    var tops=fpCacheGet('fp_topcat_names',86400000);
    if(!tops){
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      if(!STORE_TOKEN)return [];
      var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{categoryTree{name}}}'})}).then(function(r){return r.ok?r.json():null;});
      var tr=d&&d.data&&d.data.site&&d.data.site.categoryTree;
      if(!tr)return [];
      tops=tr.map(function(x){return String(x.name||'').replace(/\s+$/,'');}).filter(Boolean);
      fpCacheSet('fp_topcat_names',tops);
    }
    var f2=Object.assign({},f,{cats:[],bcat:null,sys:null});
    var base=ssSearchUrl(catPath,f2,1,1);
    var out=await Promise.all(tops.filter(function(nm){
      return !FP_CAT_HIDE[nm]&&nm!==catPath&&!/^(Sale|Hidden From Navigation)$/i.test(nm);
    }).map(function(nm){
      return fetch(base+'&filter.categories_hierarchy='+encodeURIComponent(nm)).then(function(r){return r.json();}).then(function(j){
        return {value:nm,label:nm,count:(j&&j.pagination&&j.pagination.totalResults)||0};
      }).catch(function(){return null;});
    }));
    out=out.filter(function(v){return v&&v.count>0;}).sort(function(a,b){return b.count-a.count;});
    fpCacheSet(ck,out);
    return out;
  }catch(e){return [];}
}
async function ssSystemsFor(catPath,f,brand){
  try{
    var ck='fp_sys_'+catPath+'|'+brand+'|'+location.search;
    var hit=fpCacheGet(ck,900000);
    if(hit)return hit;
    var norm=fpBrandNorm(brand);
    function isBrand(name){var b=fpBrandNorm(name);return b===norm||b.indexOf(norm+' ')===0;}
    // same scope and filters as the page, with the Brands tree asked for FIRST:
    // Searchspring builds the Category facet from the first hierarchy filter
    var probe={brands:[brand],cats:['Brands'].concat(f.cats||[]),sys:null,price:f.price,stock:f.stock,onsale:f.onsale,trades:f.trades,specs:f.specs};
    function probeUrl(p){
      var u=ssSearchUrl(catPath,p,1,2);
      if(String(catPath).indexOf('ss:')!==0){
        // category page: its own category rides as a background filter and Searchspring
        // builds the facet from that one. Send it as a normal filter AFTER Brands instead
        // (same products, but the facet then follows the Brands tree).
        u=u.replace('&bgfilter.categories_hierarchy='+encodeURIComponent(catPath),'')
          +'&filter.categories_hierarchy='+encodeURIComponent(catPath);
      }
      return u;
    }
    async function kids(p){
      var d=await fetch(probeUrl(p)).then(function(r){return r.ok?r.json():null;});
      var fa=((d&&d.facets)||[]).filter(function(x){return x.field==='categories_hierarchy';})[0];
      return (fa&&fa.values)||[];
    }
    var vals=await kids(probe);
    if(vals.length&&vals.every(function(v){return String(v.value).split('>').length===2;})){
      // not collapsed to one branch: open the branch named after the brand
      var br=vals.filter(function(v){return isBrand(v.label);})[0];
      if(!br){fpCacheSet(ck,[]);return [];}
      probe.cats=[br.value].concat(f.cats||[]);
      vals=await kids(probe);
    }
    var out=vals.filter(function(v){
      var parts=String(v.value).split('>');
      if(parts.length!==3||parts[0]!=='Brands'||!isBrand(parts[1]))return false;
      return FP_SYS_RE.test(v.label)&&!FP_SYS_NOT.test(v.label);
    }).map(function(v){return {label:v.label,value:v.value,count:v.count};});
    fpCacheSet(ck,out);
    return out;
  }catch(e){return [];}
}
// ==================== v178: PAGE LIST (Cyber Sale landing) ====================
// A page in FP_PL_PATHS carries its own product list in its raw HTML (element #fp-cyber-data, JSON):
//   {b:[brand names], c:[category paths "A>B>C"], p:[[productId,brandIndex,price,flags,catIndex,...],...], u:{productId:path}}
//   p is already in display order. flags: 2 = product has options (tile links to the page instead of Add to Cart).
// The filter column asks for its data through ssSearchUrl + fetch like everywhere else; on these pages the
// address points at FP_PL_HOST and fpPlAnswer() works the answer out from the list. Searchspring is not called.
var FP_PL_PATHS=["/cyber-monday/"];
var FP_PL_HOST="https://fp-page-list.invalid/api/search/search.json";
var FP_PL_BANDS=[['*','49.99','Less than $50'],['50','99.99','$50 to $99'],['100','199.99','$100 to $199'],['200','499.99','$200 to $499'],['500','749.99','$500 to $749'],['750','999.99','$750 to $999'],['1000','1499.99','$1000 to $1499'],['1500','1999.99','$1500 to $1999'],['2000','2499.99','$2000 to $2499'],['2500','*','More than $2500']];
// shown only inside the sale window (Nov 28 5:30pm to Dec 2 9am ET) or with the test link ?bkcyber=1
var FP_PL_FROM=Date.UTC(2026,10,28,5,0,0),FP_PL_TO=Date.UTC(2026,11,2,14,0,0);
function fpIsPageList(){
  if(FP_PL_PATHS.indexOf(location.pathname.replace(/\/+$/,'/'))<0)return false;
  var now=Date.now();
  return /[?&]bkcyber=1/.test(location.search)||(now>=FP_PL_FROM&&now<FP_PL_TO);
}
var FP_PL=null;
function fpPlData(){
  if(FP_PL)return FP_PL;
  var el=document.getElementById("fp-cyber-data");
  if(!el)return null;
  var raw;
  try{raw=JSON.parse(el.textContent||el.value||'');}catch(e){return null;}
  if(!raw||!Array.isArray(raw.p))return null;
  // every category path with its parents: "A>B>C" -> A, A>B, A>B>C
  var anc=(raw.c||[]).map(function(path){
    var parts=String(path).split('>'),out=[];
    for(var i=1;i<=parts.length;i++)out.push(parts.slice(0,i).join('>'));
    return out;
  });
  var list=raw.p.map(function(r,i){
    var has={},paths=[];
    for(var k=4;k<r.length;k++)(anc[r[k]]||[]).forEach(function(x){if(!has[x]){has[x]=1;paths.push(x);}});
    return {id:r[0],sku:(raw.k&&raw.k[i])?String(raw.k[i]).toUpperCase():'',brand:(raw.b||[])[r[1]]||'',price:Number(r[2])||0,opt:(r[3]&2)?1:0,has:has,paths:paths,rank:i,disc:(raw.d&&Number(raw.d[i]))||0,url:(raw.u&&raw.u[r[0]])||''};
  });
  FP_PL={list:list};
  return FP_PL;
}
function fpPlAnswer(url){
  var d=fpPlData();
  if(!d)return null;
  var sp=new URL(url).searchParams;
  var brands=sp.getAll('filter.brand').concat(sp.getAll('bgfilter.brand'));
  var cats=sp.getAll('bgfilter.categories_hierarchy').concat(sp.getAll('filter.categories_hierarchy'));
  var lo=sp.get('filter.calculated_price.low'),hi=sp.get('filter.calculated_price.high');
  lo=lo===null||lo==='*'?null:Number(lo);hi=hi===null||hi==='*'?null:Number(hi);
  var okCat=function(p){for(var i=0;i<cats.length;i++)if(!p.has[cats[i]])return false;return true;};
  var okBrand=function(p){return !brands.length||brands.indexOf(p.brand)>-1;};
  var okPrice=function(p){return (lo===null||p.price>=lo)&&(hi===null||p.price<=hi);};
  var m=[],brandCt={},bandCt=FP_PL_BANDS.map(function(){return 0;});
  var offK=fpOfferKey(),src=(offK&&FP_OFFER_SETS)?d.list.filter(function(p){return fpOfferHas(offK,p);}):d.list;   // v186
  src.forEach(function(p){
    if(!okCat(p))return;
    var b=okBrand(p),pr=okPrice(p);
    if(pr&&p.brand)brandCt[p.brand]=(brandCt[p.brand]||0)+1;          // brand rows: counted without the brand pick
    if(b)for(var i=0;i<FP_PL_BANDS.length;i++){                        // price rows: counted without the price pick
      var bl=FP_PL_BANDS[i][0]==='*'?null:Number(FP_PL_BANDS[i][0]),bh=FP_PL_BANDS[i][1]==='*'?null:Number(FP_PL_BANDS[i][1]);
      if((bl===null||p.price>=bl)&&(bh===null||p.price<=bh)){bandCt[i]++;break;}
    }
    if(b&&pr)m.push(p);
  });
  // Category rows: the next level under the first category asked for (top level when none)
  var first=cats.length?cats[0]:'',depth=first?first.split('>').length:0,kidCt={};
  m.forEach(function(p){
    p.paths.forEach(function(x){
      var parts=x.split('>');
      if(parts.length!==depth+1)return;
      if(first&&x.indexOf(first+'>')!==0)return;
      kidCt[x]=(kidCt[x]||0)+1;
    });
  });
  var catVals=Object.keys(kidCt).map(function(x){return {active:false,type:'value',value:x,label:x.split('>').pop(),count:kidCt[x]};})
    .sort(function(a,b){return b.count-a.count||(a.label<b.label?-1:1);});
  var brandVals=Object.keys(brandCt).sort(function(a,b){return a.toLowerCase()<b.toLowerCase()?-1:1;})
    .map(function(x){return {active:brands.indexOf(x)>-1,type:'value',value:x,label:x,count:brandCt[x]};});
  var bandVals=[];
  FP_PL_BANDS.forEach(function(b,i){if(bandCt[i])bandVals.push({active:false,type:'range',low:b[0],high:b[1],label:b[2],count:bandCt[i]});});
  var sort=sp.get('sort.calculated_price');
  if(sort==='asc')m.sort(function(a,b){return a.price-b.price||a.rank-b.rank;});
  else if(sort==='desc')m.sort(function(a,b){return b.price-a.price||a.rank-b.rank;});
  else if(sp.get('sort.ss_pct_off')==='desc')m.sort(function(a,b){return b.disc-a.disc||a.rank-b.rank;});   // v191: Biggest Discount = percent off worked out when the list was built (raw.d)
  var per=Math.max(1,parseInt(sp.get('resultsPerPage'),10)||40),page=Math.max(1,parseInt(sp.get('page'),10)||1);
  var pages=Math.max(1,Math.ceil(m.length/per));
  var res=m.slice((page-1)*per,page*per).map(function(p){
    return {uid:String(p.id),id:String(p.id),price:String(p.price),brand:p.brand,url:p.url,ss_has_options:p.opt?'1':'0',categories_hierarchy:p.paths};
  });
  return {results:res,facets:[
      {field:'categories_hierarchy',type:'hierarchy',values:catVals},
      {field:'brand',values:brandVals},
      {field:'calculated_price',type:'list',values:bandVals}],
    pagination:{totalResults:m.length,currentPage:page,totalPages:pages,perPage:per},
    query:{matchType:'primary'},merchandising:{redirect:'',content:{}}};
}
(function(){
  // on a page list page only: requests for FP_PL_HOST are answered here, everything else goes out as usual
  if(!fpIsPageList()||!window.fetch||window.__fpPlFetch)return;
  window.__fpPlFetch=1;
  var real=window.fetch;
  window.fetch=function(u){
    if(typeof u==='string'&&u.indexOf(FP_PL_HOST)===0){
      var wait=(fpOfferKey()&&!FP_OFFER_SETS)?fpOfferLoad():Promise.resolve();   // v186
      return wait.then(function(){
        var a=null;
        try{a=fpPlAnswer(u);}catch(e){a=null;}
        return {ok:!!a,status:a?200:500,json:function(){return Promise.resolve(a);}};
      });
    }
    return real.apply(this,arguments);
  };
})();
// ==================== v186: STACK OFFERS ROW (Cyber landing page) ====================
// The 6 banners in #bkst (page 293) filter the page's own list. Lists come from the flyers sheet feed:
// Black Friday = BLACKFRIDAY coupon SKUs tab, kits = the deals page kits tabs, ToughBuilt = BF features tab,
// Bosch = every Bosch product on the page. Picked offer = ?foffer=key in the address (Back works).
var FP_OFFERS=[
  {k:'bf',label:'Black Friday coupon deals',gid:'1717292712',by:'sku'},
  {k:'mil',label:'Milwaukee FORGE deals',gid:'117531773',by:'id'},
  {k:'dew',label:'DEWALT battery deals',gid:'792687229',by:'id'},
  {k:'bos',label:'Bosch Spend and Save',brand:'bosch'},
  {k:'mak',label:'Makita 40V max XGT bundles',gid:'1971726171',by:'id'},
  {k:'tb',label:'ToughBuilt Black Friday features',gid:'653360992',by:'id',onlyBrand:'toughbuilt'}];
var FP_OFFER_SETS=null,FP_OFFER_P=null;
function fpOfferKey(){
  try{var k=new URLSearchParams(location.search).get('foffer');return FP_OFFERS.some(function(o){return o.k===k;})?k:null;}catch(e){return null;}
}
function fpOfferHas(k,p){
  var o=null;FP_OFFERS.forEach(function(x){if(x.k===k)o=x;});
  if(!o)return true;
  if(o.brand)return String(p.brand||'').toLowerCase()===o.brand;
  var set=FP_OFFER_SETS&&FP_OFFER_SETS[k];
  if(!set)return false;
  if(o.onlyBrand&&String(p.brand||'').toLowerCase()!==o.onlyBrand)return false;   // v187
  return o.by==='sku'?!!(p.sku&&set[p.sku]):!!set[p.id];
}
function fpOfferLoad(){
  if(FP_OFFER_P)return FP_OFFER_P;
  FP_OFFER_P=(async function(){
    var sets={};
    try{
      var tabs=await loadFeed();
      var now=Date.now();
      FP_OFFERS.forEach(function(o){
        if(!o.gid)return;
        var set={},txt=tabs&&tabs[o.gid];
        if(typeof txt==='string')parseCSV(txt).forEach(function(r){
          var end=r['Online End']||'';
          if(end){var t=Date.parse(end.replace(' ','T')+':00-05:00');if(!isNaN(t)&&t<now)return;}
          if(o.by==='sku'){var sk=String(r['SKU']||'').trim().toUpperCase();if(sk)set[sk]=1;}
          else{var id=parseInt(r['Product ID'],10);if(id>0)set[id]=1;}
        });
        sets[o.k]=set;
      });
    }catch(e){console.warn('[Atlas] offers list failed',e&&e.message);}
    FP_OFFER_SETS=sets;
    return sets;
  })();
  return FP_OFFER_P;
}
(function(){
  if(!fpIsPageList())return;
  function paint(){
    var box=document.getElementById('bkst');
    if(!box)return false;
    var imgs=[].slice.call(box.querySelectorAll('.r img'));
    if(!imgs.length)return false;
    var cur=fpOfferKey();
    if(!document.getElementById('fp-offer-css')){
      var st=document.createElement('style');st.id='fp-offer-css';
      st.textContent='#bkst .r img{cursor:pointer;transition:transform .15s,box-shadow .15s}'
        +'#bkst .r img:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,.25)}'
        +'#bkst .r img.fp-off-on{outline:3px solid #0b6470;outline-offset:2px}'
        +'#bkst .fp-off-note{margin:10px 0 0;text-align:center;font:600 15px/1.4 Roboto,Arial,sans-serif;color:#111}'
        +'#bkst .fp-off-note a{color:#0b6470;text-decoration:underline;cursor:pointer;margin-left:8px}';
      (document.head||document.documentElement).appendChild(st);
    }
    imgs.forEach(function(img,i){
      var o=FP_OFFERS[i];if(!o)return;
      img.classList.toggle('fp-off-on',cur===o.k);
      img.setAttribute('role','button');img.setAttribute('title','Show '+o.label);
      if(img.__fpOff)return;img.__fpOff=1;
      img.addEventListener('click',function(){go(fpOfferKey()===o.k?null:o.k);});
    });
    var note=box.querySelector('.fp-off-note');
    var o2=null;FP_OFFERS.forEach(function(x){if(x.k===cur)o2=x;});
    if(o2){
      if(!note){note=document.createElement('p');note.className='fp-off-note';box.appendChild(note);}
      note.innerHTML='Showing: '+o2.label+'<a>Show all products</a>';
      note.querySelector('a').onclick=function(){go(null);};
    }else if(note)note.parentNode.removeChild(note);
    return true;
  }
  function go(k){
    var href=location.pathname+(k?'?foffer='+k:'');
    if(k)fpOfferLoad();
    if(!fpFilterSoftNav(href)){location.href=href;return;}
    paint();
    // v188: bring the "Showing:" line (or the banners row, after Show all) to just under the site header
    function topBar(){
      var h=0;
      try{(document.elementsFromPoint?document.elementsFromPoint(window.innerWidth/2,2):[]).forEach(function(el){
        for(var e=el;e&&e!==document.body;e=e.parentElement){var p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky'){h=Math.max(h,e.getBoundingClientRect().bottom);break;}}
      });}catch(x){}
      return Math.min(h,200);
    }
    function place(smooth){
      var box=document.getElementById('bkst');if(!box)return;
      var t=box.querySelector('.fp-off-note')||box.querySelector('h2')||box;
      var y=t.getBoundingClientRect().top+window.pageYOffset-topBar()-12;
      window.scrollTo({top:Math.max(0,y),behavior:smooth?'smooth':'auto'});
    }
    // v189: no scroll after a banner click (Brijesh: the jump is not wanted)
  }
  if(fpOfferKey())fpOfferLoad();
  var n=0,t=setInterval(function(){if(paint()||++n>40)clearInterval(t);},250);
  window.addEventListener('popstate',function(){setTimeout(paint,0);});
})();
function ssSearchUrl(catPath,f,page,perPage){
  var u=(catPath==='ss:pagelist'?FP_PL_HOST:'https://'+SS_SITE_ID+'.a.searchspring.io/api/search/search.json')+'?siteId='+SS_SITE_ID
    +'&resultsFormat=native&page='+page+'&resultsPerPage='+perPage;
  // scope: 'ss:on-sale' = storewide SALE view; 'ss:q:<term>' = search results;
  // anything else = a category path
  if(catPath==='ss:all')u+='&q=*';   // v176: Shop All, whole catalogue (q=* so Searchspring sends the filter data; no q sends none)
  else if(catPath==='ss:pagelist'){}   // v178: the page's own list, nothing to scope
  else if(catPath==='ss:on-sale')u+='&bgfilter.ss_on_sale=1';
  else if(catPath&&catPath.indexOf('ss:q:')===0)u+='&q='+encodeURIComponent(catPath.slice(5));
  else if(catPath&&catPath.indexOf('ss:tag:')===0)u+='&tag='+encodeURIComponent(catPath.slice(7));
  else if(catPath&&catPath.indexOf('ss:brand:')===0)u+='&bgfilter.brand='+encodeURIComponent(catPath.slice(9));
  else u+='&bgfilter.categories_hierarchy='+encodeURIComponent(catPath);
  f.brands.forEach(function(b){u+='&filter.brand='+encodeURIComponent(b);});
  if(f.cats)f.cats.forEach(function(c){u+='&filter.categories_hierarchy='+encodeURIComponent(c);});
  if(f.bcat)u+='&filter.categories_hierarchy='+encodeURIComponent(f.bcat);   // v172: brand category, after the store category
  if(f.sys)u+='&filter.categories_hierarchy='+encodeURIComponent(f.sys);   // v172: after fcat on purpose
  if(f.price){
    var pr=String(f.price).split(':');
    if(pr[0]&&pr[0]!=='*')u+='&filter.calculated_price.low='+encodeURIComponent(pr[0]);
    if(pr[1]&&pr[1]!=='*')u+='&filter.calculated_price.high='+encodeURIComponent(pr[1]);
  }
  if(f.stock)u+='&filter.ss_in_stock.low=1&filter.ss_in_stock.high=1';
  if(f.onsale)u+='&filter.ss_on_sale.low=1&filter.ss_on_sale.high=1';   // v172
  if(FP_FB_TRADE_FIELD&&f.trades)f.trades.forEach(function(t){u+='&filter.'+FP_FB_TRADE_FIELD+'='+encodeURIComponent(t);});   // v172: By Trade provision
  if(f.specs)FP_FB_SPECS.forEach(function(s){(f.specs[s.param]||[]).forEach(function(v){u+='&filter.'+fpSpecField(s)+'='+encodeURIComponent(v);});});   // v172: Voltage, Battery Ah
  // honor the theme's ?sort= everywhere; /new-arrivals/ only DEFAULTS to newest,
  // the SALE view to best-selling (parity with the old Snap landing)
  var sort='';
  try{sort=new URLSearchParams(location.search).get('sort')||'';}catch(e){}
  if(!sort&&/^\/new-arrivals\//.test(location.pathname))sort='newest';
  if(!sort&&catPath==='ss:on-sale')sort='discount';   // SALE view opens with the biggest discounts first
  if(!sort&&FP_SS_DEFAULT_SORT[location.pathname])sort=FP_SS_DEFAULT_SORT[location.pathname];
  var map={newest:'sort.sortable_date_created=desc',bestselling:'sort.ga_unique_purchases=desc',
    featured:'sort.is_featured=desc',priceasc:'sort.calculated_price=asc',pricedesc:'sort.calculated_price=desc',
    discount:'sort.ss_pct_off=desc'};   // Searchspring % off field
  if(map[sort])u+='&'+map[sort];
  return u;
}
function ssUrlWith(mod){
  var u=new URL(location.href);
  u.hash='';
  u.searchParams.delete('page');
  // the /shop/ SALE view's state lives in Snap's hash \u2014 normalize it to
  // ?fsale=1 so filter/sort reloads land back in the takeover
  if(location.pathname.indexOf('/shop/')===0&&(location.hash.indexOf('ss_on_sale')>-1||/fsale=1|summer-site-wide-sale/.test(location.search)))u.searchParams.set('fsale','1');
  mod(u.searchParams);
  return u.pathname+(u.search||'');
}
// ==================== v172: GROUPED DROPDOWNS ====================
// One entry per dropdown. Key = the id the theme gives that dropdown ("navPages-" + BigCommerce category id).
// items = the second level names exactly as BigCommerce has them. A category that exists on the site but is
// not listed here still shows, in a last group called "More", so a new category can never go missing.
// tilePath = the category path Searchspring uses, for the top seller tile.
// Grouping agreed with Brijesh on 25 Nov 2026: small groups by type of work, laid out so every column has the
// same number of links. cols = the columns, left to right; each column holds its groups top to bottom (the
// first groups form the top band, the second groups the band under it). Inside a group: most best sellers
// first; Combo Kits leads its group. auto = no groups: the site's own links, in their own order, split into
// that many even columns (Brands).
var FP_MM={
  'navPages-2320':{name:'Power Tools',tilePath:'Power Tools',cols:[
    [{h:'Drilling & Fastening',items:['Impact Drivers, Wrenches & Sockets','Nailers & Staplers','Drilling']},{h:'Air & Cleanup',items:['Vacuums & Fans','Compressors & Inflators']}],
    [{h:'Sawing & Cutting',items:['Saws','Oscillating Multi-Tools','Cut-Out Tools, Mixers & Screwguns']},{h:'Grinding & Concrete',items:['Grinders','Concrete Masonry']}],
    [{h:'Woodworking & Finishing',items:['Sanders & Polishers','Routers, Planers & Joiners','Paint Sprayers']},{h:'Measuring & Specialty',items:['Speciality Tools','Lasers, Thermal & More']}],
    [{h:'Kits, Batteries & Lighting',items:['Combo Kits','Batteries, Chargers & Radios','Lighting Solutions']},{h:'Outdoor & Gas',items:['Outdoor Power Equipment','Gas Powered']}]
  ]},
  // Brands: fixed list in sales order (Sales Analytics sheet, 1 Jul to 22 Oct 2026). [name] = the theme's own link of that name;
  // [name, address] = a brand the theme menu does not carry. No picture tile. rows x wideCols names on wide screens.
  'navPages-1514':{name:'Brands',noTile:true,rows:8,wideCols:6,list:[['Milwaukee'],['DEWALT'],['Makita'],['Metabo HPT'],['Festool'],['Martinez'],['EGO'],['Stihl'],['Stabila'],['Bosch'],['Diamondback Toolbelts'],['Klein'],['Badger'],['VETO'],['Husqvarna'],['FLEX'],['Skilsaw'],['King Canada'],['Knipex'],['ToughBuilt'],['Kinetic Customs'],['Stiletto'],['Lamello'],['WERA'],['Freud'],['Occidental Leather','/occidental-leather/'],['Laguna','/shop-by-brands/laguna-tools/'],['SawStop','/shop-by-brands/sawstop/'],['Mafell','/mafell/'],['Tajima','/tajima/'],['Bessey','/bessey-clamps/'],['Pica-Marker','/pica-marker/'],['CMT','/cmt-orange-tools/'],['Mirka','/mirka-abrasives/'],['Crescent','/crescent-tools/'],['GEARWRENCH','/gearwrench/'],['Wiha','/wiha/'],['Fein','/fein/'],['Arbortech','/arbortech/'],['Bissett','/bissett/'],['Virutex','/virutex-tools/'],['Malco','/malco/'],['OX Tools','/ox-tools/'],['Stanley','/stanley/'],['Paslode','/paslode/'],['Simpson Strong-Tie','/simpson-strong-tie/'],['Kreg','/kreg-tool/'],['StealthMounts','/stealthmounts/']]},
  'navPages-781':{name:'Hand Tools',tilePath:'Hand Tools',cols:[
    [{h:'Measuring & Levels',items:['Levels','Tape Measures','Squares & Protractors']},{h:'Drywall & Caulking',items:['Caulking Guns','Drywall Accessories']}],
    [{h:'Marking & Precision',items:['Marking','Chalk, Lines, & More','Precision tools']},{h:'Lawn & Garden',items:['Gardening Tools','Shovels']}],
    [{h:'Drivers, Pliers & Wrenches',items:['Screw Drivers & Bits','Pliers','Wrenches, Ratchets and Sockets']},{h:'Clamps & Electrical',items:['Clamps','Electrical Tools']}],
    [{h:'Hammers & Axes',items:['Hammers & Pry Bars','Axes','Mallets']},{h:'Chisels & Files',items:['Chisel Sets & Files','Files & Rasps']}],
    [{h:'Cutting',items:['Knives & Replacement Blades','Scissors & Snips','Hand Saws']},{h:'Planes & Scrapers',items:['Scrapers','Hand Planes & Shaves']}]
  ]},
  // skip: live categories left out of this dropdown on purpose (Coolers & Drinkware: its products move to Lifestyle)
  'navPages-2308':{name:'Accessories',tilePath:'Accessories',skip:['Coolers & Drinkware'],cols:[
    [{h:'Storage',items:['Tool Storage','Garage Storage','Casters']},{h:'Work Support',items:['Work Tables & Stands','Portable Scaffolding']}],
    [{h:'Workwear & Safety',items:['Tool Belt Systems','Safety Equipment','Clothing & Apparel']},{h:'Doors & Fasteners',items:['Door Installation Tools','Fasteners']}],
    [{h:'Batteries & Air',items:['Batteries & Chargers','Vacuum Accessories','Air Tool Accessories']},{h:'Outdoor',items:['Outdoor Power Equipment','Chains']}],
    [{h:'Blades & Cutting',items:['Saw Accessories','Blades','Multi-Tool Accessories']},{h:'Grinding & Sanding',items:['Abrasives/Sandpaper','Grinder Accessories']}],
    [{h:'Drilling & Routing',items:['Drill Accessories','Router Bits & Accessories','Masonry Accessories']},{h:'Adhesives & Finishes',items:['Adhesives','Ecopoxy & Odies Oil']}]
  ]},
  'navPages-2334':{name:'Machinery',tilePath:'Machinery',cols:[
    [{h:'Sawing',items:['Sawing','Wood Bandsaws','Metal Bandsaws']}],
    [{h:'Planing & Jointing',items:['Planers','Jointers','Shapers']}],
    [{h:'Routing & Milling',items:['Router Tables & Accessories','Milling/Mortising Machines','Wood CNC Machines']}],
    [{h:'Drilling, Turning & Sanding',items:['Sanding/Finishing Machines','Metal & Wood Drill Presses','Metal & Wood Lathes']}],
    [{h:'Dust, Sharpening & Stands',items:['Dust Management','Universal Accessories & Stands','Bench Grinders/Sharpening']}]
  ]}
};
// Popular row: deeper categories shoppers buy or search most, by dropdown. [name, page address]; each address
// was opened on 25 Nov 2026 and its breadcrumb read (Top > Second > this name) before it went in.
var FP_MM_POP={
  'navPages-2320':[['Batteries','/power-tools/batteries-chargers-radios/batteries/'],['Blowers','/power-tools/outdoor-power-equipment/blowers/'],['Impact Drivers','/power-tools/impact-drivers-impact-wrenches/impact-drivers/'],['Circular Saws','/gas-power-tools/saws/circular-saws/'],['Impact Wrenches','/power-tools/impact-drivers-impact-wrenches/impact-wrenches/'],['Reciprocating Saws','/power-tools/saws/recip-saws/'],['Track Saws','/gas-power-tools/saws/track-saws/'],['Chainsaws','/cordless-tools/saws/chainsaws/']],
  'navPages-781':[['Hammers','/shop-by-category/hand-tools/hammers-and-pry-bars/hammers/'],['Knives','/shop-by-category/hand-tools/knives-and-replacement-blades/knives/'],['Titanium Hammers','/hand-tools/hammers-and-pry-bars/titanium-hammers/'],['Screw Drivers','/hand-tools/screw-drivers-bits/screw-drivers/'],['Wrenches','/hand-tools/wrenches-and-sockets/wrenches/'],['Ratchet and Socket Set','/hand-tools/wrenches-ratchets-and-sockets/ratchet-and-socket-set/'],['Bar Clamps','/shop-by-category/clamps/bar-clamps/'],['Replacement Heads','/shop-by-category/hand-tools/hammers-and-pry-bars/replacement-heads/']],
  'navPages-2308':[['Toolboxes','/tool-storage/toolboxes/'],['Tool Bags','/tool-storage/tool-bags/'],['Milwaukee Batteries','/batteries/milwaukee-batteries/'],['Track Saw Accessories','/tool-accessories/saw-accessories/track-saw-accessories/'],['DeWALT Batteries','/batteries/dewalt-batteries/'],['Full Tool Belt Systems','/tool-belt-systems/full-tool-belt-system/'],['Tool Pouches','/tool-belt-systems/tool-pouches/'],['Bit Sets','/shop-by-category/driver-bits/bit-sets/']],
  'navPages-2334':[['Stationary Table Saws','/shop-by-category/woodworking/sawing/stationary-table-saws/'],['Dust Collector Accessories','/dust-management/dust-collector-accessories/'],['Portable Vacuum Systems','/shop-by-category/woodworking/dust-management/dust-extractors-and-vacuum-systems/'],['Miter Saws','/woodworking-machinery/miter-saws/'],['Dust Collectors','/benchtop-stationary-machinery/dust-management/dust-collectors/'],['Wood Bandsaw Blades','/woodworking-machinery/bandsaws/bandsaw-blades/'],['Planer Accessories','/machinery/planers/planer-accessories/'],['Drum Sanders','/machinery/sanding-finishing-machines/drum-sanders/']]
};
var FP_MM_GROUPED=false;   // false = the theme's own dropdowns + Popular strip; true = the grouped design (saved, not in use)
var FP_MM_MIN=992;          // desktop menu starts here (same point the theme switches to the phone menu below it)
var FP_MM_TILE_TTL=21600000; // top seller is re-read every 6 hours
function fpMmNorm(s){return String(s||'').toLowerCase().replace(/&amp;/g,'&').replace(/^all\s+/,'').replace(/[^a-z0-9]+/g,' ').trim();}
function fpMmCss(){
  if(document.getElementById('fp-mm-css'))return;
  var st=document.createElement('style');st.id='fp-mm-css';
  var HF='font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;';
  // the theme forces plain Roboto on every span and link inside a dropdown, and a 60px size on every picture:
  // these rules need the longer selector to win
  var PX='.nav-pages-container .navPage-subMenu .fp-mm ';
  st.textContent='.fp-mm{display:none}li.navPages-item.fp-ls-top{display:none!important}body.hasAdminBar>:not(.adminBar):not(.atlas-promo-bar):not(header){margin-top:0!important}'   /* v182: admin bar gap */
    +'.fp-scroll-wrap:not(:has(> .fp-rich-grid:not(.fp-cat-grid))) > .fp-scroll-arrow{display:none!important}'
    +'@media(min-width:'+FP_MM_MIN+'px){'
    +'.navPage-subMenu.fp-mm-on>.navPage-subMenu-list,.navPage-subMenu.fp-mm-on>.mega-view-all{display:none!important}'
    +'.nav-pages-container .navPages-list ul.nav-list>li.navPages-item>.navPage-subMenu.fp-mm-on{padding:26px 28px 0!important}'
    +'.fp-mm{display:block;text-align:left;white-space:normal}'
    +'.fp-mm-main{display:flex;align-items:flex-start;gap:28px}'
    // each column is as wide as its own names need; when room is short the slim columns keep only what they
    // need and the wide ones share the rest; spare room is shared out evenly
    +'.fp-mm-cols{flex:1 1 auto;min-width:0;display:grid;grid-template-columns:repeat(var(--fp-mm-n,4),minmax(0,auto));gap:0 24px;align-items:start}'
    +'.fp-mm-col,.fp-mm-links{display:contents}'
    +'.fp-mm-hw{align-self:end}'
    +'.fp-mm-hw.fp-mm-b2{padding-top:20px}'
    +'.fp-mm-cols.fp-mm-flow{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:minmax(0,1fr);grid-template-rows:repeat(var(--fp-mm-r,8),auto)}'
    +'@media(max-width:1199px){.fp-mm-cols.fp-mm-flow a.fp-mm-x{display:none!important}}'
    // a group title that is wider than its column goes onto two lines; titles sit on the bottom of their row
    // (.fp-mm-hw), so the red lines and the first links stay level across the columns
    +PX+'.fp-mm-h{'+HF+'display:inline-block;max-width:100%;white-space:normal;text-wrap:balance;font-size:14px!important;font-weight:700!important;line-height:1.2!important;text-transform:uppercase;letter-spacing:.04em;color:#fff!important;padding:0 0 3px;margin:0 0 10px;border-bottom:1px solid #b00020}'
    +'.fp-mm a.fp-mm-a{display:block;font-family:Roboto,Arial,sans-serif!important;font-size:14px!important;font-weight:400!important;line-height:1.3!important;text-transform:none!important;letter-spacing:0!important;color:#d4d4d4!important;padding:6px 0!important;margin:0!important;background:none!important;border:0!important;text-decoration:none!important;white-space:normal!important;overflow-wrap:break-word}'
    +'.fp-mm a.fp-mm-a:hover,.fp-mm a.fp-mm-a:focus{color:#fff!important;text-decoration:underline!important;text-underline-offset:3px}'
    +'.fp-mm a.fp-mm-tile{flex:0 0 var(--fp-mm-tw,250px);width:var(--fp-mm-tw,250px);display:block;background:#1f1f1f!important;border-radius:8px!important;overflow:hidden;text-decoration:none!important;padding:0!important;margin:0!important;text-transform:none!important}'
    +'.fp-mm.fp-mm-notile a.fp-mm-tile{display:none!important}'
    +'.fp-mm-img{display:block;background:#fff;height:150px;padding:10px;box-sizing:border-box;text-align:center}'
    +PX+'.fp-mm-img img{display:inline-block!important;float:none!important;margin:0!important;max-width:100%!important;max-height:100%!important;width:auto!important;height:auto!important;object-fit:contain;vertical-align:middle}'
    +'.fp-mm-cap{display:block;padding:12px 14px 14px}'
    +'.fp-mm-lab{display:block;font-family:Roboto,Arial,sans-serif!important;font-size:11px!important;font-weight:500!important;line-height:1.2!important;text-transform:uppercase;letter-spacing:.09em;color:#a9a9a9!important;margin-bottom:5px}'
    +PX+'.fp-mm-name{'+HF+'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:16px!important;font-weight:700!important;line-height:1.25!important;letter-spacing:.01em;color:#fff!important}'
    +'.fp-mm-price{display:block;font-family:Roboto,Arial,sans-serif!important;font-size:14px!important;font-weight:500!important;line-height:1.2!important;color:#fff!important;margin-top:6px}'
    +'.fp-mm a.fp-mm-tile:hover .fp-mm-name{text-decoration:underline;text-underline-offset:3px}'
    +'.fp-mm-foot{border-top:1px solid #3f3f3f;margin-top:22px;padding:14px 0}'
    +'.fp-mm-pop{display:flex;flex-wrap:wrap;align-items:center;gap:8px;border-top:1px solid #3f3f3f;margin-top:22px;padding:14px 0 0}'
    +'.fp-mm-pop+.fp-mm-foot{margin-top:14px}'
    +'.fp-mm.fp-mm-poponly{width:100%;clear:both;flex:0 0 100%}'
    +'.nav-pages-container .navPage-subMenu a.mega-view-all{display:table!important;margin:16px auto 6px!important;float:none!important;border-radius:999px!important;padding:10px 26px!important;line-height:1.2!important}'
    // hover: white pill, dark text (the theme turned it black on black)
    +'.nav-pages-container .navPage-subMenu a.mega-view-all:hover,.nav-pages-container .navPage-subMenu a.mega-view-all:focus{background:#fff!important;border-color:#fff!important;color:#0f0f0f!important;text-decoration:none!important}'
    +'.fp-mm.fp-mm-poponly .fp-mm-pop{margin-top:14px;padding-bottom:4px}'
    // narrow desktop screens (Brijesh 26 Nov 2026): 4 columns instead of the theme's 5, so names wrap less. Not Brands.
    +'@media (min-width:992px) and (max-width:1499px){#navPages-2320>.navPage-subMenu-list>.navPage-subMenu-item,#navPages-781>.navPage-subMenu-list>.navPage-subMenu-item,#navPages-2308>.navPage-subMenu-list>.navPage-subMenu-item,#navPages-2334>.navPage-subMenu-list>.navPage-subMenu-item{width:25%!important}}'
    // compact lists (Brijesh 26 Nov 2026): names one size smaller, half the space between rows, tight two-line names
    +'.nav-pages-container .navPage-subMenu>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action{font-size:13px!important;line-height:17px!important;padding:5px 13px!important}'
    // category names in normal capitals, not all caps (Brijesh 26 Nov 2026): narrower, so fewer two-line names. Brands stay in caps.
    +'#navPages-2320>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action,#navPages-781>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action,#navPages-2308>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action,#navPages-2334>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action,#navPages-1514>.navPage-subMenu-list.fp-mm-bsort>.navPage-subMenu-item>a.navPage-subMenu-action{text-transform:none!important;font-size:14px!important;line-height:18px!important;letter-spacing:.1px!important}'
    // Brands: 45 names in sales order; the added ones show on desktop only
    +'#navPages-1514>.navPage-subMenu-list.fp-mm-bsort>.navPage-subMenu-item{order:var(--fp-o,500)}'
    +'#navPages-1514>.navPage-subMenu-list>.navPage-subMenu-item.fp-mm-xb{display:list-item!important}'
    // Trending label: white and bold with a red marker, so it reads as a heading
    +PX+'.fp-mm-pop-lab:before{content:"";display:inline-block;width:3px;height:12px;background:#c10200;margin-right:7px;vertical-align:-1px}'
    // Brands button: same pill as the other dropdowns
    +'.nav-pages-container .navPage-subMenu li.view-all-brands{width:100%!important;flex:0 0 100%!important;text-align:center!important}'
    +'.nav-pages-container .navPage-subMenu li.view-all-brands>a.navPage-subMenu-action-more{display:table!important;margin:16px auto 6px!important;float:none!important;border-radius:999px!important;padding:10px 26px!important;line-height:1.2!important}'
    +'.nav-pages-container .navPage-subMenu li.view-all-brands>a.navPage-subMenu-action-more:hover,.nav-pages-container .navPage-subMenu li.view-all-brands>a.navPage-subMenu-action-more:focus{background:#fff!important;border-color:#fff!important;color:#0f0f0f!important;text-decoration:none!important}'
    +PX+'.fp-mm-pop-lab{font-family:Roboto,Arial,sans-serif!important;font-size:12px!important;font-weight:700!important;line-height:1.2!important;text-transform:uppercase;letter-spacing:.09em;color:#fff!important;margin-right:6px}'
    +'.fp-mm a.fp-mm-pop-a{display:inline-block;font-family:Roboto,Arial,sans-serif!important;font-size:13px!important;font-weight:400!important;line-height:1.2!important;text-transform:none!important;letter-spacing:0!important;color:#fff!important;background:#262626!important;border:1px solid #3f3f3f!important;border-radius:999px!important;padding:6px 12px!important;margin:0!important;text-decoration:none!important;white-space:nowrap}'
    // hover: white pill, black text (the theme turns link text red on hover, which was unreadable on a red pill)
    +PX+'a.fp-mm-pop-a:hover,'+PX+'a.fp-mm-pop-a:focus{background:#fff!important;border-color:#fff!important;color:#0f0f0f!important;text-decoration:none!important}'
    +PX+'a.fp-mm-all{'+HF+'display:inline-block;font-size:14px!important;font-weight:700!important;line-height:1.2!important;text-transform:none!important;letter-spacing:.01em;color:#fff!important;padding:0!important;margin:0!important;background:none!important;text-decoration:none!important}'
    +'.fp-mm a.fp-mm-all:hover{text-decoration:underline!important;text-underline-offset:3px}'
    +'}'
    +'@media(min-width:'+FP_MM_MIN+'px) and (max-width:1199px){.fp-mm-cols{gap:0 18px}'+PX+'.fp-mm-h{font-size:13px!important;letter-spacing:.02em}}';
  document.head.appendChild(st);
}
function fpMmEl(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
// Top seller for the tile: best selling product that is in stock, inside this dropdown's category.
// Read from Searchspring now. For go-live the daily task can publish its own pick; see FP_MM_PICK below.
var FP_MM_PICK=null;   // set to {"navPages-2320":{name,url,img,price}} by a feed to override Searchspring
async function fpMmTop(id,cfg){
  if(FP_MM_PICK&&FP_MM_PICK[id])return FP_MM_PICK[id];
  var ck='fp_mm_top_'+id;
  var hit=fpCacheGet(ck,FP_MM_TILE_TTL);
  if(hit)return hit;
  var site=(typeof SS_SITE_ID==='string'&&SS_SITE_ID)||'kncv3u';
  var u='https://'+site+'.a.searchspring.io/api/search/search.json?siteId='+site+'&resultsFormat=native&resultsPerPage=2'
    +'&bgfilter.categories_hierarchy='+encodeURIComponent(cfg.tilePath)+'&filter.ss_in_stock.low=1&filter.ss_in_stock.high=1&sort.ga_unique_purchases=desc';
  var d=await fetch(u).then(function(r){return r.ok?r.json():null;});
  var r=d&&d.results&&d.results[0];
  if(!r||!r.url||!r.name)return null;
  var name=String(r.name).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;/g,"'");
  try{name=cleanName(name,r.sku)||name;}catch(e){}
  var out={name:name,url:String(r.url).replace(/^https?:\/\/[^\/]+/,''),img:r.imageUrl||r.thumbnailImageUrl||'',price:Number(r.price)||0};
  fpCacheSet(ck,out);
  return out;
}
// Picture tile that adapts to the screen. Each time a dropdown opens or the window changes width, the widest
// tile that keeps the names on one line is used. The tile never steps out; on a narrow screen it is the
// smallest size and some names take two lines.
var FP_MM_TILES=[250,210,170];   // tile widths tried, widest first (px)
var FP_MM_WRAP_OK=2;             // this many two-line names are accepted before a smaller tile is tried
function fpMmWraps(box){
  var n=0;
  [].slice.call(box.querySelectorAll('a.fp-mm-a')).forEach(function(a){if(a.getBoundingClientRect().height>40)n++;});   // one line is about 30px, two about 48
  [].slice.call(box.querySelectorAll('.fp-mm-h')).forEach(function(h){if(h.getBoundingClientRect().height>33)n++;});     // one line is about 25px, two about 42
  return n;
}
function fpMmTile(box,px){
  if(px){box.classList.remove('fp-mm-notile');box.style.setProperty('--fp-mm-tw',px+'px');}
  else box.classList.add('fp-mm-notile');
}
function fpMmFit(box,force){
  try{
    if(window.innerWidth<FP_MM_MIN)return;
    var w=box.getBoundingClientRect().width;
    if(w<10)return;   // dropdown is closed: nothing to measure yet
    var tile=box.querySelector('.fp-mm-tile');
    var key=Math.round(w)+(tile?'t':'');
    if(!force&&box.__fpFit===key)return;
    box.__fpFit=key;
    if(!tile)return;
    var opts=FP_MM_TILES,least=null;   // the tile always stays on the right: only its width changes
    for(var i=0;i<opts.length;i++){
      fpMmTile(box,opts[i]);
      var n=fpMmWraps(box);
      if(n<=FP_MM_WRAP_OK)return;                     // good enough with this tile: keep it
      if(!least||n<least.n)least={n:n,px:opts[i]};    // otherwise remember the option with the fewest two-line names
    }
    fpMmTile(box,least.px);
  }catch(e){}
}
// Brands dropdown (Brijesh 26 Nov 2026): 45 brands = 9 full rows of 5, in online sales order (NetSuite class 7,
// Jul 1 to Nov 25 2026). [name as the brand writes it on its own site (checked 26 Nov 2026), page address for a
// brand the theme menu does not list (each opened 26 Nov 2026), name in the theme menu when it differs].
// Diablo sits after Freud (same maker; no SKU prefix of its own to rank by).
var FP_MM_BRANDS45=[['Milwaukee'],['DEWALT'],['Makita'],['Metabo HPT'],['Festool'],['Martinez'],['EGO'],['STIHL','','Stihl'],['Bosch'],['ToughBuilt'],
  ['Husqvarna'],['STABILA','','Stabila'],['Diamondback Toolbelts'],['Klein'],['Badger'],['FLEX'],['Veto Pro Pac','','VETO'],['King Canada'],['KNIPEX','','Knipex'],['Skilsaw'],
  ['Kinetic Customs'],['Stiletto'],['Wera','','WERA'],['Lamello'],['Freud'],['Diablo','/diablo/'],['Occidental Leather','/occidental-leather/'],['Laguna','/shop-by-brands/laguna-tools/'],['Mafell','/mafell/'],['SawStop','/shop-by-brands/sawstop/'],
  ['Tajima','/tajima/'],['BESSEY','/bessey-clamps/'],['Pica Marker','/pica-marker/'],['CMT','/cmt-orange-tools/'],['Mirka','/mirka-abrasives/'],['Wiha','/wiha/'],['GEARWRENCH','/gearwrench/'],['Bissett','/bissett/'],['Kreg','/kreg-tool/'],['FEIN','/fein/'],
  ['Honda','/honda-power-equipment/'],['Dimar','/dimar/'],['Vega','/vega/'],['Amana Tool','/amana/'],['Champion','/champion/']];
function fpMmBrands(list){
  try{
    if(list.__fpB)return;list.__fpB=1;
    var tx=function(a){return (a.textContent||'').replace(/\s+/g,' ').trim();};
    var items=[].slice.call(list.querySelectorAll(':scope > .navPage-subMenu-item')),all=null,by={},tmpl=null;
    items.forEach(function(li){
      if(li.classList.contains('view-all-brands')){all=li;return;}
      var a=li.querySelector(':scope > a.navPage-subMenu-action');
      if(!a)return;
      by[tx(a).toLowerCase()]={li:li,a:a};
      if(!tmpl&&li.children.length===1)tmpl=li;
    });
    if(!tmpl)return;
    FP_MM_BRANDS45.forEach(function(b,i){
      var o=by[(b[2]||b[0]).toLowerCase()],li,a;
      if(o){li=o.li;a=o.a;}
      else if(b[1]){
        li=tmpl.cloneNode(true);a=li.querySelector('a.navPage-subMenu-action');
        if(!a)return;
        a.removeAttribute('id');a.setAttribute('href',b[1]);
        li.classList.add('fp-mm-xb');li.style.display='none';   // phone menu: hidden; the desktop css shows it
        list.insertBefore(li,all);
      }else return;
      if(tx(a)!==b[0]){   // change the words only, keep the theme's own inner markup
        var w=document.createTreeWalker(a,NodeFilter.SHOW_TEXT,null),n,done=false;
        while((n=w.nextNode())){if(!n.nodeValue.trim())continue;n.nodeValue=done?'':b[0];done=true;}
        if(!done)a.textContent=b[0];
      }
      a.setAttribute('aria-label',b[0]);
      li.style.setProperty('--fp-o',String(i+1));
    });
    if(all)all.style.setProperty('--fp-o','999');
    list.classList.add('fp-mm-bsort');
  }catch(e){}
}
// v175: Lifestyle sits inside the Accessories dropdown instead of the top menu bar.
var FP_LS_MENU={href:"/lifestyle/",label:"Lifestyle",into:"navPages-2308"};
function fpLifestyleMenu(){
  try{
    var top=null,topA=null;
    [].slice.call(document.querySelectorAll('li.navPages-item')).forEach(function(li){
      var a=li.querySelector(':scope > a.navPages-action');
      var h=a?(a.getAttribute('href')||'').replace(/^https?:\/\/[^\/]+/i,'').toLowerCase():'';
      if(h===FP_LS_MENU.href||h+'/'===FP_LS_MENU.href){top=li;topA=a;}
    });
    if(!top)return false;   // Lifestyle still hidden in BigCommerce: nothing to do
    top.classList.add('fp-ls-top');
    top.style.setProperty('display','none','important');
    var list=document.querySelector('#'+FP_LS_MENU.into+' > .navPage-subMenu-list');
    if(!list||list.querySelector(':scope > .fp-ls-item'))return true;
    var li=document.createElement('li');li.className='navPage-subMenu-item fp-ls-item';
    var a=document.createElement('a');a.className='navPage-subMenu-action navPages-action';
    a.setAttribute('href',topA.getAttribute('href'));a.setAttribute('aria-label',FP_LS_MENU.label);
    var p=document.createElement('p');p.className='sub-categories-title';p.textContent=FP_LS_MENU.label;
    a.appendChild(p);li.appendChild(a);
    var before=null;
    [].slice.call(list.querySelectorAll(':scope > .navPage-subMenu-item')).some(function(x){
      if(x.classList.contains('view-all-brands'))return false;
      var xa=x.querySelector(':scope > a');
      var nm=xa?(xa.getAttribute('aria-label')||xa.textContent||'').replace(/\s+/g,' ').trim():'';
      if(nm&&nm.localeCompare(FP_LS_MENU.label,'en',{sensitivity:'base'})>0){before=x;return true;}
      return false;
    });
    list.insertBefore(li,before);
    return true;
  }catch(e){return false;}
}
// v177: desktop mouse click on a top menu item that has a dropdown opens its page.
function fpMmTopClick(){
  if(window.__fpTopClick)return;
  window.__fpTopClick=true;
  document.addEventListener('click',function(e){
    try{
      if(e.button!==0)return;
      var a=e.target&&e.target.closest?e.target.closest('li.navPages-item > a.navPages-action.has-subMenu'):null;
      if(!a)return;
      if(!window.matchMedia||!window.matchMedia('(min-width:'+FP_MM_MIN+'px) and (hover:hover) and (pointer:fine)').matches)return;
      var h=a.getAttribute('href');
      if(!h||h.charAt(0)==='#')return;
      e.stopImmediatePropagation();   // keep the theme from cancelling the click
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;   // new tab / new window: the browser handles it
      e.preventDefault();
      location.href=h;
    }catch(err){}
  },true);
}
function fpMmBuild(){
  try{
    fpMmTopClick();   // v177
    fpLifestyleMenu();   // v175
    fpMmCss();
    Object.keys(FP_MM).forEach(function(id){
      var menu=document.getElementById(id),cfg=FP_MM[id];
      if(!menu||menu.querySelector(':scope > .fp-mm'))return;
      var list=menu.querySelector(':scope > .navPage-subMenu-list');
      if(!list)return;
      if(!FP_MM_GROUPED){   // theme dropdown untouched; Popular strip added after its list
        if(id==='navPages-1514')fpMmBrands(list);
        var pp=FP_MM_POP[id];
        if(!pp||!pp.length)return;
        var pw=fpMmEl('div','fp-mm fp-mm-poponly');var pr0=fpMmEl('div','fp-mm-pop');pr0.appendChild(fpMmEl('span','fp-mm-pop-lab','Trending'));
        pp.forEach(function(p){var pa=fpMmEl('a','fp-mm-pop-a',p[0]);pa.href=p[1];pr0.appendChild(pa);});
        pw.appendChild(pr0);
        var va=menu.querySelector(':scope > .mega-view-all');
        if(va)menu.insertBefore(pw,va);else menu.appendChild(pw);
        return;
      }
      // the theme's own second level links: name -> address
      var live=[],byName={};
      [].slice.call(list.querySelectorAll(':scope > .navPage-subMenu-item > a.navPage-subMenu-action')).forEach(function(a){
        var nm=(a.getAttribute('aria-label')||a.textContent||'').replace(/\s+/g,' ').trim();
        var o={name:nm,href:a.getAttribute('href'),used:false};
        live.push(o);byName[fpMmNorm(nm)]=o;
      });
      var flow=null;
      if(cfg.list){   // a fixed list in a fixed order: the theme's own link where it has one, else the address given
        flow=[];
        cfg.list.forEach(function(b){var o=byName[fpMmNorm(b[0])];if(o)flow.push({name:o.name,href:o.href});else if(b[1])flow.push({name:b[0],href:b[1]});});
        if(!flow.length)return;
      }
      var want=0,found=0,colsWant=cfg.cols||[],colsGot=[];
      if(cfg.auto&&live.length){   // no groups: the site's own links in their own order, in even columns
        var per=Math.ceil(live.length/cfg.auto);colsWant=[];
        for(var ai=0;ai<cfg.auto;ai++){
          var part=live.slice(ai*per,(ai+1)*per);
          if(part.length)colsWant.push([{h:'',items:part.map(function(o){return o.name;})}]);
        }
      }
      colsWant.forEach(function(col){
        var gs=[];
        col.forEach(function(g){
          var items=[];
          g.items.forEach(function(n){want++;var o=byName[fpMmNorm(n)];if(o&&!o.used){o.used=true;found++;items.push(o);}});
          if(!cfg.auto)items.sort(function(x,y){return x.name.length-y.name.length;});   // short names first, long names last
          if(items.length)gs.push({h:g.h,items:items});
        });
        if(gs.length)colsGot.push(gs);
      });
      if(!live.length||found<want/2)return;   // the site menu changed too much: leave the theme's dropdown alone
      (cfg.skip||[]).forEach(function(n){var o=byName[fpMmNorm(n)];if(o)o.used=true;});
      var rest=live.filter(function(o){return !o.used;});
      if(rest.length&&!flow)colsGot.push([{h:'More',items:rest}]);
      var box=fpMmEl('div','fp-mm');
      var main=fpMmEl('div','fp-mm-main');
      var cols=fpMmEl('div','fp-mm-cols');
      cols.style.setProperty('--fp-mm-n',String(colsGot.length));
      // Bands: the first group of every column makes the top band, the second groups the band under it.
      // Every title and link gets its own grid row, so titles and links stay level across the columns.
      var bands=0,row=1;
      colsGot.forEach(function(c){bands=Math.max(bands,c.length);});
      for(var b=0;b<bands;b++){
        var deep=0,heads=0;
        colsGot.forEach(function(c){if(c[b]){deep=Math.max(deep,c[b].items.length);if(c[b].h)heads=1;}});
        colsGot.forEach(function(c,ci){
          var g=c[b];
          if(!g)return;
          if(g.h){
            var hd=fpMmEl('div','fp-mm-hw'+(b?' fp-mm-b2':''));hd.style.gridColumn=String(ci+1);hd.style.gridRow=String(row);
            hd.appendChild(fpMmEl('span','fp-mm-h',g.h));cols.appendChild(hd);
          }
          g.items.forEach(function(o,oi){var a=fpMmEl('a','fp-mm-a',o.name.split('/').join('/'+String.fromCharCode(8203)));a.href=o.href;a.setAttribute('aria-label',o.name);a.style.gridColumn=String(ci+1);a.style.gridRow=String(row+heads+oi);cols.appendChild(a);});   // 8203 = an invisible break point after a slash
        });
        row+=deep+heads;
      }
      if(flow){   // fills down each column, 'rows' names per column; names past the narrow-screen limit carry fp-mm-x
        var fr=cfg.rows||8,fx=fr*((cfg.wideCols||6)-1);
        cols.classList.add('fp-mm-flow');cols.style.setProperty('--fp-mm-r',String(fr));
        flow.forEach(function(o,i){var a=fpMmEl('a','fp-mm-a'+(i>=fx?' fp-mm-x':''),o.name);a.href=o.href;cols.appendChild(a);});
      }
      main.appendChild(cols);
      box.appendChild(main);
      var pop=FP_MM_POP[id];
      if(pop&&pop.length){
        var pr=fpMmEl('div','fp-mm-pop');pr.appendChild(fpMmEl('span','fp-mm-pop-lab','Trending'));
        pop.forEach(function(p){var pa=fpMmEl('a','fp-mm-pop-a',p[0]);pa.href=p[1];pr.appendChild(pa);});
        box.appendChild(pr);
      }
      var top=menu.parentNode&&menu.parentNode.querySelector(':scope > a.navPages-action');
      var foot=fpMmEl('div','fp-mm-foot');
      var all=fpMmEl('a','fp-mm-all','Shop All '+cfg.name+' \u2192');
      all.href=(top&&top.getAttribute('href'))||'#';
      foot.appendChild(all);box.appendChild(foot);
      menu.insertBefore(box,list);
      menu.classList.add('fp-mm-on');
      // fit when the dropdown opens (its box gets a size) and whenever its width changes
      (function(bx){
        try{if(window.ResizeObserver)new ResizeObserver(function(){fpMmFit(bx);}).observe(bx);}catch(e){}
        var li=menu.parentNode;
        if(li)li.addEventListener('mouseenter',function(){fpMmFit(bx);if(window.requestAnimationFrame)requestAnimationFrame(function(){fpMmFit(bx);});});
        try{if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){bx.__fpFit='';});}catch(e){}
      })(box);
      (cfg.noTile?Promise.resolve(null):fpMmTop(id,cfg)).then(function(p){
        if(!p||!p.img)return;
        var t=fpMmEl('a','fp-mm-tile');t.href=p.url;
        var im=fpMmEl('span','fp-mm-img');var img=document.createElement('img');img.alt=p.name;img.loading='lazy';img.src=p.img;im.appendChild(img);t.appendChild(im);
        var cap=fpMmEl('span','fp-mm-cap');
        cap.appendChild(fpMmEl('span','fp-mm-lab','Top seller'));
        cap.appendChild(fpMmEl('span','fp-mm-name',p.name));
        if(p.price>0)cap.appendChild(fpMmEl('span','fp-mm-price','$'+p.price.toFixed(2)));
        t.appendChild(cap);main.appendChild(t);
        fpMmFit(box,true);
      }).catch(function(){});
    });
  }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fpMmBuild);else setTimeout(fpMmBuild,0);
// ==================== v172: BRAND TREES ====================
// Every brand page has its own category tree in BigCommerce ("<Brand> by Category").
// Key = the brand name as Searchspring lists it, lower case, letters and digits only.
// root = where that tree sits in Searchspring's category paths. sys = the children of the
// root that are Systems (battery platforms, storage lines) rather than product types.
// Generated 25NOV2026 from the live Searchspring index and checked against the live
// BigCommerce tree (37 brands). A new brand page needs one new line here.
var FP_BRAND_TREES={"milwaukee":{"root":"Brands>Milwaukee>Milwaukee by Category","sys":["M18","M12","MX FUEL","PACKOUT","FORGE"]},"dewalt":{"root":"Brands>DEWALT>DEWALT by Category","sys":[]},"makita":{"root":"Brands>Makita>Makita by Category","sys":["40V max XGT","18V LXT","36V (18V X2) LXT","12V max CXT","ConnectX","Corded"]},"bosch":{"root":"Brands>Bosch>Bosch by Category","sys":["18V Cordless Power Tools"]},"dimar":{"root":"Brands>Dimar by Category","sys":[]},"diablo":{"root":"Brands>Diablo by Category","sys":[]},"wera tools":{"root":"Brands>WERA>Wera by Category","sys":[]},"vega industries":{"root":"Brands>Vega by Category","sys":[]},"tajima":{"root":"Brands>Tajima>Tajima by Category","sys":[]},"cmt orange tools":{"root":"Brands>CMT by Category","sys":[]},"wiha":{"root":"Brands>Wiha by Category","sys":[]},"stabila":{"root":"Brands>Stabila>Stabila by Category","sys":[]},"gearwrench":{"root":"Brands>GEARWRENCH by Category","sys":[]},"bissett":{"root":"Brands>Bissett by Category","sys":[]},"veto pro pac":{"root":"Brands>VETO>Veto Pro Pac by Category","sys":[]},"mafell":{"root":"Brands>Mafell by Category","sys":[]},"laguna":{"root":"Brands>Laguna>Laguna by Category","sys":[]},"bessey":{"root":"Brands>Bessey>BESSEY by Category","sys":[]},"occidental leather":{"root":"Brands>Occidental Leather by Category","sys":[]},"freud":{"root":"Brands>Freud>Freud by Category","sys":[]},"fein":{"root":"Brands>FEIN by Category","sys":[]},"amana":{"root":"Brands>Amana Tool by Category","sys":[]},"mirka abrasives":{"root":"Brands>Mirka by Category","sys":[]},"champion":{"root":"Brands>Champion by Category","sys":[]},"flex":{"root":"Brands>FLEX by Category","sys":[]},"kreg tool":{"root":"Brands>Kreg by Category","sys":[]},"honda power equipment":{"root":"Brands>Honda>Honda by Category","sys":[]},"festool":{"root":"Brands>Festool>Festool by Category","sys":[]},"stihl":{"root":"Brands>Stihl>STIHL by Category","sys":[]},"metabo hpt":{"root":"Brands>Metabo HPT>Metabo HPT by Category","sys":[]},"klein":{"root":"Brands>Klein>Klein by Category","sys":[]},"husqvarna":{"root":"Brands>Husqvarna>Husqvarna by Category","sys":[]},"king canada":{"root":"Brands>King Canada & Industrial>King Canada by Category","sys":[]},"knipex":{"root":"Brands>Knipex>Knipex by Category","sys":[]},"diamondback":{"root":"Brands>Diamondback Toolbelts>Diamondback by Category","sys":[]},"ego power":{"root":"Brands>EGO>EGO by Category","sys":[]},"toughbuilt":{"root":"Brands>ToughBuilt>ToughBuilt by Category","sys":["StackTech Storage"]}};
function ssBrandTree(name){return FP_BRAND_TREES[fpBrandNorm(name)]||null;}
// Children of one category path, counted inside the page's own scope and the other picked filters.
// The path asked about goes FIRST: Searchspring builds the Category facet from the first hierarchy filter.
var FP_HIER_MEMO={};
async function ssHierKids(catPath,f,first,o){
  o=o||{};
  var p={brands:o.brands||f.brands,cats:[first].concat(o.cats||[]),bcat:o.bcat===undefined?f.bcat:o.bcat,sys:o.sys===undefined?f.sys:o.sys,price:f.price,stock:f.stock,onsale:f.onsale,trades:f.trades,specs:f.specs};
  var u=ssSearchUrl(catPath,p,1,2).replace(/&sort\.[^&]+/g,'');
  if(String(catPath).indexOf('ss:')!==0){
    // category page: its own category rides as a background filter and would drive the facet.
    // Send it as a normal filter after the path instead (same products).
    u=u.replace('&bgfilter.categories_hierarchy='+encodeURIComponent(catPath),'')
      +'&filter.categories_hierarchy='+encodeURIComponent(catPath);
  }
  if(FP_HIER_MEMO[u])return FP_HIER_MEMO[u];
  var ck='fp_hk_'+u.split('search.json?')[1];
  var hit=fpCacheGet(ck,900000);
  if(hit){FP_HIER_MEMO[u]=hit;return hit;}
  var d=await fetch(u).then(function(r){return r.ok?r.json():null;});
  // on a search page Searchspring loosens the match when nothing fits exactly: not real rows
  if(d&&d.query&&d.query.matchType&&d.query.matchType!=='primary')d=null;
  var fa=((d&&d.facets)||[]).filter(function(x){return x.field==='categories_hierarchy';})[0];
  var vals=(fa&&fa.values)||[];
  var depth=String(first).split('>').length,total=(d&&d.pagination)?d.pagination.totalResults:0,out=[],seen={};
  vals.forEach(function(v){
    var parts=String(v.value).split('>');
    if(parts.length<=depth||parts.slice(0,depth).join('>')!==first)return;
    var val=parts.slice(0,depth+1).join('>');
    if(seen[val])return;
    seen[val]=1;
    // Searchspring skips a level that has a single child. Then the value shown is deeper,
    // and this level holds every result of the lookup.
    var direct=parts.length===depth+1;
    out.push({value:val,label:direct?v.label:parts[depth],count:direct?v.count:total});
  });
  FP_HIER_MEMO[u]=out;
  if(d)fpCacheSet(ck,out);
  return out;
}
// With a System picked, Searchspring cannot list a tree's levels: a System that sits inside the same
// tree takes over the Category facet. So the products are read instead (100 per call, 10 calls at most)
// and counted by the tree paths each one carries. Returns {path: products}; null when it cannot count.
async function ssTreeCounts(catPath,f,root,brand,only){
  var p={brands:[brand],cats:f.cats,bcat:only||null,sys:f.sys,price:f.price,stock:f.stock,onsale:f.onsale,trades:f.trades,specs:f.specs};
  var mk='tc|'+catPath+'|'+JSON.stringify(p)+'|'+root;
  if(FP_HIER_MEMO[mk])return FP_HIER_MEMO[mk];
  var dec=function(s){return String(s).replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;/g,"'");};
  var base=root.split('>').length,counts={},page=1,pages=1;
  do{
    var d=await fetch(ssSearchUrl(catPath,p,page,100).replace(/&sort\.[^&]+/g,'')).then(function(x){return x.ok?x.json():null;});
    if(!d||!Array.isArray(d.results))return null;
    if(page===1&&d.query&&d.query.matchType&&d.query.matchType!=='primary')break;
    pages=(d.pagination&&d.pagination.totalPages)||1;
    if(pages>10)return null;   // too many to count this way
    d.results.forEach(function(res){
      var seen={};
      [].concat(res.categories_hierarchy||[]).forEach(function(raw){
        var path=dec(raw);
        if(path.indexOf(root+'>')!==0)return;
        var parts=path.split('>');
        for(var i=base+1;i<=parts.length;i++)seen[parts.slice(0,i).join('>')]=1;
      });
      Object.keys(seen).forEach(function(k){counts[k]=(counts[k]||0)+1;});
    });
    page++;
  }while(page<=pages);
  FP_HIER_MEMO[mk]=counts;
  return counts;
}
// Rows for the Category group out of a brand's own tree: the tree's top level, and under the picked
// category its own children (as deep as the pick goes). Systems are left out here: own group.
async function ssBrandCatRows(catPath,f,tree,brand){
  var root=tree.root,sysNames=(tree.sys||[]).map(function(s){return fpBrandNorm(s);});
  var sel=(f.bcat&&String(f.bcat).indexOf(root+'>')===0)?String(f.bcat):null;
  var chain=[];
  if(sel){var acc=root;sel.slice(root.length+1).split('>').forEach(function(s){acc+='>'+s;chain.push(acc);});}
  var ask=function(path,sysVal){return ssHierKids(catPath,f,path,{brands:[brand],cats:f.cats,sys:sysVal,bcat:null});};
  var kidsOf;
  var counts=f.sys?await ssTreeCounts(catPath,f,root,brand):null;
  if(counts){
    kidsOf=function(path){
      var d=path.split('>').length+1;
      return Object.keys(counts).filter(function(k){return k.indexOf(path+'>')===0&&k.split('>').length===d;})
        .map(function(k){return {value:k,label:k.split('>').pop(),count:counts[k]};})
        .sort(function(a,b){return b.count-a.count||(a.label<b.label?-1:1);});
    };
  }else{
    // no System picked: one lookup per level -- the root, then every picked level
    var paths=[root].concat(chain);
    var lists=await Promise.all(paths.map(function(p){return ask(p,f.sys);}));
    var byPath={};
    paths.forEach(function(p,i){byPath[p]=lists[i];});
    // A picked level whose products all sit in one sub category comes back empty (Searchspring skips
    // single-child levels all the way down). Read that level's products instead.
    for(var pi=1;pi<paths.length;pi++){
      if(byPath[paths[pi]].length)continue;
      var cs=await ssTreeCounts(catPath,f,root,brand,paths[pi]);
      if(!cs)continue;
      var want=paths[pi].split('>').length+1;
      byPath[paths[pi]]=Object.keys(cs).filter(function(k){return k.indexOf(paths[pi]+'>')===0&&k.split('>').length===want;})
        .map(function(k){return {value:k,label:k.split('>').pop(),count:cs[k]};})
        .sort(function(a,b){return b.count-a.count||(a.label<b.label?-1:1);});
    }
    kidsOf=function(path){return byPath[path]||[];};
  }
  var systems=[];
  if(sysNames.length){
    var top=await ask(root,null);   // asked without the System, so every System stays on offer while one is picked
    systems=top.filter(function(n){return sysNames.indexOf(fpBrandNorm(n.label))>-1;});
  }
  var rows=[];
  (function emit(level,list){
    (list||[]).slice().sort(fpAZ).forEach(function(n){   // v181: A to Z
      if(level===0&&sysNames.indexOf(fpBrandNorm(n.label))>-1)return;
      var isSel=sel===n.value,isUp=!!sel&&sel.indexOf(n.value+'>')===0;
      rows.push({t:n.label,ct:n.count,p:n.value,on:isSel||isUp,ind:level,fpf:(isSel?'remove':'add')+'|Category|'+n.label,h:ssUrlWith(function(sp){
        if(!isSel){sp.set('fbcat',n.value);return;}
        var up=n.value.slice(0,n.value.lastIndexOf('>'));
        if(up===root)sp.delete('fbcat');else sp.set('fbcat',up);
      })});
      if(isSel||isUp)emit(level+1,kidsOf(n.value));
    });
  })(0,kidsOf(root));
  return {rows:rows,systems:systems};
}
// ==================== v172: SIDEBAR FILTER LAYOUT ====================
// Desktop: filters in a left column that stays on screen; tags, product count and Sort
// in a strip above the tiles; "Hide filters" gives the width back.
// Phone: the same panel opens as a full-screen "Filter & Sort" sheet.
// One panel element, two presentations (css) -- nothing is moved between containers.
// A re-render replaces the strip and the panel in place, so the page does not jump.
function fpSideStale(){
  if(FP_FB_LAYOUT!=='sidebar')return;
  var els=[document.getElementById('fp-filter-bar'),document.getElementById('fp-filter-panel')];
  if(els[0])els[0].setAttribute('data-stale','1');
  els.forEach(function(e){if(e)e.classList.add('fp-soft-loading');});
  clearTimeout(window.__fpStaleT);
  window.__fpStaleT=setTimeout(function(){els.forEach(function(e){if(e)e.classList.remove('fp-soft-loading');});},8000);
}
function fpSideOpenSheet(on){document.documentElement.classList[on?'add':'remove']('fp-sheet-open');}
function fpSideIsDesktop(){return window.matchMedia?window.matchMedia('(min-width:992px)').matches:window.innerWidth>=992;}
function fpSideFloat(){
  if(document.getElementById('fp-filter-float'))return;
  if(!document.getElementById('fp-filter-bar'))return;
  var b=document.createElement('button');
  b.id='fp-filter-float';b.type='button';b.textContent='FILTERS & SORT';
  var fitT=0,fitT2=0;
  function fit(){
    var sd=document.getElementById('fp-filter-side');
    if(!sd)return;
    if(fpSideIsDesktop()&&!document.documentElement.classList.contains('fp-sheet-open')){
      var tp=Math.max(sd.getBoundingClientRect().top,0);
      var lim=window.innerHeight;
      var mb=document.querySelector('.mobile-sub');
      if(mb&&mb.getClientRects().length){var mr=mb.getBoundingClientRect();if(mr.height>0&&mr.top<lim&&mr.bottom>0)lim=mr.top;}
      sd.style.maxHeight=Math.max(240,lim-tp-16)+'px';
    }else sd.style.maxHeight='';
  }
  function ree(){
    // now, on the next frame, and once more shortly after: the sticky header moves the column
    // a moment after the scroll that triggered it
    fit();
    if(window.requestAnimationFrame)requestAnimationFrame(fit);
    clearTimeout(fitT);fitT=setTimeout(fit,180);
    clearTimeout(fitT2);fitT2=setTimeout(fit,700);   // the theme's bottom bar takes about half a second to slide back
    var bar=document.getElementById('fp-filter-bar');
    if(!bar||document.documentElement.classList.contains('fp-sheet-open')){b.style.display='none';return;}
    var r=bar.getBoundingClientRect();
    b.style.display=(r.bottom<0||r.top>window.innerHeight)?'block':'none';
  }
  b.addEventListener('click',function(ev){
    ev.stopPropagation();
    if(fpSideIsDesktop()){var bar=document.getElementById('fp-filter-bar');if(bar)bar.scrollIntoView({block:'center'});}
    else{fpSideOpenSheet(true);b.style.display='none';}
  });
  document.body.appendChild(b);
  document.addEventListener('scroll',ree,true);
  window.addEventListener('resize',ree);
  window.addEventListener('load',ree);
  try{if(window.ResizeObserver)new ResizeObserver(function(){ree();}).observe(document.body);}catch(e){}
  ree();
}
function fpSideCss(){
  if(document.getElementById('fp-side-css'))return;
  var st=document.createElement('style');st.id='fp-side-css';
  st.textContent=''
    // strip above the tiles
    +'#fp-filter-bar[data-layout=side]{display:flex;flex-wrap:wrap;align-items:center;gap:10px}'
    +'#fp-filter-bar .fp-fl-toggle{background:none!important;border:0!important;padding:8px 4px 8px 0!important;height:auto;min-height:0;line-height:1.2;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:#0f0f0f}'
    +'.fp-fl-ico{font-size:15px;line-height:1}'
    +'.fp-fs-badge{display:inline-block;min-width:20px;height:20px;line-height:20px;border-radius:10px;background:#e01f26;color:#fff;font-size:11px;text-align:center;font-weight:700;padding:0 5px;margin:0 3px;box-sizing:border-box}'
    // panel: groups
    +'#fp-filter-side .fp-fb-group{border-bottom:1px solid #e5e5e3;position:static;flex:none}'
    +'#fp-filter-side .fp-fb-btn{width:100%;background:none;border:0!important;border-radius:0!important;padding:14px 2px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:15px;font-weight:700;cursor:pointer;color:#0f0f0f;text-align:left}'
    +'#fp-filter-side .fp-fb-btn:after{content:"";flex:0 0 auto;width:7px;height:7px;border-right:2px solid #0f0f0f;border-bottom:2px solid #0f0f0f;transform:rotate(-45deg);margin-right:5px;transition:transform .15s}'
    +'#fp-filter-side .fp-fb-group.open>.fp-fb-btn:after{transform:rotate(45deg)}'
    +'.fp-fg-name{flex:0 0 auto}'
    +'.fp-fg-sel{flex:1 1 auto;min-width:0;text-align:right;font-size:12px;font-weight:500;color:#767676;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    +'#fp-filter-side .fp-fb-group.open>.fp-fb-btn .fp-fg-sel{display:none}'
    +'#fp-filter-side .fp-fb-menu{display:none;position:static;width:auto;min-width:0;max-height:none;overflow:visible;border:0;box-shadow:none;border-radius:0!important;padding:0 0 12px;margin:0;background:none}'
    +'#fp-filter-side .fp-fb-group.open>.fp-fb-menu{display:block}'
    // option rows
    +'#fp-filter-side .fp-fo{display:flex;align-items:center;gap:10px;padding:7px 2px;min-height:34px;box-sizing:border-box;font-size:14px;line-height:1.25;color:#0f0f0f!important;text-decoration:none!important;background:none!important;border-radius:0!important}'
    +'.fp-fo-box{flex:0 0 auto;width:20px;height:20px;box-sizing:border-box;border:1.5px solid #c4c4c0;border-radius:4px;background:#fff;position:relative}'
    +'.fp-fo:hover .fp-fo-box{border-color:#0f0f0f}'
    +'.fp-fo.is-on .fp-fo-box{background:#0f0f0f;border-color:#0f0f0f}'
    +'.fp-fo.is-on .fp-fo-box:after{content:"";position:absolute;left:6px;top:2px;width:5px;height:10px;border-right:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(45deg)}'
    +'.fp-fo-t{flex:0 1 auto;min-width:0}'
    +'#fp-filter-side .fp-fo .fp-fb-ct{margin-left:0;font-size:12px;color:#767676}'
    +'.fp-fo-sub{padding-left:20px!important}'
    +'.fp-fo-extra{display:none!important}'
    +'.fp-fb-menu.is-finding .fp-fo-extra{display:flex!important}'
    +'.fp-fb-menu.is-finding .fp-fo.fp-fo-nomatch{display:none!important}'
    +'.fp-fb-menu.is-finding .fp-fo-more{display:none!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-chip:not(.fp-fb-clear),#fp-filter-side .fp-fs-tags .fp-fb-chip{align-items:baseline!important}'
    +'#fp-filter-side input.fp-fb-find{font-family:Roboto,Arial,sans-serif!important;border-width:1px!important;border-color:#cfcfcb!important;border-radius:6px!important;padding:8px 12px!important;height:auto!important;min-height:0!important}'
    +'#fp-filter-side input.fp-fb-find:focus{border-color:#0f0f0f!important}'
    +'@media(min-width:992px){#fp-filter-side input.fp-fb-find{font-size:13px!important;line-height:18px!important;padding:6px 10px!important;margin-bottom:4px!important}}'
    +'.fp-fo-none{font-family:Roboto,Arial,sans-serif;font-size:13px;line-height:1.4;color:#767676;padding:10px 2px 4px}'
    +'.fp-fo-more{background:none;border:0;padding:8px 2px 2px;font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;cursor:pointer;color:#0f0f0f}'
    // switches
    +'.fp-fsw{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 2px;font-size:14px;font-weight:700;color:#0f0f0f!important;text-decoration:none!important;border-bottom:1px solid #e5e5e3}'
    +'.fp-fsw .fp-fb-ct{font-weight:400;font-size:12px;color:#767676;margin-left:6px}'
    +'.fp-fsw-k{flex:0 0 auto;width:40px;height:22px;border-radius:11px;background:#c4c4c0;position:relative;transition:background .15s}'
    +'.fp-fsw-k:after{content:"";position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s}'
    +'.fp-fsw.is-on .fp-fsw-k{background:#0f0f0f}'
    +'.fp-fsw.is-on .fp-fsw-k:after{left:20px}'
    +'#fp-filter-side .fp-fb-range{position:static;border-top:0;margin-top:2px;padding:8px 0 0}'
    // desktop: left column
    +'@media(min-width:992px){'
    +'.fp-fl{display:flow-root}'
    +'#fp-filter-side{float:left;width:236px;box-sizing:border-box;margin:0 28px 24px 0;padding-right:8px;position:sticky;z-index:2;top:calc(var(--fp-bar-top,148px) + 12px);max-height:calc(100vh - var(--fp-bar-top,148px) - 28px);overflow-y:auto;overflow-x:hidden}'
    +'.fp-fl-col,.fp-fl>.fp-merch-header{margin-left:264px!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-toggle{display:none!important}'
    +'#fp-filter-side .fp-fs-head,#fp-filter-side .fp-fs-tags,#fp-filter-side .fp-fs-foot,#fp-filter-side .fp-fg-sort{display:none!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-count{margin-left:auto}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-sort{order:99}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-sort .fp-fb-menu{left:auto;right:0}'
    +'}'
    // phone and tablet: full-screen sheet
    +'@media(max-width:991px){'
    +'#fp-filter-side{display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483001;background:#fff;flex-direction:column}'
    +'html.fp-sheet-open #fp-filter-side{display:flex}'
    +'html.fp-sheet-open,html.fp-sheet-open body{overflow:hidden!important}'
    +'#fp-filter-panel{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 18px}'
    +'#fp-filter-side .fp-fs-head{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid #e5e5e3;font-weight:800;font-size:16px;letter-spacing:.02em;text-transform:uppercase}'
    +'.fp-fs-x{background:none;border:0;font-size:30px;line-height:22px;padding:4px 2px;cursor:pointer;color:#0f0f0f}'
    +'#fp-filter-side .fp-fs-tags{display:flex;flex-wrap:wrap;gap:8px;padding:12px 18px;border-bottom:1px solid #e5e5e3}'
    +'#fp-filter-side .fp-fs-tags:empty{display:none}'
    +'#fp-filter-side .fp-fs-foot{display:flex;align-items:stretch;gap:12px;padding:12px 18px calc(12px + env(safe-area-inset-bottom));border-top:1px solid #e5e5e3}'
    +'.fp-fs-clear{flex:1 1 0;display:flex;align-items:center;justify-content:center;border:1.5px solid #0f0f0f;border-radius:6px!important;padding:12px 8px;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#0f0f0f!important;text-decoration:none!important}'
    +'#fp-filter-side .fp-fs-show{flex:1.5 1 0;display:block;width:auto;margin:0;background:#0f0f0f;color:#fff;border:0;border-radius:6px!important;padding:14px 8px;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;cursor:pointer}'
    +'#fp-filter-bar .fp-fl-toggle{border:1.5px solid #0f0f0f!important;border-radius:999px!important;padding:10px 18px!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-sort{display:none}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-count{margin-left:auto}'
    +'#fp-filter-side .fp-fo{min-height:44px}'
    +'}'
    // typography: the two fonts the site already loads. Titles in the heading font, small capitals;
    // rows calm and regular; counts in a column on the right; more air between groups.
    +'#fp-filter-side .fp-fb-btn,#fp-filter-side .fp-fsw{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.09em;color:#0f0f0f}'
    +'#fp-filter-side .fp-fb-btn{padding:17px 2px 15px}'
    +'#fp-filter-side .fp-fsw{padding:16px 2px}'
    +'#fp-filter-side .fp-fb-group,#fp-filter-side .fp-fsw{border-bottom-color:#ececea}'
    +'#fp-filter-side .fp-fb-menu{padding-bottom:16px}'
    +'.fp-fg-sel{font-family:Roboto,Arial,sans-serif;text-transform:none;letter-spacing:normal;font-size:12px;font-weight:400;color:#767676}'
    +'#fp-filter-side .fp-fsw .fp-fb-ct{font-family:Roboto,Arial,sans-serif;text-transform:none;letter-spacing:normal;font-weight:400;font-size:12px;color:#8a8a8a;margin-left:8px}'
    +'#fp-filter-side .fp-fo{font-family:Roboto,Arial,sans-serif;font-size:14px;font-weight:400;color:#1f1f1f!important;padding:8px 2px;min-height:36px;gap:11px}'
    +'#fp-filter-side .fp-fo-t{flex:1 1 auto}'
    +'#fp-filter-side .fp-fo.fp-fo-kids .fp-fo-t:after{content:"\\00a0\\00a0\\203A";color:#767676;font-size:16px;line-height:1;font-weight:400}'   /* v182: has sub categories */
    +'#fp-filter-side .fp-fo.is-on .fp-fo-t{font-weight:600;color:#0f0f0f}'
    +'#fp-filter-side .fp-fo .fp-fb-ct{flex:0 0 auto;margin-left:auto;padding-left:8px;font-size:12px;color:#8a8a8a;font-variant-numeric:tabular-nums;text-align:right}'
    +'.fp-fo-box{width:18px;height:18px;border-width:1px;border-color:#b9b9b5;border-radius:3px}'
    +'.fp-fo.is-on .fp-fo-box:after{left:5px;top:1px}'
    +'.fp-fo-more{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-size:12px;font-weight:700;letter-spacing:.09em;padding-top:10px;text-decoration:underline;text-underline-offset:3px}'
    // strip above the tiles: lighter tags, Clear all as a text link, count and Sort in the title style
    +'#fp-filter-bar[data-layout=side] .fp-fb-chip,#fp-filter-side .fp-fs-tags .fp-fb-chip{font-size:12px;font-weight:500;padding:7px 13px;letter-spacing:.01em}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-kind,#fp-filter-side .fp-fs-tags .fp-fb-kind{font-weight:400;opacity:.62;margin-right:5px}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-clear{background:none!important;border:0!important;color:#0f0f0f!important;padding:6px 2px;border-radius:0!important;font-weight:500;text-decoration:underline;text-underline-offset:3px}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-clear:after{content:none}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-count,#fp-filter-bar[data-layout=side] .fp-fl-sort .fp-fb-btn{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-size:12.5px;font-weight:700;text-transform:uppercase;letter-spacing:.09em;color:#3a3a3a}'
    +'#fp-filter-side .fp-fs-head{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;letter-spacing:.08em}'
    // the theme gives buttons a 2px side margin: group titles sat 2px right of the switches and tick boxes
    +'#fp-filter-side .fp-fb-btn{margin-left:0!important;margin-right:0!important}'
    // phone button that opens the sheet: same heading font as the sheet title
    +'.fp-fl-toggle{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;letter-spacing:.08em}'
    // section headers: the words sit in a span the theme resets to plain Roboto, so the heading font is set on the span itself.
    // Each header is a light grey band so the groups read as sections; rows share the band's 8px inset.
    +'#fp-filter-side .fp-fb-btn .fp-fg-name,#fp-filter-side .fp-fsw>span:first-child{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-weight:700!important;font-size:14px!important;letter-spacing:.07em!important;color:#000!important;text-transform:uppercase}'
    +'#fp-filter-side .fp-fb-btn{background:#f1f1ef!important;border-radius:6px!important;padding:12px 8px!important}'
    +'#fp-filter-side .fp-fb-group{border-bottom:0!important;margin-top:14px}'
    +'#fp-filter-side .fp-fb-menu{padding:8px 8px 4px!important}'
    +'#fp-filter-side .fp-fsw{padding:14px 8px!important;border-bottom-color:#e4e4e1!important}'
    // rows carry no side padding of their own, so tick boxes and counts line up with the band's text and arrow
    +'#fp-filter-side .fp-fo{margin-left:-6px!important;margin-right:-6px!important;padding-left:calc(6px + var(--fp-ind,0px))!important;padding-right:6px!important;border-radius:6px!important}'
    // hover (mouse only, phones have none): the whole row lights up, 6px wider than its text on each side
    +'@media(hover:hover){#fp-filter-side .fp-fo{cursor:pointer;transition:background-color .12s}#fp-filter-side .fp-fo:hover{background:#f1f1ef!important}#fp-filter-side .fp-fo:hover .fp-fo-t{color:#000}#fp-filter-side .fp-fo:hover .fp-fb-ct{color:#3a3a3a}#fp-filter-side .fp-fo:hover .fp-fo-box{border-color:#0f0f0f}}'
    // same span reset on the phone sheet title and the button that opens it
    +'#fp-filter-side .fp-fs-head>span,.fp-fl-toggle span{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-weight:700!important}'
    // the theme squares every corner: force the toggle into a full pill and the tick box into a soft square
    +'.fp-fsw-k{border-radius:999px!important}'
    +'.fp-fsw-k:after{border-radius:50%!important;box-shadow:0 1px 2px rgba(0,0,0,.25)}'
    +'.fp-fo-box{border-radius:4px!important}'
    +'html.fp-has-side h1.page-heading{text-transform:uppercase!important;letter-spacing:.04em!important;margin-bottom:18px!important}'
    +'@media(min-width:992px){html.fp-has-side h1.page-heading{text-align:left!important}}'
    // many tags on a narrower screen push Sort to a second line: keep it on the right, under the result count.
    // The count takes the free space (text to the right) so on one line the two still sit together at the right edge.
    +'#fp-filter-bar[data-layout=side] .fp-fb-count{flex:1 1 auto!important;margin-left:0!important;text-align:right!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-sort{margin-left:auto!important}'
    // tag labels (Brand:, Category:): grey on black was hard to read. Full white, small bold capitals in the heading font.
    +'#fp-filter-bar[data-layout=side] .fp-fb-kind,#fp-filter-side .fp-fs-tags .fp-fb-kind{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-weight:700!important;font-size:11px!important;text-transform:uppercase;letter-spacing:.09em;color:#fff!important;opacity:1!important;margin-right:6px}'
    +'@media(max-width:991px){#fp-filter-side .fp-fo{min-height:44px}#fp-filter-side .fp-fs-clear,#fp-filter-side .fp-fs-show{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;letter-spacing:.09em}}';
  (document.head||document.documentElement).appendChild(st);
}
function ssBuildFilterSide(facets,host,hostEl,sortSpec,catPath,total,f){
  fpSideCss();
  // only where the filter strip really shows (brand pages build it but keep their own layout)
  setTimeout(function(){
    var fb=document.getElementById('fp-filter-bar');
    document.documentElement.classList[(fb&&fb.getClientRects().length)?'add':'remove']('fp-has-side');
  },0);
  facets=facets||[];
  function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined&&txt!==null)e.textContent=txt;return e;}
  function link(cls,href,fpf){var a=mk('a',cls);a.href=href;if(fpf)a.setAttribute('data-fpf',fpf);return a;}
  function leaf(p){return String(p).split('>').pop();}
  function facet(field){return facets.filter(function(x){return x.field===field;})[0]||null;}
  var clearMod=function(sp){['fbrand','fcat','fbcat','fsys','fprice','fstock','fonsale','ftrade','fvolt','fah'].forEach(function(k){sp.delete(k);});};
  var catBack=function(c){return function(sp){
    var keep=sp.getAll('fcat').filter(function(x){return x!==c&&String(c).indexOf(x+'>')!==0;});
    sp.delete('fcat');
    keep.forEach(function(x){sp.append('fcat',x);});
    var back=ssCatStepBack(c,catPath,f.sys);
    if(back&&keep.indexOf(back)<0)sp.append('fcat',back);
  };};
  var brandOff=function(b){return function(sp){
    var keep=sp.getAll('fbrand').filter(function(x){return x!==b;});
    sp.delete('fbrand');
    keep.forEach(function(x){sp.append('fbrand',x);});
    if(keep.length!==1){ssDropSys(sp);sp.delete('fbcat');}   // System and brand categories belong to one brand
    else{
      // v180: one brand left: a System from the brand just removed goes with it
      var sv=sp.get('fsys');
      if(sv){
        var seg=fpBrandNorm(String(sv).split('>')[1]||''),bn=fpBrandNorm(b);
        if(seg&&bn&&(seg===bn||seg.indexOf(bn+' ')===0||bn.indexOf(seg+' ')===0))ssDropSys(sp);
      }
    }
  };};
  var priceLabel='';
  if(f.price){
    var pr=String(f.price).split(':');
    priceLabel=(!pr[0]||pr[0]==='*')?'Under $'+pr[1]:((!pr[1]||pr[1]==='*')?'Over $'+pr[0]:'$'+pr[0]+' to $'+pr[1]);
  }

  // ---- tags (one per picked filter)
  var tags=[];
  f.brands.forEach(function(b){tags.push({kind:'Brand',label:b,href:ssUrlWith(brandOff(b))});});
  if(f.sys)tags.push({kind:'System',label:leaf(f.sys),href:ssUrlWith(function(sp){ssDropSys(sp);})});
  f.cats.forEach(function(c){tags.push({kind:'Category',label:leaf(c),href:ssUrlWith(catBack(c))});});
  // brand category (the brand's own tree): the x steps back one level, and off the tree at its top
  if(f.bcat)tags.push({kind:'Category',label:leaf(f.bcat),href:ssUrlWith(function(sp){
    var up=String(f.bcat).slice(0,String(f.bcat).lastIndexOf('>'));
    if(/ by category$/i.test(up))sp.delete('fbcat');else sp.set('fbcat',up);
  })});
  FP_FB_SPECS.forEach(function(s){((f.specs&&f.specs[s.param])||[]).forEach(function(v){tags.push({kind:s.name,label:v,href:ssUrlWith(function(sp){
    var keep=sp.getAll(s.param).filter(function(x){return x!==v;});sp.delete(s.param);keep.forEach(function(x){sp.append(s.param,x);});
  })});});});
  (f.trades||[]).forEach(function(t){tags.push({kind:'Trade',label:t,href:ssUrlWith(function(sp){
    var keep=sp.getAll('ftrade').filter(function(x){return x!==t;});sp.delete('ftrade');keep.forEach(function(x){sp.append('ftrade',x);});
  })});});
  if(f.price)tags.push({kind:'Price',label:priceLabel,href:ssUrlWith(function(sp){sp.delete('fprice');})});
  if(f.stock)tags.push({kind:'Availability',label:'In Stock',href:ssUrlWith(function(sp){sp.delete('fstock');})});
  if(f.onsale)tags.push({kind:'',label:'On Sale',href:ssUrlWith(function(sp){sp.delete('fonsale');})});
  function tagEls(){
    return tags.map(function(t){
      var a=link('fp-fb-chip',t.href,'remove|'+(t.kind||t.label)+'|'+t.label);
      if(t.kind&&FP_FB_TAG_LABELS){a.appendChild(mk('span','fp-fb-kind',t.kind+':'));a.appendChild(document.createTextNode(t.label));}
      else a.textContent=t.label;
      return a;
    });
  }
  var hasTotal=total!==undefined&&total!==null&&!isNaN(Number(total));
  var countText=hasTotal?Number(total).toLocaleString('en-CA')+(Number(total)===1?' result':' results'):'';

  // ---- strip above the tiles
  var bar=mk('div','fp-fl-col');
  bar.id='fp-filter-bar';bar.setAttribute('data-layout','side');
  var tg=mk('button','fp-fl-toggle');tg.type='button';
  var tp=mk('span','fp-fl-t-phone','Filter ');
  if(tags.length)tp.appendChild(mk('b','fp-fs-badge',String(tags.length)));
  tp.appendChild(document.createTextNode(' & Sort'));
  tg.appendChild(tp);
  tg.addEventListener('click',function(ev){
    ev.stopPropagation();
    if(!fpSideIsDesktop())fpSideOpenSheet(true);   // phone only: on desktop the filters are always on screen
  });
  bar.appendChild(tg);
  tagEls().forEach(function(a){bar.appendChild(a);});
  if(tags.length){var ca=link('fp-fb-chip fp-fb-clear',ssUrlWith(clearMod),'clear||');ca.textContent='Clear all';bar.appendChild(ca);}
  if(hasTotal)bar.appendChild(mk('span','fp-fb-count',countText));
  // Sort: a dropdown on desktop (here), a group in the sheet on phone (below)
  var sortRows=[];
  if(sortSpec&&sortSpec.names){
    var curSort=sortSpec.def;
    try{curSort=new URLSearchParams(location.search).get('sort')||sortSpec.def;}catch(e){}
    if(!sortSpec.names[curSort])curSort=sortSpec.def;
    sortRows=Object.keys(sortSpec.names).map(function(k){
      return {t:sortSpec.names[k],on:k===curSort,fpf:'sort|Sort|'+sortSpec.names[k],h:ssUrlWith(function(sp){
        if(k==='relevance'||k==='merch')sp.delete('sort');else sp.set('sort',k);
      })};
    });
    var sg=mk('div','fp-fb-group fp-fl-sort');
    var sb=mk('button','fp-fb-btn','Sort: '+sortSpec.names[curSort]);sb.type='button';
    var sm=mk('div','fp-fb-menu');
    sortRows.forEach(function(r){var a=link('',r.h,r.fpf);a.textContent=r.t;sm.appendChild(a);});
    sb.addEventListener('click',function(ev){ev.stopPropagation();sg.classList.toggle('open');});
    sg.appendChild(sb);sg.appendChild(sm);
    bar.appendChild(sg);
  }
  bar.addEventListener('click',function(ev){
    var a=ev.target&&ev.target.closest?ev.target.closest('a'):null;
    if(!a||!bar.contains(a))return;
    if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
    fpFilterTrack(a);
    if(fpFilterSoftNav(a.getAttribute('href')))ev.preventDefault();
  });
  if(!window.__fpSideDocBound){
    window.__fpSideDocBound=1;
    document.addEventListener('click',function(){
      [].slice.call(document.querySelectorAll('#fp-filter-bar .fp-fb-group.open')).forEach(function(x){x.classList.remove('open');});
    });
  }

  // ---- panel
  var openState=window.__fpSideOpen||(window.__fpSideOpen={});
  var moreState=window.__fpSideMore||(window.__fpSideMore={});
  function group(name,rows,opt){
    opt=opt||{};
    if(!rows.length&&!opt.keep)return null;
    var g=mk('div','fp-fb-group fp-fg'+(opt.cls?' '+opt.cls:''));
    g.setAttribute('data-g',name);
    if(openState[name]===true||(openState[name]===undefined&&(name==='System'||(opt.cls!=='fp-fg-sort'&&rows.some(function(r){return r.on;})))))g.classList.add('open');   // v173
    var btn=mk('button','fp-fb-btn');btn.type='button';
    btn.appendChild(mk('span','fp-fg-name',name));
    var sel=rows.filter(function(r){return r.on;}).map(function(r){return r.t;});
    if(sel.length)btn.appendChild(mk('span','fp-fg-sel',sel.join(', ')));   // a closed group still says what is picked
    g.appendChild(btn);
    var menu=mk('div','fp-fb-menu');
    var list=opt.keepOrder?rows:rows.filter(function(r){return r.on;}).concat(rows.filter(function(r){return !r.on;}));   // ticked rows first
    if(opt.find&&list.length>15){
      var find=mk('input','fp-fb-find');
      find.type='search';find.placeholder='Find a brand';find.setAttribute('aria-label','Find a brand');
      find.addEventListener('input',function(){
        var q=fpBrandNorm(find.value);
        menu.classList[q?'add':'remove']('is-finding');
        var hits=0;
        [].slice.call(menu.querySelectorAll('.fp-fo')).forEach(function(x){
          var t=x.querySelector('.fp-fo-t');
          var ok=!q||fpBrandNorm(t&&t.textContent).indexOf(q)>-1;
          x.style.display='';
          x.classList[ok?'remove':'add']('fp-fo-nomatch');
          if(ok)hits++;
        });
        var none=menu.querySelector('.fp-fo-none');
        if(q&&!hits){
          if(!none){none=mk('div','fp-fo-none');menu.insertBefore(none,find.nextSibling);}
          none.textContent='No brand matches "'+find.value.trim()+'" in these results';
        }else if(none)none.parentNode.removeChild(none);
      });
      menu.appendChild(find);
    }
    list.forEach(function(r,i){
      var a=link('fp-fo'+(r.on?' is-on':'')+(opt.radio?' fp-fo-radio':'')+(r.sub?' fp-fo-sub':''),r.h,r.fpf);
      if(r.ind)a.style.setProperty('--fp-ind',(r.ind*20)+'px');   // nested level in a brand tree
      if(r.p&&!r.on)a.setAttribute('data-p',r.p);   // v182: category path, for the sub categories arrow
      a.appendChild(mk('span','fp-fo-box'));
      a.appendChild(mk('span','fp-fo-t',r.t));
      if(r.ct!==undefined&&r.ct!==null)a.appendChild(mk('span','fp-fb-ct',Number(r.ct).toLocaleString('en-CA')));
      if(i>=FP_SIDE_MORE&&!moreState[name]&&!r.on&&!r.ind)a.classList.add('fp-fo-extra');   // a picked row and its sub rows always show
      menu.appendChild(a);
    });
    if(list.length>FP_SIDE_MORE){
      var mb=mk('button','fp-fo-more',moreState[name]?'Show less':'Show more');
      mb.type='button';mb.setAttribute('data-more',name);
      menu.appendChild(mb);
    }
    g.appendChild(menu);
    if(name==='Category')fpKidsMark(g);   // v182
    return g;
  }
  function sw(label,on,ct,mod,fpfName){
    var a=link('fp-fsw'+(on?' is-on':''),ssUrlWith(mod),(on?'remove':'add')+'|'+fpfName+'|'+label);
    var t=mk('span','',label);
    if(ct!==undefined&&ct!==null)t.appendChild(mk('span','fp-fb-ct',Number(ct).toLocaleString('en-CA')));
    a.appendChild(t);a.appendChild(mk('span','fp-fsw-k'));
    return a;
  }
  var panel=mk('div');panel.id='fp-filter-panel';
  var fpSideMoved=false,fpSideReady=false;   // v182
  // switches: the two most used filters, one click each
  var stockF=facet('ss_in_stock'),saleF=FP_FB_ONSALE?facet('ss_on_sale'):null;
  var stockSw=null;   // v172: placed at the bottom of the panel, after Price
  if(stockF||f.stock)stockSw=(sw('In stock only',f.stock,stockF&&stockF.values&&stockF.values[0]?stockF.values[0].count:null,function(sp){if(f.stock)sp.delete('fstock');else sp.set('fstock','1');},'Availability'));
  if(saleF||f.onsale)panel.appendChild(sw('On sale only',f.onsale,saleF&&saleF.values&&saleF.values[0]?saleF.values[0].count:null,function(sp){if(f.onsale)sp.delete('fonsale');else sp.set('fonsale','1');},'On Sale'));
  // Sort By (sheet only)
  var sgp=group('Sort By',sortRows,{radio:true,cls:'fp-fg-sort',keepOrder:true});
  if(sgp)panel.appendChild(sgp);
  // Brand in play: exactly one brand picked, or a brand page
  var sysBrand=f.brands.length===1?f.brands[0]
    :((!f.brands.length&&catPath&&String(catPath).indexOf('ss:brand:')===0)?String(catPath).slice(9):null);
  var tree=sysBrand?ssBrandTree(sysBrand):null;   // that brand's own "by Category" tree, when it has one
  var sysSlot=mk('div');sysSlot.style.display='none';
  // v172: placed after Brand, further down
  var sysRow=function(v){
    var on=v.value===f.sys;
    return {t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|System|'+v.label,h:ssUrlWith(function(sp){
      if(on){ssDropSys(sp);return;}
      sp.set('fsys',v.value);
      // a category from another branch of the Brands tree cannot stay with this System
      var keep=sp.getAll('fcat').filter(function(x){return x.indexOf('Brands>')!==0||x.indexOf(v.value+'>')===0;});
      sp.delete('fcat');
      keep.forEach(function(x){sp.append('fcat',x);});
    })};
  };
  var putSystems=function(list){
    var rows=(list||[]).map(sysRow);
    if(f.sys&&!rows.some(function(r){return r.on;}))rows.unshift({t:leaf(f.sys),on:true,fpf:'remove|System|'+leaf(f.sys),h:ssUrlWith(function(sp){ssDropSys(sp);})});
    var g=group('System',rows,{radio:true});
    if(g&&sysSlot.parentNode){
      sysSlot.parentNode.replaceChild(g,sysSlot);
      fpSideBack();   // v182
      try{
        if(window.__fpSysShownFor!==sysBrand){
          window.__fpSysShownFor=sysBrand;
          var sdx=document.getElementById('fp-filter-side');
          if(sdx&&fpSideIsDesktop()){var grr=g.getBoundingClientRect(),srr=sdx.getBoundingClientRect();if(grr.top<srr.top||grr.bottom>srr.bottom)sdx.scrollTop+=grr.top-srr.top-8;}
        }
      }catch(e){}
    }
  };
  // With a brand category picked, each System is counted inside that category (read from the products,
  // same way the Category rows are counted when a System is picked). Systems with nothing there drop out.
  var sysInCat=async function(list){
    if(!f.bcat||!list||!list.length)return list;
    try{
      var base=String(list[0].value).split('>').slice(0,2).join('>');   // Brands > <brand>
      var cs=await ssTreeCounts(catPath,Object.assign({},f,{sys:null}),base,sysBrand,f.bcat);
      if(!cs)return list;   // too many products to count this way: keep the brand-wide counts
      return list.map(function(v){return {value:v.value,label:v.label,count:cs[v.value]||0};})
        .filter(function(v){return v.count>0||v.value===f.sys;});
    }catch(e){return list;}
  };
  var treeHasSys=!!(tree&&tree.sys&&tree.sys.length);
  if(sysBrand&&catPath&&!treeHasSys){
    // no systems inside the brand tree: read them from the older Brands > <brand> branch,
    // asked for without any category picked inside the Brands tree, so every System stays on offer
    var fSys=Object.assign({},f,{cats:f.cats.filter(function(c){return String(c).indexOf('Brands>')!==0;})});
    ssSystemsFor(catPath,fSys,sysBrand).then(sysInCat).then(putSystems).catch(function(){});
  }
  // v180: several brands picked: one System list with every picked brand's systems, named with the brand
  if(!sysBrand&&catPath&&f.brands.length>1&&f.brands.length<=FP_SYS_MULTI_MAX){
    var fMulti=Object.assign({},f,{cats:f.cats.filter(function(c){return String(c).indexOf('Brands>')!==0;}),bcat:null,sys:null});
    Promise.all(f.brands.map(function(b){
      var tr=ssBrandTree(b);
      var ask=(tr&&tr.sys&&tr.sys.length)
        ?ssBrandCatRows(catPath,Object.assign({},fMulti,{brands:[b]}),tr,b).then(function(res){return (res&&res.systems)||[];})
        :ssSystemsFor(catPath,fMulti,b);
      return ask.then(function(list){
        var bn=fpBrandNorm(b);
        return (list||[]).map(function(v){
          var has=fpBrandNorm(v.label).indexOf(bn)===0;   // some system names already start with the brand
          return {value:v.value,label:has?v.label:(b+' '+v.label),count:v.count};
        });
      }).catch(function(){return [];});
    })).then(function(lists){
      var all=[].concat.apply([],lists).filter(function(v){return v.count>0||v.value===f.sys;});
      if(all.length||f.sys)putSystems(all);
    }).catch(function(){});
  }
  // Category. One brand in play and it has its own tree: that tree, with the same names as its brand page.
  // Otherwise the store tree. One pick at a time; the picked one is ticked with its sub categories under it.
  var catRows=[];
  f.cats.forEach(function(c){catRows.push({t:leaf(c),on:true,fpf:'remove|Category|'+leaf(c),h:ssUrlWith(catBack(c))});});
  var catF=facet('categories_hierarchy');
  ((catF&&catF.values)||[]).slice().sort(fpAZ).forEach(function(v){   // v181: A to Z
    var val=v.value||v.label;
    if(v.active||FP_CAT_HIDE[val]||/ by category$/i.test(val))return;
    catRows.push({t:v.label,ct:v.count,p:val,sub:f.cats.length>0,fpf:'add|Category|'+v.label,h:ssUrlWith(function(sp){sp.delete('fcat');sp.append('fcat',val);})});
  });
  var storeCat=function(){return group('Category',catRows,{keepOrder:true});};
  if(tree&&catPath){
    var catSlot=mk('div','fp-fb-group fp-fg');
    catSlot.setAttribute('data-g','Category');
    var catHd=mk('button','fp-fb-btn');catHd.type='button';
    catHd.appendChild(mk('span','fp-fg-name','Category'));
    catSlot.appendChild(catHd);
    panel.appendChild(catSlot);
    var swapCat=function(g){
      if(!catSlot.parentNode)return;
      if(g)catSlot.parentNode.replaceChild(g,catSlot);else catSlot.parentNode.removeChild(catSlot);
      fpSideBack();   // v182
    };
    ssBrandCatRows(catPath,f,tree,sysBrand).then(function(res){
      if(treeHasSys)sysInCat(res.systems).then(putSystems).catch(function(){putSystems(res.systems);});
      swapCat(res.rows.length?group('Category',res.rows,{keepOrder:true}):storeCat());   // nothing in the brand tree here: store tree
    }).catch(function(){swapCat(storeCat());});
  }else{
    var cg=storeCat();
    if(cg)panel.appendChild(cg);
    else if(catPath&&String(catPath).indexOf('ss:')!==0&&FP_TOPCAT_PATHS.indexOf(location.pathname)>-1){
      // v174: no sub categories here: offer the store's main categories, filled in when the counts arrive
      var topSlot=mk('div');topSlot.style.display='none';
      panel.appendChild(topSlot);
      fpTopCatRows(catPath,f).then(function(list){
        if(!topSlot.parentNode||!list||!list.length)return;
        var g=group('Category',list.slice().sort(fpAZ).map(function(v){   // v181: A to Z
          return {t:v.label,ct:v.count,p:v.value,fpf:'add|Category|'+v.label,h:ssUrlWith(function(sp){sp.delete('fcat');sp.append('fcat',v.value);})};
        }),{keepOrder:true});
        if(g){topSlot.parentNode.replaceChild(g,topSlot);fpSideBack();}   // v182
      }).catch(function(){});
    }
  }
  // Brand: tick as many as needed
  var brandF=facet('brand'),brandRows=[],seenB={};
  ((brandF&&brandF.values)||[]).forEach(function(v){
    var on=!!v.active||f.brands.indexOf(v.label)>-1;
    seenB[v.label]=1;
    brandRows.push({t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|Brand|'+v.label,h:ssUrlWith(on?brandOff(v.label):function(sp){
      if(sp.getAll('fbrand').indexOf(v.label)<0)sp.append('fbrand',v.label);
      if(sp.getAll('fbrand').length!==1){ssDropSys(sp);sp.delete('fbcat');}
    })});
  });
  f.brands.forEach(function(b){if(!seenB[b])brandRows.push({t:b,on:true,fpf:'remove|Brand|'+b,h:ssUrlWith(brandOff(b))});});
  var bg=group('Brand',brandRows,{find:true});
  panel.appendChild(sysSlot);   // v181: System comes right BEFORE Brand (was after: the open Brand list pushed it out of view)
  if(bg)panel.appendChild(bg);
  // v172: Voltage and Battery Ah. Each shows only when Searchspring sends its field for this list.
  FP_FB_SPECS.forEach(function(s){
    var sf=null;
    for(var i=0;i<s.fields.length&&!sf;i++){var c=facet(s.fields[i]);if(c&&c.values&&c.values.length){sf=c;FP_SPEC_FIELD[s.param]=s.fields[i];}}
    var picked=(f.specs&&f.specs[s.param])||[];
    if(!picked.length&&(FP_SPEC_OFF_PATHS.indexOf(location.pathname)>-1||catPath==='ss:all'))return;   // v174, v176
    if(!sf&&!picked.length)return;
    var vals=((sf&&sf.values)||[]).slice().sort(function(a,b){return fpSpecSort(a.value||a.label,b.value||b.label);});
    var rows=vals.map(function(v){
      var val=String(v.value||v.label),on=picked.indexOf(val)>-1;
      return {t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|'+s.name+'|'+v.label,h:ssUrlWith(function(sp){
        var keep=sp.getAll(s.param).filter(function(x){return x!==val;});
        sp.delete(s.param);
        keep.forEach(function(x){sp.append(s.param,x);});
        if(!on)sp.append(s.param,val);
      })};
    });
    picked.forEach(function(v){if(!vals.some(function(x){return String(x.value||x.label)===v;}))rows.unshift({t:v,on:true,fpf:'remove|'+s.name+'|'+v,h:ssUrlWith(function(sp){
      var keep=sp.getAll(s.param).filter(function(x){return x!==v;});sp.delete(s.param);keep.forEach(function(x){sp.append(s.param,x);});
    })});});
    var sg=group(s.name,rows,{keepOrder:true});
    if(sg)panel.appendChild(sg);
  });
  // By Trade: provision. Appears by itself once FP_FB_TRADE_FIELD names a Searchspring field that has values.
  if(FP_FB_TRADE_FIELD){
    var trF=facet(FP_FB_TRADE_FIELD),trRows=[];
    ((trF&&trF.values)||[]).forEach(function(v){
      var val=String(v.value||v.label),on=(f.trades||[]).indexOf(val)>-1;
      trRows.push({t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|Trade|'+v.label,h:ssUrlWith(function(sp){
        var keep=sp.getAll('ftrade').filter(function(x){return x!==val;});
        sp.delete('ftrade');
        keep.forEach(function(x){sp.append('ftrade',x);});
        if(!on)sp.append('ftrade',val);
      })});
    });
    var tgp=group('By Trade',trRows,{});
    if(tgp)panel.appendChild(tgp);
  }
  // Price: bands, then the slider
  var priceF=facet('calculated_price'),priceRows=[];
  ((priceF&&priceF.values)||[]).forEach(function(v){
    var key=(v.low||'*')+':'+(v.high||'*'),on=f.price===key;
    priceRows.push({t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|Price|'+v.label,h:ssUrlWith(function(sp){if(on)sp.delete('fprice');else sp.set('fprice',key);})});
  });
  if(priceRows.length||f.price){
    var pg=group('Price',priceRows,{keep:true,radio:true,keepOrder:true});
    if(pg){
      if(f.price&&!priceRows.some(function(r){return r.on;}))pg.querySelector('.fp-fb-btn').appendChild(mk('span','fp-fg-sel',priceLabel));
      panel.appendChild(pg);
      ssPriceRange(pg,catPath,f,!!openState.Price);
    }
  }

  if(stockSw)panel.appendChild(stockSw);
  // ---- side element: built once, refilled on every render (keeps its place, its scroll and what is open)
  var side=document.getElementById('fp-filter-side');
  var fresh=!side;
  var keepScroll=0;
  if(fresh){
    side=mk('aside');side.id='fp-filter-side';side.setAttribute('aria-label','Filters');
    side.addEventListener('click',function(ev){
      var t=ev.target;
      if(!t||!t.closest)return;
      if(t.closest('.fp-fs-x')||t.closest('.fp-fs-show')){fpSideOpenSheet(false);return;}
      var more=t.closest('.fp-fo-more');
      if(more){
        var nm=more.getAttribute('data-more');
        window.__fpSideMore[nm]=!window.__fpSideMore[nm];
        var on=window.__fpSideMore[nm];
        [].slice.call(more.parentNode.querySelectorAll('.fp-fo')).forEach(function(x,i){x.classList[(i>=FP_SIDE_MORE&&!on)?'add':'remove']('fp-fo-extra');});
        more.textContent=on?'Show less':'Show more';
        return;
      }
      var hb=t.closest('.fp-fb-btn');
      if(hb&&hb.parentNode&&hb.parentNode.getAttribute('data-g')){
        var gEl=hb.parentNode,was=gEl.classList.contains('open');
        gEl.classList[was?'remove':'add']('open');
        window.__fpSideOpen[gEl.getAttribute('data-g')]=!was;
        return;
      }
      var a=t.closest('a');
      if(!a||!side.contains(a))return;
      if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
      fpFilterTrack(a);
      if(fpFilterSoftNav(a.getAttribute('href')))ev.preventDefault();
    });
  }else{
    var oldPanel=side.querySelector('#fp-filter-panel');
    keepScroll=oldPanel?(fpSideIsDesktop()?side.scrollTop:oldPanel.scrollTop):0;
  }
  var sideScroll=side.scrollTop;
  side.textContent='';
  var head=mk('div','fp-fs-head');
  var ht=mk('span','','Filter & Sort ');
  if(tags.length)ht.appendChild(mk('b','fp-fs-badge',String(tags.length)));
  head.appendChild(ht);
  var x=mk('button','fp-fs-x','\u00D7');x.type='button';x.setAttribute('aria-label','Close');
  head.appendChild(x);
  side.appendChild(head);
  var tagRow=mk('div','fp-fs-tags');
  tagEls().forEach(function(a){tagRow.appendChild(a);});
  side.appendChild(tagRow);
  side.appendChild(panel);
  var foot=mk('div','fp-fs-foot');
  if(tags.length){var fc=link('fp-fs-clear',ssUrlWith(clearMod),'clear||');fc.textContent='Clear all';foot.appendChild(fc);}
  var show=mk('button','fp-fs-show',hasTotal?'Show '+countText:'Show results');show.type='button';
  foot.appendChild(show);
  side.appendChild(foot);

  // ---- place: strip where the bar always goes, the side right before it
  var old=document.getElementById('fp-filter-bar');
  if(old&&old.parentNode)old.parentNode.replaceChild(bar,old);
  else{
    var hd=!hostEl&&host.querySelector(':scope > h1.page-heading');
    if(hd){var rg=hd.nextElementSibling;hd.parentNode.insertBefore(bar,(rg&&rg.matches('[data-content-region]'))?rg.nextSibling:hd.nextSibling);}
    else host.parentNode.insertBefore(bar,host);
  }
  var par=bar.parentNode;
  if(side.parentNode!==par||side.nextElementSibling!==bar)par.insertBefore(side,bar);
  par.classList.add('fp-fl');
  if(par===host){
    // the strip sits inside the listing (h1 inside it): everything after it shifts right
    var nx=bar.nextElementSibling;
    while(nx){nx.classList.add('fp-fl-col');nx=nx.nextElementSibling;}
  }else host.classList.add('fp-fl-col');
  try{side.scrollTop=sideScroll;panel.scrollTop=keepScroll;}catch(e){}
  // v182: lists that load late put the column back where it was
  fpSideMoved=false;
  try{
    var fpMovedOnce=function(){fpSideMoved=true;};
    side.addEventListener('wheel',fpMovedOnce,{once:true,passive:true});
    side.addEventListener('touchmove',fpMovedOnce,{once:true,passive:true});
  }catch(e){}
  fpSideReady=true;
  function fpSideBack(){
    try{
      if(!fpSideReady||fpSideMoved||!side||!side.contains(panel))return;
      if(fpSideIsDesktop()){if(sideScroll>0&&side.scrollTop<sideScroll-2)side.scrollTop=sideScroll;}
      else if(keepScroll>0&&panel.scrollTop<keepScroll-2)panel.scrollTop=keepScroll;
    }catch(e){}
  }
}
function ssBuildFilterBar(facets,hostEl,sortSpec,catPath,total){
  var fpOldBar=document.getElementById('fp-filter-bar');
  if(fpOldBar&&!(FP_FB_LAYOUT==='sidebar'&&fpOldBar.getAttribute('data-stale')))return;
  var host=hostEl||document.querySelector('#product-listing-container');
  if(!host)return;
  var f=ssFParams();
  var bar=document.createElement('div');
  bar.id='fp-filter-bar';
  if(!document.getElementById('fp-fb-v172')){
    var st172=document.createElement('style');st172.id='fp-fb-v172';
    st172.textContent='.fp-fb-count{margin-left:auto;font-size:13px;font-weight:600;color:#555;white-space:nowrap}'
      +'.fp-fb-kind{font-weight:400;opacity:.8}'
      +':is(#fp-filter-bar,#fp-filter-side) input.fp-fb-find{display:block;width:100%!important;max-width:100%;box-sizing:border-box!important;-webkit-appearance:none;margin:0 0 6px;padding:9px 12px;border:1.5px solid #d5d5d2;border-radius:10px!important;font-size:16px;outline:none;background:#fff;color:#0f0f0f}'
      +'#fp-filter-sheet .fp-fs-show{display:block;width:100%;margin:16px 0 0;padding:14px;background:#0f0f0f;color:#fff;border:none;border-radius:999px!important;font-weight:700;font-size:14px;cursor:pointer}'
      +'.fp-soft-loading{opacity:.4;pointer-events:none}'
      +'.fp-fb-none-clear{display:inline-block;margin-left:14px;background:#0f0f0f;color:#fff!important;border-radius:999px!important;padding:9px 18px;font-size:13px;font-weight:700;text-decoration:none!important;vertical-align:middle}'
      // pinned on desktop; inside the sheet it is never pinned
      +'@media(min-width:992px){#fp-filter-bar{position:sticky;top:var(--fp-bar-top,148px);z-index:90;background:var(--fp-bar-bg,#fff);padding:10px 0;margin:0 0 8px}'
      +'#fp-filter-sheet #fp-filter-bar{position:static;padding:0}}'
      // price range block
      +'.fp-fb-group-price .fp-fb-menu{max-height:min(620px,calc(100vh - 230px))}'
      +'#fp-filter-sheet .fp-fb-group-price .fp-fb-menu{max-height:none}'
      +'.fp-fb-range{border-top:1px solid #e5e5e3;margin-top:8px;padding:12px 6px 8px;position:sticky;bottom:-8px;background:#fff}'
      +'.fp-fb-range:not(.is-ready){opacity:.45;pointer-events:none}'
      +'.fp-fb-range-h{font-size:11px;font-weight:700;color:#555;margin:0 0 10px;text-transform:uppercase;letter-spacing:.05em}'
      +'.fp-fb-range-track{position:relative;height:28px;margin:0 2px 10px}'
      +'.fp-fb-range-track:before{content:"";position:absolute;left:0;right:0;top:12px;height:4px;border-radius:4px;background:#dededb}'
      +'.fp-fb-range-fill{position:absolute;top:12px;height:4px;border-radius:4px;background:#0f0f0f}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]{position:absolute;left:0;top:0;width:100%!important;height:28px!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;outline:none;pointer-events:none;-webkit-appearance:none;appearance:none}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]::-webkit-slider-runnable-track{background:none;border:0;height:28px}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:24px;height:24px;border-radius:50%;background:#fff;border:2px solid #0f0f0f;box-shadow:0 1px 4px rgba(0,0,0,.25);cursor:pointer;margin-top:2px}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]::-moz-range-track{background:none;border:0}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]::-moz-range-thumb{pointer-events:auto;width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid #0f0f0f;box-shadow:0 1px 4px rgba(0,0,0,.25);cursor:pointer}'
      +'.fp-fb-range-row{display:flex;align-items:center;gap:8px;margin:0 0 10px}'
      +'.fp-fb-range-row label{display:flex;align-items:center;gap:4px;flex:1 1 0;min-width:0;margin:0;font-size:14px;font-weight:600;color:#555}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-row input[type=number]{flex:1 1 0;min-width:0;width:100%!important;box-sizing:border-box!important;height:38px!important;margin:0!important;padding:6px 8px!important;border:1.5px solid #d5d5d2!important;border-radius:8px!important;font-size:16px!important;background:#fff;color:#0f0f0f;-moz-appearance:textfield}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-row input[type=number]::-webkit-outer-spin-button,:is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-row input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}'
      +'.fp-fb-range-to{font-size:13px;color:#555}'
      +'.fp-fb-range-go{display:block;width:100%;background:#0f0f0f;color:#fff;border:0;border-radius:999px!important;padding:10px 14px;font-weight:700;font-size:13px;cursor:pointer}';
  fpBarPin();
    (document.head||document.documentElement).appendChild(st172);
  }
  if(FP_FB_LAYOUT==='sidebar')return ssBuildFilterSide(facets,host,hostEl,sortSpec,catPath,total,f);   // v172
  // v172: a pick re-renders the list in place (see fpFilterSoftNav); new-tab clicks load normally
  bar.addEventListener('click',function(ev){
    var a=ev.target&&ev.target.closest?ev.target.closest('a'):null;
    if(!a||!bar.contains(a))return;
    if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
    fpFilterTrack(a);
    if(fpFilterSoftNav(a.getAttribute('href')))ev.preventDefault();
  });
  function chip(label,removeMod,extraClass,kind){
    var c=document.createElement('a');
    c.className='fp-fb-chip'+(extraClass?' '+extraClass:'');
    c.href=ssUrlWith(removeMod);
    c.setAttribute('data-fpf',extraClass==='fp-fb-clear'?'clear||':'remove|'+(kind||label)+'|'+label);   // for fpFilterTrack
    if(kind&&FP_FB_TAG_LABELS){
      var k=document.createElement('span');k.className='fp-fb-kind';k.textContent=kind+':';
      c.appendChild(k);c.appendChild(document.createTextNode(label));
    }else c.textContent=label;
    bar.appendChild(c);
  }
  f.brands.forEach(function(b){
    chip(b,function(sp){
      var keep=sp.getAll('fbrand').filter(function(x){return x!==b;});
      sp.delete('fbrand');
      keep.forEach(function(x){sp.append('fbrand',x);});
      if(keep.length!==1)ssDropSys(sp);   // v172: a System belongs to one brand
    },'','Brand');
  });
  // v172: System tag
  if(f.sys)chip(String(f.sys).split('>').pop(),function(sp){ssDropSys(sp);},'','System');
  f.cats.forEach(function(c){
    chip(String(c).split('>').pop(),function(sp){
      // v172: remove this value and any parent of it left in the URL, then step back one level
      var keep=sp.getAll('fcat').filter(function(x){return x!==c&&String(c).indexOf(x+'>')!==0;});
      sp.delete('fcat');
      keep.forEach(function(x){sp.append('fcat',x);});
      var back=ssCatStepBack(c,catPath,f.sys);
      if(back&&keep.indexOf(back)<0)sp.append('fcat',back);
    },'','Category');
  });
  if(f.price){
    var pr=String(f.price).split(':');
    var lbl=(!pr[0]||pr[0]==='*')?'Under $'+pr[1]:((!pr[1]||pr[1]==='*')?'Over $'+pr[0]:'$'+pr[0]+' to $'+pr[1]);
    chip(lbl,function(sp){sp.delete('fprice');},'','Price');   // v172: labelled like the other tags
  }
  if(f.stock)chip('In Stock',function(sp){sp.delete('fstock');});
  if(f.onsale)chip('On Sale',function(sp){sp.delete('fonsale');});   // v172
  function addGroup(name,opts){
    if(!opts.length)return;
    var g=document.createElement('div');
    g.className='fp-fb-group';
    var btn=document.createElement('button');
    btn.className='fp-fb-btn';btn.type='button';btn.textContent=name;
    var menu=document.createElement('div');
    menu.className='fp-fb-menu';
    // v172: a long Brand list gets a type-to-find box
    if(name==='Brand'&&opts.length>15){
      var find=document.createElement('input');
      find.type='search';find.className='fp-fb-find';find.placeholder='Find a brand';
      find.setAttribute('aria-label','Find a brand');
      find.addEventListener('click',function(ev){ev.stopPropagation();});
      find.addEventListener('input',function(){
        var q=fpBrandNorm(find.value);
        [].slice.call(menu.querySelectorAll('a')).forEach(function(x){
          var nm=fpBrandNorm(x.firstChild&&x.firstChild.nodeValue);
          x.style.display=(!q||nm.indexOf(q)>-1)?'':'none';
        });
      });
      menu.appendChild(find);
    }
    opts.forEach(function(o){
      var a=document.createElement('a');
      a.href=o.h;a.textContent=o.t;
      a.setAttribute('data-fpf',(name.indexOf('Sort')===0?'sort|Sort':'add|'+name)+'|'+o.t);   // v172: for fpFilterTrack
      if(o.ct){var s=document.createElement('span');s.className='fp-fb-ct';s.textContent='('+o.ct+')';a.appendChild(s);}
      menu.appendChild(a);
    });
    btn.addEventListener('click',function(ev){
      ev.stopPropagation();
      var was=g.classList.contains('open');
      [].slice.call(bar.querySelectorAll('.fp-fb-group.open')).forEach(function(x){x.classList.remove('open');});
      if(!was){
        g.classList.add('open');
        // v172: keep the open menu on screen. On phones a menu whose button sits on the
        // right ran off the right edge, and a tall one ran under the bottom nav.
        if(!bar.closest('#fp-filter-sheet')){
          menu.style.left='';menu.style.maxHeight='';
          var mr=menu.getBoundingClientRect();
          var over=mr.right-(window.innerWidth-8);
          if(over>0)menu.style.left=(-Math.min(over,Math.max(0,mr.left-8)))+'px';
          var room=window.innerHeight-mr.top-(window.innerWidth<768?86:16);
          if(mr.height>room&&room>=260)menu.style.maxHeight=Math.floor(room)+'px';
        }
      }
    });
    g.appendChild(btn);g.appendChild(menu);
    bar.appendChild(g);
    return g;
  }
  var catGroup=null,brandGroup=null;
  (facets||[]).forEach(function(fa){
    var vals=fa.values||[];
    if(fa.field==='categories_hierarchy'){
      // v172: "Brands" is a store section, not a product type -- the Brand filter covers it
      catGroup=addGroup('Category',vals.filter(function(v){var vv=(v.value||v.label);return !v.active&&!FP_CAT_HIDE[vv]&&!/ by category$/i.test(vv);}).map(function(v){
        var val=v.value||v.label;
        return {t:v.label,ct:v.count,h:ssUrlWith(function(sp){
          // v172: one category at a time -- the new pick replaces the old one
          sp.delete('fcat');
          sp.append('fcat',val);
        })};
      }))||null;
    }else if(fa.field==='brand'){
      brandGroup=addGroup('Brand',vals.filter(function(v){return !v.active;}).map(function(v){
        return {t:v.label,ct:v.count,h:ssUrlWith(function(sp){
          if(sp.getAll('fbrand').indexOf(v.label)<0)sp.append('fbrand',v.label);
          if(sp.getAll('fbrand').length!==1)ssDropSys(sp);   // v172
        })};
      }))||null;
    }else if(fa.field==='calculated_price'){
      var priceGroup=addGroup('Price',vals.map(function(v){
        return {t:v.label,ct:v.count,h:ssUrlWith(function(sp){
          sp.set('fprice',(v.low||'*')+':'+(v.high||'*'));
        })};
      }));
      if(priceGroup)ssPriceRange(priceGroup,catPath,f);   // v172
    }else if(fa.field==='ss_in_stock'&&!f.stock){
      addGroup('Availability',vals.map(function(v){
        return {t:v.label||'Show In Stock Items',ct:v.count,h:ssUrlWith(function(sp){sp.set('fstock','1');})};
      }));
    }else if(fa.field==='ss_on_sale'&&FP_FB_ONSALE&&!f.onsale){
      // v172: Searchspring already knows which products are on sale
      addGroup('On Sale',vals.slice(0,1).map(function(v){
        return {t:'Show On Sale Items',ct:v.count,h:ssUrlWith(function(sp){sp.set('fonsale','1');})};
      }));
    }
  });
  if(sortSpec&&sortSpec.names){
    var curSort=sortSpec.def;
    try{curSort=new URLSearchParams(location.search).get('sort')||sortSpec.def;}catch(e){}
    addGroup('Sort: '+(sortSpec.names[curSort]||sortSpec.names[sortSpec.def]),
      Object.keys(sortSpec.names).map(function(k){
        return {t:sortSpec.names[k],h:ssUrlWith(function(sp){
          if(k==='relevance'||k==='merch')sp.delete('sort');else sp.set('sort',k);
        })};
      }));
  }
  if(f.any)chip('Clear all',function(sp){sp.delete('fbrand');sp.delete('fcat');sp.delete('fbcat');sp.delete('fsys');sp.delete('fprice');sp.delete('fstock');sp.delete('fonsale');},'fp-fb-clear');
  // v172: result count, only when Searchspring supplied this list (so the number is the list's own)
  if(total!==undefined&&total!==null&&!isNaN(Number(total))){
    var ctEl=document.createElement('span');
    ctEl.className='fp-fb-count';
    ctEl.textContent=Number(total).toLocaleString('en-CA')+(Number(total)===1?' result':' results');
    bar.appendChild(ctEl);
  }
  // v172: System filter -- only when exactly one brand is in play (one Brand
  // picked, or a brand page) and no System is picked yet. Loads after the bar
  // is on screen and slots in after Brand (or Category).
  var sysBrand=f.brands.length===1?f.brands[0]
    :((!f.brands.length&&catPath&&String(catPath).indexOf('ss:brand:')===0)?String(catPath).slice(9):null);
  if(sysBrand&&!f.sys&&catPath){
    ssSystemsFor(catPath,f,sysBrand).then(function(list){
      if(!list||!list.length)return;
      var g=addGroup('System',list.map(function(v){
        return {t:v.label,ct:v.count,h:ssUrlWith(function(sp){
          sp.set('fsys',v.value);
          // a category from another branch of the Brands tree cannot stay with this System
          var keep=sp.getAll('fcat').filter(function(x){return x.indexOf('Brands>')!==0||x.indexOf(v.value+'>')===0;});
          sp.delete('fcat');
          keep.forEach(function(x){sp.append('fcat',x);});
        })};
      }));
      if(!g)return;
      var after=brandGroup||catGroup;
      var before=(after&&after.parentNode===bar)?after.nextSibling:(bar.querySelector('.fp-fb-group')||bar.querySelector('.fp-fb-clear'));
      if(before&&before!==g)bar.insertBefore(g,before);
    }).catch(function(){});
  }
  document.addEventListener('click',function(){
    [].slice.call(bar.querySelectorAll('.fp-fb-group.open')).forEach(function(x){x.classList.remove('open');});
  });
  // v132: some category templates put the h1 INSIDE #product-listing-container
  // (e.g. /safety-equipment/) -- keep the bar below the page name there
  var hd=!hostEl&&host.querySelector(':scope > h1.page-heading');
  if(hd){var rg=hd.nextElementSibling;hd.parentNode.insertBefore(bar,(rg&&rg.matches('[data-content-region]'))?rg.nextSibling:hd.nextSibling);}
  else host.parentNode.insertBefore(bar,host);
  fpSheetAdopt(bar);   // v172
}
// floating FILTERS & SORT pill (replaces the theme's dead floating buttons on
// taken-over pages): shows when the fp bar is scrolled out of view; tapping it
// opens the LIVE filter bar in an overlay IN PLACE \u2014 bottom sheet on mobile,
// floating card on desktop \u2014 so the user never loses their scroll position.
// The real #fp-filter-bar node is MOVED into the sheet (listeners travel with
// it) and moved back on close.
function fpFilterFloat(){
  if(FP_FB_LAYOUT==='sidebar')return fpSideFloat();   // v172
  if(document.getElementById('fp-filter-float'))return;
  if(!document.getElementById('fp-filter-bar'))return;
  var b=document.createElement('button');
  b.id='fp-filter-float';
  b.type='button';
  b.textContent='FILTERS & SORT';
  var overlay=null,placeholder=null;
  function ree(){
    if(overlay){b.style.display='none';return;}
    var bar=document.getElementById('fp-filter-bar');
    if(!bar){b.style.display='none';return;}
    var r=bar.getBoundingClientRect();
    b.style.display=(r.bottom<0||r.top>window.innerHeight)?'block':'none';
  }
  function close(){
    var bar=document.getElementById('fp-filter-bar');
    var ph=document.getElementById('fp-filter-ph')||placeholder;   // v172: a rebuilt bar brings its own placeholder
    if(bar&&ph&&ph.parentNode)ph.parentNode.replaceChild(bar,ph);
    else if(ph&&ph.parentNode)ph.parentNode.removeChild(ph);
    placeholder=null;
    if(overlay&&overlay.parentNode)overlay.parentNode.removeChild(overlay);
    overlay=null;
    ree();
  }
  b.addEventListener('click',function(ev){
    ev.stopPropagation();
    var bar=document.getElementById('fp-filter-bar');
    if(!bar||overlay)return;
    overlay=document.createElement('div');
    overlay.id='fp-filter-sheet';
    overlay.innerHTML='<div class="fp-fs-backdrop"></div><div class="fp-fs-panel"><div class="fp-fs-head"><span>Filter &amp; Sort</span><button type="button" class="fp-fs-close">Done</button></div></div>';
    var stalePh=document.getElementById('fp-filter-ph');
    if(stalePh&&stalePh.parentNode)stalePh.parentNode.removeChild(stalePh);
    placeholder=document.createElement('div');
    placeholder.id='fp-filter-ph';   // v172
    placeholder.style.display='none';
    bar.parentNode.replaceChild(placeholder,bar);
    overlay.querySelector('.fp-fs-panel').appendChild(bar);
    // v172: the sheet stays open while filters are picked; this button closes it
    var showBtn=document.createElement('button');
    showBtn.type='button';showBtn.className='fp-fs-show';showBtn.textContent='Show results';
    overlay.querySelector('.fp-fs-panel').appendChild(showBtn);
    showBtn.addEventListener('click',close);
    overlay.querySelector('.fp-fs-backdrop').addEventListener('click',close);
    overlay.querySelector('.fp-fs-close').addEventListener('click',close);
    document.body.appendChild(overlay);
    fpSheetShowText();   // v172
    b.style.display='none';
  });
  document.body.appendChild(b);
  document.addEventListener('scroll',ree,true);
  window.addEventListener('resize',ree);
  ree();
}
function catCollectItems(gridEl){
  var items=[];
  [].slice.call(gridEl.children).forEach(function(li){
    var card=li.querySelector('.card')||li;
    var idEl=card.querySelector('[data-product-id],[data-id],[data-entity-id]')||(card.getAttribute&&card.getAttribute('data-entity-id')?card:null);
    var id=idEl?parseInt(idEl.getAttribute('data-product-id')||idEl.getAttribute('data-id')||idEl.getAttribute('data-entity-id'),10):NaN;
    if(isNaN(id)||id<=0)return;
    var hasAdd=!!card.querySelector('[data-button-type="add-cart"]');
    var pdpA=card.querySelector('a.card-figure__link')||card.querySelector('.card-title a')||card.querySelector('a[href]');
    items.push({id:id,optionsUrl:hasAdd?null:(pdpA?pdpA.getAttribute('href'):null)});
  });
  return items;
}
function catNextUrl(doc){
  var n=doc.querySelector('link[rel="next"]')||doc.querySelector('.pagination-item--next a');
  if(!n)return null;
  var raw=n.getAttribute('href');
  if(!raw)return null;
  try{return new URL(raw,location.href).href;}catch(e){return null;}
}
async function initCategoryTiles(rerun){
  if(window.__fpCatBusy)return;
  window.__fpCatBusy=true;
  try{
    if(document.querySelector('.flyers-page'))return;              // flyer page has its own init
    var ssTarget=document.getElementById('searchspring-content');
    if(ssTarget){
      // search, /shop/ landing and brand pages stay SearchSpring-rendered
      var path=location.pathname;
      if(path.indexOf('/shop/')===0||path.indexOf('/brands/')===0||path.indexOf('/search')===0)return;
      [].slice.call(document.querySelectorAll('#searchspring-content')).forEach(function(el){el.removeAttribute('id');});
      var sb=document.getElementById('searchspring-sidebar');
      if(sb)sb.removeAttribute('id');
    }
    var grid=document.querySelector('#product-listing-container .productGrid');
    if(!grid)return;                                               // not a product listing
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN){console.warn('[Atlas Tiles] no storefront token \u2014 native grid kept');return;}

    // stale SearchSpring hash state (#/filter:... from the old Snap bar) does
    // nothing anymore \u2014 clean it off the URL so it stops confusing everyone
    // v98: keep '#/sort:...' — designed brand landings use it as their 'Shop All' trigger
    if(location.hash.slice(0,2)==='#/'&&location.hash.indexOf('#/sort:')!==0){
      try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}
    }
    var newestModeEarly=/^\/new-arrivals\//.test(location.pathname);
    var catPath=await fpCatPathFromTree();   // v96: tree/brand lookup first; breadcrumbs (still on brand pages) only as fallback
    if(!catPath)catPath=ssCatPath();
    // v140: categories kept out of the menu (under the hidden folder) are missing from the
    // GraphQL tree, so name their Searchspring path here
    if(!catPath)catPath=({"/winter-gear/":"Winter Gear","/lifestyle/drinkware-coolers/":"Drinkware & Coolers","/lifestyle/coffee-machines/":"Coffee Machines","/lifestyle/coffee-care-accessories/":"Coffee Care & Accessories","/lifestyle/pets-outdoor/":"Pets & Outdoor"})[location.pathname]||null;   // v175: + Lifestyle pages
    var fParams=ssFParams();
    var themeSort='';
    try{themeSort=new URLSearchParams(location.search).get('sort')||'';}catch(e){}
    // v98: designed brand landings keep the product grid (#main-content) hidden behind
    // the header_bottom landing unless the URL asks for products ('#/sort:...' from their
    // 'Shop All' button). Our own filter/sort params mean the same thing, so filtering
    // from that grid must not bounce the shopper back to the landing.
    if(location.hash.indexOf('#/sort:')===0||fParams.any||themeSort){
      var fpShowGrid=function(){
        var mcEl=document.getElementById('main-content');
        var hbEl=document.querySelector('div[data-content-region="header_bottom"]');
        if(mcEl&&hbEl&&mcEl.style.display==='none'){mcEl.style.display='block';hbEl.style.display='none';}
      };
      fpShowGrid();
      document.addEventListener('DOMContentLoaded',function(){setTimeout(fpShowGrid,0);});
      window.addEventListener('load',fpShowGrid);
    }
    // filters active -> SS supplies the ids. Also /new-arrivals/ with an explicit
    // non-newest sort: the GraphQL stream can ONLY do newest-first, so any other
    // order comes from SS (same New Arrivals scope, mapped sort).
    var ssMode=(fParams.any||(newestModeEarly&&themeSort&&themeSort!=='newest')||!!FP_SS_DEFAULT_SORT[location.pathname])&&!!catPath;
    var items=newestModeEarly?[]:catCollectItems(grid);
    if(!newestModeEarly&&!items.length)return;

    await fpEnsureTileData();
    catInjectInfra();
    // category pages only: hide Snap's re-mounting sidebar UI (on /shop/,
    // /brands/ and search that sidebar is the working filter UI \u2014 kept there)
    if(!document.getElementById('fp-cat-sidebar-hide')){
      var shSt=document.createElement('style');
      shSt.id='fp-cat-sidebar-hide';
      shSt.textContent=CAT_SIDEBAR_HIDE;
      document.head.appendChild(shSt);
    }
    var seen={};
    var catRule=FP_CAT_RULES[location.pathname]||{},heldLast=[];
    function cardsHtml(list){
      return list.filter(function(x){
        if(!PRODUCT_CACHE[x.id]||seen[x.id])return false;
        if((catRule.hide||[]).indexOf(x.id)>=0)return false;
        if((catRule.last||[]).indexOf(x.id)>=0){if(heldLast.indexOf(x)<0&&!heldLast.some(function(h){return h.id===x.id;}))heldLast.push(x);return false;}
        seen[x.id]=1;return true;
      }).map(function(x){
        return richCard(PRODUCT_CACHE[x.id],{showTag:false,_sectionKey:'categoryPage',optionsUrl:x.optionsUrl});
      }).join('');
    }
    var wrap=document.createElement('div');
    wrap.className='fp-rich-grid fp-cat-grid';
    var ssPage=0,ssTotalPages=1,mixQueue=null,ssTotal=null;   // v172: ssTotal feeds the result count
    var themeSortNow='';try{themeSortNow=new URLSearchParams(location.search).get('sort')||'';}catch(e){}
    var mixGroups=(!fParams.any&&!themeSortNow)?FP_CAT_MIX[location.pathname]:null;
    function ssResultItem(x){
      var id=parseInt(x&&x.uid,10);
      if(!(id>0))return null;
      var opt=null;
      if(String(x.ss_has_options)==='1'&&x.url){try{opt=new URL(x.url,location.href).pathname;}catch(e){}}
      return {id:id,optionsUrl:opt};
    }
    if(ssMode){
      // filters active: SS supplies the filtered/sorted product ids for this
      // category; tiles still render as richCards from GraphQL product data.
      // Fetched BEFORE takeover so an SS outage just leaves the unfiltered grid.
      var d1=null;
      if(mixGroups){
        // v153: pull the whole page (100 per call), mix the groups, then serve it 40 at a time
        try{
          var all=[],mp=1,mTot=1;
          do{
            var dm=await fetch(ssSearchUrl(catPath,fParams,mp,100)).then(function(r){return r.ok?r.json():null;});
            if(!dm||!Array.isArray(dm.results)){all=null;break;}
            all=all.concat(dm.results);
            mTot=(dm.pagination&&dm.pagination.totalPages)||1;
            mp++;
          }while(mp<=mTot&&mp<=10);
          if(all&&all.length){
            ssTotal=all.length;
            mixQueue=fpTopFirst(fpMixGroups(all,mixGroups),FP_CAT_TOP[location.pathname]);
            d1={results:mixQueue.splice(0,40),pagination:{totalPages:1}};
          }
        }catch(e){mixQueue=null;d1=null;}
      }
      if(!d1)try{d1=await fetch(ssSearchUrl(catPath,fParams,1,40)).then(function(r){return r.ok?r.json():null;});}catch(e){}
      if(d1&&Array.isArray(d1.results)){
        ssPage=1;
        ssTotalPages=(d1.pagination&&d1.pagination.totalPages)||1;
        if(ssTotal===null&&d1.pagination&&d1.pagination.totalResults!==undefined)ssTotal=d1.pagination.totalResults;
        var ssIts=d1.results.map(ssResultItem).filter(Boolean);
        await fpFetchProductsCached(ssIts.map(function(x){return x.id;}));
        wrap.innerHTML=cardsHtml(ssIts);fpSinkOos(wrap);
        if(!wrap.children.length){
          wrap.innerHTML='<div class="fp-fb-none">No products match these filters.'+fpNoneClear()+'</div>';   // v172
        }
      }else{
        console.warn('[Atlas Tiles] SS filter fetch failed \u2014 unfiltered grid kept');
        ssMode=false;
      }
    }
    if(!ssMode){
      if(newestModeEarly){
        // /new-arrivals/ is purely backend-driven: skeletons now, the unlimited
        // newest-first stream (40 per batch) fills in below.
        var sk='';for(var si=0;si<10;si++)sk+='<div class="fp-skel"></div>';
        wrap.innerHTML=sk;
      }else{
        await fpFetchProductsCached(items.map(function(x){return x.id;}));
        var got=items.filter(function(x){return PRODUCT_CACHE[x.id];});
        if(got.length<items.length*0.7){console.warn('[Atlas Tiles] GraphQL incomplete ('+got.length+'/'+items.length+') \u2014 native grid kept');return;}
        wrap.innerHTML=cardsHtml(got);fpSinkOos(wrap);
        if(!wrap.children.length)return;
      }
    }
    var myRun=(window.__fpCatRun=(window.__fpCatRun||0)+1);   // this run owns the grid now
    catWidenContainer();
    // Sort By: deterministic full-reload navigation that PRESERVES our filter
    // params \u2014 the native GET form drops everything but ?sort, and leftover
    // Snap bindings write the sort into a dead #/sort: hash. Capture beats both.
    if(!window.__fpSortBound){
      window.__fpSortBound=true;
      document.addEventListener('change',function(e){
        var t=e.target;
        if(!t||t.tagName!=='SELECT'||(t.id!=='sort'&&t.name!=='sort'))return;
        e.stopImmediatePropagation();
        var u=new URL(location.href);
        u.hash='';
        u.searchParams.delete('page');
        u.searchParams.set('sort',t.value);
        location.href=u.pathname+u.search;
      },true);
    }
    // REFINE bar from SearchSpring facet data scoped to this category (Snap's
    // own sidebar UI is hidden by CSS \u2014 SS is a data feed only). Non-blocking;
    // if SS is down the page just has no filter bar.
    (async function(){
      try{
        if(!catPath)return;
        var ck='fp_facets_'+catPath+'|'+location.search;
        var facets=fpCacheGet(ck,900000);
        if(!facets||(!ssMode&&fpCacheGet(ck+'|total',900000)===null)){   // v172: also when the count is not cached yet
          var fr=await fetch(ssSearchUrl(catPath,fParams,1,2)).then(function(r){return r.ok?r.json():null;});   // SS 400s below resultsPerPage=2
          facets=(fr&&fr.facets)||null;
          if(fr&&fr.pagination&&fr.pagination.totalResults!==undefined)fpCacheSet(ck+'|total',fr.pagination.totalResults);
          if(facets)fpCacheSet(ck,facets);
        }
        if(facets&&catPath.indexOf('ss:brand:')===0){
          // v96: brand pages — drop store sections that aren't product types
          facets=facets.map(function(fa){
            if(fa.field!=='categories_hierarchy')return fa;
            return Object.assign({},fa,{values:(fa.values||[]).filter(function(v){return !/^(Brands|New Arrivals|Sale|Hidden From Navigation)$/i.test(String(v.label||'').trim());})});
          });
        }
        if(facets){
          ssBuildFilterBar(facets,null,{
            names:FP_SS_DEFAULT_SORT[location.pathname]==='discount'
              ?{discount:'Biggest % Off',featured:'Featured',newest:'Newest',bestselling:'Best Selling',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'}
              :{featured:'Featured',newest:'Newest',bestselling:'Best Selling',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},
            def:newestModeEarly?'newest':(FP_SS_DEFAULT_SORT[location.pathname]||'featured')
          },catPath,ssMode?ssTotal:(function(){
            var tot=fpCacheGet(ck+'|total',900000);
            if(!newestModeEarly)return tot;
            // v173: this page leaves out-of-stock products out, so count only the in-stock ones
            var sf=null;for(var i=0;i<facets.length;i++){if(facets[i]&&facets[i].field==='ss_in_stock'){sf=facets[i];break;}}
            var c=sf&&sf.values&&sf.values[0]?Number(sf.values[0].count):NaN;
            return (c>0&&(tot===null||tot===undefined||c<=tot))?c:tot;
          })());
          fpFilterFloat();
        }
      }catch(e){}
    })();
    // v172: keep one copy of BigCommerce's own grid so a filter pick can re-run this
    // function in place (see fpCatSoftRender), and register the in-place re-render
    if(!window.__fpNativeGrid)window.__fpNativeGrid=grid.cloneNode(true);
    window.__fpSoftRender=fpCatSoftRender;
    grid.parentNode.replaceChild(wrap,grid);
    applyCartStateToButtons();
    console.log('[Atlas Tiles] category grid: '+wrap.children.length+' rich cards');

    // ---- endless loading ----
    // Normal categories: walk BigCommerce's native pagination (sort/filter
    // params preserved). /new-arrivals/: after the curated page, stream the
    // genuinely NEWEST products storewide via GraphQL (the BC category only
    // holds ~20 hand-picked items; the old SearchSpring page was dynamic).
    var newestMode=newestModeEarly&&!ssMode;
    if(!newestMode&&!ssMode&&!catNextUrl(document))return;
    var pag=document.querySelector('#product-listing-container .pagination');
    if(pag)pag.style.display='none';
    var sentinel=document.createElement('div');
    sentinel.className='fp-cat-sentinel';   // v172
    sentinel.style.cssText='height:1px;width:100%';
    wrap.parentNode.insertBefore(sentinel,wrap.nextSibling);
    var pageN=1,newestCursor=null,exhausted=false,loading=false;
    async function loadNextPage(){
      var u=new URL(location.href);
      u.hash='';
      u.searchParams.set('page',String(pageN+1));
      var html=await fetch(u.href,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():null;});
      var doc=html?new DOMParser().parseFromString(html,'text/html'):null;
      var g=doc&&doc.querySelector('#product-listing-container .productGrid');
      var pageItems=g?catCollectItems(g):[];
      if(!pageItems.length){exhausted=true;return;}
      pageN++;
      await fpFetchProductsCached(pageItems.map(function(x){return x.id;}));
      var h=cardsHtml(pageItems);
      if(h){
        wrap.insertAdjacentHTML('beforeend',h);fpSinkOos(wrap);
        applyCartStateToButtons();
        console.log('[Atlas Tiles] +page '+pageN+': grid now '+wrap.children.length+' cards');
      }
      if(!(doc&&catNextUrl(doc)))exhausted=true;
    }
    var FP_NA_CATEGORY_ID=2826;   // v169: BigCommerce "New Arrivals" category that feeds /new-arrivals/
    async function loadNewest(){
      var FIELDS='pageInfo{hasNextPage endCursor}edges{node{name entityId sku brand{name path} prices{price{value}salePrice{value}retailPrice{value}} defaultImage{url(width:400)} images{edges{node{urlOriginal url(width:800) isDefault altText}}} path description inventory{isInStock} availabilityV2{status} productOptions(first:1){edges{node{entityId}}}}}';
      // v169: only the New Arrivals category (FP_NA_CATEGORY_ID), in the order saved
      // on that category in BigCommerce (latest go-lives on top; FEATURED = that saved
      // order), out-of-stock products left out (BigCommerce filter + a second check here).
      var body={query:'query($after:String){site{category(entityId:'+FP_NA_CATEGORY_ID+'){products(first:40,after:$after,sortBy:FEATURED){'+FIELDS+'}}}}',variables:{after:newestCursor}};
      var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify(body)}).then(function(r){return r.ok?r.json():null;});
      var np=d&&d.data&&d.data.site&&d.data.site.category&&d.data.site.category.products;
      if(!np||!np.edges.length){exhausted=true;[].slice.call(wrap.querySelectorAll('.fp-skel')).forEach(function(el){el.parentNode.removeChild(el);});return;}
      var items=[];
      np.edges.forEach(function(ed){
        var pr=ed.node;
        var id=parseInt(pr.entityId,10);
        if(!(id>0))return;
        var naPre=pr.availabilityV2&&pr.availabilityV2.status==="Preorder";   // v193: preorder shows even at 0 stock
        if(pr.inventory&&pr.inventory.isInStock===false&&!naPre)return;   // Notify Me (out of stock, not preorder) stays hidden
        PRODUCT_CACHE[id]=pr;
        var hasOpts=pr.productOptions&&pr.productOptions.edges&&pr.productOptions.edges.length>0;
        items.push({id:id,optionsUrl:hasOpts?pr.path:null});
      });
      newestCursor=np.pageInfo.endCursor;
      if(!np.pageInfo.hasNextPage)exhausted=true;
      [].slice.call(wrap.querySelectorAll('.fp-skel')).forEach(function(el){el.parentNode.removeChild(el);});
      var h=cardsHtml(items);
      if(h){
        wrap.insertAdjacentHTML('beforeend',h);fpSinkOos(wrap);
        applyCartStateToButtons();
        console.log('[Atlas Tiles] +newest: grid now '+wrap.children.length+' cards');
      }
    }
    async function loadSS(){
      if(mixQueue){
        if(!mixQueue.length){exhausted=true;appendHeldLast();return;}
        var mi=mixQueue.splice(0,40).map(ssResultItem).filter(Boolean);
        await fpFetchProductsCached(mi.map(function(x){return x.id;}));
        var mh=cardsHtml(mi);
        if(mh){wrap.insertAdjacentHTML('beforeend',mh);fpSinkOos(wrap);applyCartStateToButtons();}
        if(!mixQueue.length){exhausted=true;appendHeldLast();}
        return;
      }
      if(ssPage>=ssTotalPages){exhausted=true;appendHeldLast();return;}
      ssPage++;
      var d=await fetch(ssSearchUrl(catPath,fParams,ssPage,40)).then(function(r){return r.ok?r.json():null;});
      var res=(d&&Array.isArray(d.results))?d.results:null;
      if(!res||!res.length){exhausted=true;appendHeldLast();return;}
      ssTotalPages=(d.pagination&&d.pagination.totalPages)||ssTotalPages;
      var its=res.map(ssResultItem).filter(Boolean);
      await fpFetchProductsCached(its.map(function(x){return x.id;}));
      var h=cardsHtml(its);
      if(h){
        wrap.insertAdjacentHTML('beforeend',h);fpSinkOos(wrap);
        applyCartStateToButtons();
        console.log('[Atlas Tiles] +ss page '+ssPage+': grid now '+wrap.children.length+' cards');
      }
      if(ssPage>=ssTotalPages){exhausted=true;appendHeldLast();}
    }
    function appendHeldLast(){
      if(!heldLast.length)return;
      var keep=catRule.last;catRule.last=[];
      var h2=cardsHtml(heldLast);heldLast=[];catRule.last=keep;
      if(h2){wrap.insertAdjacentHTML('beforeend',h2);applyCartStateToButtons();}
    }
    async function loadMore(){
      if(myRun!==window.__fpCatRun){exhausted=true;return;}
      if(loading||exhausted)return;
      loading=true;
      try{ if(ssMode)await loadSS();else if(newestMode)await loadNewest();else await loadNextPage(); }
      catch(e){exhausted=true;}
      finally{loading=false;}
    }
    function nearBottom(){
      var r=sentinel.getBoundingClientRect();
      return r.top<innerHeight+900;
    }
    async function maybeLoad(){
      if(exhausted||loading||!nearBottom())return;
      await loadMore();
      if(!exhausted&&nearBottom())setTimeout(maybeLoad,150);
    }
    document.addEventListener('scroll',maybeLoad,true);
    window.addEventListener('wheel',maybeLoad,{passive:true});
    window.addEventListener('touchmove',maybeLoad,{passive:true});
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        es.forEach(function(en){if(en.isIntersecting)maybeLoad();});
      },{rootMargin:'900px 0px'}).observe(sentinel);
    }
    // guarantee the first ~6 pages regardless of how (or whether) scrolling works
    for(var k=0;k<5&&!exhausted;k++){
      await loadMore();
      await new Promise(function(r){setTimeout(r,600);});
    }
  }catch(e){console.warn('[Atlas Tiles] left native grid:',e&&e.message);}
  finally{window.__fpCatBusy=false;}
}
// v172: category and brand pages re-render in place for a filter or sort pick.
// Puts a native BigCommerce grid back where our grid is; the watcher below then
// re-runs initCategoryTiles on it with the new URL. With filters on, Searchspring
// supplies the products, so the saved copy of the native grid is enough. With no
// filters, BigCommerce owns the list and its sort order, so that page's grid is fetched.
function fpCatSoftRender(){
  var plc=document.querySelector('#product-listing-container');
  var cur=plc&&plc.querySelector('.fp-cat-grid');
  if(!plc||!cur||!window.__fpNativeGrid){location.reload();return;}
  window.__fpCatRun=(window.__fpCatRun||0)+1;   // stops the previous run's loaders
  cur.classList.add('fp-soft-loading');
  var want=location.pathname+location.search;
  function swap(native){
    var tries=0;
    (function again(){
      if(location.pathname+location.search!==want)return;   // a newer pick took over
      if(window.__fpCatBusy&&tries++<80){setTimeout(again,120);return;}
      var now=plc.querySelector('.fp-cat-grid');
      if(!now||!now.parentNode){location.reload();return;}
      [].slice.call(document.querySelectorAll('.fp-cat-sentinel')).forEach(function(el){if(el.parentNode)el.parentNode.removeChild(el);});
      var b=document.getElementById('fp-filter-bar');
      if(b&&b.parentNode&&FP_FB_LAYOUT!=='sidebar')b.parentNode.removeChild(b);   // sidebar layout: replaced in place by the next build
      // BigCommerce's plain cards stay out of sight while ours are built; shown again if that fails
      native.style.visibility='hidden';
      setTimeout(function(){native.style.visibility='';},8000);
      now.parentNode.replaceChild(native,now);
    })();
  }
  if(ssFParams().any){swap(window.__fpNativeGrid.cloneNode(true));return;}
  fetch(location.href,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():null;}).then(function(html){
    var doc=html?new DOMParser().parseFromString(html,'text/html'):null;
    var g=doc&&doc.querySelector('#product-listing-container .productGrid');
    if(!g){location.reload();return;}
    swap(document.importNode(g,true));
  }).catch(function(){location.reload();});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){initCategoryTiles(false);});else initCategoryTiles(false);
// The theme's sort dropdown / faceted filters AJAX-replace the listing in place
// (no page load). Watch for a fresh native grid and re-convert it on the spot.
if('MutationObserver' in window){
  (function(){
    var t=null;
    new MutationObserver(function(){
      if(!document.querySelector('#product-listing-container .productGrid'))return;   // nothing native to convert
      if(document.querySelector('#product-listing-container .fp-cat-grid'))return;    // already ours
      clearTimeout(t);
      t=setTimeout(function(){initCategoryTiles(true);},120);
    }).observe(document.body||document.documentElement,{childList:true,subtree:true});
  })();
}

// ==================== TAG LANDING PAGES: NO PAGE NAME ====================
// v130: on /shop/?tag=<campaign> (SearchSpring landing pages) the campaign name was
// printed twice above the banner (theme h1.page-heading + SearchSpring h3.ss__title).
// Brijesh wants banner then products only, so both and the breadcrumbs are hidden.
(function(){
  try{
    if(location.pathname.indexOf('/shop/')!==0)return;
    var tag=new URLSearchParams(location.search).get('tag');
    if(!tag||tag==='monthly-flyer')return;   // monthly-flyer redirects to /monthlyflyer/ (handled below)
    if(document.getElementById('fp-tag-notitle'))return;
    var s=document.createElement('style');s.id='fp-tag-notitle';
    s.textContent='h1.page-heading,.ss__header>.ss__title,.breadcrumbs{display:none!important}'
      +'main.page{margin-top:0!important;padding-top:0!important}';
    (document.head||document.documentElement).appendChild(s);
  }catch(e){}
})();

// ==================== MONTHLY FLYER LANDING (/monthlyflyer/) ====================
// v99: the monthly flyer is now a plain web page at /monthlyflyer/ that is 100%
// sheet-driven. Products + ORDER come from the "Monthly Flyer Deals" tab
// (GIDS.allCoupons: "Big Commerce Product ID" rows, top-to-bottom), the flip-book
// comes from Settings "monthly_flyer_flipbook_url". Tiles are the same richCard
// as every other grid, hydrated via GraphQL in sheet order with endless scroll.
// The old SearchSpring landing (/shop/?search_query&tag=monthly-flyer) 301s here
// and any header chip still pointing at it is rewritten, so old links keep working.
(function(){
  var MF_PATH='/monthlyflyer/';
  var HF_PATH='/holiday-flyer/'; // v194: December flyer has its own page (ads keep /monthlyflyer/ on the November flyer)
  var HF_DEFAULT_BOOK='https://flyer.atlas-machinery.com/flip-book/788627/2732164'; // used only when Settings "holiday_flyer_flipbook_url" is blank
  var MF_DEFAULT_BOOK='https://flyer.atlas-machinery.com/flip-book/788627/2654093'; // used only when the Settings row is blank
  var MF_PER=24;
  var path=location.pathname.replace(/\/*$/,'/').toLowerCase();
  // 1) legacy campaign URL -> clean URL (also catches the ?search_query&tag= form)
  try{
    var sp0=new URLSearchParams(location.search);
    if(location.pathname.indexOf('/shop/')===0&&sp0.get('tag')==='monthly-flyer'){location.replace(MF_PATH);return;}
  }catch(e){}
  // 2) header chips / menu links that still point at the old URL
  function fixChips(){
    // v194: the header flyer pills can be pointed at another flyer page by setting window.ATLAS_FLYER_CHIP_URL (e.g. '/holiday-flyer/')
    // in the header chip label script; without it everything behaves as before.
    var chipUrl=(typeof window.ATLAS_FLYER_CHIP_URL==='string'&&window.ATLAS_FLYER_CHIP_URL.charAt(0)==='/')?window.ATLAS_FLYER_CHIP_URL:'';
    [].slice.call(document.querySelectorAll('a[href*="tag=monthly-flyer"]')).forEach(function(a){a.setAttribute('href',chipUrl||MF_PATH);});
    if(chipUrl)[].slice.call(document.querySelectorAll('a.atlas-flyer-chip,a#fp-mob-flyer')).forEach(function(a){a.setAttribute('href',chipUrl);});
  }
  fixChips();
  document.addEventListener('DOMContentLoaded',fixChips);
  setTimeout(fixChips,1500);setTimeout(fixChips,4000);
  var isHF=(path===HF_PATH); // v194
  if(path!==MF_PATH&&path!=='/monthly-flyer/'&&!isHF)return;
  // v106: no "Monthly Flyer" page heading and none of the theme's top spacing —
  // the flip-book sits right under the header. Injected immediately (not in run())
  // so the heading never flashes.
  (function(){
    if(document.getElementById('fp-mf-top'))return;
    var s=document.createElement('style');s.id='fp-mf-top';
    s.textContent='h1.page-heading{display:none!important}'
      +'.body{margin-top:14px!important}'
      +'main.page{margin-top:0!important;padding-top:0!important}'
      +'.page-content>p:empty{display:none!important}';
    (document.head||document.documentElement).appendChild(s);
  })();

  function mfCss(){
    if(document.getElementById('fp-mf-style'))return;
    var st=document.createElement('style');st.id='fp-mf-style';
    st.textContent='#fp-mf-wrap{width:100%}'
      +'#fp-mf-book{margin:0 0 22px;border-radius:14px;overflow:hidden;background:#111;box-shadow:0 8px 30px rgba(0,0,0,.18)}'
      +'#fp-mf-book iframe{display:block;width:100%;height:min(82vh,920px);min-height:420px;border:0}'
      +'@media(max-width:767px){#fp-mf-book iframe{height:72vh;min-height:360px}#fp-mf-book{border-radius:10px;margin-bottom:14px}}'
      +'#fp-mf-grid{min-height:200px}'
      +'.fp-mf-none{padding:40px 16px;text-align:center;color:#666;font:600 15px Roboto,Arial,sans-serif}'
      +'.breadcrumbs{display:none!important}';
    (document.head||document.documentElement).appendChild(st);
  }
  function mfIds(rows){
    var ids=[],seen={};
    (rows||[]).forEach(function(r){
      var cell=(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').toString();
      parseIds(cell).forEach(function(id){if(!seen[id]){seen[id]=1;ids.push(id);}});
    });
    return ids;
  }
  async function run(){
    if(window.__fpMonthlyRun)return;window.__fpMonthlyRun=1;
    var host=document.getElementById(isHF?'fp-holiday-flyer':'fp-monthly-flyer')||document.querySelector('.page-content')||document.querySelector('main.page')||document.getElementById('main-content');
    if(!host){console.warn('[Atlas Monthly] no host element');return;}
    mfCss();
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    await fpEnsureTileData();
    catInjectInfra();
    catWidenContainer();
    var wrapAll=document.createElement('div');wrapAll.id='fp-mf-wrap';
    host.appendChild(wrapAll);
    // flip-book (Publuu) on top
    var book=isHF?((SETTINGS.holiday_flyer_flipbook_url||'').trim()||HF_DEFAULT_BOOK):((SETTINGS.monthly_flyer_flipbook_url||'').trim()||MF_DEFAULT_BOOK);
    if(book&&book.toLowerCase()!=='none'&&book.toLowerCase()!=='no'){
      wrapAll.insertAdjacentHTML('beforeend','<div id="fp-mf-book"><iframe src="'+esc(book)+'" title="'+(isHF?'Holiday Flyer':'Monthly Flyer')+'" loading="eager" allowfullscreen allow="fullscreen; clipboard-write"></iframe></div>');
    }
    // product grid, sheet order
    var rows=isHF?await fetchCSV('holidayCoupons',GIDS.holidayCoupons):await fetchCSV('allCoupons',GIDS.allCoupons);
    var ids=mfIds(rows);
    var grid=document.createElement('div');grid.id='fp-mf-grid';grid.className='fp-rich-grid fp-cat-grid';
    wrapAll.appendChild(grid);
    if(!ids.length){grid.innerHTML='<div class="fp-mf-none">The new flyer is being loaded — please check back shortly.</div>';return;}
    var sk='';for(var i=0;i<10;i++)sk+='<div class="fp-skel"></div>';
    grid.innerHTML=sk;
    var pos=0,loading=false,exhausted=false,painted=0;
    async function loadPage(){
      var batch=ids.slice(pos,pos+MF_PER);pos+=batch.length;
      if(!batch.length){exhausted=true;return;}
      await fpFetchProductsCached(batch);
      if(!batch.some(function(id){return PRODUCT_CACHE[id];})){
        // token race on cold load: re-resolve once and retry
        STORE_TOKEN=window.BC_STOREFRONT_TOKEN||window.global_bct||STORE_TOKEN||'';
        await fpFetchProductsCached(batch);
      }
      [].slice.call(grid.querySelectorAll('.fp-skel')).forEach(function(el){el.parentNode.removeChild(el);});
      var h=batch.map(function(id){
        var p=PRODUCT_CACHE[id];
        return (p&&isShowable(p))?richCard(p,{showTag:false,_sectionKey:'monthlyFlyerPage'}):'';
      }).join('');
      if(h){grid.insertAdjacentHTML('beforeend',h);painted+=batch.length;applyCartStateToButtons();}
      if(pos>=ids.length){exhausted=true;if(!grid.querySelector('.fp-rich'))grid.innerHTML='<div class="fp-mf-none">No flyer products are available right now.</div>';}
    }
    var sentinel=document.createElement('div');sentinel.style.cssText='height:1px;width:100%';
    grid.parentNode.insertBefore(sentinel,grid.nextSibling);
    async function loadMore(){if(loading||exhausted)return;loading=true;try{await loadPage();}catch(e){exhausted=true;}finally{loading=false;}}
    function nearBottom(){var r=sentinel.getBoundingClientRect();return r.top<innerHeight+900;}
    async function maybeLoad(){if(exhausted||loading||!nearBottom())return;await loadMore();if(!exhausted&&nearBottom())setTimeout(maybeLoad,150);}
    document.addEventListener('scroll',maybeLoad,true);
    window.addEventListener('wheel',maybeLoad,{passive:true});
    window.addEventListener('touchmove',maybeLoad,{passive:true});
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)maybeLoad();});},{rootMargin:'900px 0px'}).observe(sentinel);
    }
    await loadMore();
    maybeLoad();
    console.log('[Atlas Monthly] '+path+' rendered from sheet — '+ids.length+' ids');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

// ==================== SALE + SEARCH TAKEOVER ====================
// Two Snap-rendered landings get our grid: (a) SALE \u2014 /sale/ -> 301 ->
// /shop/?tag=summer-site-wide-sale (Snap normalizes to
// /shop/#/filter:ss_on_sale:1:1), scope = bgfilter.ss_on_sale=1 storewide;
// (b) SEARCH \u2014 /search.php?search_query=..., scope = q=<term>, SS still does
// relevance/synonyms/spell-correction server-side and its keyword redirects
// are honored. NEVER morph Snap's tiles in place (v34: Preact reconciliation
// resurrects its tiles next to ours -> every product doubles). Instead hide
// Snap's output wholesale and render OUR grid from the SS API, with the fp
// filter bar, a sort dropdown (Relevance default on search, Best Selling on
// sale) and endless scroll. Monthly Flyer + other /shop/ states and /brands/
// stay Snap-rendered untouched.
(function(){
  var mode=null,q='';
  var sp=null;
  try{sp=new URLSearchParams(location.search);}catch(e){}
  // v172: /search.php?search_query= is the old search address. There the page also
  // rendered BigCommerce's own results as a second list under ours, with BigCommerce's
  // count in the heading. Land it on /shop/ -- the page the search box uses.
  if(location.pathname.indexOf('/search.php')===0&&sp&&sp.get('search_query')&&!sp.get('section')&&!sp.get('mode')){
    try{location.replace('/shop/'+location.search);}catch(e){}
    return;
  }
  var tag=sp?(sp.get('tag')||''):'';
  var onShop=location.pathname.indexOf('/shop/')===0;
  if(onShop&&(location.hash.indexOf('ss_on_sale')>-1||tag==='summer-site-wide-sale'||(sp&&sp.get('fsale')==='1'))){
    mode='sale';
  }else if((onShop||location.pathname.indexOf('/search')===0)&&sp&&sp.get('search_query')&&!tag){
    // the theme lands search results on /shop/?search_query=...
    q=sp.get('search_query');
    mode='search';
  }else if(onShop&&tag&&tag!=='monthly-flyer'){
    // any other campaign landing (tag=xyz) \u2014 the SS API honors the tag
    // directly, so the campaign's product set renders as our grid.
    // v99: monthly-flyer is redirected to /monthlyflyer/ (see MONTHLY FLYER LANDING)
    mode='tag';
  }else if(onShop&&location.pathname.replace(/\/+$/,'/')==='/shop/'&&!(sp&&(sp.has('search_query')||sp.get('section')||sp.get('mode')))&&!tag){
    mode='all';   // v176: bare /shop/ = Shop All Products
  }
  if(!mode&&fpIsPageList())mode='pagelist';   // v178
  if(!mode)return;
  var catPath=mode==='pagelist'?'ss:pagelist':mode==='all'?'ss:all':(mode==='sale'?'ss:on-sale':(mode==='search'?'ss:q:'+q:'ss:tag:'+tag));
  if(mode==='all'){
    // v176: page name instead of "Search results"
    var fpAllTitle=function(){
      var h=document.querySelector('h1.page-heading');
      if(h&&h.textContent!=="Shop All Products")h.textContent="Shop All Products";
      try{if(document.title.indexOf("Shop All Products")!==0)document.title="Shop All Products"+' | Atlas Tools & Machinery';}catch(e){}
    };
    fpAllTitle();
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fpAllTitle);
    setTimeout(fpAllTitle,1500);setTimeout(fpAllTitle,4000);
  }
  var sortSpec=mode==='pagelist'
    ?{names:{featured:'Featured',discount:'Biggest Discount',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'featured'}   // v178: Featured = the page's own order; v191: Biggest Discount
    :mode==='all'
    ?{names:{bestselling:'Best Selling',newest:'Newest',featured:'Featured',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'bestselling'}
    :mode==='search'
    ?{names:{relevance:'Relevance',bestselling:'Best Selling',newest:'Newest',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'relevance'}
    :(mode==='tag'
      ?{names:{merch:'Featured',bestselling:'Best Selling',newest:'Newest',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'merch'}
      :{names:{discount:'Biggest Discount',bestselling:'Best Selling',newest:'Newest',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'discount'});
  var hideSt=document.createElement('style');
  hideSt.id='fp-sale-hide';
  hideSt.textContent='#searchspring-content{display:none!important}'
    +'#searchspring-sidebar,#facetedSearch,.facetedSearch,.ss__sidebar,'
    +'.floating-filter-btn,.floating-mobile-filter-btn,.ssc-slideout-button,.breadcrumbs,.atlas-filter-bar{display:none!important}'
    +(mode==='sale'?'h1.page-heading{display:none!important}':'');   // no "Search results" heading on the SALE view
  (document.head||document.documentElement).appendChild(hideSt);
  function saleFail(wrap){
    if(hideSt&&hideSt.parentNode)hideSt.parentNode.removeChild(hideSt);
    if(wrap&&wrap.parentNode)wrap.parentNode.removeChild(wrap);
    var b=document.getElementById('fp-filter-bar');
    if(b&&b.parentNode)b.parentNode.removeChild(b);
    console.warn('[Atlas Tiles] sale takeover failed open \u2014 Snap view restored');
  }
  async function initSale(){
    if(window.__fpSaleRun)return;
    window.__fpSaleRun=1;
    var myGen=window.__fpSaleGen||0;   // v172: each in-place re-render starts a new generation
    var wrap=null;
    try{
      var anchor=(mode==='pagelist'&&document.getElementById("fp-cyber-list"))||document.getElementById('searchspring-content')||document.querySelector('#product-listing-container')||document.querySelector('.page');
      if(mode==='pagelist'&&!fpPlData()){saleFail(null);return;}   // v178: no list on the page, leave the page as it is
      if(!anchor){saleFail(null);return;}
      // the flyer core evaluates before footer.html's global_bct on /shop/, so
      // STORE_TOKEN is empty at load \u2014 re-resolve BEFORE any GraphQL hydration
      // (v35 skipped this: cold-cache visitors got a 40-card dead grid / blank
      // sorted pages while pages 1-4 hydrated against an empty token)
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      // v97: a search that IS a brand name goes straight to that brand's page
      // (BigCommerce's own brand-search redirect misses ~35 brands)
      if(mode==='search'&&!ssFParams().any&&!(sp&&sp.get('page'))){
        var bp=await fpBrandPathForQuery(q);
        if(bp&&bp!==location.pathname){location.replace(bp);return;}
      }
      await fpEnsureTileData();
      if(myGen!==(window.__fpSaleGen||0))return;   // v172: a newer pick took over
      catInjectInfra();
      catWidenContainer();
      var fParams=ssFParams();
      var seen={};
      function cardsHtml(list){
        return list.filter(function(x){
          if(!PRODUCT_CACHE[x.id]||seen[x.id])return false;
          seen[x.id]=1;return true;
        }).map(function(x){
          return richCard(PRODUCT_CACHE[x.id],{showTag:false,_sectionKey:'salePage',optionsUrl:x.optionsUrl});
        }).join('');
      }
      function ssResultItem(x){
        var id=parseInt(x&&x.uid,10);
        if(!(id>0))return null;
        var opt=null;
        if(String(x.ss_has_options)==='1'&&x.url){try{opt=new URL(x.url,location.href).pathname;}catch(e){}}
        return {id:id,optionsUrl:opt};
      }
      wrap=document.createElement('div');
      wrap.className='fp-rich-grid fp-cat-grid fp-sale-wrap';   // v172: fp-sale-wrap marks it for the in-place re-render
      var sk='';for(var i=0;i<10;i++)sk+='<div class="fp-skel"></div>';
      wrap.innerHTML=sk;
      anchor.parentNode.insertBefore(wrap,anchor);
      var ssPage=0,ssTotalPages=1,exhausted=false,loading=false;
      async function loadSS(){
        if(ssPage>=ssTotalPages){exhausted=true;return;}
        ssPage++;
        var d=await fetch(ssSearchUrl(catPath,fParams,ssPage,40)).then(function(r){return r.ok?r.json():null;});
        if(myGen!==(window.__fpSaleGen||0)){exhausted=true;return;}   // v172: stale run
        var res=(d&&Array.isArray(d.results))?d.results:null;
        if(!res){exhausted=true;if(ssPage===1)saleFail(wrap);return;}
        if(ssPage===1&&mode==='search'){
          // honor SS-configured keyword redirects (e.g. brand terms -> pages)
          var red=d.merchandising&&d.merchandising.redirect;
          if(red){location.replace(red);return;}
        }
        ssTotalPages=(d.pagination&&d.pagination.totalPages)||ssTotalPages;
        if(ssPage===1){
          [].slice.call(wrap.querySelectorAll('.fp-skel')).forEach(function(el){el.parentNode.removeChild(el);});
          try{ssBuildFilterBar(d.facets||[],wrap,sortSpec,catPath,d.pagination&&d.pagination.totalResults);fpFilterFloat();}catch(e){}
          // campaign header content: the interactive flip-book flyer viewer
          // iframe + its chrome styles on the Monthly Flyer landing (the
          // static inline artwork tile was rendered here too \u2014 removed on
          // user request 10 Jul, the flip-book alone is the artwork)
          try{
            var mc=d.merchandising&&d.merchandising.content;
            ((mc&&mc.header)||[]).forEach(function(en){
              var html=(en&&(en.value||en))||'';
              if(typeof html!=='string'||!html)return;
              var sec=document.createElement('div');
              sec.className='fp-merch-header';
              sec.innerHTML=html;
              [].slice.call(sec.querySelectorAll('script')).forEach(function(sx){sx.parentNode.removeChild(sx);});
              var bar=document.getElementById('fp-filter-bar');
              var anchorEl=bar||wrap;
              anchorEl.parentNode.insertBefore(sec,anchorEl);
            });
          }catch(e){}
          if(!res.length){
            var noneMsg=mode==='search'?'No results for "'+q.replace(/</g,'&lt;').replace(/"/g,'&quot;')+'".':'No products match these filters.';
            wrap.insertAdjacentHTML('beforeend','<div class="fp-fb-none">'+noneMsg+fpNoneClear()+'</div>');   // v172
            exhausted=true;return;
          }
        }
        var its=res.map(ssResultItem).filter(Boolean);
        await fpFetchProductsCached(its.map(function(x){return x.id;}));
        if(its.length&&!its.some(function(x){return PRODUCT_CACHE[x.id];})){
          // whole batch failed to hydrate (token race) \u2014 re-resolve, retry once
          STORE_TOKEN=window.BC_STOREFRONT_TOKEN||window.global_bct||STORE_TOKEN||'';
          await fpFetchProductsCached(its.map(function(x){return x.id;}));
          if(!its.some(function(x){return PRODUCT_CACHE[x.id];}))console.warn('[Atlas Tiles] sale: page '+ssPage+' hydration failed');
        }
        var h=cardsHtml(its);
        if(h){
          wrap.insertAdjacentHTML('beforeend',h);fpSinkOos(wrap);
          applyCartStateToButtons();
          console.log('[Atlas Tiles] '+mode+': +page '+ssPage+' \u2014 '+wrap.children.length+' cards');
        }
        if(ssPage>=ssTotalPages)exhausted=true;
      }
      var sentinel=document.createElement('div');
      sentinel.className='fp-sale-sentinel';   // v172
      sentinel.style.cssText='height:1px;width:100%';
      wrap.parentNode.insertBefore(sentinel,wrap.nextSibling);
      async function loadMore(){
        if(myGen!==(window.__fpSaleGen||0)){exhausted=true;return;}   // v172: stale run
        if(loading||exhausted)return;
        loading=true;
        try{await loadSS();}catch(e){exhausted=true;}
        finally{loading=false;}
      }
      function nearBottom(){
        var r=sentinel.getBoundingClientRect();
        return r.top<innerHeight+900;
      }
      async function maybeLoad(){
        if(exhausted||loading||!nearBottom())return;
        await loadMore();
        if(!exhausted&&nearBottom())setTimeout(maybeLoad,150);
      }
      document.addEventListener('scroll',maybeLoad,true);
      window.addEventListener('wheel',maybeLoad,{passive:true});
      window.addEventListener('touchmove',maybeLoad,{passive:true});
      if('IntersectionObserver' in window){
        new IntersectionObserver(function(es){
          es.forEach(function(en){if(en.isIntersecting)maybeLoad();});
        },{rootMargin:'900px 0px'}).observe(sentinel);
      }
      for(var k=0;k<5&&!exhausted;k++){
        await loadMore();
        await new Promise(function(r){setTimeout(r,600);});
      }
    }catch(e){
      console.warn('[Atlas Tiles] sale takeover error:',e&&e.message);
      saleFail(wrap);
    }
  }
  // v172: filter and sort picks re-render this page in place
  window.__fpSoftRender=function(){
    window.__fpSaleGen=(window.__fpSaleGen||0)+1;   // stops the previous run's loaders
    [].slice.call(document.querySelectorAll('.fp-sale-wrap,.fp-sale-sentinel,.fp-merch-header')).forEach(function(el){
      if(el.parentNode)el.parentNode.removeChild(el);
    });
    var b=document.getElementById('fp-filter-bar');
    if(b&&b.parentNode&&FP_FB_LAYOUT!=='sidebar')b.parentNode.removeChild(b);   // sidebar layout: replaced in place by the next build
    window.__fpSaleRun=0;
    initSale();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initSale);else initSale();
})();

// ==================== STRIP AUTO-SCROLL DRIVER (v75) ====================
// V63 renders the home sections as native fp strips ([data-fp-autoscroll]).
// This drives the slow drift: >=768px only (phones swipe), pause on hover /
// touch over the WHOLE SECTION (arrows included \u2014 the v74 bug was grid-only
// pause, so hovering an arrow resumed the drift and stomped its smooth
// scroll), plus a grace period after arrow clicks.
(function(){
  var mq=window.matchMedia('(min-width:768px)');
  function wire(){
    [].slice.call(document.querySelectorAll('.fp-rich-grid[data-fp-autoscroll]')).forEach(function(grid){
      if(grid.getAttribute('data-fp-scrolling'))return;
      grid.setAttribute('data-fp-scrolling','1');
      var sec=grid.closest('.fp-section')||grid.parentElement;
      var paused=false,pauseUntil=0;
      sec.addEventListener('mouseenter',function(){paused=true;});
      sec.addEventListener('mouseleave',function(){paused=false;pauseUntil=Date.now()+400;});
      sec.addEventListener('touchstart',function(){pauseUntil=Date.now()+4000;},{passive:true});
      sec.addEventListener('click',function(e){
        if(e.target.closest('.fp-scroll-arrow'))pauseUntil=Date.now()+1800;
      },true);
      // v84: WebKit truncates fractional scrollLeft writes (0.7 -> 0, forever
      // frozen on Safari), so accumulate the position in JS and hand the
      // browser absolute values; resync when the user or arrows move the strip.
      var pos=null;
      (function tick(){
        if(!paused&&Date.now()>=pauseUntil&&mq.matches&&grid.scrollWidth>grid.clientWidth){
          if(pos===null||Math.abs(grid.scrollLeft-pos)>2)pos=grid.scrollLeft;
          pos+=0.7;
          if(pos>=grid.scrollWidth-grid.clientWidth-1)pos=0;
          grid.scrollLeft=pos;
        }else{pos=null;}
        requestAnimationFrame(tick);
      })();
    });
    if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire();
  [1500,4000,8000,12000,16000].forEach(function(ms){setTimeout(wire,ms);});
})();

// ============ v183: MILWAUKEE ATTACH & SAVE BOX (product pages) ============
(function(){
  var FP_AS_SEL=".attach-save-section[data-shortcode-params]",FP_AS_MAX=50,FP_AS_SORT="BEST_SELLING";
  var cache={},busy={};
  function esc2(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function nums(a){return (a||[]).map(function(x){return parseInt(x,10);}).filter(function(x){return x>0;});}
  async function load(key,cats,brands){
    if(cache[key])return cache[key];
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN)return null;
    var f='categoryEntityIds:['+cats.join(',')+']'+(brands.length?',brandEntityIds:['+brands.join(',')+']':'')+',hideOutOfStock:true';
    var q='query{site{search{searchProducts(filters:{'+f+'},sort:'+FP_AS_SORT+'){products(first:'+FP_AS_MAX+'){edges{node{entityId name path brand{name} defaultImage{url(width:300)} prices{price{value} basePrice{value} salePrice{value} retailPrice{value}} availabilityV2{status} inventory{isInStock}}}}}}}}';
    var r=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:q})});
    var d=await r.json();
    var edges=(((((d||{}).data||{}).site||{}).search||{}).searchProducts||{}).products;
    edges=edges&&edges.edges||[];
    var list=edges.map(function(e){return e.node;}).filter(function(p){
      var st=String((p.availabilityV2||{}).status||'').toLowerCase();
      var pr=p.prices||{};
      var onSale=!!(pr.salePrice&&pr.basePrice&&pr.salePrice.value<pr.basePrice.value)||!!(pr.retailPrice&&pr.price&&pr.retailPrice.value>pr.price.value);   // v184: sale price OR crossed-out price (deal items) are left out
      return p&&p.entityId&&!onSale&&(st==='available'||st==='preorder')&&(!p.inventory||p.inventory.isInStock!==false);
    });
    for(var i=list.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=list[i];list[i]=list[j];list[j]=x;}
    cache[key]=list;
    return list;
  }
  function cardHtml(p){
    var img=p.defaultImage&&p.defaultImage.url||'';
    var price=p.prices&&p.prices.price&&typeof p.prices.price.value==='number'?'$'+p.prices.price.value.toFixed(2):'';
    var b=p.brand&&p.brand.name||'';
    return '<article class="fp-rich fp-theme-card shortcode-card" data-entity-id="'+p.entityId+'">'
      +'<div class="fp-rich-top">'+(b?'<span class="fp-rich-brand" data-fp-brand="'+esc2(b)+'">'+esc2(b)+'</span>':'<span></span>')+'<span></span></div>'
      +'<a class="fp-rich-img-wrap" href="'+esc2(p.path||'#')+'">'+(img?'<img src="'+esc2(img)+'" alt="'+esc2(p.name)+'" loading="lazy">':'')+'</a>'
      +'<a class="fp-rich-name" href="'+esc2(p.path||'#')+'">'+esc2(p.name)+'</a>'
      +'<div class="fp-rich-prices"><span class="fp-rich-price">'+price+'</span></div>'
      +'</article>';
  }
  async function fill(el){
    try{
      if(el.querySelector('.fp-rich'))return;                       // already has tiles
      var prm;try{prm=JSON.parse(el.getAttribute('data-shortcode-params')||'{}');}catch(e){return;}
      var cats=nums(prm.categoryIds),brands=nums(prm.brandIds);
      if(!cats.length)return;
      var key=cats.join(',')+'|'+brands.join(',');
      if(busy[key])return;
      busy[key]=1;
      var list;try{list=await load(key,cats,brands);}finally{busy[key]=0;}
      if(!list||!list.length)return;
      if(el.querySelector('.fp-rich'))return;                       // the theme filled it meanwhile
      var count=parseInt(prm.count,10)||10;
      var here=(document.querySelector('.productView [name="product_id"]')||{}).value;
      var html=list.filter(function(p){return String(p.entityId)!==String(here);}).slice(0,count).map(cardHtml).join('');
      if(!html)return;
      var grid=el.querySelector('.fp-rich-grid');
      if(grid)grid.innerHTML=html;                                  // keep the theme's strip (arrows, auto scroll)
      else el.innerHTML='<div class="fp-section fp-home-strip"><div class="fp-rich-grid" data-fp-autoscroll="1">'+html+'</div></div>';
      if(typeof enrichThemeCards==='function')enrichThemeCards();
      if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
      console.log('[Atlas Tiles] v183 filled an Attach & Save row ('+key+')');
    }catch(e){console.warn('[Atlas Tiles] Attach & Save row skipped:',e&&e.message);}
  }
  function themeDone(el){
    // the theme leaves its loader in the row until its own fetch ends; wait for it, then fill what is empty
    return !el.querySelector('.loader-container');
  }
  function sweep(force){
    [].slice.call(document.querySelectorAll(FP_AS_SEL)).forEach(function(el){
      if(el.querySelector('.fp-rich'))return;
      if(force||themeDone(el))fill(el);
    });
  }
  function boot(){
    if(!document.querySelector(FP_AS_SEL)&&!document.querySelector('.milwaukee-attach-save-template'))return;
    [0,1500,4000,8000,12000,16000].forEach(function(ms,i,a){setTimeout(function(){sweep(i===a.length-1);},ms);});
    try{
      var box=document.querySelector('.milwaukee-attach-save-template')||document.body;
      var mo=new MutationObserver(function(){sweep(false);});
      mo.observe(box,{childList:true,subtree:true});
      setTimeout(function(){try{mo.disconnect();}catch(e){}},30000);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

// ============ LEGACY SHORTCODE CAROUSELS -> STRIPS (transitional) ============
// SHOP DEALS / OUTDOOR / Featured Brand are still painted as slick carousels
// by the INLINE Script Manager copies of the old shortcode renderer (theme
// can't reach them). Convert them to strips via clone-aware extraction and
// hand the grid to the auto-scroll driver. Self-retiring: once the inline
// renderer copies are deleted from Script Manager, nothing matches here.
(function(){
  if(!(location.pathname==='/'||location.pathname==='/index.php'))return;
  function convert(){
    [].slice.call(document.querySelectorAll('.product-carousel.slick-initialized, ul.custom-product-carousel-slider.slick-initialized, ul.productGrid.slick-initialized')).forEach(function(el){
      try{
        if(el.getAttribute('data-fp-stripped'))return;
        if(el.closest('.fp-home-strip'))return;
        var cards=[].slice.call(el.querySelectorAll('.slick-slide:not(.slick-cloned) .fp-rich'));
        if(!cards.length)return;
        el.setAttribute('data-fp-stripped','1');
        var sec=document.createElement('div');
        sec.className='fp-section fp-home-strip';
        sec.innerHTML='<div class="fp-rich-grid" data-fp-autoscroll="1"></div>';
        var grid=sec.querySelector('.fp-rich-grid');
        cards.forEach(function(c){grid.appendChild(c);});
        var host=el.closest('.custom-product-carousel')||el;
        host.parentNode.insertBefore(sec,host);
        host.style.setProperty('display','none','important');
        console.log('[Atlas Tiles] legacy carousel -> strip ('+cards.length+' cards)');
      }catch(e){}
    });
  }
  [2500,5000,9000,14000].forEach(function(ms){setTimeout(convert,ms);});
})();

// ==================== NEW ARRIVALS STRIP FILL (to 100) ====================
// Tops the native NA strip up to 100 newest products via GraphQL. Dedupe by
// entity id (server cards + enriched cards' add-button data-pid) and by SKU
// (covers OOS/options cards that carry neither id attribute post-enrichment).
(function(){
  async function fill(){
    try{
      if(window.__fpNaFill)return;
      var grid=document.querySelector('.fp-rich-grid[data-product-type="new"]');
      if(!grid||!grid.children.length)return;
      window.__fpNaFill=1;
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      if(!STORE_TOKEN){window.__fpNaFill=0;return;}
      await fpEnsureTileData();
      var FIELDS='pageInfo{hasNextPage endCursor}edges{node{name entityId sku brand{name path} prices{price{value}salePrice{value}retailPrice{value}} defaultImage{url(width:400)} images{edges{node{urlOriginal url(width:800) isDefault altText}}} path description inventory{isInStock} availabilityV2{status} productOptions(first:1){edges{node{entityId}}}}}';
      var haveId={},haveSku={};
      [].slice.call(grid.querySelectorAll('[data-entity-id],[data-pid]')).forEach(function(n){
        haveId[n.getAttribute('data-entity-id')||n.getAttribute('data-pid')]=1;
      });
      [].slice.call(grid.querySelectorAll('.fp-rich-sku')).forEach(function(n){
        haveSku[(n.textContent||'').replace(/^SKU#\s*/,'').trim()]=1;
      });
      var count=grid.children.length,cursor=null,guard=0;
      while(count<100&&guard<4){
        guard++;
        var body={query:'query($after:String){site{newestProducts(first:50,after:$after){'+FIELDS+'}}}',variables:{after:cursor}};
        var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify(body)}).then(function(r){return r.ok?r.json():null;});
        var np=d&&d.data&&d.data.site&&d.data.site.newestProducts;
        if(!np||!np.edges.length)break;
        for(var i=0;i<np.edges.length&&count<100;i++){
          var pr=np.edges[i].node;
          var id=parseInt(pr.entityId,10);
          if(!(id>0)||haveId[id]||haveSku[(pr.sku||'').trim()])continue;
          haveId[id]=1;
          PRODUCT_CACHE[id]=pr;
          var hasOpts=pr.productOptions&&pr.productOptions.edges&&pr.productOptions.edges.length>0;
          grid.insertAdjacentHTML('beforeend',richCard(pr,{showTag:false,_sectionKey:'themeCards',optionsUrl:hasOpts?pr.path:null}));
          count++;
        }
        cursor=np.pageInfo.endCursor;
        if(!np.pageInfo.hasNextPage)break;
      }
      applyCartStateToButtons();
      if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
      console.log('[Atlas Tiles] New Arrivals strip filled to '+count+' products');
    }catch(e){console.warn('[Atlas Tiles] NA fill:',e&&e.message);}
  }
  [2500,6000,10000].forEach(function(ms){setTimeout(fill,ms);});
})();

// ==================== HOME PAGE SHEET SECTIONS (v100, v101) ====================
// The home page reads three tabs of the flyers sheet, filled every Friday by
// weekly-refresh.js (Desktop/Claude Skills/featured-carousel):
//   HOME Featured          -> repaints the theme's Featured strip
//   HOME Shop Deals        -> new strip inserted right after Featured
//   HOME You May Also Like -> replaces the SearchSpring recs block
// Each tab = "Product ID" rows, top-to-bottom order. Empty tab = section left
// exactly as the theme/SearchSpring renders it (safe fallback).
(function(){
  if(!(location.pathname==='/'||location.pathname==='/index.php'))return;
  var PER=40;
  function tabIds(rows,limit){
    var ids=[],seen={};
    (rows||[]).forEach(function(r){
      var cell=(r['Product ID']||r['Big Commerce Product ID']||'').toString();
      parseIds(cell).forEach(function(id){if(!seen[id]){seen[id]=1;ids.push(id);}});
    });
    return ids.slice(0,limit||PER);
  }
  async function cards(ids,key){
    if(!ids.length)return '';
    await fpFetchProductsCached(ids);
    if(!ids.some(function(id){return PRODUCT_CACHE[id];})){
      STORE_TOKEN=window.BC_STOREFRONT_TOKEN||window.global_bct||STORE_TOKEN||'';
      await fpFetchProductsCached(ids);
    }
    return ids.map(function(id){
      var p=PRODUCT_CACHE[id];
      if(!p||!isShowable(p))return '';
      var hasOpts=p.productOptions&&p.productOptions.edges&&p.productOptions.edges.length>0;
      return richCard(p,{showTag:false,_sectionKey:key,optionsUrl:hasOpts?p.path:null});
    }).join('');
  }
  function strip(title,url,html,type){
    var head=url?'<a href="'+esc(url)+'" class="heading-link"><h2 class="main-heading">'+title+'</h2></a>':'<h2 class="main-heading">'+title+'</h2>';
    var sec=document.createElement('div');
    sec.className='container-wide alternative-background fp-home-sheet';
    sec.setAttribute('data-fp-home',type);
    sec.innerHTML='<div>'+head+'<div class="custom-product-carousel"><div class="fp-section fp-home-strip"><div class="fp-rich-grid" data-fp-autoscroll="1" data-product-type="'+esc(type)+'">'+html+'</div></div></div></div>';
    return sec;
  }
  async function run(){
    if(window.__fpHomeSheet)return;window.__fpHomeSheet=1;
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    await fpEnsureTileData();
    var tabs=await Promise.all([
      fetchCSV('homeFeatured',GIDS.homeFeatured),
      fetchCSV('homeShopDeals',GIDS.homeShopDeals),
      fetchCSV('homeYmal',GIDS.homeYmal)
    ]);
    var featIds=tabIds(tabs[0],100),dealIds=tabIds(tabs[1]),ymalIds=tabIds(tabs[2]);
    var painted=[];
    // 1) Featured strip: repaint from sheet (fallback = theme's BC-flag cards)
    var featGrid=document.querySelector('.fp-rich-grid[data-product-type="featured"]');
    if(featGrid&&featIds.length){
      var fh=await cards(featIds,'homeFeatured');
      if(fh){featGrid.innerHTML=fh;featGrid.setAttribute('data-fp-sheet','1');painted.push('featured '+featIds.length);}
      var fhead=featGrid.closest('.container-wide');
      var ft=getSetting('home_featured_title','');
      if(fhead&&ft){var h2=fhead.querySelector('h2.main-heading');if(h2)h2.innerHTML=esc(ft);}
    }
    // 2) Shop Deals: repaint the page's existing 'Shop Deals' carousel (Page
    //    Builder region, converted to an fp strip by the legacy-carousel block
    //    a few seconds after load); only if it never shows up, insert a strip
    //    right after Featured.
    if(dealIds.length&&!document.querySelector('[data-fp-home="shopdeals"]')){
      var dh=await cards(dealIds,'homeShopDeals');
      function legacyDealsGrid(){
        var h=[].slice.call(document.querySelectorAll('h2.main-heading')).filter(function(x){return /^shop\s*deals$/i.test((x.textContent||'').replace(/\s+/g,' ').trim())&&!x.closest('[data-fp-home]');})[0];
        if(!h)return null;
        var wrap=h.closest('[data-sub-layout-container]')||h.closest('.container-wide');
        return wrap?wrap.querySelector('.fp-rich-grid[data-fp-autoscroll]'):null;
      }
      var grid=null;
      for(var t=0;t<14&&!grid;t++){grid=legacyDealsGrid();if(!grid)await new Promise(function(r){setTimeout(r,1000);});}
      if(dh&&grid){
        grid.innerHTML=dh;grid.setAttribute('data-fp-sheet','1');
        (grid.closest('[data-sub-layout-container]')||grid.closest('.container-wide')).setAttribute('data-fp-home','shopdeals');
        painted.push('shopdeals '+dealIds.length+' (existing carousel)');
      }else if(dh){
        var featSec=featGrid?featGrid.closest('.container-wide'):null;
        var hero=document.querySelector('#main-content > .hero-section');
        if(featSec||hero){
          var dsec=strip(esc(getSetting('home_shop_deals_title','<span>Shop </span>Deals')).replace(/&lt;(\/?span)&gt;/g,'<$1>'),'/flyers-and-deals/',dh,'shopdeals');
          (featSec||hero).insertAdjacentElement('afterend',dsec);
          painted.push('shopdeals '+dealIds.length+' (inserted)');
        }
      }
    }
    // 3) You May Also Like: replace SearchSpring recs block
    if(ymalIds.length){
      var yh=await cards(ymalIds,'homeYmal');
      var recs=document.querySelector('.home-recommended');
      if(yh&&recs&&!document.querySelector('[data-fp-home="ymal"]')){
        var ysec=strip(esc(getSetting('home_ymal_title','You May Also Like')),'',yh,'ymal');
        recs.insertAdjacentElement('afterend',ysec);
        recs.style.setProperty('display','none','important');
        painted.push('ymal '+ymalIds.length);
      }
    }
    if(painted.length){
      applyCartStateToButtons();
      if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
      console.log('[Atlas Home] sheet sections: '+painted.join(', '));
    }
  }
  function start(){run().catch(function(e){console.warn('[Atlas Home] sheet sections:',e&&e.message);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

// v109: out-of-stock tiles sink to the end of every home-page strip (Featured, Shop Deals,
// You May Also Like, New Arrivals and any other fp strip). Re-run over the first seconds
// because the theme-card enrichment swaps cards in after load.
(function(){
  if(!(location.pathname==='/'||location.pathname==='/index.php'))return;
  function sweep(){[].slice.call(document.querySelectorAll('.fp-home-strip .fp-rich-grid, .fp-rich-grid[data-product-type]')).forEach(fpSinkOos);}
  [2500,5000,8000,12000,18000].forEach(function(ms){setTimeout(sweep,ms);});
})();
// ==================== SEARCHSPRING RECOMMENDATION RESKIN ====================
// SearchSpring recommendation carousels (PDP "Customers Also Viewed", cart
// "You May Also Like", etc.) keep SearchSpring's product picks but get repainted
// as flyer-style strips: fp section header + horizontal fp-rich cards + arrows.
// A carousel is only touched once it has rendered AND product ids are readable
// from it; otherwise it is left exactly as-is.
var _fpTileDataP=null;
function fpEnsureTileData(){
  if(_fpTileDataP)return _fpTileDataP;
  _fpTileDataP=Promise.all([
    fetchCSV('settings',GIDS.settings),
    fetchCSV('brandStyles',GIDS.brandStyles),
    fetchCSV('allCoupons',GIDS.allCoupons),
    loadServerCart()
  ]).then(function(rows){
    (rows[0]||[]).forEach(function(r){
      var k=(r['Setting Name']||r['setting']||r['key']||'').trim();
      var v=(r['Value']||r['value']||'').trim();
      if(k&&SETTINGS[k]===undefined)SETTINGS[k]=v;
    });
    (rows[1]||[]).forEach(function(r){
      var k=(r['Brand ID']||r['brandKey']||r['key']||'').toLowerCase().trim();
      if(!k||BRAND_STYLES[k])return;
      BRAND_STYLES[k]={key:k,name:r['Brand Name']||r['name']||k,
        logoUrl:r['Logo Image URL']||r['logoUrl']||'',
        brandIconUrl:r['Brand Icon URL']||r['imageUrl']||'',
        accentBg:r['Background Color']||r['accentBg']||'#1a1a1a',
        accentText:r['Text Color']||r['accentText']||'#ffffff'};
    });
    (rows[2]||[]).forEach(function(r){
      var idCell=(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').toString();
      var code=(r['Coupon Code']||'').toString().trim();
      if(!code)return;
      idCell.split(',').forEach(function(pid){
        pid=pid.trim();
        if(pid&&!PRODUCT_COUPONS[pid])PRODUCT_COUPONS[pid]=code;
      });
    });
  });
  return _fpTileDataP;
}

// ==================== THEME CARD ENRICHMENT ====================
// V51+ server-renders bare fp cards on home/theme carousels (neutral black
// brand pills). Swap each for the full richCard: sheet-driven brand colors,
// savings ribbons, viewing counts, coupon chips, IN CART labels, quick view.
function fpCardTargets(){
  var out=[];
  // V51+ server cards (bare fp) in theme carousels
  [].slice.call(document.querySelectorAll('.custom-product-carousel-slider .fp-rich[data-entity-id],.productCarousel .fp-rich[data-entity-id],.fp-home-strip .fp-rich[data-entity-id]')).forEach(function(el){
    var id=parseInt(el.getAttribute('data-entity-id'),10);
    if(!(id>0))return;
    var choose=el.querySelector('.fp-rich-choose');
    out.push({el:el,id:id,opt:choose?choose.getAttribute('href'):null});
  });
  // legacy shortcode cards (rendered by the theme module OR the inline Script
  // Manager copies of the old renderer) \u2014 id lives in shortcode-product-<id>
  [].slice.call(document.querySelectorAll('article.card.shortcode-card,article.fp-slide-wrap')).forEach(function(el){
    if(el.querySelector('.fp-rich'))return;              // already converted
    var m=String(el.className).match(/shortcode-product-(\d+)/);
    var id=m?parseInt(m[1],10):0;
    if(!(id>0)){
      var d=el.querySelector('[data-id]');
      id=d?parseInt(d.getAttribute('data-id'),10):0;
    }
    if(!(id>0))return;
    var choose=[].slice.call(el.querySelectorAll('a')).filter(function(a){return /choose options|pre-order|view details/i.test(a.textContent||'');})[0];
    out.push({el:el,id:id,opt:choose?choose.getAttribute('href'):null,legacy:true});
  });
  return out;
}
async function enrichThemeCards(){
  try{
    if(document.querySelector('.flyers-page'))return;
    var targets=fpCardTargets();
    if(!targets.length)return;
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN)return;
    var ids=[],seen={};
    targets.forEach(function(t){if(!seen[t.id]){seen[t.id]=1;ids.push(t.id);}});
    await fpEnsureTileData();
    await fpFetchProductsCached(ids);
    catInjectInfra();
    var done=0;
    targets.forEach(function(t){
      if(!t.el.parentNode)return;
      var pr=PRODUCT_CACHE[t.id];
      if(!pr)return;
      var host=document.createElement('div');
      host.innerHTML=richCard(pr,{showTag:false,_sectionKey:'themeCards',optionsUrl:t.opt});
      var fresh=host.firstElementChild;
      if(!fresh)return;
      if(t.legacy){
        // the old card IS the slick slide \u2014 keep the element (slick owns its
        // classes/inline width) and mount the new card inside it
        var keep=(String(t.el.className).match(/slick-[\w-]+/g)||[]).join(' ');
        t.el.className=('fp-slide-wrap shortcode-product-'+t.id+' '+keep).trim();
        t.el.style.padding='6px 8px';
        t.el.style.boxSizing='border-box';
        while(t.el.firstChild)t.el.removeChild(t.el.firstChild);
        t.el.appendChild(fresh);
      }else{
        t.el.parentNode.replaceChild(fresh,t.el);
      }
      done++;
    });
    if(done){
      applyCartStateToButtons();
      // slick measured the OLD cards \u2014 force affected carousels to re-measure
      if(window.jQuery&&window.jQuery.fn&&window.jQuery.fn.slick){
        window.jQuery('.slick-initialized').each(function(){
          if(this.querySelector('.fp-rich')){
            try{window.jQuery(this).slick('setPosition');}catch(e){}
          }
        });
      }
      console.log('[Atlas Tiles] enriched '+done+' theme/shortcode card(s)');
    }
  }catch(e){console.warn('[Atlas Tiles] theme-card enrichment skipped:',e&&e.message);}
}
function fpEnrichBoot(){
  enrichThemeCards();
  [2000,4000,7000,12000,20000].forEach(function(ms){setTimeout(enrichThemeCards,ms);});
  window.addEventListener('resize',function(){
    if(window.jQuery&&window.jQuery.fn&&window.jQuery.fn.slick){
      try{window.jQuery('.slick-initialized').slick('setPosition');}catch(e){}
    }
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fpEnrichBoot);else fpEnrichBoot();

// ==================== SS RECOMMENDATIONS: DIRECT RENDER ====================
// Deterministic at load. Snap's own carousels are hidden the moment their
// placeholders are collected (before Snap can paint the old design) and only
// un-hidden if we end up with no data for them \u2014 so there is never a flash of
// the old format, and never an empty hole when data is missing.
var SS_SITE_ID='kncv3u';
var _fpRecsSeed=null;
function prettyTag(tag){
  return String(tag).replace(/-snap$/,'').replace(/-/g,' ').replace(/(^|\s)\w/g,function(c){return c.toUpperCase();});
}
async function recProfileTitle(tag){
  try{
    var r=await fetch('https://'+SS_SITE_ID+'.a.searchspring.io/api/personalized-recommendations/profile.json?tag='+encodeURIComponent(tag)+'&siteId='+SS_SITE_ID+'&branch=production');
    if(!r.ok)return null;
    var d=await r.json();
    var tp=d&&d.profile&&d.profile.display&&d.profile.display.templateParameters;
    return (tp&&tp.title)||null;
  }catch(e){return null;}
}
function fpPageBrand(){
  var b=null;
  [].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){
    if(b)return;
    try{var d=JSON.parse(s.textContent);var v=d&&d.brand&&(d.brand.name||d.brand);if(v)b=String(v);}catch(e){}
  });
  return b;
}
// v129: STIHL battery product pages never suggest gas-engine fuel or 2-cycle oil
// (MotoMix, 2-cycle engine oil, HP Ultra). Bar & chain oil still shows (battery saws use it).
var FP_STIHL_BATTERY_SKU=/^STIHL-(MSA|FSA|HSA|BGA|KMA|RMA|SEA|HLA|GTA|TSA|SGA|HTA|KGA|SHA|RGA|ASA|BRA|AP|AK|AS|AL|AR|AB|IMOW|IMI)\d/i;
var FP_BATTERY_WORDS=/\b(battery|cordless|lithium|36v|10\.8v)\b/i;
var FP_GAS_ENGINE_ITEM=/moto ?mix|pre-?mix|\b2[ -]?cycle\b|two[ -]?stroke|\b2[ -]?stroke\b|hp ultra/i;
var FP_CHAIN_OIL=/chain oil|bar oil|bar (and|&) chain/i;
function fpPageProductName(){
  var n='';
  [].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){
    if(n)return;
    try{var d=JSON.parse(s.textContent);if(d&&d['@type']==='Product'&&d.name)n=String(d.name);}catch(e){}
  });
  if(!n){var h=document.querySelector('h1');n=h?h.textContent:'';}
  return n;
}
function fpIsStihlBatteryPage(){
  if(!/stihl/i.test(fpPageBrand()||''))return false;
  var skuEl=document.querySelector('[data-product-sku]');
  var sku=(_fpRecsSeed||(skuEl?skuEl.textContent:'')||'').replace(/^\s*SKU:?\s*/i,'').trim();
  return FP_STIHL_BATTERY_SKU.test(sku)||FP_BATTERY_WORDS.test(fpPageProductName());
}
function fpIsGasEngineItem(p){
  var n=(p&&p.name)||'';
  if(FP_CHAIN_OIL.test(n))return false;
  return FP_GAS_ENGINE_ITEM.test(n);
}
function fpSsViewedIds(){
  try{
    var d=JSON.parse(localStorage.getItem('ssViewedProducts')||'null');
    var v=d&&d.value;
    if(typeof v==='string')v=JSON.parse(v);
    return (Array.isArray(v)?v:[]).map(function(x){return parseInt(x&&x.uid,10);}).filter(function(n){return n>0;});
  }catch(e){return [];}
}
function recHideNow(entry){
  var css='#ss__recommendation--'+entry.tag+'{display:none!important}';
  if(entry.selector)css+=entry.selector+'{display:none!important}';
  var st=document.createElement('style');
  st.textContent=css;
  (document.head||document.documentElement).appendChild(st);
  return st;
}
function recUnhide(entry){
  if(entry.hideNode&&entry.hideNode.parentNode)entry.hideNode.parentNode.removeChild(entry.hideNode);
}
function fpCacheGet(k,ttlMs){
  try{var d=JSON.parse(localStorage.getItem(k)||'null');if(d&&Date.now()-d.t<ttlMs)return d.v;}catch(e){}
  return null;
}
function fpCacheSet(k,v){
  var s=JSON.stringify({t:Date.now(),v:v});
  try{localStorage.setItem(k,s);}catch(e){fpCacheFree(s.length*2);try{localStorage.setItem(k,s);}catch(e2){}}
}
// v128: the product cache used to grow forever and fill browser storage, after
// which every write failed silently (the Continue strip history included).
// Removes fp_prod2_* entries older than 15 min; when 'need' chars are still
// required, keeps removing the oldest until that much has been freed.
function fpCacheFree(need){
  try{
    var rows=[],freed=0;
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i);if(k.indexOf('fp_prod2_')!==0)continue;
      var raw=localStorage.getItem(k)||'',m=/^\{"t":(\d+)/.exec(raw),t=m?+m[1]:0;   // fpCacheSet writes t first
      rows.push({k:k,t:t,n:raw.length+k.length});
    }
    rows.sort(function(a,b){return a.t-b.t;});
    var cut=Date.now()-900000;
    rows.forEach(function(r){
      if(r.t<cut||(need&&freed<need)){localStorage.removeItem(r.k);freed+=r.n;}
    });
  }catch(e){}
}
fpCacheFree(0);
// GraphQL product fetch with a 15-min localStorage layer: repeat page views
// render tiles instantly instead of waiting on the network.
async function fpFetchProductsCached(ids){
  var missing=[];
  ids.forEach(function(id){
    if(PRODUCT_CACHE[id])return;
    var c=fpCacheGet('fp_prod2_'+id,900000);   // v2: entries now carry productOptions (preorder-tile fix)
    if(c)PRODUCT_CACHE[id]=c;else missing.push(id);
  });
  if(missing.length){
    await fetchProducts(missing);
    missing.forEach(function(id){if(PRODUCT_CACHE[id])fpCacheSet('fp_prod2_'+id,PRODUCT_CACHE[id]);});
  }
}
// Skeleton section rendered at 0ms in the carousel's spot \u2014 flyer-format shape
// with shimmer tiles until the real data lands.
function recRenderSkeleton(entry){
  var sec=document.createElement('div');
  sec.className='fp-section';
  var sk='';for(var i=0;i<5;i++)sk+='<div class="fp-skel"></div>';
  sec.innerHTML='<div class="fp-section-head" style="border-top:none"><span class="fp-section-title"></span></div><div class="fp-rich-grid">'+sk+'</div>';
  sec.querySelector('.fp-section-title').textContent=fpCacheGet('fp_rectitle_'+entry.tag,86400000)||prettyTag(entry.tag);
  var selEl=entry.selector?document.querySelector(entry.selector):null;
  if(selEl)selEl.parentNode.insertBefore(sec,selEl);
  else entry.node.parentNode.insertBefore(sec,entry.node.nextSibling);
  entry.secNode=sec;
  catInjectInfra();               // skeleton shimmer needs the fp CSS immediately
}
function recCollectEntries(){
  var entries=[];
  [].slice.call(document.querySelectorAll('script[type="searchspring/personalized-recommendations"]:not([data-fp-done])')).forEach(function(s){
    var tag=s.getAttribute('profile');
    if(!tag)return;
    s.setAttribute('data-fp-done','1');
    var m=(s.textContent||'').match(/seed\s*=\s*["']([^"']+)["']/);
    if(m&&!_fpRecsSeed)_fpRecsSeed=m[1];
    entries.push({tag:tag,limit:15,node:s,selector:null});
  });
  [].slice.call(document.querySelectorAll('script[type="searchspring/recommendations"]:not([data-fp-done])')).forEach(function(s){
    s.setAttribute('data-fp-done','1');
    var t=s.textContent||'';
    var objs=t.match(/\{[^{}]*tag\s*:[\s\S]*?\}\s*\}|\{[^{}]*tag[^{}]*\}/g)||[];
    objs.forEach(function(o){
      var tag=(o.match(/tag\s*:\s*['"]([^'"]+)['"]/)||[])[1];
      if(!tag)return;
      var sel=(o.match(/selector\s*:\s*['"]([^'"]+)['"]/)||[])[1]||null;
      var lim=parseInt((o.match(/limit\s*:\s*(\d+)/)||[])[1],10)||12;
      entries.push({tag:tag,limit:lim,node:s,selector:sel});
    });
  });
  return entries;
}
function recRenderSection(entry,title,ids){
  var sec=entry.secNode;
  if(!sec){
    sec=document.createElement('div');
    sec.className='fp-section';
    sec.innerHTML='<div class="fp-section-head" style="border-top:none"><span class="fp-section-title"></span></div><div class="fp-rich-grid"></div>';
    var selEl=entry.selector?document.querySelector(entry.selector):null;
    if(selEl)selEl.parentNode.insertBefore(sec,selEl);
    else entry.node.parentNode.insertBefore(sec,entry.node.nextSibling);
    entry.secNode=sec;
  }
  var t=title||prettyTag(entry.tag);
  sec.querySelector('.fp-section-title').textContent=t;
  if(title)fpCacheSet('fp_rectitle_'+entry.tag,title);
  sec.querySelector('.fp-rich-grid').innerHTML=ids.map(function(id){
    return richCard(PRODUCT_CACHE[id],{showTag:false,_sectionKey:'recsDirect'});
  }).join('');
  entry._rendered=true;
}
function recRemoveSkeleton(entry){
  if(entry.secNode&&entry.secNode.parentNode)entry.secNode.parentNode.removeChild(entry.secNode);
  entry.secNode=null;
}
async function initRecsDirect(){
  var entries=[];
  try{
    if(document.querySelector('.flyers-page'))return;
    entries=recCollectEntries();
    if(!entries.length)return;
    entries.forEach(function(e){e.hideNode=recHideNow(e);recRenderSkeleton(e);});   // beat Snap to the paint
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN){entries.forEach(recUnhide);return;}
    // fire everything concurrently
    var pSheets=fpEnsureTileData();
    var pTitles=Promise.all(entries.map(function(e){return recProfileTitle(e.tag);}));
    var brand=fpPageBrand();
    var pSearchByEntry=entries.map(function(e){
      if(!/^trending/.test(e.tag)||!brand)return null;
      return fetch('https://'+SS_SITE_ID+'.a.searchspring.io/api/search/search.json?siteId='+SS_SITE_ID+'&resultsFormat=native&resultsPerPage='+e.limit+'&bgfilter.brand='+encodeURIComponent(brand)+'&sort.popularity=desc&q=')
        .then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});
    });
    var cartSkus=await fetch('/api/storefront/carts',{credentials:'same-origin'})
      .then(function(r){return r.ok?r.json():null;})
      .then(function(carts){var sk=[];if(carts&&carts[0]&&carts[0].lineItems)(carts[0].lineItems.physicalItems||[]).forEach(function(it){if(it.sku)sk.push(it.sku);});return sk;})
      .catch(function(){return [];});
    var url='https://'+SS_SITE_ID+'.a.searchspring.io/boost/'+SS_SITE_ID+'/recommend?tags='+entries.map(function(e){return encodeURIComponent(e.tag);}).join(',')+'&limits='+entries.map(function(e){return e.limit;}).join(',');
    if(_fpRecsSeed)url+='&product='+encodeURIComponent(_fpRecsSeed);
    if(cartSkus.length)url+='&cart='+encodeURIComponent(cartSkus.slice(0,20).join(','));
    var recs=await fetch(url).then(function(r){return r.ok?r.json():null;})||[];
    var byTag={};
    recs.forEach(function(b){var t=b&&b.profile&&(b.profile.tag||b.profile);if(t)byTag[t]=b;});
    var done=0;
    // Each section resolves and renders INDEPENDENTLY the moment its data is
    // ready \u2014 a slow source (recently-viewed storage poll) never delays others.
    await Promise.all(entries.map(async function(e,i){
      var cacheKey='fp_recs_'+e.tag+'_'+(_fpRecsSeed||'');
      var block=byTag[e.tag];
      var ids=((block&&block.results)||[]).map(function(x){return parseInt(x.mappings&&x.mappings.core&&x.mappings.core.uid,10);}).filter(function(n){return n>0;});
      if(ids.length)fpCacheSet(cacheKey,ids);
      if(!ids.length)ids=fpCacheGet(cacheKey,900000)||[];
      if(!ids.length&&/recently-viewed/.test(e.tag)){
        var pidEl=document.querySelector('input[name="product_id"]');
        var curPid=pidEl?parseInt(pidEl.value,10):0;
        // Snap clears+rewrites ssViewedProducts during its boot; poll up to 6s.
        for(var t=0;t<12&&!ids.length;t++){
          ids=fpSsViewedIds().filter(function(n){return n!==curPid;});
          if(!ids.length)await new Promise(function(r){setTimeout(r,500);});
        }
        if(!ids.length&&typeof RECENT!=='undefined'&&RECENT.length)ids=RECENT.filter(function(n){return n!==curPid;});
        ids=ids.slice(0,e.limit);
      }
      if(!ids.length&&pSearchByEntry[i]){
        var sr=await pSearchByEntry[i];
        ids=((sr&&sr.results)||[]).map(function(x){return parseInt(x.uid,10);}).filter(function(n){return n>0;});
      }
      if(!ids.length){recRemoveSkeleton(e);recUnhide(e);return;}
      fpCacheSet(cacheKey,ids);
      await pSheets;
      await fpFetchProductsCached(ids);
      ids=ids.filter(function(n){return isShowable(PRODUCT_CACHE[n]);});
      if(fpIsStihlBatteryPage())ids=ids.filter(function(n){return !fpIsGasEngineItem(PRODUCT_CACHE[n]);});
      if(!ids.length){recRemoveSkeleton(e);recUnhide(e);return;}
      catInjectInfra();
      recRenderSection(e,(await pTitles)[i],ids);
      applyCartStateToButtons();
      if(typeof setupScrollArrows==='function')setupScrollArrows();
      done++;
    }));
    if(done)console.log('[Atlas Tiles] direct-rendered '+done+'/'+entries.length+' recommendation section(s)');
  }catch(err){
    entries.forEach(function(e){if(!e._rendered){recRemoveSkeleton(e);recUnhide(e);}});
    console.warn('[Atlas Tiles] recs direct render skipped:',err&&err.message);
  }
}
function fpRecsBoot(){
  initRecsDirect();
  setTimeout(initRecsDirect,4000);    // cart-drawer placeholders mount after load
  setTimeout(initRecsDirect,10000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fpRecsBoot);else fpRecsBoot();


// ==================== CONTINUE WHERE YOU LEFT OFF (v125) ====================
// Home-page strip of the products this shopper last looked at / put in the cart,
// remembered in THIS browser (localStorage 'fp_cw'). Inserted right under the
// Featured strip. Per tile, at most ONE badge, in this priority:
//   Price dropped  - current price lower than the price seen (>= $20, or >= 10%)
//   Back in stock  - was out of stock when viewed, in stock now
//   Only N left    - SearchSpring inventory_level <= continue_strip_low_stock_max
//   Still in cart  - product is in the live BC cart (button becomes green CHECKOUT NOW)
// What adds a product: viewing its product page (any source: email, SMS, search...),
// any add-to-cart (the live cart is merged in on every home visit). What removes
// one: bought (the cart it sat in is gone and a different cart exists, or the
// order-confirmation page was seen), hidden/unavailable/out of stock now, older
// than continue_strip_days, or the shopper's "Clear history" link.
// Settings tab: show_continue_strip (yes/no, default no), continue_strip_title,
// continue_strip_max (20), continue_strip_low_stock_max (3), continue_strip_days (30).
// Preview while the setting is off: add ?fpcw=1 to the home URL.
(function(){
  var KEY='fp_cw';
  function now(){return Date.now();}
  function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'{}');if(!s.items)s.items=[];if(!s.cartIds)s.cartIds=[];return s;}catch(e){return {items:[],cartIds:[]};}}
  // v128: if storage is full, drop the whole product cache (it refills itself) and retry
  function save(s){var j=JSON.stringify(s);try{localStorage.setItem(KEY,j);}catch(e){fpCacheFree(1e9);try{localStorage.setItem(KEY,j);}catch(e2){}}}
  function maxItems(){return 20;}   // always remember 20; continue_strip_max caps what is SHOWN
  // Add / refresh one product. info = {price, inStock, sku, via:'view'|'cart'}
  function track(id,info){
    id=parseInt(id,10);if(!(id>0))return;
    info=info||{};
    var s=load();
    var old=null;
    s.items=s.items.filter(function(x){if(x.id===id){old=x;return false;}return true;});
    var it=old||{id:id};
    it.t=now();
    if(info.sku)it.sku=info.sku;
    if(info.via==='cart'){it.c=now();}
    else{
      it.v=now();
      if(typeof info.price==='number'&&info.price>0)it.p=info.price;   // price seen on the PDP
      if(typeof info.inStock==='boolean')it.s=info.inStock?1:0;        // stock seen on the PDP
    }
    s.items.unshift(it);
    s.items=s.items.slice(0,maxItems());
    save(s);
  }
  window.fpCwTrack=track;
  // v192: report to GA4 + Clarity (guarded, never breaks the page)
  function cwEvent(name,data){
    try{if(typeof window.gtag==='function')window.gtag('event',name,Object.assign({transport_type:'beacon'},data||{}));}catch(e){}
    try{if(typeof window.clarity==='function')window.clarity('event',name);}catch(e){}
  }
  window.fpCwClear=function(){
    cwEvent('continue_strip_clear',{tiles:document.querySelectorAll('[data-fp-home="continue"] [data-cw-id]').length});
    var s=load();s.items=[];s.cleared=now();save(s);
    var sec=document.querySelector('[data-fp-home="continue"]');if(sec)sec.remove();
  };
  // Pure helpers (also exposed for the unit test in continue-strip.test.js)
  var L=window.fpCwLogic={
    // "$86 less than when you looked" / "25% less than when you looked" / '' (no badge)
    dropLine:function(seen,current){
      if(!(seen>0)||!(current>0)||current>=seen)return '';
      var diff=seen-current,pct=Math.round(diff/seen*100);
      if(diff>=20)return '$'+(diff%1?diff.toFixed(2):diff)+' less than when you looked';
      if(pct>=10)return pct+'% less than when you looked';
      return '';
    },
    ago:function(t,ref){
      var d=(ref||now())-t;if(!(d>=0))return '';
      var m=d/60000,h=m/60,dd=h/24;
      if(m<60)return 'just now';
      if(h<24)return Math.floor(h)+(h<2?' hour ago':' hours ago');
      if(dd<2)return 'yesterday';
      if(dd<7)return Math.floor(dd)+' days ago';
      if(dd<14)return 'last week';
      return Math.floor(dd/7)+' weeks ago';
    },
    // Decide the one badge for a remembered item. p = live BC product, qty = SS inventory_level
    // (number or null), inCart = bool. Returns {kind, label, sub} or null.
    badge:function(it,p,qty,inCart,lowMax){
      var pr=p.prices&&p.prices.price?p.prices.price.value:null;
      var sl=p.prices&&p.prices.salePrice?p.prices.salePrice.value:null;
      var cur=(sl&&pr&&sl<pr)?sl:pr;
      var line=L.dropLine(it.p,cur);
      if(line)return {kind:'drop',label:'▼ Price dropped',sub:line};
      if(it.s===0&&isPurchasable(p))return {kind:'back',label:'✓ Back in stock',sub:''};
      if(qty!=null&&qty>0&&qty<=lowMax)return {kind:'low',label:'⚠ Only '+qty+' left',sub:''};
      if(inCart)return {kind:'cart',label:'🛒 Still in your cart',sub:''};
      return null;
    },
    rank:{drop:0,back:1,low:2,cart:3},
    // Cart reconciliation. prev = {cartId, cartIds}, cart = live {id, ids} or null.
    // Returns {purchased:[ids], added:[ids]}.
    reconcile:function(prev,cart){
      var purchased=[],added=[];
      var liveIds=cart?cart.ids:[];
      if(prev.cartId&&cart&&cart.id!==prev.cartId){   // a different cart now exists -> the old one was checked out
        purchased=prev.cartIds.filter(function(id){return liveIds.indexOf(id)===-1;});
      }
      added=liveIds.slice();
      return {purchased:purchased,added:added};
    }
  };

  // ---- Product page: remember the view ----
  function pdpTrack(){
    var inp=document.querySelector('input[name="product_id"]');
    if(!inp||!document.body.classList.contains('product-page'))return;
    var a=window.BCData&&BCData.product_attributes;
    var price=a&&a.price&&a.price.without_tax?a.price.without_tax.value:null;
    var skuEl=document.querySelector('.title-sku span,.productView-info [data-product-sku],.productView .sku');
    track(inp.value,{price:price,inStock:a?!!a.instock:undefined,sku:(a&&a.sku)||(skuEl&&skuEl.textContent.trim())||'',via:'view'});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pdpTrack);else pdpTrack();

  // ---- Order confirmation: everything that was in the cart is bought ----
  if(/order-confirmation/.test(location.pathname)){
    var so=load();
    if(so.cartIds.length){so.items=so.items.filter(function(x){return so.cartIds.indexOf(x.id)===-1;});so.cartIds=[];so.cartId=null;save(so);}
  }

  // ---- Quick-add from any fp tile: remember it as a cart add ----
  if(typeof window.fpAdd==='function'){
    var _cwAdd=window.fpAdd;
    window.fpAdd=async function(id){var r=await _cwAdd.apply(this,arguments);if(CART_QTY[id]>0)track(id,{via:'cart'});return r;};
  }

  // ---- Home page strip ----
  if(!(location.pathname==='/'||location.pathname==='/index.php'))return;
  var CSS='.fp-cw-badge{position:absolute;top:44px;left:8px;z-index:2;font-size:10px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;padding:4px 8px;border-radius:6px;box-shadow:rgba(0,0,0,.18) 0 2px 4px;display:inline-flex;align-items:center;gap:4px;line-height:1.1;color:#fff}'
    +'.fp-cw-drop{background:#db2026}.fp-cw-back{background:#1a8a3c}.fp-cw-low{background:#ff6b00}.fp-cw-cart{background:#0f0f0f}'
    +'.fp-cw-viewed{font-size:10px;color:#999;margin-top:-2px}.fp-cw-sub{font-size:10px;font-weight:600;color:#db2026;margin-top:-3px}'
    +'a.fp-rich-add.fp-cw-checkout{background:#1a8a3c;color:#fff;display:flex;align-items:center;justify-content:center;text-decoration:none}'
    +'.fp-cw-head{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}.fp-cw-clear{font-size:12px;color:#888;text-decoration:underline;cursor:pointer;background:none;border:0;padding:0;font-family:inherit}'
    +'.fp-cw-note{font-size:13px;color:#666;margin:0 0 6px}';
  async function liveCart(){
    try{
      var r=await fetch('/api/storefront/carts',{credentials:'same-origin'});
      if(!r.ok)return null;
      var carts=await r.json();
      if(!carts||!carts.length)return null;
      var li=carts[0].lineItems||{};
      var ids=(li.physicalItems||[]).concat(li.digitalItems||[]).map(function(x){return parseInt(x.productId,10);}).filter(function(x){return x>0;});
      return {id:carts[0].id,ids:ids};
    }catch(e){return null;}
  }
  async function ssQty(skus){
    var out={};
    if(!skus.length)return out;
    try{
      var u='https://'+SS_SITE_ID+'.a.searchspring.io/api/search/search.json?siteId='+SS_SITE_ID+'&resultsFormat=native&resultsPerPage='+Math.max(20,skus.length)+skus.map(function(s){return '&filter.sku='+encodeURIComponent(s);}).join('');
      var d=await fetch(u).then(function(r){return r.ok?r.json():null;});
      ((d&&d.results)||[]).forEach(function(r){var q=parseInt(r.inventory_level,10);if(r.sku&&!isNaN(q))out[r.sku]=q;});
    }catch(e){}
    return out;
  }
  function featuredSection(){
    var g=document.querySelector('.fp-rich-grid[data-product-type="featured"]');
    return g?g.closest('.container-wide'):null;
  }
  async function run(){
    if(window.__fpCw)return;window.__fpCw=1;
    await fpEnsureTileData();
    var preview=/[?&]fpcw=1/.test(location.search);
    if(!getSetting('show_continue_strip',false)&&!preview)return;
    var s=load();
    // 1) cart reconciliation: purchases out, cart adds in
    var cart=await liveCart();
    var rec=L.reconcile({cartId:s.cartId,cartIds:s.cartIds},cart);
    if(rec.purchased.length)s.items=s.items.filter(function(x){return rec.purchased.indexOf(x.id)===-1;});
    s.cartId=cart?cart.id:s.cartId;s.cartIds=cart?cart.ids:s.cartIds;
    save(s);
    rec.added.forEach(function(id){if(!s.items.some(function(x){return x.id===id;}))track(id,{via:'cart'});});
    s=load();
    // 2) expiry
    var days=getSetting('continue_strip_days',30),cut=now()-days*86400000;
    s.items=s.items.filter(function(x){return (x.t||0)>=cut;});save(s);
    if(!s.items.length)return;
    // 3) live product data
    var ids=s.items.map(function(x){return x.id;});
    await fpFetchProductsCached(ids);
    if(!ids.some(function(id){return PRODUCT_CACHE[id];})){
      STORE_TOKEN=window.BC_STOREFRONT_TOKEN||window.global_bct||STORE_TOKEN||'';
      await fpFetchProductsCached(ids);
    }
    var live=s.items.filter(function(x){var p=PRODUCT_CACHE[x.id];return p&&isShowable(p)&&isPurchasable(p);});
    if(!live.length)return;
    var qty=await ssQty(live.map(function(x){return (PRODUCT_CACHE[x.id].sku||x.sku||'').trim();}).filter(Boolean));
    var lowMax=getSetting('continue_strip_low_stock_max',3);
    var inCartIds=cart?cart.ids:[];
    var rows=live.map(function(x){
      var p=PRODUCT_CACHE[x.id];
      var q=qty[(p.sku||'').trim()];
      var b=L.badge(x,p,q==null?null:q,inCartIds.indexOf(x.id)!==-1,lowMax);
      return {it:x,p:p,b:b};
    });
    rows.sort(function(a,b){
      var ra=a.b?L.rank[a.b.kind]:9,rb=b.b?L.rank[b.b.kind]:9;
      return ra!==rb?ra-rb:(b.it.t||0)-(a.it.t||0);
    });
    rows=rows.slice(0,getSetting('continue_strip_max',20));
    // 4) render: standard tile + badge/viewed/sub lines
    var tmp=document.createElement('div');
    var html=rows.map(function(r){
      var p=r.p,hasOpts=p.productOptions&&p.productOptions.edges&&p.productOptions.edges.length>0;
      tmp.innerHTML=richCard(p,{showTag:false,_sectionKey:'homeContinue',optionsUrl:hasOpts?p.path:null});
      var el=tmp.firstElementChild;if(!el)return '';
      el.setAttribute('data-cw-id',p.entityId);   // NOT data-entity-id: that would make enrichThemeCards re-render the tile and wipe the badge
      if(r.b)el.insertAdjacentHTML('afterbegin','<span class="fp-cw-badge fp-cw-'+r.b.kind+'">'+esc(r.b.label)+'</span>');
      var meta=el.querySelector('.fp-rich-meta');
      // v128: "Added to cart" only while it is still in the cart
      var inCartNow=inCartIds.indexOf(r.it.id)!==-1;
      var when=(inCartNow&&r.it.c&&(!r.it.v||r.it.c>r.it.v))?'Added to cart '+L.ago(r.it.c):'Viewed '+L.ago(r.it.v||r.it.t);
      if(meta)meta.insertAdjacentHTML('afterend','<div class="fp-cw-viewed">'+esc(when)+'</div>');
      if(r.b&&r.b.sub){var pr=el.querySelector('.fp-rich-prices');if(pr)pr.insertAdjacentHTML('afterend','<div class="fp-cw-sub">'+esc(r.b.sub)+'</div>');}
      if(r.b&&r.b.kind==='cart'){var btn=el.querySelector('.fp-rich-add');if(btn)btn.outerHTML='<a class="fp-rich-add fp-cw-checkout" href="/checkout">Checkout Now</a>';}
      return el.outerHTML;
    }).join('');
    if(!html)return;
    if(!document.getElementById('fp-cw-css')){var st=document.createElement('style');st.id='fp-cw-css';st.textContent=CSS;document.head.appendChild(st);}
    var title=esc(getSetting('continue_strip_title','<span>Continue </span>where you left off')).replace(/&lt;(\/?span)&gt;/g,'<$1>');
    var sec=document.createElement('div');
    sec.className='container-wide fp-home-sheet';
    sec.setAttribute('data-fp-home','continue');
    sec.innerHTML='<div><div class="fp-cw-head"><h2 class="main-heading">'+title+'</h2><button type="button" class="fp-cw-clear" onclick="fpCwClear()">Clear history</button></div>'
      +'<div class="custom-product-carousel"><div class="fp-section fp-home-strip"><div class="fp-rich-grid" data-product-type="continue">'+html+'</div></div></div></div>';
    var feat=null;
    for(var t=0;t<14&&!feat;t++){feat=featuredSection();if(!feat)await new Promise(function(r){setTimeout(r,1000);});}
    var anchor=feat||document.querySelector('#main-content > .hero-section');
    if(!anchor)return;
    anchor.insertAdjacentElement('afterend',sec);
    applyCartStateToButtons();
    if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
    // v192: tracking. Shown once per page view; one delegated listener for every click inside the strip.
    var kinds={};rows.forEach(function(r){var k=r.b?r.b.kind:'none';kinds[k]=(kinds[k]||0)+1;});
    cwEvent('continue_strip_shown',{tiles:rows.length,badges:Object.keys(kinds).map(function(k){return k+':'+kinds[k];}).join(',')});
    try{if(typeof window.clarity==='function'){window.clarity('set','continue_strip','shown');window.clarity('set','continue_strip_tiles',String(rows.length));}}catch(e){}
    sec.addEventListener('click',function(ev){
      var t=ev.target;if(!t||!t.closest)return;
      var tile=t.closest('[data-cw-id]');if(!tile)return;
      var what='other';
      if(t.closest('.fp-cw-checkout'))what='checkout';
      else if(t.closest('.fp-rich-add'))what='add_to_cart';
      else if(t.closest('.fp-rich-img-wrap'))what='photo';
      else if(t.closest('.fp-rich-name'))what='name';
      var pos=Array.prototype.indexOf.call(tile.parentNode.children,tile)+1;
      var bd=tile.querySelector('.fp-cw-badge'),bk='none';
      if(bd){var m=/fp-cw-(drop|back|low|cart)/.exec(bd.className);if(m)bk=m[1];}
      var row=null;for(var i=0;i<rows.length;i++){if(String(rows[i].p.entityId)===tile.getAttribute('data-cw-id')){row=rows[i];break;}}
      cwEvent('continue_strip_click',{product_id:tile.getAttribute('data-cw-id'),sku:row?String(row.p.sku||''):'',position:pos,badge:bk,clicked:what});
      try{if(typeof window.clarity==='function')window.clarity('set','continue_strip_click',what);}catch(e){}
    },true);
    console.log('[Atlas Home] continue strip: '+rows.length+' products'+(preview?' (preview)':''));
  }
  function start(){run().catch(function(e){console.warn('[Atlas Home] continue strip:',e&&e.message);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

})();



/* ============================================================================
   v90: HOME SECTIONS CONTROLLER \u2014 show/hide, reorder, retitle sections, apply
   per-section SOURCE overrides, define Explore tabs (EXPLORETAB rows) and add
   CATSTRIP product strips on the home page \u2014 all driven by the flyer sheet
   "HomeSections" tab (ORDER | SECTION | ACTIVE | TITLE | SOURCE).
   SOURCE semantics:
     TOPDEALS / CLEARANCE / TENOFF  \u2192 target link URL
     FEATUREDBRAND                  \u2192 brand/category path or SearchSpring URL for the strip
     FEATUREDVIDEO                  \u2192 "productURL | videoURL" (pipe-separated)
     CATSTRIP                       \u2192 category path or SearchSpring URL (new strip per row)
     EXPLORETAB                     \u2192 tab source (TITLE = tab label), replaces client tabs
   Requires theme V72+ (ath-* home). Safe no-op on older themes / unreachable sheet.
   ============================================================================ */
(function(){
  var pth=location.pathname;
  if(pth!=='/'&&pth!=='/index.php')return;
  var SHEET='https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=108791889';
  var SEL={
    HERO:'#ath-hero', TRENDING:'.ath-trendsec', TOPDEALS:'#atlas-top-deals', CLEARANCE:'.ath-clrsec',
    EVENTS:'.ath-evsec', TENOFF:'.ath-slimsec', EXPLORE:'.ath-xp',
    CATEGORIES:'.ath-mega-sec', BRANDS:'.ath-brands', HAMMERS:'.hammer-section',
    FEATUREDBRAND:'.ath-fbrand', INDUSTRIAL:'.ath-indus', WHYATLAS:'.ath-why',
    REVIEWS:'.ath-revs', FEATUREDVIDEO:'#atlas-featured-video', HOWTO:'.ath-howto',
    RECOMMENDED:'#ath-recs', ABOUT:'.ath-about', SOCIAL:'.social-media-section'
  };
  function rootOf(key){
    var el=document.querySelector(SEL[key]);
    if(!el)return null;
    if(key==='HAMMERS')el=el.closest('.container-wide')||el;
    return el;
  }
  function extraNodes(key){
    if(key!=='SOCIAL')return [];
    var out=[]; var e=document.querySelector('[class*="elfsight-app-"]');
    if(e)out.push(e);
    return out;
  }
  function parseCSV(t){
    var rows=[],row=[],cur='',q=false;
    for(var i=0;i<t.length;i++){var c=t[i];
      if(q){ if(c==='"'){ if(t[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=c; }
      else if(c==='"')q=true;
      else if(c===','){row.push(cur);cur='';}
      else if(c==='\n'||c==='\r'){ if(c==='\r'&&t[i+1]==='\n')i++; row.push(cur);cur=''; if(row.length>1||row[0]!=='')rows.push(row); row=[]; }
      else cur+=c;
    }
    if(cur!==''||row.length){row.push(cur);rows.push(row);}
    return rows;
  }
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function safeUrl(u){u=String(u||'').trim();return /^(https?:\/\/|\/|#|mailto:)/i.test(u)?u:'';}
  function money(v){return '$'+Number(v).toFixed(2);}
  function tok(){return window.BC_STOREFRONT_TOKEN||window.global_bct||'';}
  var GQL_FIELDS='entityId name sku path addToCartUrl availabilityV2{status} inventory{isInStock} prices{price{value}basePrice{value}retailPrice{value}} brand{name} defaultImage{url(width:400)} productOptions(first:1){edges{node{entityId}}}';
  function gql(q,vars){
    return fetch(location.origin+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+tok()},body:JSON.stringify({query:q,variables:vars})}).then(function(r){return r.ok?r.json():null;});
  }
  function catTile(p){
    /* prefer the shared theme renderer if the Explore section registered one */
    if(window.__athTile)return window.__athTile(p);
    var pr=p.prices&&p.prices.price?p.prices.price.value:null;
    var base=p.prices&&p.prices.basePrice?p.prices.basePrice.value:null;
    var rp=p.prices&&p.prices.retailPrice?p.prices.retailPrice.value:null;
    var was=null;
    if(base&&pr&&base>pr)was=base; else if(rp&&pr&&rp>pr)was=rp;
    var st=p.availabilityV2&&p.availabilityV2.status;
    var inStock=p.inventory?p.inventory.isInStock!==false:true;
    var stock = st==='Preorder' ? '<div class="fp-rich-stock fp-rich-stock-ord">&#10003; Available to Order</div>'
      : (st==='Unavailable'||!inStock) ? '<div class="fp-rich-stock fp-rich-stock-oos">Out of Stock</div>'
      : '<div class="fp-rich-stock">&#10003; In Stock</div>';
    var img=p.defaultImage?p.defaultImage.url:'';
    var hasOpts=p.productOptions&&p.productOptions.edges&&p.productOptions.edges.length>0;
    var add;
    if(st==='Unavailable'||!inStock){ add='<a href="'+esc(p.path)+'" class="fp-rich-add fp-rich-add-oos">Out of Stock</a>'; }
    else if(st==='Preorder'){ add='<a href="'+esc(p.path)+'" class="fp-rich-add fp-rich-choose">Pre-Order Now</a>'; }
    else if(hasOpts){ add='<a href="'+esc(p.path)+'" class="fp-rich-add fp-rich-choose">Choose Options</a>'; }
    else if(p.addToCartUrl){ add='<a href="'+esc(p.addToCartUrl)+'" class="fp-rich-add">Add to Cart</a>'; }
    else { add='<a href="'+esc(p.path)+'" class="fp-rich-add fp-rich-choose">View Details</a>'; }
    return '<article class="fp-rich fp-theme-card" data-entity-id="'+p.entityId+'">'
      +'<div class="fp-rich-top">'+(p.brand&&p.brand.name?'<span class="fp-rich-brand" data-fp-brand="'+esc(p.brand.name)+'">'+esc(p.brand.name)+'</span>':'<span></span>')+'<span></span></div>'
      +'<a href="'+esc(p.path)+'" class="fp-rich-img-wrap" aria-label="'+esc(p.name)+'">'+(img?'<img src="'+esc(img)+'" alt="'+esc(p.name)+'" loading="lazy">':'')+'</a>'
      +'<a class="fp-rich-name" href="'+esc(p.path)+'">'+esc(p.name)+'</a>'
      +'<div class="fp-rich-meta"><div class="fp-rich-sku">SKU# '+esc(p.sku||'')+'</div>'+stock+'</div>'
      +'<div class="fp-rich-prices">'+(was!=null?'<div class="fp-rich-was">'+money(was)+'</div><div class="fp-rich-sale">'+money(pr)+'</div>':'<div class="fp-rich-reg">'+(pr!=null?money(pr):'')+'</div>')+'</div>'
      +add+'</article>';
  }
  function fromRoute(path){
    /* Category OR Brand path \u2192 products, live BC data */
    return gql('query($p:String!){site{route(path:$p){node{__typename ... on Category{products(first:12){edges{node{'+GQL_FIELDS+'}}}} ... on Brand{products(first:12){edges{node{'+GQL_FIELDS+'}}}}}}}}',{p:path})
      .then(function(d){var n=d&&d.data&&d.data.site&&d.data.site.route&&d.data.site.route.node;
        return (n&&n.products&&n.products.edges||[]).map(function(e){return e.node;});});
  }
  function fromSearchspring(src){
    var params='siteId=kncv3u&resultsFormat=native&resultsPerPage=12';
    var m; var re=/filter:([\w.]+):([^:\/]*)(?::([^:\/]*))?/g;
    while((m=re.exec(src))){
      if(m[3]!==undefined&&m[3]!==''&&m[2]!==m[3]){ params+='&filter.'+m[1]+'.low='+encodeURIComponent(m[2])+'&filter.'+m[1]+'.high='+encodeURIComponent(m[3]); }
      else { params+='&filter.'+m[1]+'='+encodeURIComponent(m[2]); }
    }
    var q=(src.match(/search_query=([^&#]*)/)||[])[1];
    if(q)params+='&q='+q;
    var tg=(src.match(/[?&]tag=([^&#]*)/)||[])[1];
    if(tg)params+='&filter.tags='+tg;
    return fetch('https://kncv3u.a.searchspring.io/api/search/search.json?'+params)
      .then(function(r){return r.ok?r.json():null;})
      .then(function(d){
        var ids=(d&&d.results||[]).map(function(r){return parseInt(r.uid,10);}).filter(Boolean).slice(0,12);
        if(!ids.length)return [];
        /* stock & prices must come from live BigCommerce, never SearchSpring */
        return gql('query($ids:[Int!]){site{products(entityIds:$ids first:12){edges{node{'+GQL_FIELDS+'}}}}}',{ids:ids})
          .then(function(g){
            var nodes=(g&&g.data&&g.data.site&&g.data.site.products&&g.data.site.products.edges||[]).map(function(e){return e.node;});
            var by={}; nodes.forEach(function(n){by[n.entityId]=n;});
            return ids.map(function(i){return by[i];}).filter(Boolean);
          });
      });
  }
  function isSSUrl(src){return /\/shop\/|search_query|filter:|[?&]tag=/.test(src);}
  function makeCatstrip(row,idx){
    var sec=document.createElement('div');
    sec.className='container-wide alternative-background ath-catstrip-dyn';
    sec.setAttribute('data-ath-key','CATSTRIP'+idx);
    sec.hidden=true;
    var href=safeUrl(row.source)||'#';
    sec.innerHTML='<div><a href="'+esc(href)+'" class="heading-link"><h2 class="main-heading">'+esc(row.title||'Shop Products')+'</h2></a>'
      +'<div class="fp-scroll-wrap"><div class="fp-rich-grid" data-fp-autoscroll="1"></div></div></div>';
    var grid=sec.querySelector('.fp-rich-grid');
    (isSSUrl(href)?fromSearchspring(href):fromRoute(href)).then(function(items){
      if(items&&items.length){grid.innerHTML=items.map(catTile).join('');sec.hidden=false;}
    }).catch(function(){});
    return sec;
  }
  /* ---- per-section SOURCE overrides ---- */
  function applySource(it){
    var src=safeUrl(it.source); if(!src&&it.key!=='FEATUREDVIDEO')return;
    if(it.key==='TOPDEALS'){ var a=document.querySelector('#atlas-top-deals .ath-go'); if(a&&src)a.setAttribute('href',src); }
    else if(it.key==='CLEARANCE'){ var c=document.querySelector('.ath-clr'); if(c&&src)c.setAttribute('href',src); }
    else if(it.key==='TENOFF'){ var s=document.querySelector('.ath-slim'); if(s&&src)s.setAttribute('href',src); }
    else if(it.key==='FEATUREDBRAND'){
      if(!src)return;
      var sec=document.querySelector('.ath-fbrand');
      if(sec&&sec.getAttribute('data-source')===src)return; /* already the baked source */
      if(window.__athFbLoad){ window.__athFbLoad(src); return; } /* theme V80+ hook */
      /* older theme: refill the grid directly */
      var grid=document.getElementById('ath-fbgrid'); if(!grid)return;
      (isSSUrl(src)?fromSearchspring(src):fromRoute(src)).then(function(items){
        if(items&&items.length>=3){grid.innerHTML=items.map(catTile).join('');if(sec)sec.setAttribute('data-source',src);}
      }).catch(function(){});
    }
    else if(it.key==='FEATUREDVIDEO'){
      var parts=String(it.source||'').split('|');
      var purl=(parts[0]||'').trim(), vurl=(parts[1]||'').trim();
      if((purl||vurl)&&window.__athVideoSet)window.__athVideoSet(purl,vurl); /* theme V80+ hook */
    }
  }
  /* ---- EXPLORETAB rows replace the client-side Explore tabs ---- */
  function applyExploreTabs(list){
    var tabs=document.getElementById('ath-xtabs'); if(!tabs)return;
    var wrap=tabs.parentNode;
    /* drop previously-generated dynamic tabs/panels */
    tabs.querySelectorAll('button[data-panel^="ath-xp-dyn"]').forEach(function(b){b.remove();});
    wrap.querySelectorAll('.ath-xpanel[id^="ath-xp-dyn"]').forEach(function(p){p.remove();});
    /* drop the baked client tabs (keep SSR Featured / New Arrivals) */
    tabs.querySelectorAll('button[data-src]').forEach(function(b){
      var p=document.getElementById(b.getAttribute('data-panel'));
      if(p)p.remove(); b.remove();
    });
    list.forEach(function(it,i){
      var src=safeUrl(it.source); if(!src)return;
      var id='ath-xp-dyn'+(i+1);
      var b=document.createElement('button');
      b.type='button'; b.setAttribute('data-panel',id); b.setAttribute('data-src',src);
      b.textContent=it.title||('Tab '+(i+1));
      tabs.appendChild(b);
      var p=document.createElement('div');
      p.className='ath-xpanel'; p.id=id; p.hidden=true;
      p.innerHTML='<div class="fp-scroll-wrap"><div class="fp-rich-grid" data-fp-autoscroll="1"></div></div>';
      wrap.appendChild(p);
    });
    /* if the active tab vanished, fall back to Featured */
    if(!tabs.querySelector('button.on')){
      var f=tabs.querySelector('button'); if(f){f.classList.add('on');
        var fp=document.getElementById(f.getAttribute('data-panel')); if(fp)fp.hidden=false;}
    }
  }
  function apply(rows){
    if(!rows||rows.length<2)return;
    var head=rows[0].map(function(h){return h.trim().toUpperCase();});
    function col(r,n){var i=head.indexOf(n);return i<0?'':String(r[i]||'').trim();}
    var items=[];
    rows.slice(1).forEach(function(r){
      var key=col(r,'SECTION').toUpperCase(); if(!key)return;
      items.push({key:key,order:parseFloat(col(r,'ORDER'))||9999,
        active:/^(YES|Y|TRUE|1)$/i.test(col(r,'ACTIVE')),
        title:col(r,'TITLE'),source:col(r,'SOURCE')});
    });
    if(!items.length)return;
    /* re-applying (fresh CSV after cached): remove strips added by the last pass */
    document.querySelectorAll('.ath-catstrip-dyn').forEach(function(n){n.remove();});
    var exploreTabs=items.filter(function(it){return it.key==='EXPLORETAB'&&it.active;})
                         .sort(function(a,b){return a.order-b.order;});
    /* 1) visibility + titles + sources */
    items.forEach(function(it){
      if(it.key==='CATSTRIP'||it.key==='EXPLORETAB')return;
      var el=rootOf(it.key); if(!el)return;
      var nodes=[el].concat(extraNodes(it.key));
      nodes.forEach(function(n){n.style.display=it.active?'':'none';});
      if(!it.active)return;
      if(it.title){
        var h=el.querySelector('.ath-hd')||el.querySelector('h2.main-heading');
        if(h){
          var keepLink=h.querySelector('.ath-go');
          h.textContent=it.title;
          if(keepLink)h.appendChild(keepLink);
        }
      }
      if(it.source)applySource(it);
      else if(it.key==='FEATUREDVIDEO')applySource(it);
    });
    if(exploreTabs.length)applyExploreTabs(exploreTabs);
    /* 2) reorder (HERO stays put \u2014 it lives in the theme hero region) */
    var ci=0;
    var ordered=items.filter(function(it){return it.key!=='HERO'&&it.key!=='EXPLORETAB';})
                     .sort(function(a,b){return a.order-b.order;});
    var parent=null;
    var probe=rootOf('TOPDEALS')||rootOf('EXPLORE')||rootOf('ABOUT');
    if(probe)parent=probe.parentNode;
    if(parent){
      ordered.forEach(function(it){
        var el;
        if(it.key==='CATSTRIP'){ if(!it.active)return; el=makeCatstrip(it,++ci); }
        else { el=rootOf(it.key); if(el&&el.parentNode!==parent)el=null; }
        if(!el)return;
        parent.appendChild(el);
        extraNodes(it.key).forEach(function(n){ if(n.parentNode===parent)parent.appendChild(n); });
      });
    } else {
      /* no known parent (old theme) \u2014 still allow CATSTRIP appends after brands */
      items.forEach(function(it){ if(it.key!=='CATSTRIP'||!it.active)return;
        var b=rootOf('BRANDS'); if(b&&b.parentNode)b.parentNode.insertBefore(makeCatstrip(it,++ci),b.nextSibling); });
    }
  }
  function boot(){
    try{
      var KEY='ath_homesections_v1';
      var cached=null;
      try{cached=sessionStorage.getItem(KEY);}catch(e){}
      if(cached){ try{apply(parseCSV(cached));}catch(e){} }
      (window.fpLoadFeed?window.fpLoadFeed():Promise.resolve(null)).then(function(f){
        if(f&&typeof f['108791889']==='string')return f['108791889'];
        return fetch(SHEET).then(function(r){return r.ok?r.text():'';});
      }).then(function(t){
        if(!t||t.charAt(0)==='<')return;
        var changed=(t!==cached);
        try{sessionStorage.setItem(KEY,t);}catch(e){}
        if(changed)apply(parseCSV(t));
      }).catch(function(){});
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
  else boot();




})();

// ==================== /sale/ PAGE (v156, 11NOV2026) ====================
// Runs only on a page that contains <div id="atlas-sale-page"></div>.
// Sections and product order come from the SALE tabs of the flyers sheet (published in /content/atlas-flyers-feed.json,
// filled by the Friday refresh). Every product is re-checked live in BigCommerce before it is drawn: shown only if in stock,
// available, no options (Add to Cart straight away) and it has a real cross-off (the green pill). Tiles = window.fpRichCard,
// exactly like everywhere else. Products shuffle once a day in groups of 24 (What Everyone's Buying keeps its order).
// The page stays hidden until the first rows are ready, so shoppers never see empty tiles.
(function(){
  var CONFIG={
    sections:[ // [sheet gid, title, shuffle daily]
      ['760549607','Doorbusters',true],
      ['391526627','Everyday Savings',true],
      ['653360992','Half Price & More',true],
      ['1096079495',"What Everyone’s Buying",false],
      ['1594260201','Small Price, Big Savings',true]
    ],
    minTiles:4, firstRow:12, loadMore:24, shuffleGroup:24, prefetch:20, batch:15
  };
  function boot(){
    var root=document.getElementById('atlas-sale-page');if(!root||root.getAttribute('data-done'))return;root.setAttribute('data-done','1');
    run(root).catch(function(e){console.warn('[Atlas Sale] failed',e);root.classList.add('sp-ready');});
  }
  function css(){
    if(document.getElementById('fp-sale-css'))return;
    var base=(window.__fpCatTileCss||'').split('.flyers-page').join('.atlas-sale-root'); // v157: class, not id, so the tile's own styles keep winning (same weight as .flyers-page)
    var own=[
      '#atlas-sale-page{opacity:0!important;transition:opacity .2s!important;background:#fff!important;overflow:visible!important;width:100%!important}',
      '#atlas-sale-page.sp-ready{opacity:1!important}',
      'body:has(#atlas-sale-page) .page-heading,body:has(#atlas-sale-page) .breadcrumbs{display:none!important}',
      '#sp-bar{position:sticky!important;top:var(--sp-top,0px)!important;z-index:50!important;background:#111!important;padding:0 18px!important;box-shadow:0 4px 12px rgba(0,0,0,.25)!important}',
      '#sp-nav{display:flex!important;justify-content:center!important;gap:10px!important;overflow-x:auto!important;padding:12px 4px!important;scrollbar-width:none!important}',
      '#sp-nav::-webkit-scrollbar{display:none!important}',
      '#sp-nav a{flex:0 0 auto!important;display:flex!important;align-items:center!important;background:#fff!important;color:#111!important;text-decoration:none!important;font-family:Roboto,Arial,sans-serif!important;font-weight:900!important;font-size:15px!important;letter-spacing:.8px!important;text-transform:uppercase!important;padding:11px 20px!important;border-radius:999px!important;border:2px solid #fff!important;transition:all .15s!important;white-space:nowrap!important}',
      '#sp-nav a:hover,#sp-nav a.on{background:#e31b23!important;border-color:#e31b23!important;color:#fff!important}',
      '@media(max-width:900px){#sp-nav{justify-content:flex-start!important}#sp-nav a{font-size:13px!important;padding:9px 14px!important}}',
      '#atlas-sale-page .sp-band{padding:22px 0 8px!important;border-top:4px solid #e31b23!important;background:#e9e9e9!important}',
      '#atlas-sale-page #sp-bar+.sp-band{margin-top:28px!important}',
      '#atlas-sale-page .sp-band.sp-dark{background:#2b2b2b!important}',
      '#atlas-sale-page .sp-band>.fp-section{background:transparent!important;box-shadow:none!important;margin:0!important}',
      '#atlas-sale-page .fp-section-title{display:inline-block!important;background:#e31b23!important;color:#fff!important;padding:6px 16px!important;border-radius:0 0 6px 6px!important;box-shadow:3px 3px 0 #111!important;font-family:Roboto,sans-serif!important;font-size:20px!important;font-weight:700!important;letter-spacing:1.2px!important}',
      '#atlas-sale-page .sp-dark .fp-section-title{box-shadow:3px 3px 0 #fff!important}',
      '#atlas-sale-page .fp-section-btn{background:#fff!important;color:#185fa5!important;border:1px solid #185fa5!important;border-radius:14px!important;padding:4px 14px!important;font-size:11px!important;font-weight:700!important;letter-spacing:1px!important;text-transform:uppercase!important;box-shadow:0 2px 6px rgba(0,0,0,.12)!important;cursor:pointer!important}',
      '#atlas-sale-page .fp-section-head{border-top:0!important;margin:0 0 12px!important;padding:0 var(--p,16px) 6px!important}', // v158: no grey divider line (same as deals page heads); v157: heading off the tiles
      '#atlas-sale-page .fp-rich-grid{padding-top:8px!important}',
      '#atlas-sale-page .fp-loadmore{display:block!important;margin:14px auto 6px!important;border-radius:999px!important}'
    ].join('\n');
    var st=document.createElement('style');st.id='fp-sale-css';st.textContent=base+'\n'+own;document.head.appendChild(st);
  }
  function parseCSV(t){
    t=String(t||'');if(!/\n$/.test(t))t+='\n';var rows=[],row=[],re=/("([^"]|"")*"|[^,\r\n]*)(,|\r?\n|$)/g,m;
    while((m=re.exec(t))&&m[0]!==''){row.push(m[1].replace(/^"|"$/g,'').replace(/""/g,'"'));if(m[3]!==','){rows.push(row);row=[];}}
    var h=rows.shift()||[];return rows.filter(function(r){return r.some(function(x){return x.trim();});}).map(function(r){var o={};h.forEach(function(k,i){o[k.trim()]=(r[i]||'').trim();});return o;});
  }
  function token(){return window.BC_STOREFRONT_TOKEN||window.global_bct||'';}
  var CACHE={};
  function fetchProducts(ids){
    var need=ids.filter(function(id){return !(id in CACHE);});var chunks=[];for(var i=0;i<need.length;i+=CONFIG.batch)chunks.push(need.slice(i,i+CONFIG.batch));
    var F='name entityId sku brand{name path} prices{price{value}salePrice{value}retailPrice{value}}defaultImage{url(width:400)} images{edges{node{urlOriginal url(width:800) isDefault altText}}} path description inventory{isInStock} availabilityV2{status} productOptions(first:1){edges{node{entityId}}}';
    function one(c,tries){
      var q='{site{'+c.map(function(id,i){return 'p'+i+':product(entityId:'+id+'){'+F+'}';}).join(' ')+'}}';
      return fetch('/graphql',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token()},body:JSON.stringify({query:q})})
        .then(function(r){return r.json();}).then(function(d){var s=d&&d.data&&d.data.site;if(!s&&tries>0)return one(c,tries-1); // v158: retry an empty answer once
          c.forEach(function(id,i){var p=s&&s['p'+i];if(p)CACHE[id]=p;else if(!CACHE[id])CACHE[id]=null;});}) // v158: never wipe good data with an empty answer
        .catch(function(){if(tries>0)return one(c,tries-1);c.forEach(function(id){if(!CACHE[id])CACHE[id]=null;});});
    }
    return Promise.all(chunks.map(function(c){return one(c,1);}));
  }
  function v(o){return o?o.value:null;}
  function ok(n){
    if(!n||!n.inventory||!n.inventory.isInStock||!n.availabilityV2||n.availabilityV2.status!=='Available')return false;
    if(n.productOptions&&n.productOptions.edges&&n.productOptions.edges.length)return false;
    var p=v(n.prices.price),s=v(n.prices.salePrice),r=v(n.prices.retailPrice);
    return !!((s&&p&&s<p)||(r&&p&&r>p)); // same cross-off rule as the tile's green pill
  }
  function rng(seed){var h=1779033703^seed.length;for(var i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19;}
    return function(){h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296;};}
  function dayShuffle(ids,key){
    var d=new Date(),day=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),r=rng(day+'|'+key),out=[];
    for(var i=0;i<ids.length;i+=CONFIG.shuffleGroup){var g=ids.slice(i,i+CONFIG.shuffleGroup);for(var j=g.length-1;j>0;j--){var k=Math.floor(r()*(j+1)),t=g[j];g[j]=g[k];g[k]=t;}out=out.concat(g);}
    return out;
  }
  // walk the list from pos, checking live, until n good products are collected
  function take(list,pos,n){
    var got=[];
    function step(){
      if(got.length>=n||pos>=list.length)return Promise.resolve({ids:got,pos:pos});
      var slice=list.slice(pos,pos+Math.max(CONFIG.prefetch,n-got.length+6));
      return fetchProducts(slice).then(function(){
        for(var i=0;i<slice.length&&got.length<n;i++){pos++;if(ok(CACHE[slice[i]]))got.push(slice[i]);}
        return step();
      });
    }
    return step();
  }
  function card(id){return ok(CACHE[id])?window.fpRichCard(CACHE[id]):'';} // v158: never draw a tile without good data
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  function stickyTop(root){
    function upd(){var h=document.querySelector('.sticky-header.active');var b=h?Math.max(0,h.getBoundingClientRect().bottom):0;root.style.setProperty('--sp-top',b+'px');}
    upd();window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);
  }
  function widen(root){ // same as the deals page fixContainer(): full page width
    var n=root.parentElement;
    for(var i=0;i<10&&n&&n.tagName!=='BODY';i++,n=n.parentElement){
      if(n.classList.contains('page-content')){n.style.setProperty('padding-left','0','important');n.style.setProperty('padding-right','0','important');}
      if(n.classList.contains('container')){var pad=window.innerWidth>=768?'30px':'0px';n.style.setProperty('max-width','100%','important');n.style.setProperty('margin-left','0','important');n.style.setProperty('margin-right','0','important');n.style.setProperty('padding-left',pad,'important');n.style.setProperty('padding-right',pad,'important');break;}
    }
  }
  async function run(root){
    root.classList.add('atlas-sale-root');css();widen(root);
    var feed=await window.fpLoadFeed();if(!feed)throw new Error('no feed');
    if(window.fpTileDataReady)await window.fpTileDataReady();
    var secs=CONFIG.sections.map(function(s,i){
      var rows=parseCSV(feed[s[0]]||''),manual=[],rest=[];
      rows.forEach(function(r){var id=+(r['Product ID']||0);if(!id)return;(/^y/i.test(r.Manual||'')?manual:rest).push(id);});
      var ids=manual.concat(s[2]?dayShuffle(rest,s[1]):rest).filter(function(id,k,a){return a.indexOf(id)===k;});
      return {i:i,title:s[1],list:ids,pos:0,shown:[]};
    }).filter(function(s){return s.list.length>=CONFIG.minTiles;});
    await Promise.all(secs.map(function(s){return take(s.list,0,CONFIG.firstRow).then(function(r){s.shown=r.ids;s.pos=r.pos;});}));
    secs=secs.filter(function(s){return s.shown.length>=CONFIG.minTiles;});
    var h='<div id="sp-bar"><div id="sp-nav">'+secs.map(function(s){return '<a href="#sp-sec-'+s.i+'" data-t="sp-sec-'+s.i+'">'+esc(s.title)+'</a>';}).join('')+'</div></div>';
    secs.forEach(function(s,k){
      h+='<div class="sp-band'+(k%2?' sp-dark':'')+'"><div class="fp-section" id="sp-sec-'+s.i+'"><div class="fp-section-head"><span class="fp-section-title">'+esc(s.title)+'</span><button class="fp-section-btn" type="button">VIEW ALL</button></div>'+
        '<div class="fp-scroll-wrap"><div class="fp-rich-grid" id="sp-grid-'+s.i+'" data-ex="0">'+s.shown.map(card).join('')+'</div>'+
        '<button class="fp-scroll-arrow fp-scroll-arrow-l" aria-label="Scroll left" hidden>‹</button><button class="fp-scroll-arrow fp-scroll-arrow-r" aria-label="Scroll right" hidden>›</button></div></div></div>';
    });
    root.innerHTML=h;
    secs.forEach(wire);
    stickyTop(root);
    var links=[].slice.call(root.querySelectorAll('#sp-nav a'));
    links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.getElementById(a.getAttribute('data-t')),bar=document.getElementById('sp-bar');
      window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-bar.getBoundingClientRect().bottom-10,behavior:'smooth'});});});
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)links.forEach(function(l){l.classList.toggle('on',l.getAttribute('data-t')===x.target.id);});});},{rootMargin:'-200px 0px -60% 0px'});
      root.querySelectorAll('.fp-section').forEach(function(x){io.observe(x);});}
    root.classList.add('sp-ready');
  }
  function wire(s){
    var g=document.getElementById('sp-grid-'+s.i),w=g.parentNode,sec=g.closest('.fp-section'),hb=sec.querySelector('.fp-section-head .fp-section-btn'),L=w.querySelector('.fp-scroll-arrow-l'),R=w.querySelector('.fp-scroll-arrow-r'),lm=null,busy=false;
    function ref(){var ex=g.getAttribute('data-ex')==='1',ov=g.scrollWidth>g.clientWidth+4;if(ex||!ov){L.hidden=R.hidden=true;return;}L.hidden=g.scrollLeft<=2;R.hidden=g.scrollLeft>=g.scrollWidth-g.clientWidth-2;}
    L.onclick=function(){g.scrollBy({left:-Math.round(g.clientWidth*.8),behavior:'smooth'});};R.onclick=function(){g.scrollBy({left:Math.round(g.clientWidth*.8),behavior:'smooth'});};
    g.addEventListener('scroll',ref,{passive:true});window.addEventListener('resize',ref);
    g.querySelectorAll('img').forEach(function(img){if(!img.complete)img.addEventListener('load',ref,{once:true});});
    // v159: like the deals page strips, keep loading more products while the shopper scrolls the row sideways
    function loadNext(n){if(busy||s.pos>=s.list.length)return Promise.resolve();busy=true;return take(s.list,s.pos,n).then(function(r){s.pos=r.pos;g.insertAdjacentHTML('beforeend',r.ids.map(card).join(''));busy=false;ref();});}
    g.addEventListener('scroll',function(){if(g.getAttribute('data-ex')!=='1'&&g.scrollLeft+g.clientWidth>=g.scrollWidth-g.clientWidth*1.5)loadNext(12);},{passive:true});
    function upd(){var ex=g.getAttribute('data-ex')==='1';if(!ex){if(lm)lm.style.display='none';return;}
      if(!lm){lm=document.createElement('button');lm.type='button';lm.className='fp-loadmore';w.parentNode.insertBefore(lm,w.nextSibling);}
      lm.style.display='';
      if(s.pos<s.list.length){lm.textContent='Load More';lm.classList.remove('fp-loadmore-less');
        lm.onclick=function(){if(busy)return;lm.textContent='Loading…';loadNext(CONFIG.loadMore).then(upd);};}
      else{lm.textContent='Show Less';lm.classList.add('fp-loadmore-less');lm.onclick=function(){hb.click();sec.scrollIntoView({behavior:'smooth'});};}}
    hb.onclick=function(){var ex=g.getAttribute('data-ex')==='1';g.setAttribute('data-ex',ex?'0':'1');hb.textContent=ex?'VIEW ALL':'COLLAPSE';hb.classList.toggle('expanded',!ex);ref();upd();};
    setTimeout(ref,300);setTimeout(ref,1500);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
