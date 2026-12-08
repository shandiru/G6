// Updates the browser document title dynamically for each boutique route.
import { useEffect } from 'react';

export default function PageTitle({ title }) {
  useEffect(() => {
    document.title = title
      ? `${title} — G6 Creations`
      : "G6 Creations — Women's Fashion & Stitching Boutique";
  }, [title]);

  return null;
}
