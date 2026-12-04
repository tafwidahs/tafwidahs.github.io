import Nav from "@/components/Nav";
import PanelFrame from "@/components/panels/PanelFrame";
import { PANELS, type PanelKey } from "@/components/panels/registry";

/** A room panel rendered as a normal page at its own URL. */
export default function PanelPage({ panel }: { panel: PanelKey }) {
  const p = PANELS[panel];
  return (
    <>
      <Nav />
      <main id="main" className="wrap pb-20 pt-4 md:pt-8">
        <div className="mx-auto" style={{ maxWidth: p.maxWidth }}>
          <PanelFrame
            kicker={p.kicker}
            title={p.title}
            titleId={`page-${p.key}-title`}
            icon={p.icon}
            maxWidth={p.maxWidth}
            closeLabel={p.closeLabel}
            headingLevel="h1"
          >
            {p.content(false)}
          </PanelFrame>
        </div>
      </main>
    </>
  );
}
