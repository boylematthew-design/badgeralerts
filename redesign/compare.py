"""Compare two baseline.py snapshots.  Usage: python redesign/compare.py redesign/baseline.json <after.json>"""
import json, sys
a, b = (json.load(open(p, encoding='utf-8')) for p in sys.argv[1:3])
diffs, lost, heads = [], {}, []
for path, x in a.items():
    y = b[path]
    for k in ('status', 'title', 'description', 'canonical', 'robots', 'h1', 'jsonld'):
        if x[k] != y[k]: diffs.append((path, k, str(x[k])[:140], str(y[k])[:140]))
    gone = set(x['internal_links']) - set(y['internal_links'])
    if gone: lost[path] = sorted(gone)
    missing_ids = set(i for i in x['ids'] if not i.startswith(('_', ':'))) - set(y['ids'])
    if missing_ids: diffs.append((path, 'missing ids', sorted(missing_ids)[:8], ''))
    after = [tuple(h) for h in y['headings']]
    miss = [h for h in x['headings'] if tuple(h) not in after]
    if miss: heads.append((path, len(miss), miss[:4]))
print('pages', len(a)); print('DIFFERENCES'); [print(' ', d) for d in diffs]
print('LOST INTERNAL LINKS'); [print(' ', p, l) for p, l in lost.items()]
print('MISSING HEADINGS'); [print(' ', h) for h in heads]
