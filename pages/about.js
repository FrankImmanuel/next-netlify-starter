import { ArrowUpRight } from 'phosphor-react';
import {aboutSizes} from '../lib/images.mjs';
import {Shell,Photo} from '../components/GallerySite';
import Link from '../components/TransitionLink';

export default function About({photo}) {
  return (
    <Shell active="about" title="About Samuel Sjöblom" path="/about" type="AboutPage" photo={photo}
      description="Samuel Sjöblom is a photographer based in Malmö, Sweden. His photographs explore everyday life, unexpected colour and changing light.">
      <section className="about-layout">
        <div>
          <span className="eyebrow">About snabb.studio</span>
          <h1>With the intention<br/>to make photos<br/>that feel like<br/><em>something.</em></h1>
          <div className="about-copy">
            <p>I’m Samuel Sjöblom, a photographer based in Malmö, Sweden.</p>
            <p>I photograph the ordinary — people waiting, things left behind, meals half finished, places passed through.</p>
            <p>I’m drawn to moments when everyday life briefly arranges itself into something unexpected. A colour meeting another colour. A person appearing in the right place. Something slightly awkward interrupting an otherwise ordered scene.</p>
            <p>On a weekend morning, I’ll stop to watch the sunlight move across the breakfast table. Even the shadow of a glass can be enough to make me reach for the camera. On a grey, foggy day, there’s a quiet melancholy to a street I’ve walked a hundred times.</p>
            <p>My photographs move between observation and abstraction. I often find humour, tenderness or strangeness in situations that might otherwise go unnoticed.</p>
            <p>I look closely at everyday life, leaving room for it to surprise me.</p>
            <p><a className="text-button" href="mailto:hello@snabb.studio">Get in touch <ArrowUpRight size={18} aria-hidden="true"/></a></p>
            <p><Link className="pen-link" href="/fotograf-malmo" lang="sv" hrefLang="sv">På svenska: Fotograf i Malmö</Link></p>
          </div>
        </div>
        {photo && <figure><Photo photo={photo} eager sizes={aboutSizes} retryable/></figure>}
      </section>
    </Shell>
  );
}

export async function getServerSideProps({ res }) {
  const { readState } = await import("../lib/server/storage.mjs");
  const { publicCatalog } = await import("../lib/server/model.mjs");
  const {privateResponse}=await import("../lib/server/cache.mjs");
  privateResponse(res);
  return { props: { photo: publicCatalog((await readState()).state).photos[0] || null } };
}
