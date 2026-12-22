# Draws LEVELS.md as a page: python3 tools/road.py  ->  reports/road.html
# (the page itself, its landscape and the two lines for Barnes and Moon, is tools/road-template.html)
import json, os, re
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
levels, families, points, act, part = [], [], {}, '', ''
plain = lambda s: s.replace('**', '').strip()
for line in open(os.path.join(root, 'LEVELS.md')):
    if line.startswith('## '): part = line[3:].strip(); continue
    if not line.startswith('|'): continue
    c = [x.strip() for x in line.strip().strip('|').split('|')]
    if part.startswith('The families') and len(c) == 6 and plain(c[1]).isdigit():
        families.append(dict(name=plain(c[0]), met=int(plain(c[1])), strike=int(plain(c[2])), hunt=int(plain(c[4])), how=c[5]))
    elif part.startswith('The through-line') and len(c) == 5 and c[0].isdigit():
        points[int(c[0])] = dict(moon=c[1], barnes=c[2], player=c[3], seen=c[4])
    elif not part and len(c) == 5:
        if c[0].isdigit(): levels.append(dict(n=int(c[0]), name=re.sub(r' \(one level\)', '', plain(c[1])), planet=c[2], what=c[3], play=c[4], act=act))
        elif c[0] == '' and '**' in c[1]: act = plain(c[1])
assert len(levels) == 19 and len(families) == 12 and len(points) == 19, (len(levels), len(families), len(points))
for l in levels: l.update(points[l['n']])
families.sort(key=lambda f: (f['strike'], f['met']))
html = open(os.path.join(root, 'tools', 'road-template.html')).read()
data = json.dumps(dict(levels=levels, families=families), ensure_ascii=False).replace('</', '<\\/')
html = re.sub(r'/\*DATA\*/.*?/\*END\*/', lambda m: data, html, flags=re.S)
open(os.path.join(root, 'reports', 'road.html'), 'w').write(html)
print('wrote reports/road.html')
