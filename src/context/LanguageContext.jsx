import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translateDataText } from './kannadaDictionary';

const TRANSLATIONS = {
  en: {
    nav: {
      about: 'ABOUT US',
      businesses: 'BUSINESSES',
      leadership: 'LEADERSHIP',
      locations: 'LOCATIONS',
      contact: 'CONTACT',
      partner: 'PARTNER WITH US',
      exploreGrid: 'Explore Sector Grid',
      ourBusinesses: 'OUR GROUP BUSINESSES',
      megaSubtitle:
        'High-grade steel, decorative paints, approved plots, cement, and pure Sona Masoori rice',
      companySingular: 'Company',
      companyPlural: 'Companies',
      searchTitle: 'Search businesses',
    },
    hero: {
      ourPurpose: 'OUR PURPOSE',
      ourBusinesses: 'OUR BUSINESSES',
      aboutGroup: 'ABOUT',
      overviewPrefix:
        'From manufacturing high-grade steel and premium wall paints with cutting-edge technology to empowering local paddy farmers and developing clear-title residential communities,',
      overviewMiddle: "is at the forefront of Karnataka's transformation. Across our",
      overviewSuffix:
        'businesses, we are committed to creating lasting value, empowering communities, and building a sustainable future.',
      featuredBrand: 'SINGAM',
      featuredBrandSub: 'STEELS',
      featuredTitle: 'Redefining Steel Responsibly',
      featuredDesc:
        "Singam Steels is North Karnataka's trusted integrated distributor of high-strength Fe-550D TMT bars, structural beams, and MS hollow pipes. Committed to driving regional growth, we supply steel for key infrastructure projects, residential buildings, and rural developments while ensuring 100% digital weighbridge accuracy and same-day site dispatches.",
      featuredCta: 'Explore Steel Specs',
      featuredQuote: 'Get Steel Price Quote →',
      gangavathiHq: 'GANGAVATHI HQ',
      kampliYard: 'KAMPLI YARD',
      isCertified: '▲ IS Certified',
      cardDesc:
        'Primary mill-direct TMT reinforcement bars with computer weighbridge accuracy slips.',
      stockYardLabel: 'Stock Yard: 45,000+ sq.ft',
      dispatchActive: '● Dispatch Active',
    },
    trust: {
      badge: 'Verified Standards & Assurances',
      title: 'Why Thousands Trust Singam Groups',
      items: [
        { title: 'IS 500D / 550D Steel', desc: 'Original mill-direct TMT bars' },
        { title: 'Digital Weighbridge', desc: '100% accurate weight slips' },
        { title: 'KUDA & RERA Plots', desc: 'Clear legal titles & loan support' },
        { title: 'Laser Sortex Rice', desc: 'Stone-free pure Sona Masoori' },
        { title: '5,000+ Paint Shades', desc: 'Computerized 2-min tinting' },
        { title: 'Same-Day Dispatch', desc: 'Fast delivery across 4 hubs' },
      ],
    },
    about: {
      badge: 'Our Heritage & Values',
      subtitle:
        'A simple promise: honest quality materials, fair prices, and personal care for every builder, homeowner, and farmer.',
      mottoLabel: 'Our Core Motto',
      mottoSub: 'When you build a strong home or grow your farm with us, our entire community prospers.',
      meetLeadership: 'Meet Our Founders & Leadership',
      viewHubs: 'View Our Hubs',
      collage: [
        { tag: 'Corporate Headquarters', title: 'Singam Colours Office' },
        { tag: 'Strong Building Steel', title: 'Singam Steels Yard' },
        { tag: 'Legal House Plots', title: 'Singam Developers' },
        { tag: 'Clean Sortex Rice', title: 'Singam Rice Mill' },
      ],
      collageBannerTitle: 'All Materials Under One Trusted Group',
      collageBannerSub: 'Fast delivery across Gangavathi, Kampli, Basapattana & Hb.Hali.',
    },
    businesses: {
      badge: 'Our Group Companies',
      headingPrefix: 'Our',
      headingSuffix: 'Businesses.',
      headingHighlight: 'Quality Guaranteed.',
      subtitle:
        'Click any company below to see its products, delivery options, and direct branch contact numbers.',
      searchPlaceholder: 'Search steel, paint, cement, rice...',
      clear: 'Clear',
      allLabel: 'All',
      emptyMsg: 'No businesses match your current filter or search.',
      resetFilters: 'Reset Filters',
      viewDetails: 'View Details',
      keyOfferings: 'Key Offerings:',
      bannerTitle: 'Building a House, Shop or Commercial Project?',
      bannerSub:
        'Order your TMT steel, cement bags, and paints together in one bill with package discounts.',
      requestQuote: 'Request Price Quote',
    },
    detailModal: {
      aboutBusiness: 'About This Business',
      productsServices: 'Products & Services Available',
      branchContact: 'Branch Contact & Address',
      openMap: 'Open Map',
      facilityCapacity: 'Facility & Stock Capacity',
      guaranteedBy: 'Guaranteed by Singam Groups:',
      locationHub: 'Location Hub:',
      close: 'Close',
      inquireBtn: 'Inquire For This Business',
    },
    partnerModal: {
      title: 'Partner With Singam Groups',
      subtitle: 'Authorized Dealerships, Contractor Credit & Supplier Partnerships',
      successTitle: 'Partnership Request Received!',
      successDesc:
        'Thank you for your interest in partnering with Singam Groups. Our business manager will call your phone number within 24 hours to discuss details.',
      closeWindow: 'Close Window',
      yourName: 'Your Name *',
      namePlaceholder: 'Enter your name',
      firmName: 'Firm or Shop Name',
      firmPlaceholder: 'e.g. Patil Traders',
      phoneLabel: 'Contact Mobile Number (+91) *',
      phonePlaceholder: 'e.g. 98450 12345',
      cityLabel: 'City / Town / Village *',
      cityPlaceholder: 'e.g. Gangavathi, Kampli, Bellary',
      typeLabel: 'Partnership Type *',
      types: [
        {
          value: 'Builder & Contractor Supply Credit Line',
          label: 'Builder & Contractor Material Supply Credit Line',
        },
        {
          value: 'Authorized Retail Dealer (Singam Colours / Steel / Cement)',
          label: 'Authorized Retail Dealer (Singam Colours / Steel / Cement)',
        },
        {
          value: 'Land Development / Joint Venture (Singam Developers)',
          label: 'Land Development / Joint Venture (Singam Developers)',
        },
        {
          value: 'Farmer Group Paddy Supply Association (Singam Rice)',
          label: 'Farmer Group Paddy Supply Association (Singam Rice)',
        },
        {
          value: 'Transport Truck Fleet Partnership',
          label: 'Transport Truck Fleet Partnership',
        },
      ],
      notesLabel: 'Brief Message',
      notesPlaceholder: 'Tell us about your business or expected monthly requirement...',
      confidentialNote: 'Confidential direct partnership review',
      submitting: 'Submitting...',
      submitBtn: 'Submit Partnership Request',
    },
    testimonials: {
      badge: 'Customer & Partner Voices',
      heading: 'Trusted by Families,',
      headingHighlight: 'Contractors & Farmers.',
      subtitle:
        'Hear directly from the builders, homeowners, plot owners, and farmers who grow with Singam Groups every day.',
    },
    leadership: {
      badge: 'Group Leadership & Governance',
      heading: 'Meet Our Leadership.',
      headingHighlight: 'Decades of Trust.',
      subtitleMiddle:
        'is steered by experienced founders, directors, and branch managers across paints, steel, cement, real estate, and agriculture.',
      foundersGroup: 'Founders & Co-Founders',
      directorsGroup: 'Directors & Branch Managers',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      promiseLabel: "Promoters' Promise",
      promiseQuote:
        '"Our success is built on the trust of local families, contractors, and farmers. We treat every customer with honesty, fair prices, and the best quality materials."',
      boardLabel: 'Board of Directors & Promoters',
      boardLocation: 'Gangavathi, Karnataka',
    },
    locations: {
      badgePrefix: 'Our',
      badgeSuffix: 'Regional Hubs in Karnataka',
      heading: 'Our Locations.',
      headingHighlight: 'Closer to Your Building Site.',
      subtitlePrefix: 'With strategic branches across',
      subtitleSuffix: 'we deliver materials quickly with minimal transport cost.',
      branchLabel: 'Branch',
      activeBusinesses: 'Active Singam Businesses at this Branch:',
      facilities: 'Facilities & Equipment',
      serviceArea: 'Delivery & Service Area',
      directions: 'Open Directions in Google Maps',
      contactBranch: 'Contact',
      branchSuffix: 'Branch',
      liveMap: 'Live Map',
      photo: 'Photo',
      directionsShort: 'Directions',
      sameDayDelivery: 'Same-day local site delivery available.',
      connectedRoutes: 'Connected Daily Routes:',
      allPrefix: 'All',
      hubsOpenSuffix: 'branch hubs stocked & open Monday–Saturday',
    },
    contact: {
      badge: 'Contact Us & Price Quotes',
      heading: 'Get in Touch.',
      headingHighlight: 'We Are Here to Help.',
      subtitle:
        'Need steel prices, paint colour advice, cement delivery, or rice supplies? Fill the simple form below or call our office directly.',
      officeBadge: 'Main Corporate Office',
      corporateOfficeSuffix: 'Corporate Office',
      officeSubtitle: 'Gangavathi Head Office & Commercial Sales Desk',
      officeAddress: 'Office Address',
      callDirectly: 'Call Us Directly',
      generalOfficeLabel: 'General Office:',
      whatsappLabel: 'WhatsApp:',
      emailLabel: 'Email',
      workingHours: 'Working Hours',
      hoursText: 'Monday to Saturday: 8:30 AM to 8:00 PM',
      urgentText: 'Urgent construction site deliveries coordinated 24/7.',
      quickDeptsTitle: 'Quick Department Contacts',
      depts: [
        { label: 'Singam Colours (Paints):', email: 'colours@singamgroups.com' },
        { label: 'Singam Steels & Cement:', email: 'steel@singamgroups.com' },
        { label: 'Singam Developers (Plots):', email: 'realty@singamgroups.com' },
        { label: 'Rice Mill & Commodities:', email: 'rice@singamgroups.com' },
      ],
      formTitle: 'Send a Quick Inquiry',
      formSub: 'Tell us what you need and our team will call you back with best rates.',
      yourName: 'Your Name *',
      namePlaceholder: 'e.g. Ramesh Patil',
      mobileLabel: 'Your Mobile Number (+91) *',
      mobilePlaceholder: 'e.g. 98450 12345',
      emailOptional: 'Email Address (Optional)',
      emailPlaceholder: 'e.g. ramesh@gmail.com',
      selectBusiness: 'Select Business *',
      generalAllOption: 'General / All Singam Groups',
      whatNeedLabel: 'What do you need? *',
      inquiryTypes: [
        {
          value: 'Building Materials Price Quote (Steel / Cement / Paint)',
          label: 'Building Materials Price Quote (Steel / Cement / Paint)',
        },
        {
          value: 'Shop Dealership / Retail Sub-Dealer Inquiry',
          label: 'Shop Dealership / Retail Sub-Dealer Inquiry',
        },
        {
          value: 'Residential Plot or Shop Booking (Singam Developers)',
          label: 'Residential Plot or Shop Booking (Singam Developers)',
        },
        {
          value: 'Wholesale Rice Order / Farmer Paddy Supply',
          label: 'Wholesale Rice Order / Farmer Paddy Supply',
        },
        {
          value: 'Other Questions / General Help',
          label: 'Other Questions / General Help',
        },
      ],
      detailsLabel: 'Requirement Details *',
      detailsPlaceholder:
        'Please mention your required quantity (e.g., 5 tons TMT steel, 100 bags cement, 50 litres paint) and your building location...',
      privacyNote: 'Your phone number is safe with us.',
      sendingBtn: 'Sending Message...',
      submitBtn: 'Submit Inquiry',
      successTitle: 'Message Sent Successfully!',
      successPart1: 'Thank you! Your inquiry for',
      successPart2: 'has been received by our corporate team. Our sales desk will call',
      successPart3: 'shortly.',
      sendAnother: 'Send Another Message',
    },
    footer: {
      narrativeSuffix:
        'is a trusted multi-sector business family based in Gangavathi, Karnataka. We provide genuine building steel, cement, Singam Colours paints, approved land layouts, laser-cleaned Sona Masoori rice, and wholesale commodities.',
      ourPromise: 'Our Promise',
      promiseSub: 'Honest quality, direct factory prices, and friendly service across Karnataka.',
      ourWord: 'Our',
      businessesHeading: 'Businesses',
      hubsHeading: 'Branch Hubs',
      entitySingular: 'Entity',
      entityPlural: 'Entities',
      headOffice: 'Head Office Contact',
      corporateOfficeLabel: 'Corporate Office',
      backToTop: 'Back To Top',
      allRights: 'All Rights Reserved.',
      about: 'About Us',
      businesses: 'Businesses',
      contact: 'Contact',
      adminPortal: 'Admin Portal',
      trustedTag: 'Trusted Business Group in Karnataka',
    },
    floating: {
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
      getQuote: 'Get Quote',
      whatsappTooltip: 'Chat on WhatsApp',
      whatsappMessage: 'Hello Singam Groups, I would like to inquire about a price quote.',
    },
  },
  kn: {
    nav: {
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      businesses: 'ವ್ಯವಹಾರಗಳು',
      leadership: 'ನಾಯಕತ್ವ',
      locations: 'ಶಾಖೆಗಳು',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      partner: 'ಪಾಲುದಾರರಾಗಿ',
      exploreGrid: 'ಎಲ್ಲಾ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ',
      ourBusinesses: 'ನಮ್ಮ ಸಮೂಹ ಸಂಸ್ಥೆಗಳು',
      megaSubtitle:
        'ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಸ್ಟೀಲ್, ಅಲಂಕಾರಿಕ ಪೇಂಟ್ಸ್, ಅನುಮೋದಿತ ನಿವೇಶನಗಳು, ಸಿಮೆಂಟ್ ಮತ್ತು ಶುದ್ಧ ಸೋನಾ ಮಸೂರಿ ಅಕ್ಕಿ',
      companySingular: 'ಸಂಸ್ಥೆ',
      companyPlural: 'ಸಂಸ್ಥೆಗಳು',
      searchTitle: 'ವ್ಯವಹಾರಗಳನ್ನು ಹುಡುಕಿ',
    },
    hero: {
      ourPurpose: 'ನಮ್ಮ ಉದ್ದೇಶ',
      ourBusinesses: 'ನಮ್ಮ ವ್ಯವಹಾರಗಳು',
      aboutGroup: 'ಬಗ್ಗೆ',
      overviewPrefix:
        'ಆಧುನಿಕ ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ಉನ್ನತ ದರ್ಜೆಯ ಸ್ಟೀಲ್ ಮತ್ತು ಪ್ರೀಮಿಯಂ ವಾಲ್ ಪೇಂಟ್‌ಗಳ ಪೂರೈಕೆಯಿಂದ ಹಿಡಿದು ಸ್ಥಳೀಯ ಭತ್ತದ ರೈತರಿಗೆ ಬೆಂಬಲ ಮತ್ತು ಸ್ಪಷ್ಟ ದಾಖಲೆಯ ವಸತಿ ಸಮುದಾಯಗಳ ಅಭಿವೃದ್ಧಿಯವರೆಗೆ,',
      overviewMiddle: 'ಕರ್ನಾಟಕದ ಪ್ರಗತಿಯಲ್ಲಿ ಮುಂಚೂಣಿಯಲ್ಲಿದೆ. ನಮ್ಮ',
      overviewSuffix:
        'ಸಂಸ್ಥೆಗಳ ಮೂಲಕ ಶಾಶ್ವತ ಮೌಲ್ಯ, ಸಮುದಾಯ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಸುಸ್ಥಿರ ಭವಿಷ್ಯ ನಿರ್ಮಾಣಕ್ಕೆ ನಾವು ಬದ್ಧರಾಗಿದ್ದೇವೆ.',
      featuredBrand: 'ಸಿಂಗಮ್',
      featuredBrandSub: 'ಸ್ಟೀಲ್ಸ್',
      featuredTitle: 'ಜವಾಬ್ದಾರಿಯುತವಾಗಿ ಉತ್ಕೃಷ್ಟ ಸ್ಟೀಲ್ ಪೂರೈಕೆ',
      featuredDesc:
        'ಸಿಂಗಮ್ ಸ್ಟೀಲ್ಸ್ ಉತ್ತರ ಕರ್ನಾಟಕದ ವಿಶ್ವಾಸಾರ್ಹ Fe-550D TMT ಕಬ್ಬಿಣ, ಸ್ಟ್ರಕ್ಚರಲ್ ಬೀಮ್ಸ್ ಮತ್ತು MS ಪೈಪ್‌ಗಳ ಪ್ರಮುಖ ವಿತರಕವಾಗಿದೆ. 100% ಡಿಜಿಟಲ್ ತೂಕದ ನಿಖರತೆ ಮತ್ತು ಅದೇ ದಿನದ ಡೆಲಿವರಿಯೊಂದಿಗೆ ಪ್ರಮುಖ ಮೂಲಸೌಕರ್ಯ, ವಸತಿ ಕಟ್ಟಡಗಳು ಮತ್ತು ಗ್ರಾಮೀಣ ಅಭಿವೃದ್ಧಿಗೆ ಸ್ಟೀಲ್ ಪೂರೈಸುತ್ತೇವೆ.',
      featuredCta: 'ಸ್ಟೀಲ್ ವಿವರಗಳನ್ನು ನೋಡಿ',
      featuredQuote: 'ಸ್ಟೀಲ್ ದರ ಪಟ್ಟಿ ಪಡೆಯಿರಿ →',
      gangavathiHq: 'ಗಂಗಾವತಿ ಪ್ರಧಾನ ಕಚೇರಿ',
      kampliYard: 'ಕಂಪ್ಲಿ ಯಾರ್ಡ್',
      isCertified: '▲ IS ಪ್ರಮಾಣಿತ',
      cardDesc: 'ಕಂಪ್ಯೂಟರ್ ತೂಕದ ನಿಖರ ಸ್ಲಿಪ್‌ಗಳೊಂದಿಗೆ ನೇರ ಕಾರ್ಖಾನೆಯ TMT ಕಬ್ಬಿಣ.',
      stockYardLabel: 'ಸ್ಟಾಕ್ ಯಾರ್ಡ್: 45,000+ ಚ.ಅಡಿ',
      dispatchActive: '● ಡೆಲಿವರಿ ಸಕ್ರಿಯವಾಗಿದೆ',
    },
    trust: {
      badge: 'ಪ್ರಮಾಣಿತ ಗುಣಮಟ್ಟ ಮತ್ತು ಭರವಸೆ',
      title: 'ಸಾವಿರಾರು ಗ್ರಾಹಕರು ಸಿಂಗಮ್ ಗ್ರೂಪ್ಸ್ ಅನ್ನು ಏಕೆ ನಂಬುತ್ತಾರೆ',
      items: [
        { title: 'IS 500D / 550D ಸ್ಟೀಲ್', desc: 'ನೇರ ಕಾರ್ಖಾನೆಯ TMT ಕಬ್ಬಿಣ' },
        { title: 'ಡಿಜಿಟಲ್ ತೂಕದ ಯಂತ್ರ', desc: '100% ನಿಖರ ತೂಕದ ಸ್ಲಿಪ್‌ಗಳು' },
        { title: 'KUDA & RERA ನಿವೇಶನಗಳು', desc: 'ಸ್ಪಷ್ಟ ದಾಖಲೆಗಳು ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಾಲ' },
        { title: 'ಲೇಸರ್ ಸೋರ್ಟೆಕ್ಸ್ ಅಕ್ಕಿ', desc: 'ಕಲ್ಲು ರಹಿತ ಶುದ್ಧ ಸೋನಾ ಮಸೂರಿ' },
        { title: '5,000+ ಪೇಂಟ್ ಬಣ್ಣಗಳು', desc: '2 ನಿಮಿಷದಲ್ಲಿ ಕಂಪ್ಯೂಟರ್ ಮಿಶ್ರಣ' },
        { title: 'ಅದೇ ದಿನ ಡೆಲಿವರಿ', desc: '4 ಕೇಂದ್ರಗಳಿಂದ ವೇಗದ ಸಾಗಣೆ' },
      ],
    },
    about: {
      badge: 'ನಮ್ಮ ಪರಂಪರೆ ಮತ್ತು ಮೌಲ್ಯಗಳು',
      subtitle:
        'ಒಂದು ಸರಳ ಭರವಸೆ: ಪ್ರಾಮಾಣಿಕ ಗುಣಮಟ್ಟದ ವಸ್ತುಗಳು, ನ್ಯಾಯಯುತ ದರಗಳು ಮತ್ತು ಪ್ರತಿಯೊಬ್ಬ ಗ್ರಾಹಕರಿಗೂ ವೈಯಕ್ತಿಕ ಕಾಳಜಿ.',
      mottoLabel: 'ನಮ್ಮ ಮೂಲ ಮಂತ್ರ',
      mottoSub: 'ನೀವು ನಮ್ಮೊಂದಿಗೆ ಬಲವಾದ ಮನೆ ಅಥವಾ ವ್ಯವಹಾರ ಕಟ್ಟಿದಾಗ, ಇಡೀ ಸಮುದಾಯ ಬೆಳೆಯುತ್ತದೆ.',
      meetLeadership: 'ನಮ್ಮ ಸಂಸ್ಥಾಪಕರು ಮತ್ತು ನಾಯಕರನ್ನು ಭೇಟಿಯಾಗಿ',
      viewHubs: 'ನಮ್ಮ ಶಾಖೆಗಳನ್ನು ನೋಡಿ',
      collage: [
        { tag: 'ಕಾರ್ಪೊರೇಟ್ ಪ್ರಧಾನ ಕಚೇರಿ', title: 'ಸಿಂಗಮ್ ಕಲರ್ಸ್ ಕಚೇರಿ' },
        { tag: 'ಬಲವಾದ ಕಟ್ಟಡ ಸ್ಟೀಲ್', title: 'ಸಿಂಗಮ್ ಸ್ಟೀಲ್ಸ್ ಯಾರ್ಡ್' },
        { tag: 'ಕಾನೂನುಬದ್ಧ ಮನೆ ನಿವೇಶನಗಳು', title: 'ಸಿಂಗಮ್ ಡೆವಲಪರ್ಸ್' },
        { tag: 'ಸ್ವಚ್ಛ ಸೋರ್ಟೆಕ್ಸ್ ಅಕ್ಕಿ', title: 'ಸಿಂಗಮ್ ರೈಸ್ ಮಿಲ್' },
      ],
      collageBannerTitle: 'ಒಂದೇ ವಿಶ್ವಾಸಾರ್ಹ ಸಮೂಹದಲ್ಲಿ ಎಲ್ಲಾ ಸಾಮಗ್ರಿಗಳು',
      collageBannerSub: 'ಗಂಗಾವತಿ, ಕಂಪ್ಲಿ, ಬಸಾಪಟ್ಟಣ ಮತ್ತು ಹಗರಿಬೊಮ್ಮನಹಳ್ಳಿಯಲ್ಲಿ ವೇಗದ ಡೆಲಿವರಿ.',
    },
    businesses: {
      badge: 'ನಮ್ಮ ಸಮೂಹ ಸಂಸ್ಥೆಗಳು',
      headingPrefix: 'ನಮ್ಮ',
      headingSuffix: 'ವ್ಯವಹಾರಗಳು.',
      headingHighlight: 'ಗುಣಮಟ್ಟದ ಭರವಸೆ.',
      subtitle:
        'ಉತ್ಪನ್ನಗಳು, ಡೆಲಿವರಿ ಸೌಲಭ್ಯ ಮತ್ತು ನೇರ ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳನ್ನು ನೋಡಲು ಕೆಳಗಿನ ಯಾವುದೇ ಸಂಸ್ಥೆಯನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.',
      searchPlaceholder: 'ಸ್ಟೀಲ್, ಪೇಂಟ್, ಸಿಮೆಂಟ್, ಅಕ್ಕಿ ಹುಡುಕಿ...',
      clear: 'ಅಳಿಸಿ',
      allLabel: 'ಎಲ್ಲಾ',
      emptyMsg: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಸಂಸ್ಥೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      resetFilters: 'ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ',
      viewDetails: 'ವಿವರ ನೋಡಿ',
      keyOfferings: 'ಪ್ರಮುಖ ಸೇವೆಗಳು:',
      bannerTitle: 'ಮನೆ, ಅಂಗಡಿ ಅಥವಾ ವಾಣಿಜ್ಯ ಕಟ್ಟಡ ನಿರ್ಮಿಸುತ್ತಿದ್ದೀರಾ?',
      bannerSub:
        'TMT ಸ್ಟೀಲ್, ಸಿಮೆಂಟ್ ಚೀಲಗಳು ಮತ್ತು ಪೇಂಟ್‌ಗಳನ್ನು ಒಂದೇ ಬಿಲ್‌ನಲ್ಲಿ ವಿಶೇಷ ರಿಯಾಯಿತಿಯೊಂದಿಗೆ ಪಡೆಯಿರಿ.',
      requestQuote: 'ದರ ಪಟ್ಟಿ ಕೇಳಿ',
    },
    detailModal: {
      aboutBusiness: 'ಈ ಸಂಸ್ಥೆಯ ಬಗ್ಗೆ',
      productsServices: 'ಲಭ್ಯವಿರುವ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಸೇವೆಗಳು',
      branchContact: 'ಶಾಖೆಯ ಸಂಪರ್ಕ ಮತ್ತು ವಿಳಾಸ',
      openMap: 'ಮ್ಯಾಪ್ ನೋಡಿ',
      facilityCapacity: 'ಸೌಲಭ್ಯ ಮತ್ತು ದಾಸ್ತಾನು ಸಾಮರ್ಥ್ಯ',
      guaranteedBy: 'ಸಿಂಗಮ್ ಗ್ರೂಪ್ಸ್ ಭರವಸೆ:',
      locationHub: 'ಶಾಖಾ ಕೇಂದ್ರ:',
      close: 'ಮುಚ್ಚಿ',
      inquireBtn: 'ಈ ಸಂಸ್ಥೆಯ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ',
    },
    partnerModal: {
      title: 'ಸಿಂಗಮ್ ಗ್ರೂಪ್ಸ್‌ನೊಂದಿಗೆ ಪಾಲುದಾರರಾಗಿ',
      subtitle: 'ಅಧಿಕೃತ ಡೀಲರ್‌ಶಿಪ್, ಗುತ್ತಿಗೆದಾರರ ಕ್ರೆಡಿಟ್ ಮತ್ತು ಪೂರೈಕೆದಾರ ಪಾಲುದಾರಿಕೆ',
      successTitle: 'ಪಾಲುದಾರಿಕೆ ವಿನಂತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ!',
      successDesc:
        'ಸಿಂಗಮ್ ಗ್ರೂಪ್ಸ್‌ನೊಂದಿಗೆ ಪಾಲುದಾರರಾಗಲು ಆಸಕ್ತಿ ತೋರಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ನಮ್ಮ ವ್ಯವಸ್ಥಾಪಕರು 24 ಗಂಟೆಗಳ ಒಳಗೆ ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.',
      closeWindow: 'ವಿಂಡೋ ಮುಚ್ಚಿ',
      yourName: 'ನಿಮ್ಮ ಹೆಸರು *',
      namePlaceholder: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
      firmName: 'ಸಂಸ್ಥೆ ಅಥವಾ ಅಂಗಡಿಯ ಹೆಸರು',
      firmPlaceholder: 'ಉದಾ. ಪಾಟೀಲ್ ಟ್ರೇಡರ್ಸ್',
      phoneLabel: 'ಸಂಪರ್ಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (+91) *',
      phonePlaceholder: 'ಉದಾ. 98450 12345',
      cityLabel: 'ನಗರ / ಪಟ್ಟಣ / ಗ್ರಾಮ *',
      cityPlaceholder: 'ಉದಾ. ಗಂಗಾವತಿ, ಕಂಪ್ಲಿ, ಬಳ್ಳಾರಿ',
      typeLabel: 'ಪಾಲುದಾರಿಕೆಯ ಪ್ರಕಾರ *',
      types: [
        {
          value: 'Builder & Contractor Supply Credit Line',
          label: 'ನಿರ್ಮಾಣಕಾರರು ಮತ್ತು ಗುತ್ತಿಗೆದಾರರ ಸಾಮಗ್ರಿ ಕ್ರೆಡಿಟ್ ಸೌಲಭ್ಯ',
        },
        {
          value: 'Authorized Retail Dealer (Singam Colours / Steel / Cement)',
          label: 'ಅಧಿಕೃತ ಚಿಲ್ಲರೆ ಡೀಲರ್ (ಸಿಂಗಮ್ ಕಲರ್ಸ್ / ಸ್ಟೀಲ್ / ಸಿಮೆಂಟ್)',
        },
        {
          value: 'Land Development / Joint Venture (Singam Developers)',
          label: 'ಭೂ ಅಭಿವೃದ್ಧಿ / ಜಂಟಿ ಯೋಜನೆ (ಸಿಂಗಮ್ ಡೆವಲಪರ್ಸ್)',
        },
        {
          value: 'Farmer Group Paddy Supply Association (Singam Rice)',
          label: 'ರೈತ ಸಂಘ ಭತ್ತ ಪೂರೈಕೆ ಸಹಭಾಗಿತ್ವ (ಸಿಂಗಮ್ ರೈಸ್)',
        },
        {
          value: 'Transport Truck Fleet Partnership',
          label: 'ಸಾರಿಗೆ ಟ್ರಕ್ ವಾಹನ ಪಾಲುದಾರಿಕೆ',
        },
      ],
      notesLabel: 'ಸಂಕ್ಷಿಪ್ತ ಸಂದೇಶ',
      notesPlaceholder: 'ನಿಮ್ಮ ವ್ಯವಹಾರ ಅಥವಾ ಮಾಸಿಕ ಅಗತ್ಯತೆಯ ಬಗ್ಗೆ ತಿಳಿಸಿ...',
      confidentialNote: 'ಗೌಪ್ಯ ನೇರ ಪಾಲುದಾರಿಕೆ ಪರಿಶೀಲನೆ',
      submitting: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
      submitBtn: 'ಪಾಲುದಾರಿಕೆ ವಿನಂತಿ ಕಳುಹಿಸಿ',
    },
    testimonials: {
      badge: 'ಗ್ರಾಹಕರು ಮತ್ತು ಪಾಲುದಾರರ ಅನುಭವ',
      heading: 'ಕುಟುಂಬಗಳು, ಗುತ್ತಿಗೆದಾರರು',
      headingHighlight: 'ಮತ್ತು ರೈತರ ನಂಬಿಕೆ.',
      subtitle:
        'ಸಿಂಗಮ್ ಗ್ರೂಪ್ಸ್‌ನೊಂದಿಗೆ ಪ್ರತಿದಿನ ಬೆಳೆಯುತ್ತಿರುವ ಕಟ್ಟಡ ನಿರ್ಮಾಣಕಾರರು, ಮನೆ ಮಾಲೀಕರು ಮತ್ತು ರೈತರ ಮಾತುಗಳು.',
    },
    leadership: {
      badge: 'ಸಮೂಹ ನಾಯಕತ್ವ ಮತ್ತು ಆಡಳಿತ',
      heading: 'ನಮ್ಮ ನಾಯಕತ್ವವನ್ನು ಭೇಟಿಯಾಗಿ.',
      headingHighlight: 'ದಶಕಗಳ ನಂಬಿಕೆ.',
      subtitleMiddle:
        'ಪೇಂಟ್ಸ್, ಸ್ಟೀಲ್, ಸಿಮೆಂಟ್, ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಮತ್ತು ಕೃಷಿ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಅನುಭವಿ ಸಂಸ್ಥಾಪಕರು, ನಿರ್ದೇಶಕರು ಮತ್ತು ಶಾಖಾ ವ್ಯವಸ್ಥಾಪಕರಿಂದ ಮುನ್ನಡೆಸಲ್ಪಡುತ್ತಿದೆ.',
      foundersGroup: 'ಸಂಸ್ಥಾಪಕರು ಮತ್ತು ಸಹ-ಸಂಸ್ಥಾಪಕರು',
      directorsGroup: 'ನಿರ್ದೇಶಕರು ಮತ್ತು ಶಾಖಾ ವ್ಯವಸ್ಥಾಪಕರು',
      emailLabel: 'ಇಮೇಲ್',
      linkedinLabel: 'ಲಿಂಕ್ಡ್‌ಇನ್',
      promiseLabel: 'ಸಂಸ್ಥಾಪಕರ ಭರವಸೆ',
      promiseQuote:
        '"ನಮ್ಮ ಯಶಸ್ಸು ಸ್ಥಳೀಯ ಕುಟುಂಬಗಳು, ಗುತ್ತಿಗೆದಾರರು ಮತ್ತು ರೈತರ ನಂಬಿಕೆಯ ಮೇಲೆ ನಿಂತಿದೆ. ಪ್ರತಿಯೊಬ್ಬ ಗ್ರಾಹಕರನ್ನು ಪ್ರಾಮಾಣಿಕತೆ ಮತ್ತು ಉತ್ತಮ ಗುಣಮಟ್ಟದೊಂದಿಗೆ ಸೇವೆ ಮಾಡುತ್ತೇವೆ."',
      boardLabel: 'ನಿರ್ದೇಶಕರ ಮಂಡಳಿ ಮತ್ತು ಪ್ರವರ್ತಕರು',
      boardLocation: 'ಗಂಗಾವತಿ, ಕರ್ನಾಟಕ',
    },
    locations: {
      badgePrefix: 'ಕರ್ನಾಟಕದಲ್ಲಿ ನಮ್ಮ',
      badgeSuffix: 'ಪ್ರಾದೇಶಿಕ ಶಾಖೆಗಳು',
      heading: 'ನಮ್ಮ ಶಾಖೆಗಳು.',
      headingHighlight: 'ನಿಮ್ಮ ನಿರ್ಮಾಣ ಸ್ಥಳಕ್ಕೆ ಹತ್ತಿರ.',
      subtitlePrefix: 'ನಮ್ಮ ಕಾರ್ಯತಂತ್ರದ ಶಾಖೆಗಳಾದ',
      subtitleSuffix: 'ಮೂಲಕ ಕಡಿಮೆ ಸಾಗಣೆ ವೆಚ್ಚದಲ್ಲಿ ತ್ವರಿತವಾಗಿ ಸಾಮಗ್ರಿಗಳನ್ನು ತಲುಪಿಸುತ್ತೇವೆ.',
      branchLabel: 'ಶಾಖೆ',
      activeBusinesses: 'ಈ ಶಾಖೆಯಲ್ಲಿ ಲಭ್ಯವಿರುವ ಸಂಸ್ಥೆಗಳು:',
      facilities: 'ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಉಪಕರಣಗಳು',
      serviceArea: 'ಡೆಲಿವರಿ ಮತ್ತು ಸೇವಾ ವ್ಯಾಪ್ತಿ',
      directions: 'Google Maps ನಲ್ಲಿ ದಾರಿ ನೋಡಿ',
      contactBranch: 'ಸಂಪರ್ಕಿಸಿ',
      branchSuffix: 'ಶಾಖೆ',
      liveMap: 'ಲೈವ್ ಮ್ಯಾಪ್',
      photo: 'ಫೋಟೋ',
      directionsShort: 'ದಾರಿ ನೋಡಿ',
      sameDayDelivery: 'ಸ್ಥಳೀಯ ನಿರ್ಮಾಣ ಸ್ಥಳಗಳಿಗೆ ಅದೇ ದಿನ ಡೆಲಿವರಿ ಲಭ್ಯವಿದೆ.',
      connectedRoutes: 'ದೈನಂದಿನ ಸಂಪರ್ಕ ಮಾರ್ಗಗಳು:',
      allPrefix: 'ಎಲ್ಲಾ',
      hubsOpenSuffix: 'ಶಾಖೆಗಳು ಸೋಮವಾರ–ಶನಿವಾರ ತೆರೆದಿರುತ್ತವೆ',
    },
    contact: {
      badge: 'ಸಂಪರ್ಕ ಮತ್ತು ದರ ಪಟ್ಟಿ',
      heading: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      headingHighlight: 'ಸಹಾಯ ಮಾಡಲು ಸಿದ್ಧ.',
      subtitle:
        'ಸ್ಟೀಲ್ ದರ, ಪೇಂಟ್ ಬಣ್ಣಗಳ ಸಲಹೆ, ಸಿಮೆಂಟ್ ಅಥವಾ ಅಕ್ಕಿ ಪೂರೈಕೆಗಾಗಿ ಕೆಳಗಿನ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ ಅಥವಾ ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ.',
      officeBadge: 'ಮುಖ್ಯ ಕಾರ್ಪೊರೇಟ್ ಕಚೇರಿ',
      corporateOfficeSuffix: 'ಕಾರ್ಪೊರೇಟ್ ಕಚೇರಿ',
      officeSubtitle: 'ಗಂಗಾವತಿ ಪ್ರಧಾನ ಕಚೇರಿ ಮತ್ತು ಮಾರಾಟ ವಿಭಾಗ',
      officeAddress: 'ಕಚೇರಿ ವಿಳಾಸ',
      callDirectly: 'ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ',
      generalOfficeLabel: 'ಮುಖ್ಯ ಕಚೇರಿ:',
      whatsappLabel: 'WhatsApp:',
      emailLabel: 'ಇಮೇಲ್',
      workingHours: 'ಕೆಲಸದ ಸಮಯ',
      hoursText: 'ಸೋಮವಾರದಿಂದ ಶನಿವಾರ: ಬೆಳಿಗ್ಗೆ 8:30 ರಿಂದ ರಾತ್ರಿ 8:00',
      urgentText: 'ತುರ್ತು ನಿರ್ಮಾಣ ಸ್ಥಳ ಡೆಲಿವರಿ ಸೇವೆ 24/7 ಲಭ್ಯ.',
      quickDeptsTitle: 'ವಿಭಾಗಗಳ ನೇರ ಸಂಪರ್ಕ',
      depts: [
        { label: 'ಸಿಂಗಮ್ ಕಲರ್ಸ್ (ಪೇಂಟ್ಸ್):', email: 'colours@singamgroups.com' },
        { label: 'ಸಿಂಗಮ್ ಸ್ಟೀಲ್ಸ್ ಮತ್ತು ಸಿಮೆಂಟ್:', email: 'steel@singamgroups.com' },
        { label: 'ಸಿಂಗಮ್ ಡೆವಲಪರ್ಸ್ (ನಿವೇಶನಗಳು):', email: 'realty@singamgroups.com' },
        { label: 'ರೈಸ್ ಮಿಲ್ ಮತ್ತು ಧಾನ್ಯಗಳು:', email: 'rice@singamgroups.com' },
      ],
      formTitle: 'ತ್ವರಿತ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      formSub: 'ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ತಿಳಿಸಿ, ನಮ್ಮ ತಂಡ ಉತ್ತಮ ದರಗಳೊಂದಿಗೆ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.',
      yourName: 'ನಿಮ್ಮ ಹೆಸರು *',
      namePlaceholder: 'ಉದಾ. ರಮೇಶ್ ಪಾಟೀಲ್',
      mobileLabel: 'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (+91) *',
      mobilePlaceholder: 'ಉದಾ. 98450 12345',
      emailOptional: 'ಇಮೇಲ್ ವಿಳಾಸ (ಐಚ್ಛಿಕ)',
      emailPlaceholder: 'ಉದಾ. ramesh@gmail.com',
      selectBusiness: 'ಸಂಸ್ಥೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ *',
      generalAllOption: 'ಸಾಮಾನ್ಯ / ಎಲ್ಲಾ ಸಿಂಗಮ್ ಗ್ರೂಪ್ಸ್',
      whatNeedLabel: 'ನಿಮಗೆ ಏನು ಬೇಕು? *',
      inquiryTypes: [
        {
          value: 'Building Materials Price Quote (Steel / Cement / Paint)',
          label: 'ಕಟ್ಟಡ ಸಾಮಗ್ರಿ ದರ ಪಟ್ಟಿ (ಸ್ಟೀಲ್ / ಸಿಮೆಂಟ್ / ಪೇಂಟ್)',
        },
        {
          value: 'Shop Dealership / Retail Sub-Dealer Inquiry',
          label: 'ಅಂಗಡಿ ಡೀಲರ್‌ಶಿಪ್ / ಚಿಲ್ಲರೆ ಸಬ್-ಡೀಲರ್ ವಿಚಾರಣೆ',
        },
        {
          value: 'Residential Plot or Shop Booking (Singam Developers)',
          label: 'ವಸತಿ ನಿವೇಶನ ಅಥವಾ ಅಂಗಡಿ ಬುಕಿಂಗ್ (ಸಿಂಗಮ್ ಡೆವಲಪರ್ಸ್)',
        },
        {
          value: 'Wholesale Rice Order / Farmer Paddy Supply',
          label: 'ಸಗಟು ಅಕ್ಕಿ ಆರ್ಡರ್ / ರೈತರ ಭತ್ತ ಪೂರೈಕೆ',
        },
        {
          value: 'Other Questions / General Help',
          label: 'ಇತರೆ ಪ್ರಶ್ನೆಗಳು / ಸಾಮಾನ್ಯ ಸಹಾಯ',
        },
      ],
      detailsLabel: 'ಅಗತ್ಯತೆಯ ವಿವರಗಳು *',
      detailsPlaceholder:
        'ದಯವಿಟ್ಟು ನಿಮಗೆ ಬೇಕಾದ ಪ್ರಮಾಣ (ಉದಾ. 5 ಟನ್ TMT ಸ್ಟೀಲ್, 100 ಚೀಲ ಸಿಮೆಂಟ್, 50 ಲೀಟರ್ ಪೇಂಟ್) ಮತ್ತು ಸ್ಥಳವನ್ನು ನಮೂದಿಸಿ...',
      privacyNote: 'ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆ ನಮ್ಮಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿದೆ.',
      sendingBtn: 'ಸಂದೇಶ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
      submitBtn: 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      successTitle: 'ಸಂದೇಶ ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ!',
      successPart1: 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ',
      successPart2: 'ವಿಚಾರಣೆಯನ್ನು ನಮ್ಮ ತಂಡ ಸ್ವೀಕರಿಸಿದೆ. ನಮ್ಮ ಮಾರಾಟ ವಿಭಾಗವು ಶೀಘ್ರದಲ್ಲೇ',
      successPart3: 'ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.',
      sendAnother: 'ಮತ್ತೊಂದು ಸಂದೇಶ ಕಳುಹಿಸಿ',
    },
    footer: {
      narrativeSuffix:
        'ಕರ್ನಾಟಕದ ಗಂಗಾವತಿ ಮೂಲದ ವಿಶ್ವಾಸಾರ್ಹ ಬಹು-ವಲಯ ಉದ್ಯಮ ಕುಟುಂಬವಾಗಿದೆ. ಅಸಲಿ ಕಟ್ಟಡ ಸ್ಟೀಲ್, ಸಿಮೆಂಟ್, ಸಿಂಗಮ್ ಕಲರ್ಸ್ ಪೇಂಟ್ಸ್, ಅನುಮೋದಿತ ನಿವೇಶನಗಳು, ಲೇಸರ್ ಸ್ವಚ್ಛ ಸೋನಾ ಮಸೂರಿ ಅಕ್ಕಿ ಮತ್ತು ಸಗಟು ಸರಕುಗಳನ್ನು ಒದಗಿಸುತ್ತೇವೆ.',
      ourPromise: 'ನಮ್ಮ ಭರವಸೆ',
      promiseSub: 'ಪ್ರಾಮಾಣಿಕ ಗುಣಮಟ್ಟ, ನೇರ ಕಾರ್ಖಾನೆ ದರ ಮತ್ತು ಸ್ನೇಹಪರ ಸೇವೆ.',
      ourWord: 'ನಮ್ಮ',
      businessesHeading: 'ಸಂಸ್ಥೆಗಳು',
      hubsHeading: 'ಶಾಖಾ ಕೇಂದ್ರಗಳು',
      entitySingular: 'ಸಂಸ್ಥೆ',
      entityPlural: 'ಸಂಸ್ಥೆಗಳು',
      headOffice: 'ಪ್ರಧಾನ ಕಚೇರಿ ಸಂಪರ್ಕ',
      corporateOfficeLabel: 'ಕಾರ್ಪೊರೇಟ್ ಕಚೇರಿ',
      backToTop: 'ಮೇಲಕ್ಕೆ ಹೋಗಿ',
      allRights: 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      businesses: 'ವ್ಯವಹಾರಗಳು',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      adminPortal: 'ಅಡ್ಮಿನ್ ಪೋರ್ಟಲ್',
      trustedTag: 'ಕರ್ನಾಟಕದ ವಿಶ್ವಾಸಾರ್ಹ ಸಮೂಹ ಸಂಸ್ಥೆ',
    },
    floating: {
      callNow: 'ಕರೆ ಮಾಡಿ',
      whatsapp: 'WhatsApp',
      getQuote: 'ದರ ಕೇಳಿ',
      whatsappTooltip: 'WhatsApp ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ',
      whatsappMessage: 'ನಮಸ್ಕಾರ ಸಿಂಗಮ್ ಗ್ರೂಪ್ಸ್, ನನಗೆ ದರ ಪಟ್ಟಿ (Price Quote) ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.',
    },
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('singam_lang') === 'kn' ? 'kn' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('singam_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'kn' : 'en'));
  }, []);

  const kd = useCallback((text) => translateDataText(text, lang), [lang]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, kd }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
