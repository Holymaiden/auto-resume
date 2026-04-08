'use client'

import React from 'react'

import type { ResumeData } from '@/types/resume.types'
import { FONT_SIZES } from '@/schemas/resume.schema'

interface MinimalistTemplateProps {
  data: ResumeData
}

function getFontScale(fontSize: string) {
  const size = FONT_SIZES.find(s => s.value === fontSize)
  return size ? size.basePx : 9
}

export function MinimalistTemplate({ data }: MinimalistTemplateProps) {
  const { personalInfo, summary, experience, education, skills } = data
  const fontFamily = data.fontFamily || 'Inter'
  const base = getFontScale(data.fontSize || 'sm')

  const contactParts: string[] = []
  if (personalInfo.email) contactParts.push(personalInfo.email)
  if (personalInfo.phone) contactParts.push(personalInfo.phone)
  if (personalInfo.location) contactParts.push(personalInfo.location)
  if (personalInfo.website) contactParts.push(personalInfo.website)

  return (
    <div
      className='h-full'
      style={{
        fontFamily: `'${fontFamily}', sans-serif`,
        fontSize: `${base}px`,
        lineHeight: 1.55,
        color: '#333',
        padding: `${base * 2.5}px ${base * 2.2}px`
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: base * 1.8 }}>
        <h1
          style={{
            fontSize: `${base * 2}px`,
            fontWeight: 300,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#111',
            margin: 0
          }}
        >
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.title && (
          <p style={{ fontSize: `${base * 0.95}px`, color: '#666', marginTop: base * 0.3, letterSpacing: '0.04em' }}>
            {personalInfo.title}
          </p>
        )}
        {contactParts.length > 0 && (
          <div
            style={{
              fontSize: `${base * 0.8}px`,
              color: '#888',
              marginTop: base * 0.5,
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: `0 ${base * 0.5}px`
            }}
          >
            {contactParts.map((item, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span style={{ color: '#ccc' }}>·</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>

      <div style={{ height: 1, background: '#ddd', marginBottom: base * 1.2 }} />

      {summary && (
        <div style={{ marginBottom: base * 1.2 }}>
          <p
            style={{
              fontSize: `${base}px`,
              color: '#555',
              lineHeight: 1.65,
              textAlign: 'center',
              maxWidth: '88%',
              margin: '0 auto'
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
              fontSize: `${base * 1.05}px`,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: '#111',
              marginBottom: base * 0.8
            }}
          >
            Experience
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${base * 0.9}px` }}>
            {experience.map(exp => (
              <div key={exp.id}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: `${base * 0.95}px`, color: '#111' }}>{exp.position}</span>
                    <span style={{ color: '#888', margin: '0 4px' }}>at</span>
                    <span style={{ color: '#444' }}>{exp.company}</span>
                  </div>
                  <span style={{ fontSize: `${base * 0.8}px`, color: '#999', flexShrink: 0, marginLeft: 8 }}>
                    {exp.startDate} — {exp.isCurrentRole ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.bullets.filter(Boolean).length > 0 && (
                  <ul
                    style={{
                      margin: `${base * 0.2}px 0 0 ${base * 0.8}px`,
                      padding: 0,
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: `${base * 0.1}px`
                    }}
                  >
                    {exp.bullets.filter(Boolean).map((bullet, i) => (
                      <li
                        key={i}
                        style={{ display: 'flex', alignItems: 'flex-start', gap: `${base * 0.4}px`, color: '#555' }}
                      >
                        <span style={{ color: '#ccc' }}>—</span>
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
              fontSize: `${base * 1.05}px`,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: '#111',
              marginBottom: base * 0.6
            }}
          >
            Education
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${base * 0.5}px` }}>
            {education.map(edu => (
              <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: `${base * 0.9}px` }}>{edu.degree}</span>
                  {edu.field && <span style={{ color: '#666' }}> in {edu.field}</span>}
                  <span style={{ color: '#888' }}> — {edu.institution}</span>
                </div>
                <span style={{ fontSize: `${base * 0.8}px`, color: '#999', flexShrink: 0, marginLeft: 8 }}>
                  {edu.startDate} — {edu.endDate || 'Present'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div>
          <h2
            style={{
              fontSize: `${base * 1.05}px`,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: '#111',
              marginBottom: base * 0.5
            }}
          >
            Skills
          </h2>
          <p style={{ fontSize: `${base}px`, color: '#555', margin: 0 }}>{skills.map(s => s.name).join(' · ')}</p>
        </div>
      )}
    </div>
  )
}
