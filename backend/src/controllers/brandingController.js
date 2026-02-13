const { Branding } = require('../models');

// Get current branding settings
exports.getBranding = async (req, res) => {
  try {
    let branding = await Branding.findOne({
      where: { isDefault: true }
    });

    // Create default branding if not exists
    if (!branding) {
      branding = await Branding.create({
        dealerName: 'Auto Dealer',
        isDefault: true
      });
    }

    res.json({
      success: true,
      data: { branding }
    });
  } catch (error) {
    console.error('Get branding error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching branding settings.'
    });
  }
};

// Update branding settings
exports.updateBranding = async (req, res) => {
  try {
    const {
      dealerName,
      logo,
      favicon,
      primaryColor,
      secondaryColor,
      accentColor,
      backgroundColor,
      textColor,
      fontFamily,
      headerFontFamily,
      contactEmail,
      contactPhone,
      contactAddress,
      socialMedia,
      metaTitle,
      metaDescription,
      googleAnalyticsId,
      currency,
      currencySymbol
    } = req.body;

    let branding = await Branding.findOne({
      where: { isDefault: true }
    });

    if (!branding) {
      branding = await Branding.create({
        dealerName: dealerName || 'Auto Dealer',
        logo,
        favicon,
        primaryColor,
        secondaryColor,
        accentColor,
        backgroundColor,
        textColor,
        fontFamily,
        headerFontFamily,
        contactEmail,
        contactPhone,
        contactAddress,
        socialMedia,
        metaTitle,
        metaDescription,
        googleAnalyticsId,
        currency: currency || 'USD',
        currencySymbol: currencySymbol || '$',
        isDefault: true
      });
    } else {
      await branding.update({
        dealerName: dealerName || branding.dealerName,
        logo: logo || branding.logo,
        favicon: favicon || branding.favicon,
        primaryColor: primaryColor || branding.primaryColor,
        secondaryColor: secondaryColor || branding.secondaryColor,
        accentColor: accentColor || branding.accentColor,
        backgroundColor: backgroundColor || branding.backgroundColor,
        textColor: textColor || branding.textColor,
        fontFamily: fontFamily || branding.fontFamily,
        headerFontFamily: headerFontFamily || branding.headerFontFamily,
        contactEmail: contactEmail !== undefined ? contactEmail : branding.contactEmail,
        contactPhone: contactPhone !== undefined ? contactPhone : branding.contactPhone,
        contactAddress: contactAddress !== undefined ? contactAddress : branding.contactAddress,
        socialMedia: socialMedia || branding.socialMedia,
        metaTitle: metaTitle !== undefined ? metaTitle : branding.metaTitle,
        metaDescription: metaDescription !== undefined ? metaDescription : branding.metaDescription,
        googleAnalyticsId: googleAnalyticsId !== undefined ? googleAnalyticsId : branding.googleAnalyticsId,
        currency: currency || branding.currency,
        currencySymbol: currencySymbol || branding.currencySymbol
      });
    }

    res.json({
      success: true,
      message: 'Branding updated successfully.',
      data: { branding }
    });
  } catch (error) {
    console.error('Update branding error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while updating branding settings.'
    });
  }
};
