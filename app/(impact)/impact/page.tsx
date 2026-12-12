import { Fragment } from 'react'
import Desk from '@/components/desk/Desk'
import Vision from '@/components/desk/Vision'
import { impact } from '@/lib/impact'
import type { ImpactFile } from '@/lib/impact'
import s from './impact.module.css'

function FileBody({ file }: { file: ImpactFile }) {
  return (
    <>
      <h3 className={s.title}>{file.title}</h3>
      <p className={s.meta}>{file.meta}</p>
      <p className={s.text}>{file.body}</p>
      {file.links.length > 0 && (
        <p className={s.links}>
          {file.links.map((l, i) => (
            <Fragment key={l.href}>
              {i > 0 && ' · '}
              <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
            </Fragment>
          ))}
        </p>
      )}
    </>
  )
}

export default function ImpactPage() {
  return (
    <div style={{ padding: '48px 32px', maxWidth: '720px' }}>
      <Vision vision={impact.vision} branch={impact.branch} />
      <Desk
        cards={impact.files.map((file) => ({
          id: file.id,
          path: `impact/${file.name}`,
          tab: file.tags[0] ?? '',
          footer: file.tags.join(' · '),
          body: <FileBody file={file} />,
        }))}
      />
    </div>
  )
}
