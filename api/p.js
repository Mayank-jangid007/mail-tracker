// Mail tracking pixel: GET /api/p?id=<uuid>
// Returns a 1x1 transparent GIF and logs the open so it can be
// read later from Vercel runtime logs.
const GIF = Buffer.from(
  "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  "base64"
);

export default function handler(req, res) {
  const id = (req.query && req.query.id) || "unknown";
  const ua = req.headers["user-agent"] || "";
  console.log(`MAIL_OPEN id=${id} ua=${ua}`);
  res.setHeader("Content-Type", "image/gif");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  res.status(200).send(GIF);
}
