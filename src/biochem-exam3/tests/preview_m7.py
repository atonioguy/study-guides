# Local preview of the M7 visualizer inside the real study guide, without touching the live files.
# Copies the repo to a temp folder, adds the M7 tab there only (build.py + template.html), builds,
# serves it, and screenshots/checks the M7 tab at desktop and phone sizes in light and dark.
# Run: python3 src/biochem-exam3/tests/preview_m7.py [outdir]
import http.server, os, shutil, socketserver, sys, tempfile, threading
from playwright.sync_api import sync_playwright

here = os.path.dirname(os.path.abspath(__file__))
repo = os.path.normpath(os.path.join(here, "..", "..", ".."))
out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(tempfile.gettempdir(), "m7preview"))
os.makedirs(out, exist_ok=True)
tmp = tempfile.mkdtemp(prefix="m7site_")
site = os.path.join(tmp, "site")
shutil.copytree(repo, site, ignore=shutil.ignore_patterns(".git"))
src = os.path.join(site, "src", "biochem-exam3")


def patch(path, old, new):
    s = open(path, encoding="utf-8").read()
    assert old in s, "patch target missing in %s: %r" % (path, old[:60])
    open(path, "w", encoding="utf-8").write(s.replace(old, new, 1))


# build.py: inline lab7.html as LAB7_SRC, the same way LAB_SRC is added
patch(os.path.join(src, "build.py"), 'data += "\\nconst LAB_SRC="',
      'lab7 = rd("lab7.html")\ndata += "\\nconst LAB7_SRC=" + json.dumps(lab7).replace("</", "<\\\\/") + ";\\n"\ndata += "\\nconst LAB_SRC="')
tpl = os.path.join(src, "template.html")
patch(tpl, '<button data-t="lab" data-l="M6 visualizer">M6 visualizer</button>',
      '<button data-t="lab" data-l="M6 visualizer">M6 visualizer</button><button data-t="lab7" data-l="M7 visualizer">M7 visualizer</button>')
patch(tpl, '<div id="labhost" hidden><iframe id="labf" title="M6 visualizer: interactive amino acid metabolism"></iframe></div>',
      '<div id="labhost" hidden><iframe id="labf" title="M6 visualizer: interactive amino acid metabolism"></iframe></div>'
      '<div id="lab7host" hidden><iframe id="lab7f" title="M7 visualizer: interactive nucleotide metabolism"></iframe></div>')
patch(tpl, "#labhost{max-width:1320px;margin:0 auto;padding:6px 0 24px}#labf{display:block;width:100%;height:900px;border:0;background:transparent}body[data-tab=lab] main{display:none}body[data-tab=lab] #aa-chart-toggle{display:none}",
      "#labhost{max-width:1320px;margin:0 auto;padding:6px 0 24px}#labf{display:block;width:100%;height:900px;border:0;background:transparent}body[data-tab=lab] main{display:none}body[data-tab=lab] #aa-chart-toggle{display:none}"
      "#lab7host{max-width:1320px;margin:0 auto;padding:6px 0 24px}#lab7f{display:block;width:100%;height:900px;border:0;background:transparent}body[data-tab=lab7] main{display:none}body[data-tab=lab7] #aa-chart-toggle{display:none}")
s = open(tpl, encoding="utf-8").read()
a = s.index("tabs.lab={"); b = s.index("tabs.sheet={")
lab7 = s[a:b].replace("tabs.lab=", "tabs.lab7=").replace('"labhost"', '"lab7host"').replace('"labf"', '"lab7f"').replace("LAB_SRC", "LAB7_SRC")
open(tpl, "w", encoding="utf-8").write(s[:b] + lab7 + s[b:])
os.system("cd %s && python3 build.py >/dev/null" % src)


class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


os.chdir(site)
srv = socketserver.TCPServer(("127.0.0.1", 0), Q); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = "http://127.0.0.1:%d/biochem-exam3.html#lab7" % port
fails = []


def check(ok, msg):
    print(("ok   " if ok else "FAIL ") + msg)
    if not ok: fails.append(msg)


with sync_playwright() as p:
    br = p.chromium.launch()
    for (w, h) in [(1280, 800), (1440, 900), (1920, 1080), (390, 844)]:
        for theme in ("light", "dark"):
            ctx = br.new_context(viewport={"width": w, "height": h})
            pg = ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(URL); pg.wait_for_selector("#lab7f"); pg.wait_for_timeout(1800)
            if pg.evaluate("document.documentElement.dataset.theme||'light'") != theme:
                pg.click("#thm"); pg.wait_for_timeout(400)
            fr = pg.frame_locator("#lab7f")
            fr.locator("#sv").wait_for()
            check(pg.evaluate("document.getElementById('lab7f').contentDocument.documentElement.dataset.theme") == theme, "%dx%d %s: theme synced" % (w, h, theme))
            heights = set()
            n = pg.evaluate("document.getElementById('lab7f').contentWindow.__lab7.STEPS.length")
            for i in range(n):
                pg.evaluate("document.getElementById('lab7f').contentWindow.__lab7.go(%d)" % i); pg.wait_for_timeout(700)
                fr.locator("#show").click(); pg.wait_for_timeout(1300)
                heights.add(pg.evaluate("document.getElementById('lab7f').offsetHeight"))
                if theme == "light" or i in (0, 4, 8, 14):
                    pg.screenshot(path=os.path.join(out, "%dx%d_%s_%02d.png" % (w, h, theme, i)))
            desk = w >= 700
            if desk:
                check(len(heights) == 1, "%dx%d %s: iframe height constant across steps %s" % (w, h, theme, sorted(heights)))
                sh = pg.evaluate("document.documentElement.scrollHeight"); ih = pg.evaluate("innerHeight")
                check(sh <= ih + 1, "%dx%d %s: no page scroll on desktop (%d vs %d)" % (w, h, theme, sh, ih))
            check(pg.evaluate("document.documentElement.scrollWidth<=innerWidth"), "%dx%d %s: no horizontal scroll" % (w, h, theme))
            check(not errs, "%dx%d %s: no page errors %s" % (w, h, theme, errs[:2]))
            ctx.close()
    br.close()
srv.shutdown()
shutil.rmtree(tmp, ignore_errors=True)
print("screenshots in", out)
print("%d failure(s)" % len(fails))
