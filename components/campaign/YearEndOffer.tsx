import Image from 'next/image';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { YearEndCopy } from '@/data/campaignData';

// Oferta do końca roku w modalu strony głównej: ciemny pasek, karta GSP 45 S
// i przypis pod całą sekcją. Konfiguracja i data końca: YEAR_END_OFFER w data/campaignData.ts.

const ACCENT = '#E8610A';
const BAND_BG = '#15171B';

// `onNavigate` podany = pasek w modalu: pokazuje link do podstrony oferty i zamyka modal po kliknięciu.
export function YearEndBand({ copy, showExclusion, headingId, onNavigate }: { copy: YearEndCopy; showExclusion: boolean; headingId: string; onNavigate?: () => void }) {
  return (
    <Box sx={{ bgcolor: BAND_BG, color: '#fff', borderTop: `3px solid ${ACCENT}`, px: { xs: 6, sm: 7 }, py: { xs: 1.5, md: 2 }, textAlign: 'center' }}>
      <Typography id={headingId} component="h2" sx={{ color: 'inherit', lineHeight: 1.25 }}>
        <Box component="span" sx={{ display: 'block', fontSize: { xs: '0.7rem', sm: '0.76rem' }, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FF9A52', mb: 0.5 }}>
          {copy.until}
        </Box>
        <Box component="span" sx={{ display: 'block', fontSize: { xs: '1.05rem', sm: '1.3rem', md: '1.45rem' }, fontWeight: 800, letterSpacing: '-0.01em' }}>
          <Box component="span" sx={{ color: '#FF9A52' }}>{copy.headline}</Box> {copy.headlineRest}
        </Box>
      </Typography>
      {showExclusion && (
        <Typography sx={{ fontSize: { xs: '0.74rem', sm: '0.8rem' }, lineHeight: 1.4, color: 'rgba(255,255,255,0.72)', mt: 0.5 }}>
          {copy.excludesSale}
        </Typography>
      )}
      {onNavigate && (
        <Box
          component={Link}
          href={copy.pageHref}
          onClick={onNavigate}
          sx={{
            display: 'inline-block', mt: 0.75, fontSize: { xs: '0.78rem', sm: '0.84rem' }, fontWeight: 700, color: '#fff',
            textDecorationColor: '#FF9A52', textUnderlineOffset: '3px', '&:hover': { color: '#FF9A52' },
          }}
        >
          {copy.detailsLink} →
        </Box>
      )}
    </Box>
  );
}

export function YearEndMachineCard({ copy, onNavigate }: { copy: YearEndCopy; onNavigate: () => void }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'minmax(0, 0.85fr) minmax(0, 1.15fr)' },
        border: '1px solid var(--border)', borderRadius: '6px', overflow: 'hidden', minWidth: 0,
      }}
    >
      {/* Mała wysokość jak w kartach poniżej: większe zdjęcie mogłoby zostać elementem LCP. */}
      <Box sx={{ position: 'relative', height: { xs: 118, sm: 'auto' }, minHeight: { sm: 170 }, bgcolor: '#fff' }}>
        <Image src={copy.image} alt={copy.imageAlt} fill sizes="(max-width: 600px) 340px, 340px" style={{ objectFit: 'contain', padding: 8 }} />
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', p: { xs: 1.5, sm: 2.25 }, minWidth: 0 }}>
        <Typography component="h3" sx={{ fontSize: { xs: '0.95rem', sm: '1.1rem' }, fontWeight: 800, lineHeight: 1.25, color: 'var(--dim-85)', mb: 0.75 }}>
          {copy.machineTitle}
        </Typography>
        <Typography sx={{ fontSize: { xs: '0.8rem', sm: '0.86rem' }, fontWeight: 700, lineHeight: 1.45, color: 'var(--dim-85)', mb: 0.5 }}>
          {copy.intro}
        </Typography>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mb: 1, display: 'grid', gap: 0.5 }}>
          {copy.options.map((o) => (
            <Box component="li" key={o.strong} sx={{ position: 'relative', pl: 2, fontSize: { xs: '0.78rem', sm: '0.84rem' }, lineHeight: 1.45, color: 'var(--dim-72)' }}>
              <Box component="span" aria-hidden="true" sx={{ position: 'absolute', left: 0, top: '0.5em', width: 7, height: 7, borderRadius: '50%', bgcolor: ACCENT }} />
              <Box component="strong" sx={{ color: 'var(--dim-85)', fontWeight: 700 }}>{o.strong}</Box>
              {o.rest}
            </Box>
          ))}
        </Box>
        <Typography sx={{ fontSize: { xs: '0.72rem', sm: '0.76rem' }, lineHeight: 1.45, color: 'var(--dim-55)', mb: { xs: 1.1, sm: 1.5 } }}>
          {copy.validity}
        </Typography>
        <Box
          component={Link}
          href={copy.href}
          onClick={onNavigate}
          sx={{
            alignSelf: { xs: 'stretch', sm: 'flex-start' }, mt: 'auto',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.75,
            px: 2.5, py: { xs: 0.9, sm: 1.1 },
            bgcolor: ACCENT, borderRadius: '4px',
            fontSize: { xs: '0.74rem', sm: '0.8rem' }, fontWeight: 800, letterSpacing: '0.03em', textTransform: 'uppercase',
            color: '#fff', textDecoration: 'none', textAlign: 'center',
            transition: 'background-color 0.15s ease',
            '&:hover': { bgcolor: '#D45509' },
          }}
        >
          {copy.cta}
          <Box component="svg" viewBox="0 0 16 16" fill="none" aria-hidden="true" sx={{ width: 13, height: 13, flexShrink: 0 }}>
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export function YearEndFootnote({ copy, saleNames, onNavigate }: { copy: YearEndCopy; saleNames: string[]; onNavigate: () => void }) {
  return (
    <Typography sx={{ fontSize: { xs: '0.72rem', sm: '0.78rem' }, lineHeight: 1.55, color: 'var(--dim-72)' }}>
      {saleNames.length > 0 && <>{copy.footnoteSale} ({saleNames.join(', ')}). </>}
      {copy.footnoteContact}{' '}
      <Box component={Link} href={copy.contactHref} onClick={onNavigate} sx={{ color: 'inherit', fontWeight: 700, textDecorationColor: ACCENT, textUnderlineOffset: '2px', '&:hover': { color: ACCENT } }}>
        {copy.footnoteContactLink}
      </Box>
      .
    </Typography>
  );
}
