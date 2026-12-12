// Limits for a guide's meta title & meta description (edited in /admin/blog/<id>/edit).
// The hard limits match the database check constraints (migration 020). The ideal lengths are
// roughly what Google shows before cutting the text off.
export const META_TITLE_MAX = 120;
export const META_DESCRIPTION_MAX = 320;
export const META_TITLE_IDEAL = 60;
export const META_DESCRIPTION_IDEAL = 155;
