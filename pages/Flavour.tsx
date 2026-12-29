import React, { memo, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import Link from '../components/LangLink';
import PageHero from '../components/PageHero';
import NotFound from './NotFound';
import { useLanguage } from '../context/LanguageContext';
import { BOTTLE_HEIGHT, FLAVOURS, PACK_SCALE, SIZES, packImage, productName } from '../data/flavours';
import { flavourData } from '../lib/site';
import { splatPath } from '../lib/splat';

const FlavourPage: React.FC<{ id?: string }> = ({ id }) => {
  const params = useParams();
  const { lang, t } = useLanguage();
  const index = FLAVOURS.findIndex((f) => f.id === (id ?? params.id));
  const splat = useMemo(() => splatPath(41 + Math.max(0, index) * 97), [index]);
  if (index < 0) return <NotFound />;

  const f = FLAVOURS[index];
  const name = f.name.join(' ');
  const p = t.flavourPage;
  const { line, about } = t.flavours[f.id];
  const desc = p.desc(name, line);
  return (
    <div className="page flavour" style={{ '--bg': f.bg, '--ink': f.ink, '--title': f.title, '--splat': f.splat } as React.CSSProperties}>
      <Seo title={p.title(name)} desc={desc} path={`/flavours/${f.id}`} image={f.id} data={flavourData(f, lang, desc, t.nav.home)} />
      <PageHero flavour={f.id} title={name} intro={line}>
        <div className="hero-actions">
          <a className="btn fl-btn" href="#sizes">{p.sizesTitle}</a>
        </div>
      </PageHero>

      <section className="fl-about">
        <h2>{p.aboutTitle(name)}</h2>
        <p>{about}</p>
      </section>

      <section id="sizes" className="fl-sizes">
        <svg viewBox="-2 -2 4 4" aria-hidden="true"><path d={splat} fill={f.splat} /></svg>
        <h2>{p.sizesTitle}</h2>
        <ul>
          {SIZES.map((s) => (
            <li key={s}>
              <div style={{ '--pack': PACK_SCALE[s] } as React.CSSProperties}><img {...packImage(f, s)} alt={`${productName(f)} ${s}`} loading="lazy" /></div>
              <h3>{s}</h3>
              <p>{p.uses[s]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="fl-others">
        <h2>{p.othersTitle}</h2>
        <div>
          {FLAVOURS.filter((o) => o !== f).map((o) => (
            <Link key={o.id} to={`/flavours/${o.id}`} style={{ '--bg': o.bg, '--title': o.title } as React.CSSProperties}>
              <img src={o.bottle} alt="" width={o.width} height={BOTTLE_HEIGHT} loading="lazy" />
              <span>{o.name.join(' ')}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default memo(FlavourPage);
