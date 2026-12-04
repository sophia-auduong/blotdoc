import { NextResponse } from "next/server"

// Turns an uploaded protocol file (.txt, .md, .docx, .pdf) into plain text.
export const runtime = "nodejs"

const MAX_BYTES = 4 * 1024 * 1024 // stays under Vercel's ~4.5 MB request limit
const MIN_TEXT_CHARS = 40 // less than this usually means a scanned (image-only) PDF

function clean(text: string) {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

export async function POST(req: Request) {
  try {
    const form = await req.formData()
    const file = form.get("file")
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file received." }, { status: 400 })
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File is larger than 4 MB. Paste the protocol text instead." }, { status: 413 })
    }

    const name = file.name.toLowerCase()
    const buf = Buffer.from(await file.arrayBuffer())
    let text = ""

    const hasExtension = /\.[a-z0-9]{1,5}$/.test(name)
    if (name.endsWith(".txt") || name.endsWith(".md") || (!hasExtension && file.type.startsWith("text/"))) {
      text = buf.toString("utf-8")
    } else if (name.endsWith(".docx")) {
      const mammoth = await import("mammoth")
      text = (await mammoth.extractRawText({ buffer: buf })).value
    } else if (name.endsWith(".pdf")) {
      const { extractText, getDocumentProxy } = await import("unpdf")
      const pdf = await getDocumentProxy(new Uint8Array(buf))
      text = (await extractText(pdf, { mergePages: true })).text as string
    } else if (name.endsWith(".doc")) {
      return NextResponse.json(
        { error: "Old .doc files aren't supported. Save it as .docx or PDF, or paste the text." },
        { status: 415 },
      )
    } else {
      return NextResponse.json({ error: "Unsupported file type. Use .txt, .docx or .pdf." }, { status: 415 })
    }

    text = clean(text)
    if (text.length < MIN_TEXT_CHARS) {
      return NextResponse.json(
        {
          error: name.endsWith(".pdf")
            ? "No text found in this PDF. It may be a scanned image. Please paste the protocol text instead."
            : "No readable text found in this file.",
        },
        { status: 422 },
      )
    }
    return NextResponse.json({ text, fileName: file.name })
  } catch (error) {
    console.error("Extract error:", error)
    return NextResponse.json({ error: "Couldn't read this file. Try pasting the text instead." }, { status: 500 })
  }
}
