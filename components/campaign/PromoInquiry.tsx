'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { SxProps, Theme } from '@mui/material/styles';
import InquiryForm from '@/components/forms/InquiryForm';

// Formularz podstrony /promocja: temat zapytania + wspólny formularz EmailJS.
// Temat ustawia ?temat=… w adresie (link z modala) albo przycisk PromoTopicButton.

const ACCENT = '#E8610A';
const TOPIC_EVENT = 'mp:promo-topic';

export interface PromoTopic {
  id: string;
  label: string;
}

export function PromoTopicButton({ topic, children, sx }: { topic: string; children: ReactNode; sx?: SxProps<Theme> }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(TOPIC_EVENT, { detail: topic }));
        document.getElementById('zapytaj')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }}
      sx={[{ cursor: 'pointer', fontFamily: 'inherit', border: 'none' }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {children}
    </Box>
  );
}

export default function PromoInquiry({ topics, hint, offerLabel, offerId }: { topics: PromoTopic[]; hint: string; offerLabel: string; offerId: string }) {
  const [topic, setTopic] = useState(topics[0].id);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('temat');
    if (fromUrl && topics.some((t) => t.id === fromUrl)) setTopic(fromUrl);
    const onPick = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (topics.some((t) => t.id === id)) setTopic(id);
    };
    window.addEventListener(TOPIC_EVENT, onPick);
    return () => window.removeEventListener(TOPIC_EVENT, onPick);
  }, [topics]);

  const label = topics.find((t) => t.id === topic)?.label ?? topics[0].label;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box>
        <Typography id="promo-topic-label" sx={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text)', mb: 1 }}>
          {hint}
        </Typography>
        <Box role="radiogroup" aria-labelledby="promo-topic-label" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
          {topics.map((t) => {
            const on = t.id === topic;
            return (
              <Box
                key={t.id}
                component="button"
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setTopic(t.id)}
                sx={{
                  display: 'flex', alignItems: 'center', gap: 1.25, minHeight: 52, px: 1.75, py: 1,
                  textAlign: 'left', fontFamily: 'inherit', fontSize: '0.92rem', fontWeight: on ? 800 : 600, lineHeight: 1.3,
                  color: 'var(--text)', cursor: 'pointer', borderRadius: '6px',
                  bgcolor: on ? 'color-mix(in srgb, #E8610A 10%, var(--bg-card))' : 'var(--bg-card)',
                  border: `2px solid ${on ? ACCENT : 'var(--border)'}`,
                  transition: 'border-color 0.15s ease, background-color 0.15s ease',
                  '&:hover': { borderColor: on ? ACCENT : 'var(--dim-42)' },
                  '&:focus-visible': { outline: `2px solid ${ACCENT}`, outlineOffset: 2 },
                }}
              >
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    flexShrink: 0, width: 22, height: 22, borderRadius: '50%',
                    border: `2px solid ${on ? ACCENT : 'var(--dim-42)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  {on && <Box component="span" sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: ACCENT }} />}
                </Box>
                {t.label}
              </Box>
            );
          })}
        </Box>
      </Box>

      <InquiryForm
        lang="pl"
        subject={`PROMOCJA — ${label}`}
        summary={[
          { label: 'Oferta', value: offerLabel },
          { label: 'Temat', value: label },
        ]}
        eventCategory="promo_inquiry"
        eventParams={{ offer: offerId, topic }}
      />
    </Box>
  );
}
