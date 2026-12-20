# Deploying deepinsights.studio

The host is shared cPanel/Apache. There is no CI: a deploy is "build locally,
upload `dist/` into `public_html/`".

## 1. Build

```bash
npm ci
npm run build
```

`dist/` is the complete site — 25 pages, the generated endpoints, and
everything from `public/` copied verbatim (including `.htaccess`).

Check the build before uploading:

```bash
npm run preview
```

## 2. Back up what is live

In cPanel → File Manager, select `public_html`, **Compress** to a zip and
download it. Do this every time. It is the only rollback there is.

## 3. Upload

Upload `dist/` as a zip into `public_html/` and extract it there, then delete
the zip. Two things the File Manager gets wrong and you have to fix:

1. **`.htaccess` is hidden by default.** Turn on *Settings → Show Hidden Files*
   before you check whether it arrived. Without it every clean URL 404s.
2. **Permissions.** Files extracted from an upload sometimes land as `600`,
   which Apache serves as `403`. Set files to `644` and directories to `755`
   (File Manager → select all → Permissions, "apply to files/directories").

## 4. Verify

```bash
for u in / /about /services /case-studies /case-studies/medlinko /insights \
         /tr /tr/hakkimizda /tr/vaka-calismalari/medlinko \
         /robots.txt /sitemap.xml /llms.txt /rss.xml; do
  printf '%s %s\n' "$(curl -s -o /dev/null -w '%{http_code}' "https://deepinsights.studio$u")" "$u"
done
```

All `200`. Then check the redirects still behave:

```bash
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://deepinsights.studio/about.html   # 301 → /about
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://deepinsights.studio/about/       # 301 → /about
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://www.deepinsights.studio/         # 301 → apex
curl -s -o /dev/null -w '%{http_code}\n' https://deepinsights.studio/vaelis-clinic-gelir-analizi  # 410
```

Last, paste the homepage into a link preview (WhatsApp, LinkedIn) and confirm
the Open Graph card renders. WhatsApp crops link cards to a **square**, so the
image is composed to read inside its central 630×630.

## What `.htaccess` is doing

It was tested against a real Apache 2.4 before shipping, and three of its rules
exist only because that test failed first:

- `DirectorySlash Off` — `/insights` is both a page and a directory, and
  mod_dir's redirect to `/insights/` looped.
- the `/index.html` rule sits **above** the generic `.html` rule, or
  `/index.html` redirects to `/index`, which does not exist.
- there is no `<Directory>` block — that directive is server-config only and
  returns a 500 from `.htaccess`.

It also sends HSTS unconditionally. The usual `env=HTTPS` guard is wrong on
this host: the variable is never set, so the header was silently never sent.

## Note on FTP

FTP is not reachable from a Claude Code cloud session — outbound traffic goes
through an HTTPS proxy on port 443, and ports 21, 2077, 2078 and 2083 are all
refused. Uploads are manual, through cPanel File Manager. Repeated failed
connection attempts can also trip cPHulk or CSF and lock the account out, so
they are not worth retrying.

If an FTP password has ever been pasted into a chat, rotate it.
