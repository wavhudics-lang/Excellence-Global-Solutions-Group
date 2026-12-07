"""Bundle the 8-page site into ONE self-contained HTML file for sharing (e.g. on WhatsApp).

Run:  python build-single-file.py
Output: Excellence-Global-Solutions-Group.html

CSS, JavaScript, the logo and all local photos in images/ are embedded. Each page becomes a section that is
shown when its menu link is clicked (#about, #services/matrix, ...).
Photos are still loaded from Unsplash, so they need an internet connection.
"""
import base64, os, re

ROOT = os.path.dirname(os.path.abspath(__file__))
PAGES = ['index', 'about', 'services', 'mining', 'work-with-us', 'gallery', 'careers', 'contact']
OUT = os.path.join(ROOT, 'Excellence-Global-Solutions-Group.html')


def read(name):
    with open(os.path.join(ROOT, name), encoding='utf-8') as f:
        return f.read()


css = read('css/style.css')
js = read('js/main.js')
# scrollspy expects real in-page anchors; links are routes in the single file
js = re.sub(r'/\* ---------- scrollspy ---------- \*/.*?(?=/\* ---------- back to top)', '', js, flags=re.S)
with open(os.path.join(ROOT, 'images/logo.jpg'), 'rb') as f:
    logo = 'data:image/jpeg;base64,' + base64.b64encode(f.read()).decode()

pages, titles = {}, {}
for p in PAGES:
    html = read(p + '.html')
    pages[p] = html[html.index('<main id="main">') + len('<main id="main">'):html.index('</main>')]
    titles[p] = re.search(r'<title>(.*?)</title>', html).group(1)

base = read('index.html')
head = base[:base.index('<main id="main">')]
foot = base[base.index('</main>') + len('</main>'):]

head = head.replace('<link rel="stylesheet" href="css/style.css">', '<style>\n' + css + '\n.page{display:none}.page.on{display:block}\n</style>')
head = head.replace('<body data-page="index">', '<body data-page="index">')
foot = foot.replace('<script src="js/main.js" defer></script>', '')

main = '<main id="main">\n' + '\n'.join(
    f'<div class="page{" on" if p == "index" else ""}" id="page-{p}" data-title="{titles[p]}">\n{pages[p]}\n</div>' for p in PAGES
) + '\n</main>'

router = '''<script>
(function(){
"use strict";
var pages=%s;
function show(){
  var h=decodeURIComponent(location.hash.slice(1)),parts=h.split('/'),p=parts[0]||'index',a=parts[1];
  if(pages.indexOf(p)<0)return;
  pages.forEach(function(x){document.getElementById('page-'+x).classList.toggle('on',x===p)});
  var pg=document.getElementById('page-'+p);
  document.title=pg.getAttribute('data-title');
  document.body.setAttribute('data-page',p);
  document.querySelectorAll('nav .current').forEach(function(e){e.classList.remove('current');e.removeAttribute('aria-current')});
  document.querySelectorAll('nav a[data-page="'+p+'"]').forEach(function(e){e.classList.add('current');e.setAttribute('aria-current','page')});
  document.querySelectorAll('nav .dd a[href^="#'+p+'"]').forEach(function(e){var b=e.closest('li').querySelector('button');if(b)b.classList.add('current')});
  var nv=document.getElementById('nav'),bg=document.querySelector('.burger');
  if(nv){nv.classList.remove('open');document.body.style.overflow='';if(bg)bg.setAttribute('aria-expanded','false')}
  // run after the browser's own jump to a same-named element
  setTimeout(function(){var t=a&&document.getElementById(a);
    if(t)t.scrollIntoView({behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});},0);
}
window.addEventListener('hashchange',show);
show();
})();
</script>''' % ('[' + ','.join("'%s'" % p for p in PAGES) + ']')

out = head + main + foot.replace('</body>', '<script>\n' + js + '\n</script>\n' + router + '\n</body>')

# page links -> in-file routes
def route(m):
    page, anchor = m.group(1), m.group(2)
    return 'href="#%s%s"' % (page, '/' + anchor if anchor else '')
out = re.sub(r'href="(%s)\.html(?:#([\w-]+))?"' % '|'.join(map(re.escape, PAGES)), route, out)
out = out.replace('src="images/logo.jpg"', 'src="%s"' % logo).replace('href="images/logo.jpg"', 'href="%s"' % logo)
# embed every local photo used by the pages (director, fabrication, ...)
def embed(m):
    with open(os.path.join(ROOT, 'images', m.group(1)), 'rb') as f:
        return 'src="data:image/jpeg;base64,%s"' % base64.b64encode(f.read()).decode()
out = re.sub(r'src="images/([\w-]+\.jpe?g)"', embed, out)
out = re.sub(r'<meta property="og:image"[^>]*>\n?', '', out)

ids = re.findall(r'\sid="([^"]+)"', out)
dupes = sorted({i for i in ids if ids.count(i) > 1})
with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    f.write(out)
print('wrote', OUT, round(len(out.encode()) / 1024), 'KB', '| duplicate ids:', dupes or 'none')
