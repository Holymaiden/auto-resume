'use client'

import React from 'react'
import { Globe, Mail, MapPin, Phone } from 'lucide-react'

import type { ResumeData } from '@/types/resume.types'
import { FONT_SIZES } from '@/schemas/resume.schema'

interface ModernTemplateProps {
  data: ResumeData
}

function getFontScale(fontSize: string) {
  const size = FONT_SIZES.find(s => s.value === fontSize)
  return size ? size.basePx : 9
}

export function ModernTemplate({ data }: ModernTemplateProps) {
  const { personalInfo, summary, experience, education, skills } = data
  const fontFamily = data.fontFamily || 'Inter'
  const base = getFontScale(data.fontSize || 'sm')

  return (
    <div
      className='h-full flex'
      style={{ fontFamily: `'${fontFamily}', sans-serif`, fontSize: `${base}px`, lineHeight: 1.45 }}
    >
      <div
        style={{
          width: '34%',
          background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
          color: '#fff',
          padding: `${base * 2}px ${base * 1.5}px`,
          display: 'flex',
          flexDirection: 'column',
          gap: `${base * 1.4}px`
        }}
      >
        <div>
          <h1
            style={{
              fontSize: `${base * 1.7}px`,
              fontWeight: 700,
              lineHeight: 1.2,
              margin: 0,
              letterSpacing: '-0.01em'
            }}
          >
            {personalInfo.fullName || 'Your Name'}
          </h1>
          {personalInfo.title && (
            <p style={{ fontSize: `${base * 0.95}px`, color: '#a78bfa', marginTop: base * 0.3, fontWeight: 500 }}>
              {personalInfo.title}
            </p>
          )}
        </div>

        <div>
          <h2
            style={{
              fontSize: `${base * 0.9}px`,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#a78bfa',
              borderBottom: '1px solid rgba(167,139,250,0.3)',
              paddingBottom: base * 0.4,
              marginBottom: base * 0.6
            }}
          >
            Contact
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${base * 0.5}px` }}>
            {personalInfo.email && (
              <div style={{ display: 'flex', alignItems: 'center', gap: `${base * 0.4}px` }}>
                <Mail style={{ width: base * 1.1, height: base * 1.1, color: '#a78bfa', flexShrink: 0 }} />
                <span
                  style={{
                    fontSize: `${base * 0.85}px`,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {personalInfo.email}
                </span>
              </div>
            )}
            {personalInfo.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: `${base * 0.4}px` }}>
                <Phone style={{ width: base * 1.1, height: base * 1.1, color: '#a78bfa', flexShrink: 0 }} />
                <span style={{ fontSize: `${base * 0.85}px` }}>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: `${base * 0.4}px` }}>
                <MapPin style={{ width: base * 1.1, height: base * 1.1, color: '#a78bfa', flexShrink: 0 }} />
                <span style={{ fontSize: `${base * 0.85}px` }}>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div style={{ display: 'flex', alignItems: 'center', gap: `${base * 0.4}px` }}>
                <Globe style={{ width: base * 1.1, height: base * 1.1, color: '#a78bfa', flexShrink: 0 }} />
                <span
                  style={{
                    fontSize: `${base * 0.85}px`,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {personalInfo.website}
                </span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div style={{ display: 'flex', alignItems: 'center', gap: `${base * 0.4}px` }}>
                <Globe style={{ width: base * 1.1, height: base * 1.1, color: '#a78bfa', flexShrink: 0 }} />
                <span
                  style={{
                    fontSize: `${base * 0.85}px`,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {personalInfo.linkedin}
                </span>
              </div>
            )}
          </div>
        </div>

        {skills.length > 0 && (
          <div>
            <h2
              style={{
                fontSize: `${base * 0.9}px`,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#a78bfa',
                borderBottom: '1px solid rgba(167,139,250,0.3)',
                paddingBottom: base * 0.4,
                marginBottom: base * 0.6
              }}
            >
              Skills
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: `${base * 0.3}px` }}>
              {skills.map(skill => (
                <span
                  key={skill.id}
                  style={{
                    padding: `${base * 0.15}px ${base * 0.5}px`,
                    background: 'rgba(167,139,250,0.15)',
                    borderRadius: 3,
                    fontSize: `${base * 0.8}px`,
                    color: '#e0d7ff'
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {education.length > 0 && (
          <div>
            <h2
              style={{
                fontSize: `${base * 0.9}px`,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#a78bfa',
                borderBottom: '1px solid rgba(167,139,250,0.3)',
                paddingBottom: base * 0.4,
                marginBottom: base * 0.6
              }}
            >
              Education
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: `${base * 0.7}px` }}>
              {education.map(edu => (
                <div key={edu.id}>
                  <p style={{ fontWeight: 600, fontSize: `${base * 0.9}px`, margin: 0 }}>{edu.degree}</p>
                  <p style={{ fontSize: `${base * 0.8}px`, color: '#ccc', margin: 0 }}>{edu.institution}</p>
                  {edu.field && <p style={{ fontSize: `${base * 0.75}px`, color: '#aaa', margin: 0 }}>{edu.field}</p>}
                  <p style={{ fontSize: `${base * 0.75}px`, color: '#999', margin: 0 }}>
                    {edu.startDate} — {edu.endDate || 'Present'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          flex: 1,
          padding: `${base * 2}px ${base * 1.8}px`,
          display: 'flex',
          flexDirection: 'column',
          gap: `${base * 1.2}px`
        }}
      >
        {summary && (
          <div>
            <h2
              style={{
                fontSize: `${base * 1.1}px`,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#1a1a2e',
                borderBottom: '2px solid #7c3aed',
                paddingBottom: base * 0.3,
                marginBottom: base * 0.6
              }}
            >
              Professional Summary
            </h2>
            <p style={{ fontSize: `${base}px`, color: '#444', lineHeight: 1.6, margin: 0, textAlign: 'justify' }}>
              {summary}
            </p>
          </div>
        )}

        {experience.length > 0 && (
          <div>
            <h2
              style={{
                fontSize: `${base * 1.1}px`,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#1a1a2e',
                borderBottom: '2px solid #7c3aed',
                paddingBottom: base * 0.3,
                marginBottom: base * 0.6
              }}
            >
              Experience
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: `${base * 1}px` }}>
              {experience.map(exp => (
                <div key={exp.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontWeight: 700, fontSize: `${base * 1.05}px`, color: '#1a1a2e' }}>
                      {exp.position}
                    </span>
                    <span style={{ fontSize: `${base * 0.8}px`, color: '#888', flexShrink: 0, marginLeft: 6 }}>
                      {exp.startDate} — {exp.isCurrentRole ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontSize: `${base * 0.95}px`, color: '#7c3aed', fontWeight: 500 }}>
                      {exp.company}
                    </span>
                    {exp.location && (
                      <span style={{ fontSize: `${base * 0.8}px`, color: '#888' }}>• {exp.location}</span>
                    )}
                  </div>
                  {exp.bullets.filter(Boolean).length > 0 && (
                    <ul
                      style={{
                        margin: `${base * 0.3}px 0 0 0`,
                        paddingLeft: `${base * 1}px`,
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: `${base * 0.15}px`
                      }}
                    >
                      {exp.bullets.filter(Boolean).map((bullet, i) => (
                        <li
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: `${base * 0.4}px`,
                            color: '#444',
                            lineHeight: 1.5
                          }}
                        >
                          <span
                            style={{
                              color: '#7c3aed',
                              marginTop: `${base * 0.3}px`,
                              flexShrink: 0,
                              fontSize: `${base * 0.5}px`
                            }}
                          >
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
      </div>
    </div>
  )
}
