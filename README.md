# Custom Pterodactyl Theme

A modern, dark blue theme for the Pterodactyl Panel with a clean and professional design.

## Features

- **Modern Dark Design**: Beautiful dark blue color scheme with high contrast
- **Responsive Layout**: Works perfectly on desktop and mobile devices
- **Smooth Animations**: Subtle transitions and hover effects
- **Custom Components**: Styled cards, buttons, forms, tables, and more
- **Console Optimized**: Enhanced terminal/console styling
- **Accessibility**: High contrast ratios for better readability

## Color Scheme

- **Primary**: Blue (#3b82f6)
- **Secondary**: Dark Blue (#1e40af)
- **Accent**: Amber (#f59e0b)
- **Background**: Dark Slate (#0f172a)
- **Surface**: Slate (#1e293b)
- **Text Primary**: Light Slate (#f1f5f9)
- **Text Secondary**: Muted Slate (#94a3b8)

## Installation

### Method 1: Using the Build Script (Recommended)

1. Navigate to your Pterodactyl panel directory (usually `/var/www/pterodactyl`)
2. Run the installation script:
   ```bash
   curl https://raw.githubusercontent.com/your-username/pterotheme/main/build.sh | sh
   ```

### Method 2: Manual Installation

1. Download the theme files
2. Copy the `public` directory to your Pterodactyl panel directory
3. Clear your browser cache (Ctrl + F5)

## File Structure

```
pterotheme/
├── public/
│   └── css/
│       └── custom.css          # Main theme styles
├── assets/
│   └── logo.svg               # Custom logo (optional)
├── theme.json                 # Theme configuration
├── build.sh                   # Installation script
└── README.md                  # This file
```

## Customization

### Changing Colors

Edit the CSS variables in `public/css/custom.css`:

```css
:root {
  --primary-color: #3b82f6;
  --secondary-color: #1e40af;
  --accent-color: #f59e0b;
  /* ... other variables */
}
```

### Adding Custom Styles

Add your custom CSS rules to the end of `public/css/custom.css`.

## Compatibility

- **Pterodactyl Panel**: 1.0.x
- **Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## Backup

The installation script automatically creates a backup of your current panel files before applying the theme. The backup is saved as `PterodactylBackup-YYYY-MM-DD.zip`.

## Troubleshooting

### Theme Not Applying
1. Clear your browser cache (Ctrl + F5)
2. Check if the CSS file is loading in browser developer tools
3. Verify the file permissions on the `public/css/custom.css` file

### Styles Not Working
1. Ensure you're running the correct Pterodactyl version
2. Check for CSS conflicts in the browser console
3. Verify the CSS file is properly linked

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Create an issue on the GitHub repository
3. Include your Pterodactyl version and browser information

## License

This theme is licensed under the MIT License. Feel free to modify and distribute it as needed.

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Note**: This theme only modifies CSS files and does not touch any core Pterodactyl functionality, ensuring safe and reversible customization.
