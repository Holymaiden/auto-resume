'use client'

import React from 'react'

import type { ResumeData } from '@/types/resume.types'
import { FONT_SIZES } from '@/schemas/resume.schema'

interface ProfessionalTemplateProps {
  data: ResumeData
}

function getFontScale(fontSize: string) {
  const size = FONT_SIZES.find(s => s.value === fontSize)
  return size ? size.basePx : 9
}

export function ProfessionalTemplate({ data }: ProfessionalTemplateProps) {
  const { personalInfo, summary, experience, education, skills } = data
  const fontFamily = data.fontFamily || 'Inter'
  const base = getFontScale(data.fontSize || 'sm')

  // Build contact items (pipe-separated)
  const contactItems: string[] = []
  if (personalInfo.location) contactItems.push(personalInfo.location)
  if (personalInfo.phone) contactItems.push(personalInfo.phone)
  if (personalInfo.email) contactItems.push(personalInfo.email)
  if (personalInfo.linkedin) contactItems.push(personalInfo.linkedin)
  if (personalInfo.website) contactItems.push(personalInfo.website)

  return (
    <div
      className='h-full px-6 py-5'
      style={{
        fontFamily: `'${fontFamily}', sans-serif`,
        fontSize: `${base}px`,
        lineHeight: 1.5,
        color: '#222'
      }}
    >
      <div style={{ marginBottom: base * 0.8 }}>
        <h1
          style={{
            fontSize: `${base * 2.8}px`,
            fontWeight: 700,
            lineHeight: 1.15,
            color: '#111',
            margin: 0
          }}
        >
          {personalInfo.fullName || 'Your Name'}
        </h1>

        {contactItems.length > 0 && (
          <div
            style={{
              fontSize: `${base * 0.85}px`,
              color: '#333',
              marginTop: base * 0.3,
              lineHeight: 1.6
            }}
          >
            {contactItems.map((item, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span style={{ margin: '0 4px', color: '#666' }}>|</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>

      {summary && (
        <div style={{ marginBottom: base * 1.2 }}>
          <p
            style={{
              fontSize: `${base}px`,
              lineHeight: 1.65,
              color: '#333',
              textAlign: 'justify',
              margin: 0
            }}
          >
            {summary}
          </p>
        </div>
      )}

      {experience.length > 0 && (
        <div style={{ marginBottom: base * 1.2 }}>
          <h2
            style={{
              fontSize: `${base * 1.2}px`,
              fontWeight: 700,
              textTransform: 'uppercase',
              borderBottom: '1.5px solid #333',
              paddingBottom: base * 0.3,
              marginBottom: base * 0.8,
              letterSpacing: '0.05em',
              color: '#111'
            }}
          >
            Work Experiences
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: `${base * 1}px` }}>
            {experience.map(exp => (
              <div key={exp.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontWeight: 700, fontSize: `${base * 1.05}px`, color: '#111' }}>{exp.position}</span>
                  {exp.location && (
                    <span style={{ fontSize: `${base * 0.9}px`, color: '#333', flexShrink: 0, marginLeft: 8 }}>
                      {exp.location}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: `${base * 0.95}px`, color: '#444' }}>{exp.company}</span>
                  <span style={{ fontSize: `${base * 0.85}px`, color: '#555', flexShrink: 0, marginLeft: 8 }}>
                    {exp.startDate} – {exp.isCurrentRole ? 'Present' : exp.endDate}
                  </span>
                </div>

                {exp.bullets.filter(Boolean).length > 0 && (
                  <ul
                    style={{
                      margin: `${base * 0.3}px 0 0 ${base * 0.6}px`,
                      padding: 0,
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: `${base * 0.2}px`
                    }}
                  >
                    {exp.bullets.filter(Boolean).map((bullet, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: `${base * 0.5}px`,
                          fontSize: `${base}px`,
                          lineHeight: 1.55,
                          color: '#333',
                          textAlign: 'justify'
                        }}
                      >
                        <span style={{ marginTop: `${base * 0.35}px`, flexShrink: 0, fontSize: `${base * 0.5}px` }}>
                          ●
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div style={{ marginBottom: base * 1.2 }}>
          <h2
            style={{
              fontSize: `${base * 1.2}px`,
              fontWeight: 700,
              textTransform: 'uppercase',
              borderBottom: '1.5px solid #333',
              paddingBottom: base * 0.3,
              marginBottom: base * 0.8,
              letterSpacing: '0.05em',
              color: '#111'
            }}
          >
            Education
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: `${base * 0.8}px` }}>
            {education.map(edu => (
              <div key={edu.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontWeight: 700, fontSize: `${base * 1.05}px`, color: '#111' }}>
                    {edu.degree}
                    {edu.field ? ` in ${edu.field}` : ''}
                  </span>
                  <span style={{ fontSize: `${base * 0.85}px`, color: '#555', flexShrink: 0, marginLeft: 8 }}>
                    {edu.startDate} – {edu.endDate || 'Present'}
                  </span>
                </div>
                <div style={{ fontSize: `${base * 0.95}px`, color: '#444' }}>
                  {edu.institution}
                  {edu.gpa ? ` — GPA: ${edu.gpa}` : ''}
                </div>
                {edu.description && (
                  <p style={{ fontSize: `${base * 0.9}px`, color: '#555', marginTop: base * 0.2 }}>{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div>
          <h2
            style={{
              fontSize: `${base * 1.2}px`,
              fontWeight: 700,
              textTransform: 'uppercase',
              borderBottom: '1.5px solid #333',
              paddingBottom: base * 0.3,
              marginBottom: base * 0.6,
              letterSpacing: '0.05em',
              color: '#111'
            }}
          >
            Skills
          </h2>
          <p style={{ fontSize: `${base}px`, color: '#333', lineHeight: 1.6 }}>{skills.map(s => s.name).join(' • ')}</p>
        </div>
      )}
    </div>
  )
}
