const {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, LevelFormat, BorderStyle
} = require('docx');
const fs = require('fs');

const bullet = (text, bold = false) => new Paragraph({
  numbering: { reference: "bullets", level: 0 },
  children: [new TextRun({ text, bold, font: "Arial", size: 22 })]
});

const sub = (text) => new Paragraph({
  numbering: { reference: "sub-bullets", level: 0 },
  children: [new TextRun({ text, font: "Arial", size: 22 })]
});

const body = (text) => new Paragraph({
  spacing: { after: 120 },
  children: [new TextRun({ text, font: "Arial", size: 22 })]
});

const spacer = () => new Paragraph({ children: [new TextRun("")] });

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0,
          format: LevelFormat.BULLET,
          text: "•",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "sub-bullets",
        levels: [{
          level: 0,
          format: LevelFormat.BULLET,
          text: "◦",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 1080, hanging: 360 } } }
        }]
      }
    ]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: "1A1A2E" },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "2D6A8F" },
        paragraph: { spacing: { before: 300, after: 120 }, outlineLevel: 1 }
      },
      {
        id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: "444444" },
        paragraph: { spacing: { before: 200, after: 80 }, outlineLevel: 2 }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [

      // Title
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "Collaborative Songwriting Guide", font: "Arial", size: 36, bold: true, color: "1A1A2E" })]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: "Product Testing Plan", font: "Arial", size: 28, bold: true, color: "2D6A8F" })]
      }),
      new Paragraph({
        spacing: { after: 360 },
        children: [new TextRun({ text: "Goal: Improve emotional precision and user satisfaction in AI-generated music therapy songwriting outputs.", font: "Arial", size: 22, italics: true, color: "555555" })]
      }),

      // Overview
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "Overview", font: "Arial", size: 28, bold: true, color: "2D6A8F" })] }),
      body("This plan outlines a three-phase approach to testing the Collaborative Songwriting Guide at scale. The goal is to understand what kinds of outputs Suno produces across the tool’s full range of selections, identify where outputs feel generic or impersonal, and use that data to drive product improvement. Success is measured by users most often reporting “Satisfied” — not “Somewhat” or “No” — when asked whether the output captures what they wanted to say."),
      spacer(),

      // Representative sample note
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: "On Sample Size", font: "Arial", size: 24, bold: true, color: "444444" })] }),
      body("The tool has approximately 6 song functions \xd7 14 genres = 84 top-level combinations, with emotional branches multiplying that further. A representative sample of 24–30 sessions covers all 6 song functions and 4–5 genre families, with varied branch/emotional selections — enough to identify signal without exhaustive coverage."),
      spacer(),

      // Phase 1
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "Phase 1 — Solo Testing (24–30 Sessions)", font: "Arial", size: 28, bold: true, color: "2D6A8F" })] }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: "Goal: Establish a baseline understanding of output quality across representative pathways.", font: "Arial", size: 22, italics: true })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: "Method", font: "Arial", size: 24, bold: true, color: "444444" })] }),
      bullet("Work through a testing matrix: all 6 song functions \xd7 4–5 genres (acoustic/folk, pop, jazz, gospel, hip-hop), varied branch and emotional selections per function"),
      bullet("For each session, capture:"),
      sub("Generated Lyrics prompt"),
      sub("Generated Styles prompt"),
      sub("Suno audio link (generated via web UI)"),
      sub("Subjective rating: Satisfied / Somewhat / No"),
      sub("1–2 sentence observation note"),
      bullet("Track everything in a spreadsheet with columns: Session ID, Song Function, Genre, Key Intake Fields, Suno Link, Rating, Observation"),
      spacer(),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: "Output", font: "Arial", size: 24, bold: true, color: "444444" })] }),
      bullet("A map of which pathways produce weak, generic, or imprecise output"),
      bullet("An initial improvement backlog prioritized by frequency and severity"),
      spacer(),

      // Phase 2
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "Phase 2 — Telemetry + Consent Infrastructure", font: "Arial", size: 28, bold: true, color: "2D6A8F" })] }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: "Goal: Make data collection automatic before recruiting external participants.", font: "Arial", size: 22, italics: true })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: "What to Build", font: "Arial", size: 24, bold: true, color: "444444" })] }),
      bullet("Consent/disclaimer banner at session start (see language below)"),
      bullet("Wire persistGeneration() and persistRating() in store.js to a lightweight backend"),
      sub("Options: Supabase free tier, Airtable API, or Google Sheets webhook — no server to maintain"),
      bullet("Log per session: all intake fields, generated Lyrics prompt, generated Styles prompt, snapshot rating, timestamp, anonymous session ID"),
      bullet("For Suno audio: a lightweight post-generation form where the therapist pastes the Suno link — ties it to the session ID for later analysis"),
      spacer(),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: "Consent Disclaimer Language", font: "Arial", size: 24, bold: true, color: "444444" })] }),
      body("Recommended: combine options 1 and 3 below. Add the clinical-population line if real clients are ever involved."),
      spacer(),
      bullet("Option 1: “Responses you provide in this session may be used anonymously to improve this tool. No identifying information is stored.”"),
      bullet("Option 2: “This is a research prototype. Your session data helps us understand how to make outputs more personally meaningful.”"),
      bullet("Option 3: “By continuing, you agree that your de-identified session data may be reviewed by the tool’s developer for quality improvement purposes.”"),
      bullet("Clinical populations: “This tool does not store personal health information. Session data is anonymized before any analysis.”"),
      spacer(),

      // Phase 3
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "Phase 3 — Mock Sessions (5–10 Participants)", font: "Arial", size: 28, bold: true, color: "2D6A8F" })] }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: "Goal: Qualitative signal on emotional precision and felt connection to the output.", font: "Arial", size: 22, italics: true })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: "Method", font: "Arial", size: 24, bold: true, color: "444444" })] }),
      bullet("Recruit students and colleagues for remote Zoom sessions (recorded with consent)"),
      bullet("Therapist drives the interface; participant responds verbally throughout"),
      bullet("Immediately after generation: participant rates the snapshot (Satisfied / Somewhat / No) and speaks freely for 60–90 seconds"),
      bullet("Follow with a 10-minute structured interview (see questions below)"),
      spacer(),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: "Structured Interview Questions", font: "Arial", size: 24, bold: true, color: "444444" })] }),
      bullet("“When you read the lyrics prompt, did it feel like it was about you?”"),
      bullet("“Was there anything that felt generic — like it could have been written for anyone?”"),
      bullet("“Was there anything that surprised you — felt more specific than you expected?”"),
      bullet("“What would have made it feel more like yours?”"),
      bullet("“How did the song that came out of Suno compare to what you expected?”"),
      spacer(),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: "Output", font: "Arial", size: 24, bold: true, color: "444444" })] }),
      bullet("Thematic analysis of interview transcripts"),
      bullet("Identification of repeated friction points and moments of felt connection"),
      bullet("Prioritized list of interface and prompt improvements"),
      spacer(),

      // Phase 4
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "Phase 4 (Potential) — Analysis Tool", font: "Arial", size: 28, bold: true, color: "2D6A8F" })] }),
      body("If the audio + prompt database grows past approximately 50 entries, a dedicated tool for browsing, tagging, and comparing outputs becomes worthwhile. Hold this until after Phases 1 and 2 clarify which dimensions (song function, genre, emotional branch, rating) are most useful to filter by. Building prematurely risks over-engineering before the data tells you what matters."),
      spacer(),

      // Recommended starting point
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "Recommended Starting Point", font: "Arial", size: 28, bold: true, color: "2D6A8F" })] }),
      bullet("Start with Phase 1 — the tracking spreadsheet can be set up in 30 minutes and generation can begin immediately"),
      bullet("Build Phase 2 telemetry and consent infrastructure next — required before recruiting external participants"),
      bullet("Begin Phase 3 mock sessions once telemetry is wired and the consent banner is live"),

    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("Songwriting_Guide_Testing_Plan.docx", buffer);
  console.log("Done: Songwriting_Guide_Testing_Plan.docx");
});
