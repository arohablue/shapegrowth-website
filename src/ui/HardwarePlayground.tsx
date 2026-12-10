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

export function HardwarePlayground() {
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
    <section className="offerings hw-section" aria-label="Hardware Playground">
      <div className="offerings__inner">
        <article id="hardware-playground" className="offering">
          <header className="offering__head">
            <span className="offering__index">03</span>
            <div className="offering__headline">
              <h3 className="offering__title">Hardware Playground</h3>
              <p className="offering__lede">
                The camera gantry we designed to take the photographs, and the 3D reconstruction each scan gives.
              </p>
            </div>
          </header>
          <p className="offering__bridge">
            <span className="offering__bridge-line">A plant can only be measured where the camera has seen it.</span>
            <span className="offering__bridge-line">Where the camera goes decides what the reconstruction recovers.</span>
            <span className="offering__bridge-line">Every run here is a real reconstruction of a simulated scan; the rig is not built yet.</span>
          </p>
          <div className="hw-frame">
            <iframe
              ref={ref}
              src={SRC}
              title="Hardware playground: interactive camera gantry and 3D reconstructions"
              loading="lazy"
              style={{ height }}
            />
          </div>
          <p className="hw-open">
            <a href="/hardware.html">Open the playground full screen</a>
          </p>
        </article>
      </div>
    </section>
  )
}
