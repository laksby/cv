import { Document, Font } from '@react-pdf/renderer';
import path from 'path';
import { paths } from '../constants';
import { CVLayout } from './CVLayout';
import { CVMain } from './CVMain';
import { CVSidebar } from './CVSidebar';

Font.register({
  family: 'Inter',
  src: path.join(paths.STATIC_DIR, paths.FONTS_DIR, 'Inter', 'static', 'Inter-Light.ttf'),
  fontWeight: 'light',
});
Font.register({
  family: 'Inter',
  src: path.join(paths.STATIC_DIR, paths.FONTS_DIR, 'Inter', 'static', 'Inter-Regular.ttf'),
  fontWeight: 'normal',
});
Font.register({
  family: 'Inter',
  src: path.join(paths.STATIC_DIR, paths.FONTS_DIR, 'Inter', 'static', 'Inter-Medium.ttf'),
  fontWeight: 'medium',
});
Font.register({
  family: 'Inter',
  src: path.join(paths.STATIC_DIR, paths.FONTS_DIR, 'Inter', 'static', 'Inter-Bold.ttf'),
  fontWeight: 'bold',
});

export function CV() {
  return (
    <Document>
      <CVLayout sidebar={<CVSidebar />} main={<CVMain />} />
    </Document>
  );
}
