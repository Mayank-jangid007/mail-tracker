# Mail Tracker

Mayank's own mail-open tracking pixel server on Vercel (free tier).
Replaces webhook.site, which hit its daily free limit.

## How to embed the pixel in a mail

Generate a fresh UUID for every mail (never reuse one), then add this
invisible image at the end of the HTML body:

```html
<img src="https://<BASE_URL>/api/p?id=<UUID>" width="1" height="1" style="display:none">
```

Keep a note of which UUID went to which recipient/company so an open
can be matched back to the mail.

## How to check opens

Opens are logged by the pixel function. Read them from Vercel runtime
logs, searching for `MAIL_OPEN`:

```bash
/opt/hatch/bin/vercel call-tool --name get_runtime_logs \
  --arguments-json '{"projectId":"mail-tracker","query":"MAIL_OPEN","environment":"production"}'
```

Each log line looks like `MAIL_OPEN id=<uuid> ua=<user-agent>` with the
log timestamp being the open time.

## Gmail proxy caveat

Gmail loads images through its own proxy, so the open **time** is
reliable but the device, IP and location in the user-agent are Gmail's,
not the recipient's. Also, Gmail may pre-fetch the image, so treat the
first open as approximate.
