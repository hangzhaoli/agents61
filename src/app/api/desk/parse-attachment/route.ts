import { parseDeskFile } from '@/lib/parse-desk-file';
import { ATTACH_MAX_BYTES, ATTACH_MAX_FILES, assertAttachable } from '@/lib/desk-attachment';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: 'Invalid form upload.' }, { status: 400 });
  }

  const files = form.getAll('files').filter((f): f is File => f instanceof File && f.size > 0);
  if (!files.length) {
    return Response.json({ error: 'Attach at least one Excel, PDF, or PPTX file.' }, { status: 400 });
  }
  if (files.length > ATTACH_MAX_FILES) {
    return Response.json({ error: `Max ${ATTACH_MAX_FILES} files per ask.` }, { status: 400 });
  }

  const parsed = [];
  for (const file of files) {
    const bad = assertAttachable(file);
    if (bad) {
      return Response.json({ error: `${file.name}: ${bad}` }, { status: 400 });
    }
    if (file.size > ATTACH_MAX_BYTES) {
      return Response.json({ error: `${file.name}: too large (max 8MB).` }, { status: 400 });
    }
    try {
      parsed.push(await parseDeskFile(file));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not read file.';
      return Response.json({ error: `${file.name}: ${msg}` }, { status: 422 });
    }
  }

  return Response.json({ files: parsed });
}
