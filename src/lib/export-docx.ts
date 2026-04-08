import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  SectionType,
  convertMillimetersToTwip
} from 'docx'
import { saveAs } from 'file-saver'

import type { ResumeData } from '@/types/resume.types'

/**
 * Builds a DOCX document from resume data and triggers download.
 * The output is Google Docs compatible.
 */
export async function exportToDocx(data: ResumeData, fileName: string = 'resume.docx'): Promise<void> {
  const { personalInfo, summary, experience, education, skills } = data

  const children: Paragraph[] = []

  // ─── Header: Name ──────────────────────────────────────────────
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: personalInfo.fullName || 'Your Name',
          bold: true,
          size: 32, // 16pt
          font: data.fontFamily || 'Inter'
        })
      ],
      spacing: { after: 80 }
    })
  )

  // ─── Contact Line ──────────────────────────────────────────────
  const contactParts: string[] = []
  if (personalInfo.location) contactParts.push(personalInfo.location)
  if (personalInfo.phone) contactParts.push(personalInfo.phone)
  if (personalInfo.email) contactParts.push(personalInfo.email)
  if (personalInfo.linkedin) contactParts.push(personalInfo.linkedin)
  if (personalInfo.website) contactParts.push(personalInfo.website)

  if (contactParts.length > 0) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: contactParts.join(' | '),
            size: 18, // 9pt
            font: data.fontFamily || 'Inter',
            color: '555555'
          })
        ],
        spacing: { after: 200 }
      })
    )
  }

  // ─── Summary ───────────────────────────────────────────────────
  if (summary) {
    children.push(createSectionHeading('PROFESSIONAL SUMMARY', data.fontFamily))
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: summary,
            size: 20,
            font: data.fontFamily || 'Inter'
          })
        ],
        spacing: { after: 200 },
        alignment: AlignmentType.JUSTIFIED
      })
    )
  }

  // ─── Experience ────────────────────────────────────────────────
  if (experience.length > 0) {
    children.push(createSectionHeading('WORK EXPERIENCE', data.fontFamily))

    for (const exp of experience) {
      // Position + Location row
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: exp.position,
              bold: true,
              size: 22,
              font: data.fontFamily || 'Inter'
            }),
            ...(exp.location
              ? [
                  new TextRun({
                    text: `\t${exp.location}`,
                    size: 20,
                    font: data.fontFamily || 'Inter',
                    color: '555555'
                  })
                ]
              : [])
          ],
          spacing: { before: 120 },
          tabStops: [{ type: 'right' as const, position: convertMillimetersToTwip(170) }]
        })
      )

      // Company + Date row
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: exp.company,
              size: 20,
              font: data.fontFamily || 'Inter',
              color: '444444'
            }),
            new TextRun({
              text: `\t${exp.startDate} – ${exp.isCurrentRole ? 'Present' : exp.endDate || ''}`,
              size: 18,
              font: data.fontFamily || 'Inter',
              color: '666666'
            })
          ],
          tabStops: [{ type: 'right' as const, position: convertMillimetersToTwip(170) }]
        })
      )

      // Bullets
      for (const bullet of exp.bullets.filter(Boolean)) {
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: bullet,
                size: 20,
                font: data.fontFamily || 'Inter'
              })
            ],
            bullet: { level: 0 },
            spacing: { before: 40 }
          })
        )
      }
    }
  }

  // ─── Education ─────────────────────────────────────────────────
  if (education.length > 0) {
    children.push(createSectionHeading('EDUCATION', data.fontFamily))

    for (const edu of education) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${edu.degree}${edu.field ? ` in ${edu.field}` : ''}`,
              bold: true,
              size: 22,
              font: data.fontFamily || 'Inter'
            }),
            new TextRun({
              text: `\t${edu.startDate} – ${edu.endDate || 'Present'}`,
              size: 18,
              font: data.fontFamily || 'Inter',
              color: '666666'
            })
          ],
          spacing: { before: 120 },
          tabStops: [{ type: 'right' as const, position: convertMillimetersToTwip(170) }]
        })
      )
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: edu.institution + (edu.gpa ? ` — GPA: ${edu.gpa}` : ''),
              size: 20,
              font: data.fontFamily || 'Inter',
              color: '444444'
            })
          ]
        })
      )
    }
  }

  // ─── Skills ────────────────────────────────────────────────────
  if (skills.length > 0) {
    children.push(createSectionHeading('SKILLS', data.fontFamily))
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: skills.map(s => s.name).join(' • '),
            size: 20,
            font: data.fontFamily || 'Inter'
          })
        ],
        spacing: { after: 200 }
      })
    )
  }

  // ─── Build Document ────────────────────────────────────────────
  const doc = new Document({
    sections: [
      {
        properties: {
          type: SectionType.CONTINUOUS,
          page: {
            margin: {
              top: convertMillimetersToTwip(15),
              bottom: convertMillimetersToTwip(15),
              left: convertMillimetersToTwip(20),
              right: convertMillimetersToTwip(20)
            }
          }
        },
        children
      }
    ]
  })

  const blob = await Packer.toBlob(doc)
  saveAs(blob, fileName)
}

/** Creates a bold, uppercase section heading with bottom border */
function createSectionHeading(text: string, fontFamily?: string): Paragraph {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        bold: true,
        size: 22,
        font: fontFamily || 'Inter'
      })
    ],
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 80 },
    border: {
      bottom: {
        color: '333333',
        space: 1,
        style: BorderStyle.SINGLE,
        size: 6
      }
    }
  })
}
