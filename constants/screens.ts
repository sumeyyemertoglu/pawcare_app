import { ImageSourcePropType } from 'react-native';

export type ScreenKey =
  | 'giris'
  | 'kayit'
  | 'ana'
  | 'kesfet'
  | 'kresler'
  | 'oteller'
  | 'evZiyaret'
  | 'patiler'
  | 'rez'
  | 'rezOnay'
  | 'mesajlar'
  | 'profil';

export const screenAssets: Record<ScreenKey, ImageSourcePropType> = {
  giris: require('@/assets/images/giris_ekrani.png'),
  kayit: require('@/assets/images/kayit_ekrani.png'),
  ana: require('@/assets/images/ana_ekran.png'),
  kesfet: require('@/assets/images/kesfet_.png'),
  kresler: require('@/assets/images/kresler_.png'),
  oteller: require('@/assets/images/oteller_.png'),
  evZiyaret: require('@/assets/images/ev_ziyaret.png'),
  patiler: require('@/assets/images/patiler_ilan.png'),
  rez: require('@/assets/images/rez_.png'),
  rezOnay: require('@/assets/images/rez_onay.png'),
  mesajlar: require('@/assets/images/mesajlar.png'),
  profil: require('@/assets/images/profil.png'),
};

export const screenTitles: Record<ScreenKey, string> = {
  giris: 'Giriş',
  kayit: 'Kayıt',
  ana: 'Ana Sayfa',
  kesfet: 'Keşfet',
  kresler: 'Kreşler',
  oteller: 'Oteller',
  evZiyaret: 'Ev Ziyareti',
  patiler: 'Patiler İlan',
  rez: 'Rezervasyon',
  rezOnay: 'Rezervasyon Onay',
  mesajlar: 'Mesajlar',
  profil: 'Profil',
};
