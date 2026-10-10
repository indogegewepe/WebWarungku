import { Button, Card, Container, createTheme } from '@mantine/core';

export const theme = createTheme({
  primaryColor: 'warung',
  primaryShade: 7,
  black: '#35251f',
  colors: {
    warung: [
      '#fff1e7',
      '#ffe1ce',
      '#ffc3a4',
      '#fba079',
      '#ef7d50',
      '#dc6238',
      '#c5522d',
      '#ae4625',
      '#91391f',
      '#743020',
    ],
  },
  fontFamily: '"Plus Jakarta Sans", sans-serif',
  headings: { fontFamily: '"Fraunces", Georgia, serif', fontWeight: '600' },
  defaultRadius: 'md',
  cursorType: 'pointer',
  components: {
    Button: Button.extend({ defaultProps: { radius: 'md', fw: 700 } }),
    Card: Card.extend({ defaultProps: { radius: 'lg', withBorder: true } }),
    Container: Container.extend({ defaultProps: { size: 1160 } }),
  },
});
