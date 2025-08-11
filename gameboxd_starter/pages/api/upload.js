import formidable from 'formidable';
import fs from 'fs';
import { supabaseServer } from '../../lib/dbServer';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const form = new formidable.IncomingForm();
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: 'parse error' });
    const file = files.file;
    const buffer = await fs.promises.readFile(file.filepath || file.path);
    const key = `covers/${Date.now()}-${file.originalFilename || file.name}`;
    const { data, error } = await supabaseServer.storage.from('public').upload(key, buffer, { contentType: file.mimetype });
    if (error) return res.status(500).json({ error });
    const publicUrl = supabaseServer.storage.from('public').getPublicUrl(key).data.publicUrl;
    res.json({ url: publicUrl });
  });
}
