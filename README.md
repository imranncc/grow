# Gro · Rural rentals

Open **index.html** directly in a browser with JavaScript enabled. Six fictional homes illustrate how much land fits a monthly rental budget. All prices are Canadian dollars. The scenery is illustrative.

Choose $2,000 and 5 acres, then **Show homes**. Open Alder Fold, reload and return to the one matching home. Lower the budget to $1,500 to see the empty state. **Reset** clears the search.

## How it works

- [homes.js](homes.js) owns the sample inventory. Keep IDs unique and stable. Use positive integers for rent, bedrooms and acreage. Only include trusted, reviewed plain text.
- [browse.js](browse.js) reads the URL fragment, checks filters against the menus and renders matching cards in ascending rent order. The link suffix `#rent=2000&land=5&home=alder` reproduces the detail view.
- No build, accounts, remote images, storage or booking service. Browser history may retain filter choices. See [design decisions](Design.md).

## Verify

With Python 3, the Playwright Python package and Google Chrome installed, run `python3 -B check.py`. The script opens a temporary headless profile and checks wide and narrow layouts, navigation, boundaries and unexpected network requests. If the page is blank, check that both scripts sit beside the HTML file and local scripts are allowed. Restore the complete folder together if a file is missing.

## Compare across searches

Below the results, choose Reed Cottage first and Alder Fold second. Alder costs $550 more each month and adds three acres. Reverse the choices to check the direction. [compare.js](compare.js) compares the full inventory even when filters hide a home. Reloading clears the pair.
