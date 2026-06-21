/**
 * PawCare auth screens — Stitch giriş/kayıt kahve paleti
 */
export const authColors = {
  background: '#FDF8F3',
  surface: '#F8F0E6',
  primary: '#B18A52',
  primaryPressed: '#9A7644',
  label: '#C4A574',
  text: '#1A1A1A',
  textSecondary: '#6B6B6B',
  placeholder: '#9CA3AF',
  border: '#E8E0D6',
  divider: '#E5E7EB',
  dividerText: '#9CA3AF',
  white: '#FFFFFF',
  logoCircle: '#F0E4D6',
  shadow: '#B18A52',
  googleBorder: '#E5E7EB',
  link: '#B18A52',
} as const;

export const authSpacing = {
  screenHorizontal: 28,
  sectionGap: 24,
  fieldGap: 18,
  inputHeight: 54,
  buttonHeight: 54,
  pillRadius: 28,
  logoSize: 56,
} as const;

export const authTypography = {
  brand: {
    fontSize: 22,
    fontWeight: '700' as const,
    letterSpacing: 0.3,
    color: authColors.text,
  },
  title: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: authColors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: authColors.textSecondary,
    lineHeight: 22,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 1.2,
    color: authColors.label,
    textTransform: 'uppercase' as const,
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    fontSize: 16,
    color: authColors.text,
  },
  link: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: authColors.link,
  },
  button: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: authColors.white,
  },
  divider: {
    fontSize: 12,
    fontWeight: '500' as const,
    color: authColors.dividerText,
    letterSpacing: 0.5,
  },
  footer: {
    fontSize: 15,
    color: authColors.textSecondary,
  },
  footerBold: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: authColors.link,
  },
};
