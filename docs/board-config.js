/* Address of the AI board server (Netlify function netlify/functions/board.mjs).
   On Netlify the page uses the same site, so this can stay empty.
   On GitHub Pages put the full URL of the deployed function, for example:
   window.FINANCE_BOARD_ENDPOINT = 'https://YOUR-SITE.netlify.app/.netlify/functions/board'; */
window.FINANCE_BOARD_ENDPOINT = window.FINANCE_BOARD_ENDPOINT || '';
