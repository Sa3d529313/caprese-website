import { memo } from 'react'
import { BRAND, orderHref, waHref } from '../lib/brand'
import { Button } from '../components/Button'

export const Visit = memo(function Visit() {
  return (
    <section className="visit" id="visit" aria-labelledby="visit-title">
      <h2 id="visit-title" className="visit__title">Order now.<br />Argue later.</h2>

      <div className="visit__cols">
        <div className="visit__col">
          <h3>Order</h3>
          <p>Delivery and pick-up through our ordering page.</p>
          <Button href={orderHref()} variant="paper" external>Order now</Button>
        </div>
        <div className="visit__col">
          <h3>Find us</h3>
          <p>{BRAND.address || BRAND.city}</p>
          {BRAND.mapsUrl
            ? <a className="visit__link" href={BRAND.mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a>
            : <p className="visit__soon">Exact address coming soon.</p>}
        </div>
        <div className="visit__col">
          <h3>Hours</h3>
          {BRAND.hours.length
            ? <ul className="visit__hours">{BRAND.hours.map((h) => <li key={h.days}><span>{h.days}</span><span>{h.time}</span></li>)}</ul>
            : <p className="visit__soon">Opening hours coming soon.</p>}
        </div>
        <div className="visit__col">
          <h3>Say hi</h3>
          <a className="visit__link" href={BRAND.instagram} target="_blank" rel="noopener"><bdi dir="ltr">{BRAND.instagramHandle}</bdi></a>
          {BRAND.whatsapp && <a className="visit__link" href={waHref()} target="_blank" rel="noopener">WhatsApp</a>}
          {BRAND.phone && <a className="visit__link" href={`tel:${BRAND.phone}`}><bdi dir="ltr">{BRAND.phone}</bdi></a>}
        </div>
      </div>
    </section>
  )
})
