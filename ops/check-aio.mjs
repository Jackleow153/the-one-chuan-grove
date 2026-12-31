/**
 * Pull-request check for citable project pages.
 * No install step and no Netlify build: it only reads the HTML in the repo.
 *
 * Fails when a project page is missing valid JSON-LD (RealEstateListing,
 * FAQPage, RealEstateAgent, author, reviewedBy, R074023I, L3008022J)
 * or the Key Facts table. Utility pages must still name Jack and PropNex.
 */
import { check } from './aio.mjs';

const errors = check();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('AIO check passed.');
