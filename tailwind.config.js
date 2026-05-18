export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        'primary-hover': 'var(--primary-hover)',
        'primary-elevated': 'var(--primary-elevated)',
        secondary: 'var(--secondary)',
        'secondary-hover': 'var(--secondary-hover)',
        'secondary-elevated': 'var(--secondary-elevated)',
        tertiary: 'var(--tertiary)',
        'tertiary-hover': 'var(--tertiary-hover)',
        'tertiary-elevated': 'var(--tertiary-elevated)',
        'accent-rose-gold': 'var(--accent-rose-gold)',
        'accent-rose-gold-hover': 'var(--accent-rose-gold-hover)',
        'accent-rose-gold-elevated': 'var(--accent-rose-gold-elevated)',
        foreground: 'var(--foreground)',
        'foreground-muted': 'var(--foreground-muted)',
        'foreground-subtle': 'var(--foreground-subtle)',
        background: 'var(--background)',
        'background-muted': 'var(--background-muted)',
        'background-subtle': 'var(--background-subtle)'
      },
      fontFamily: {
        heading: ['"Playfair Display"'],
        body: ['Poppins'],
        lora: ['Lora'],
        mono: ['"JetBrains Mono"']
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)'
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)'
      }
    }
  }
}