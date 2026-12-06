import { Box, Container, Grid, Stack, Text, Title } from '@mantine/core';
import { testimonials, type Testimonial } from '../data/testimonials';

function TestimonialQuote({ item }: { item: Testimonial }) {
  return (
    <Box component="figure" className="testimonial">
      <Text component="blockquote" className="testimonial-quote">
        “{item.quote}”
      </Text>
      <Box component="figcaption" mt="lg">
        <Text fw={700}>{item.name}</Text>
        <Text size="sm" c="dimmed" mt={4}>
          {item.context}
        </Text>
      </Box>
    </Box>
  );
}

export function Testimonials() {
  const animated = testimonials.length > 1;
  const duration = Math.max(
    24,
    testimonials.reduce((total, item) => total + item.quote.length, 0) / 12
  );

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="section section-alt" aria-labelledby="testimonials-title">
      <Container size="lg">
        <Grid gap={{ base: 32, md: 64 }}>
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Text className="section-kicker">Testimonial</Text>
            <Title order={2} id="testimonials-title" className="section-title" mt="md">
              Cerita pemakaian WarungKu.
            </Title>
            <Text c="dimmed" lh={1.8} mt="lg">
              Pengalaman mencatat penjualan dan keuangan warung sehari-hari.
            </Text>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Box
              id="testimonial-feed"
              className={
                animated ? 'testimonial-feed testimonial-feed-animated' : 'testimonial-feed'
              }
              tabIndex={animated ? 0 : undefined}
              onPointerDown={animated ? (event) => event.currentTarget.focus() : undefined}
              role="region"
              aria-label="Cerita pengguna WarungKu"
            >
              <Box className="testimonial-track" style={{ animationDuration: `${duration}s` }}>
                <Stack gap={32} className="testimonial-group">
                  {testimonials.map((item) => (
                    <TestimonialQuote item={item} key={item.id} />
                  ))}
                </Stack>
                {animated && (
                  <Stack gap={32} className="testimonial-group testimonial-copy" aria-hidden="true">
                    {testimonials.map((item) => (
                      <TestimonialQuote item={item} key={item.id} />
                    ))}
                  </Stack>
                )}
              </Box>
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </section>
  );
}
