import { useEffect, useRef, useState } from 'react'

/**
 * Offering 03: the imaging hardware, as a playground rather than a plate.
 *
 * The playground is its own static page (`public/hardware.html`, data under
 * `public/hardware/scenes/`) so it can also be opened full screen and linked to
 * directly. Here it is embedded with `?embed=1`, which hides the page's own
 * header; the page reports its height so the frame never scrolls inside itself.
 *
 * Every run it shows is a real reconstruction of a simulated scan: the rig has
 * not been built. The lede says so, because nothing else on the page would.
 */
const SRC = '/hardware.html?embed=1'

export function HardwarePlayground({
  index = '03',
  title = 'Hardware Playground',
  src = SRC,
  lede = 'The camera gantry we designed to take the photographs, and the 3D reconstruction each scan gives.',
  bridge = [
    'A plant can only be measured where the camera has seen it.',
    'Where the camera goes decides what the reconstruction recovers.',
    'Every run here is a real reconstruction of a simulated scan; the rig is not built yet.',
  ],
  link = 'Open the playground full screen',
}: { index?: string; title?: string; src?: string; lede?: string; bridge?: string[]; link?: string } = {}) {
  const ref = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(1400)

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== ref.current?.contentWindow) return
      const h = (e.data as { hwHeight?: number } | null)?.hwHeight
      if (typeof h === 'number' && h > 200) setHeight(Math.ceil(h))
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <section className="hw-section" aria-label={title}>
      <div>
        <article id="hardware-playground" className="offering">
          <header className="offering__head">
            <span className="offering__index">{index}</span>
            <div className="offering__headline">
              <h3 className="offering__title">{title}</h3>
              <p className="offering__lede">{lede}</p>
            </div>
          </header>
          <p className="offering__bridge">
            {bridge.map((b) => (
              <span key={b} className="offering__bridge-line">{b}</span>
            ))}
          </p>
          <div className="hw-frame">
            <iframe
              ref={ref}
              src={src}
              title="Hardware playground: interactive camera gantry and 3D reconstructions"
              loading="lazy"
              style={{ height }}
            />
          </div>
          <p className="hw-open">
            <a href="/hardware.html" target="_blank" rel="noopener">{link}</a>
          </p>
        </article>
      </div>
    </section>
  )
}

/**
 * Offering 01 on the dev page: the gantry scanning, with the camera's own view
 * beside it and a flash at each photograph. Specs, parts and reconstructions
 * live on the separate playground page it links to.
 */
export function HardwareScan() {
  return (
    <HardwarePlayground
      index="01"
      title="Imaging Hardware"
      src="/hardware.html?embed=1&scan=1"
      lede="A camera gantry moves one camera around the plants and photographs them from every side."
      bridge={[
        'The camera rings the plants at five heights, then passes overhead.',
        'Left: the gantry. Right: what the camera sees at each photograph.',
        'This is a simulation of the designed rig; it is not built yet.',
      ]}
      link="Hardware specs, parts and reconstructions"
    />
  )
}
