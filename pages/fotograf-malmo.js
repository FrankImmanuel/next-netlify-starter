import {Photo, Shell} from '../components/GallerySite';
import Link from '../components/TransitionLink';
import {aboutSizes} from '../lib/images.mjs';

function SeriesTitle({title, slug}) {
  return slug
    ? <Link className="pen-link" href={`/series/${slug}`}><em lang="en">{title}</em></Link>
    : <em lang="en">{title}</em>;
}

export default function FotografMalmo({photo, people, food}) {
  return (
    <Shell active="about" title="Fotograf i Malmö" path="/fotograf-malmo" type="AboutPage" language="sv" photo={photo}
      description="Samuel Sjöblom, fotograf i Malmö. Jag fotograferar människor och platser, ofta mitt i något vardagligt. Se mina fotografier och hör av dig om fotouppdrag.">
      <section className="about-layout" lang="sv">
        <div>
          <h1>Samuel Sjöblom, fotograf i Malmö</h1>
          <div className="about-copy">
            <p>Jag fotograferar människor och platser, ofta mitt i något vardagligt. Det som får mig att stanna kan vara hur någon håller ett glas, hur två färger möts eller vad som ligger kvar på bordet när alla har gått.</p>
            <p>Ibland är det solen som får mig att stanna. Jag tycker om hur den kan göra konst av ett frukostbord en solig helgmorgon. Eller hur dess frånvaro en grå och dimmig dag kan locka fram ett drag av melankoli i det vardagliga.</p>
            <p>Här på snabb.studio samlar jag mina fotografier. Serierna <SeriesTitle title="People" slug={people}/> och <SeriesTitle title="Food and drinks" slug={food}/> är två ställen att börja om du vill få en känsla för mitt bildspråk.</p>
            <p>Har du ett fotouppdrag i Malmö, eller en idé som du tror skulle passa mig? Skriv några rader om vad du har i åtanke till <a className="pen-link" href="mailto:hello@snabb.studio">hello@snabb.studio</a>.</p>
          </div>
        </div>
        {photo && <figure lang="en"><Photo photo={photo} eager sizes={aboutSizes} retryable/></figure>}
      </section>
    </Shell>
  );
}

export async function getServerSideProps({res}) {
  const {readState} = await import('../lib/server/storage.mjs');
  const {publicCatalog} = await import('../lib/server/model.mjs');
  const {privateResponse} = await import('../lib/server/cache.mjs');
  privateResponse(res);
  const {photos, series} = publicCatalog((await readState()).state);
  const seriesSlug = title => series.find(item => item.title === title)?.slug ?? null;
  return {props: {photo: photos[0] ?? null, people: seriesSlug('People'), food: seriesSlug('Food and drinks')}};
}
