import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { SITE_URL, OG_IMAGE, COMPANY } from '@/lib/seo.config';
import PromoInquiry, { PromoTopicButton, type PromoTopic } from '@/components/campaign/PromoInquiry';
import {
  ACTIVE_CAMPAIGN, CAMPAIGN_MACHINES, PROMO_COPY, PROMO_RED,
  YEAR_END_OFFER, isYearEndOfferActive, type YearEndCopy,
} from '@/data/campaignData';

// Podstrona aktualnych promocji (cel reklam). Tylko PL: finansowanie dotyczy klientów w Polsce.
// Data sprawdzana na serwerze przy każdym wejściu: od YEAR_END_OFFER.endsAt strona pokazuje
// informację o zakończeniu oferty i pozostałe akcje (Pactur/THERA, dopóki `promo: true`).
// noindex: treść jest krótkoterminowa; strony nie ma w sitemapie.
export const dynamic = 'force-dynamic';

const ACCENT = '#E8610A';
const ORANGE_ON_DARK = '#FF9A52';
const DARK = '#15171B';
const BORDER = 'var(--border)';
const TEXT_DIM = 'var(--dim-72)';
const HEADER_OFFSET = { xs: '60px', md: '72px' };
const PHONE_HREF = `tel:${COMPANY.phone}`;
const PHONE_DISPLAY = '+48 12 345 43 97'; // zapis jak w stopce
const GSP = 'GSP\u00a045\u00a0S'; // nazwa modelu nie łamie się między wierszami

const GSP_FACTS = ['Do 150 opakowań na minutę', 'Produkty spożywcze i niespożywcze', 'Pojedyncze sztuki i multipaki'];

const DISCOUNT_CATEGORIES = [
  { label: 'Poziome maszyny pakujące (flow pack)', href: '/maszyny/poziome-maszyny-pakujace' },
  { label: 'Pionowe maszyny pakujące', href: '/maszyny/pionowe-maszyny-pakujace' },
  { label: 'Maszyny własnej produkcji MadejPak', href: '/maszyny/madejpak' },
  { label: 'Paletyzacja', href: '/maszyny/paletyzacja' },
  { label: 'Kartonowanie', href: '/maszyny/kartonowanie' },
  { label: 'Ważenie i dozowanie', href: '/maszyny/wazenie-i-dozowanie' },
  { label: 'Workowanie i big bagi', href: '/maszyny/workowanie' },
  { label: 'Owijarki do palet', href: '/maszyny/owijarki-do-palet' },
  { label: 'Robotyzacja pakowania', href: '/maszyny/robotyzacja-pakowania' },
  { label: 'Transport i koniec linii', href: '/maszyny/transport-i-koniec-linii' },
];

const STEPS = [
  { title: 'Napisz albo zadzwoń', text: 'Powiedz, jaką maszynę chcesz kupić albo co pakujesz. Pomożemy dobrać model.' },
  { title: 'Dostaniesz ofertę', text: `Przygotujemy ofertę z rabatem 5% albo z wybraną formą finansowania ${GSP}.` },
  { title: 'Zamów do 31.12.2026', text: 'Oferta obejmuje zamówienia złożone do 31 grudnia 2026.' },
];

function saleMachines() {
  return ACTIVE_CAMPAIGN.content.pl.products.filter((p) => p.promo);
}

function activeOffer(): YearEndCopy | null {
  return isYearEndOfferActive() ? YEAR_END_OFFER.content.pl ?? null : null;
}

export async function generateMetadata(): Promise<Metadata> {
  const offer = activeOffer();
  const title = offer ? 'Promocja do 31.12.2026: 5% rabatu na maszyny' : 'Promocje';
  const description = offer
    ? 'Do 31 grudnia 2026: 5% rabatu na wszystkie maszyny i preferencyjne warunki zakupu. GSP 45 S: leasing 102% albo 60% przy zamówieniu i 40% w 10 nieoprocentowanych ratach.'
    : 'Aktualne akcje promocyjne MadejPak na maszyny pakujące.';
  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: `${SITE_URL}/promocja` },
    openGraph: {
      url: `${SITE_URL}/promocja`,
      title: `${title} | MadejPak`,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'MadejPak – promocja na maszyny' }],
    },
  };
}

// ─── Wspólne elementy ─────────────────────────────────────────────────────────

const eyebrowSx = { fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: ACCENT, mb: 1.5 } as const;
const h2Sx = { fontSize: { xs: '1.6rem', md: '2.2rem' }, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15, color: 'var(--text)', mb: 2 } as const;
const leadSx = { fontSize: { xs: '1rem', md: '1.08rem' }, lineHeight: 1.7, color: TEXT_DIM } as const;
const primaryBtnSx = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, minHeight: 52, px: 3.5,
  width: { xs: '100%', sm: 'auto' },
  bgcolor: ACCENT, color: '#fff', borderRadius: '6px', fontSize: '1rem', fontWeight: 800, textDecoration: 'none',
  transition: 'background-color 0.15s ease', '&:hover': { bgcolor: '#D45509' },
  '&:focus-visible': { outline: `2px solid ${ACCENT}`, outlineOffset: 3 },
} as const;

function Arrow() {
  return (
    <Box component="svg" viewBox="0 0 16 16" fill="none" aria-hidden="true" sx={{ width: 16, height: 16, flexShrink: 0 }}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Box>
  );
}

function SaleSection({ intro }: { intro: string }) {
  const products = saleMachines();
  if (products.length === 0) return null;
  const promo = PROMO_COPY.pl;
  return (
    <Box component="section" sx={{ bgcolor: 'var(--bg-alt)', borderTop: `1px solid ${BORDER}`, py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography sx={{ ...eyebrowSx, color: PROMO_RED }}>{promo.banner}</Typography>
        <Typography component="h2" sx={h2Sx}>Maszyny z przeceny do wyczerpania zapasów</Typography>
        <Typography sx={{ ...leadSx, maxWidth: 760, mb: 4 }}>{intro}</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: { xs: 2, md: 3 } }}>
          {products.map((p) => (
            <Box key={p.href} component={Link} href={p.href} sx={{
              display: 'grid', gridTemplateRows: 'auto 1fr', textDecoration: 'none', color: 'inherit',
              bgcolor: 'var(--bg-card)', border: `1px solid ${BORDER}`, borderRadius: '8px', overflow: 'hidden',
              transition: 'border-color 0.15s ease', '&:hover': { borderColor: ACCENT },
            }}>
              <Box sx={{ position: 'relative', height: { xs: 170, md: 210 }, bgcolor: '#fff' }}>
                <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 600px) 100vw, 560px" style={{ objectFit: 'contain', padding: 10 }} />
                <Box sx={{ position: 'absolute', top: 10, left: 10, px: 1, py: 0.4, bgcolor: PROMO_RED, color: '#fff', borderRadius: '3px', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase' }}>
                  {promo.badge}
                </Box>
              </Box>
              <Box sx={{ p: { xs: 2.25, md: 3 }, display: 'flex', flexDirection: 'column' }}>
                <Typography sx={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: ACCENT, mb: 0.75 }}>{p.label}</Typography>
                <Typography component="h3" sx={{ fontSize: { xs: '1.1rem', md: '1.2rem' }, fontWeight: 800, lineHeight: 1.25, color: 'var(--text)', mb: 1 }}>{p.heading}</Typography>
                <Typography sx={{ fontSize: '0.92rem', lineHeight: 1.6, color: TEXT_DIM, mb: 2, flex: 1 }}>{p.description}</Typography>
                <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, fontSize: '0.92rem', fontWeight: 800, color: ACCENT }}>
                  {promo.ask} <Arrow />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

// ─── Strona ───────────────────────────────────────────────────────────────────

export default function PromoPage() {
  const offer = activeOffer();
  const sale = saleMachines();
  const saleNames = Object.values(CAMPAIGN_MACHINES).filter((m) => m.promo).map((m) => m.name);
  return offer ? <ActivePage offer={offer} saleNames={saleNames} /> : <EndedPage hasSale={sale.length > 0} />;
}

function ActivePage({ offer, saleNames }: { offer: YearEndCopy; saleNames: string[] }) {
  const topics: PromoTopic[] = [
    { id: 'rabat', label: 'Rabat 5% na maszynę' },
    { id: 'gsp-45-s', label: `${GSP}: leasing albo raty` },
    ...(saleNames.length > 0 ? [{ id: 'przecena', label: 'Maszyna z przeceny' }] : []),
    { id: 'inne', label: 'Nie wiem, proszę o kontakt' },
  ];
  const exclusion = saleNames.length > 0 ? `${offer.footnoteSale} (${saleNames.join(', ')}).` : '';

  return (
    <main>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <Box component="section" sx={{ mt: HEADER_OFFSET, bgcolor: DARK, color: '#fff', borderTop: `4px solid ${ACCENT}` }}>
        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.2fr) minmax(0, 0.8fr)' }, gap: { xs: 4, md: 6 }, alignItems: 'center' }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: { xs: '0.8rem', md: '0.88rem' }, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: ORANGE_ON_DARK, mb: 1.5 }}>
                {offer.until}
              </Typography>
              <Typography component="h1" sx={{ fontSize: { xs: '2rem', sm: '2.5rem', md: '3.1rem' }, fontWeight: 900, letterSpacing: '-0.025em', lineHeight: 1.08, color: '#fff', mb: 2.5 }}>
                <Box component="span" sx={{ color: ORANGE_ON_DARK }}>{offer.headline}</Box> {offer.headlineRest.replace(/\.$/, '')}
              </Typography>
              <Typography sx={{ fontSize: { xs: '1rem', md: '1.12rem' }, lineHeight: 1.65, color: 'rgba(255,255,255,0.82)', mb: 3.5, maxWidth: 620 }}>
                {offer.validity} Dodatkowo na poziomą maszynę pakującą {GSP}: leasing 102% albo 60% przy zamówieniu i 40% w 10 nieoprocentowanych ratach.
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: saleNames.length ? 2.5 : 0 }}>
                <Box component="a" href="#zapytaj" sx={primaryBtnSx}>Zapytaj o ofertę <Arrow /></Box>
                <Box component="a" href={PHONE_HREF} sx={{
                  ...primaryBtnSx, bgcolor: 'transparent', border: '2px solid rgba(255,255,255,0.55)',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
                }}>
                  Zadzwoń: {PHONE_DISPLAY}
                </Box>
              </Box>
              {saleNames.length > 0 && (
                <Typography sx={{ fontSize: '0.86rem', lineHeight: 1.5, color: 'rgba(255,255,255,0.66)' }}>
                  Rabat nie dotyczy maszyn z przeceny do wyczerpania zapasów.
                </Typography>
              )}
            </Box>

            {/* Dwa kafelki: skrót oferty, kliknięcie przewija do szczegółów */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr' }, gap: 1.5, minWidth: 0 }}>
              {[
                { href: '#rabat', big: '5%', text: 'rabatu na wszystkie maszyny', more: 'Czego dotyczy rabat' },
                { href: '#gsp-45-s', big: GSP, text: 'leasing 102% albo 60% przy zamówieniu i 40% w 10 nieoprocentowanych ratach', more: 'Szczegóły finansowania' },
              ].map((t) => (
                <Box key={t.href} component="a" href={t.href} sx={{
                  display: 'block', p: { xs: 2.25, md: 2.75 }, borderRadius: '8px', textDecoration: 'none', color: '#fff',
                  bgcolor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)',
                  transition: 'border-color 0.15s ease, background-color 0.15s ease',
                  '&:hover': { borderColor: ORANGE_ON_DARK, bgcolor: 'rgba(255,255,255,0.1)' },
                }}>
                  <Typography sx={{ fontSize: { xs: '2.1rem', md: '2.5rem' }, fontWeight: 900, lineHeight: 1, letterSpacing: '-0.02em', color: ORANGE_ON_DARK, mb: 0.75 }}>{t.big}</Typography>
                  <Typography sx={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.4, color: '#fff', mb: 1 }}>{t.text}</Typography>
                  <Typography component="span" sx={{ fontSize: '0.86rem', fontWeight: 700, color: 'rgba(255,255,255,0.75)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                    {t.more} ↓
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ── RABAT 5% ─────────────────────────────────────────────────────── */}
      <Box component="section" id="rabat" sx={{ scrollMarginTop: HEADER_OFFSET, py: { xs: 7, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography sx={eyebrowSx}>Rabat 5%</Typography>
          <Typography component="h2" sx={h2Sx}>5% rabatu na wszystkie maszyny</Typography>
          <Typography sx={{ ...leadSx, maxWidth: 760, mb: 1.5 }}>
            Rabat obejmuje wszystkie maszyny z naszej oferty, także maszyny własnej produkcji MadejPak. {offer.validity}
          </Typography>
          <Typography sx={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)', mb: 2.5 }}>
            Zobacz rodzaje maszyn (kliknij, aby otworzyć):
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 1.25 }}>
            {DISCOUNT_CATEGORIES.map((c) => (
              <Box component="li" key={c.href} sx={{ minWidth: 0 }}>
                <Box component={Link} href={c.href} sx={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, minHeight: 56, px: 2, py: 1.25,
                  bgcolor: 'var(--bg-card)', border: `1px solid ${BORDER}`, borderRadius: '6px',
                  fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.3, color: 'var(--text)', textDecoration: 'none',
                  transition: 'border-color 0.15s ease, color 0.15s ease', '&:hover': { borderColor: ACCENT, color: ACCENT },
                }}>
                  {c.label}
                  <Box component="span" sx={{ color: ACCENT, display: 'flex' }}><Arrow /></Box>
                </Box>
              </Box>
            ))}
          </Box>
          {exclusion && (
            <Box sx={{ mt: 3, px: 2.25, py: 1.75, borderLeft: `4px solid ${PROMO_RED}`, bgcolor: 'var(--surface-03)', borderRadius: '2px' }}>
              <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text)' }}>
                {exclusion} <Box component="a" href="#przecena" sx={{ color: 'inherit', fontWeight: 700, textDecorationColor: PROMO_RED, textUnderlineOffset: '3px' }}>Te maszyny mają osobną cenę promocyjną ↓</Box>
              </Typography>
            </Box>
          )}
        </Container>
      </Box>

      {/* ── GSP 45 S ─────────────────────────────────────────────────────── */}
      <Box component="section" id="gsp-45-s" sx={{ scrollMarginTop: HEADER_OFFSET, bgcolor: 'var(--bg-alt)', borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`, py: { xs: 7, md: 10 } }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(0, 1.1fr)' }, gap: { xs: 4, md: 6 }, alignItems: 'center' }}>
            <Box sx={{ position: 'relative', aspectRatio: '3 / 2', bgcolor: '#fff', border: `1px solid ${BORDER}`, borderRadius: '8px', overflow: 'hidden' }}>
              <Image src={offer.image} alt={offer.imageAlt} fill sizes="(max-width: 900px) 100vw, 560px" style={{ objectFit: 'contain', padding: 12 }} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={eyebrowSx}>Dodatkowo na {GSP}</Typography>
              <Typography component="h2" sx={h2Sx}>{offer.machineTitle.replace('GSP 45 S', GSP)}</Typography>
              <Typography sx={{ ...leadSx, mb: 2 }}>
                Uniwersalna maszyna flow pack do codziennej produkcji. Prosta obsługa i szybka zmiana formatu.
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mb: 3, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {GSP_FACTS.map((f) => (
                  <Box component="li" key={f} sx={{ px: 1.25, py: 0.6, border: `1px solid ${BORDER}`, borderRadius: '4px', bgcolor: 'var(--bg-card)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--dim-85)' }}>
                    {f}
                  </Box>
                ))}
              </Box>

              <Typography sx={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text)', mb: 1.25 }}>{offer.intro}</Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5, mb: 1.75 }}>
                {[
                  { big: 'Leasing 102%', text: 'Łączny koszt leasingu to 102% wartości netto maszyny.' },
                  { big: '60% + 10 rat', text: '60% wartości przy zamówieniu, pozostałe 40% w 10 nieoprocentowanych ratach miesięcznych.' },
                ].map((o) => (
                  <Box key={o.big} sx={{ p: 2.25, bgcolor: 'var(--bg-card)', border: `2px solid ${ACCENT}`, borderRadius: '8px' }}>
                    <Typography sx={{ fontSize: '1.35rem', fontWeight: 900, letterSpacing: '-0.01em', color: ACCENT, mb: 0.75 }}>{o.big}</Typography>
                    <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.55, color: 'var(--dim-85)' }}>{o.text}</Typography>
                  </Box>
                ))}
              </Box>
              <Typography sx={{ fontSize: '0.9rem', color: TEXT_DIM, mb: 3 }}>{offer.validity}</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                <PromoTopicButton topic="gsp-45-s" sx={primaryBtnSx}>{offer.cta} <Arrow /></PromoTopicButton>
                <Box component={Link} href="/maszyny/poziome-maszyny-pakujace/gsp-45-s" sx={{
                  ...primaryBtnSx, bgcolor: 'transparent', color: 'var(--text)', border: '2px solid var(--dim-28)',
                  '&:hover': { borderColor: ACCENT, color: ACCENT },
                }}>
                  Zobacz {GSP}
                </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ── JAK SKORZYSTAĆ ───────────────────────────────────────────────── */}
      <Box component="section" sx={{ py: { xs: 7, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography component="h2" sx={h2Sx}>Jak skorzystać z oferty</Typography>
          <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
            {STEPS.map((s, i) => (
              <Box component="li" key={s.title} sx={{ display: 'flex', gap: 2, p: 2.5, bgcolor: 'var(--bg-card)', border: `1px solid ${BORDER}`, borderRadius: '8px' }}>
                <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: '50%', bgcolor: ACCENT, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.1rem' }}>
                  {i + 1}
                </Box>
                <Box>
                  <Typography component="h3" sx={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text)', mb: 0.5 }}>{s.title}</Typography>
                  <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.6, color: TEXT_DIM }}>{s.text}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── PRZECENA (Pactur/THERA) ──────────────────────────────────────── */}
      <Box id="przecena" sx={{ scrollMarginTop: HEADER_OFFSET }}>
        <SaleSection intro="Te maszyny mają osobną cenę promocyjną, więc rabat 5% ich nie obejmuje." />
      </Box>

      {/* ── FORMULARZ ────────────────────────────────────────────────────── */}
      <Box component="section" id="zapytaj" sx={{ scrollMarginTop: HEADER_OFFSET, borderTop: `1px solid ${BORDER}`, py: { xs: 7, md: 10 } }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.85fr) minmax(0, 1.15fr)' }, gap: { xs: 4, md: 7 }, alignItems: 'start' }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={eyebrowSx}>Zapytanie</Typography>
              <Typography component="h2" sx={h2Sx}>Zapytaj o ofertę</Typography>
              <Typography sx={{ ...leadSx, mb: 3 }}>
                Wybierz, czego dotyczy pytanie, i zostaw kontakt. {offer.footnoteContact.replace(/\s*—\s*$/, '.')}
              </Typography>
              <Box sx={{ p: 2.5, bgcolor: 'var(--bg-alt)', border: `1px solid ${BORDER}`, borderRadius: '8px' }}>
                <Typography sx={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)', mb: 1 }}>Wolisz zadzwonić albo napisać?</Typography>
                <Box component="a" href={PHONE_HREF} sx={{ display: 'block', fontSize: '1.35rem', fontWeight: 900, color: ACCENT, textDecoration: 'none', mb: 0.5, '&:hover': { textDecoration: 'underline' } }}>
                  {PHONE_DISPLAY}
                </Box>
                <Box component="a" href={`mailto:${COMPANY.email}`} sx={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', textUnderlineOffset: '3px' }}>
                  {COMPANY.email}
                </Box>
              </Box>
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <PromoInquiry topics={topics} hint="Czego dotyczy pytanie? (kliknij jedną opcję)" offerLabel="Promocja do 31.12.2026" offerId={YEAR_END_OFFER.id} />
            </Box>
          </Box>
        </Container>
      </Box>
    </main>
  );
}

function EndedPage({ hasSale }: { hasSale: boolean }) {
  return (
    <main>
      <Box component="section" sx={{ mt: HEADER_OFFSET, borderBottom: `1px solid ${BORDER}`, py: { xs: 7, md: 10 } }}>
        <Container maxWidth="md">
          <Typography sx={eyebrowSx}>Promocje</Typography>
          <Typography component="h1" sx={{ ...h2Sx, fontSize: { xs: '1.9rem', md: '2.6rem' } }}>
            Oferta do końca roku 2026 zakończyła się
          </Typography>
          <Typography sx={{ ...leadSx, mb: 3.5 }}>
            Dziękujemy za zainteresowanie. {hasSale ? 'Nadal trwa przecena wybranych maszyn do wyczerpania zapasów. ' : ''}Zobacz maszyny z naszej oferty albo napisz, czego potrzebujesz.
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            <Box component={Link} href="/maszyny" sx={primaryBtnSx}>Zobacz maszyny <Arrow /></Box>
            <Box component={Link} href="/kontakt" sx={{ ...primaryBtnSx, bgcolor: 'transparent', color: 'var(--text)', border: '2px solid var(--dim-28)', '&:hover': { borderColor: ACCENT, color: ACCENT } }}>
              Kontakt
            </Box>
          </Box>
        </Container>
      </Box>
      <SaleSection intro="Wybrane maszyny w tej konfiguracji oferujemy w cenie promocyjnej, do wyczerpania zapasów." />
    </main>
  );
}
