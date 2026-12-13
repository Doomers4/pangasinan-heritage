import { Button, Typography } from '@/components/atoms';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ display: 'grid', gap: 'var(--space-4)', justifyItems: 'start' }}>
        <Typography variant="eyebrow">Error 404</Typography>
        <Typography variant="h1">We couldn’t find that page</Typography>
        <Typography tone="muted">The link may be old or mistyped. Try the list of heritage sites instead.</Typography>
        <Button href="/sites/" iconEnd="arrow-right">Browse heritage sites</Button>
      </div>
    </section>
  );
}
