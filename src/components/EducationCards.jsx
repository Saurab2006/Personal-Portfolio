import React from 'react'
import { BookOpen, GraduationCap, MapPin } from 'lucide-react'

const education = [
  {
    school: 'Biratnagar International College',
    short: 'BIC',
    qualification: 'BSc (Hons) Computer Science',
    status: 'Currently studying',
    image: '/assets/bic-campus.webp',
    alt: 'Biratnagar International College campus',
    icon: GraduationCap,
  },
  {
    school: 'Bal Kalyan Vidya Mandir',
    short: 'BKVM',
    qualification: 'Grade 10 & +2',
    status: 'Completed',
    image: '/assets/bkvm-campus.webp',
    alt: 'Bal Kalyan Vidya Mandir campus',
    icon: BookOpen,
  },
]

export default function EducationCards() {
  return <div className="education-block">
    <div className="education-heading"><p className="eyebrow"><span className="line-mark"/> ACADEMIC BACKGROUND</p><h3>Education</h3></div>
    <div className="education-grid">
      {education.map(({school,short,qualification,status,image,alt,icon:Icon})=><article className="education-card" key={short}>
        <div className="education-photo">
          <img src={image} alt={alt} loading="lazy" width="720" height="400"/>
          <span className="education-badge"><Icon size={16}/> {short}</span>
        </div>
        <div className="education-content">
          <p className="education-status"><span/> {status}</p>
          <h4>{qualification}</h4>
          <p className="education-school">{school}</p>
          <p className="education-location"><MapPin size={15}/> Nepal</p>
        </div>
      </article>)}
    </div>
  </div>
}
