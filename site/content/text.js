/** A text in both languages. */
export const x = (es, en) => ({ es, en });

/** Turns every «español|English» of an example into one of the two. */
export const localize = (template, lang) => template.replace(/«([^|»]*)\|([^»]*)»/g, (_, es, en) => (lang === 'es' ? es : en));
