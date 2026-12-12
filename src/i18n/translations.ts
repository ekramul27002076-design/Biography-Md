import type { Language, LifestyleWidgetKey, MainWidgetKey, ThemePreset } from '../types/portfolio';

export const LIFESTYLE_WIDGET_ORDER: LifestyleWidgetKey[] = [
  'dreams_goals',
  'favorite_movies',
  'favorite_animes',
  'favorite_colors',
  'favorite_dramas',
  'favorite_foods',
  'travel_history',
  'favorite_persons',
  'loving_person',
  'people_who_know_me',
];

export const MAIN_WIDGET_ORDER: MainWidgetKey[] = [
  'personalInfo',
  'education',
  'achievements',
  'projects',
  'cv',
  'moments',
];

export interface TranslationBundle {
  app: {
    loading: string;
    loadErrorTitle: string;
    retry: string;
    allRightsReserved: string;
  };
  nav: {
    overview: string;
    portfolio: string;
    lifestyle: string;
    contact: string;
    menu: string;
    shareQr: string;
    adminAccess: string;
    adminDashboard: string;
    language: string;
  };
  hero: {
    liveStatus: string;
    defaultStatus: string;
    cycleStatusHint: string;
    saveContact: string;
    copyLink: string;
    linkCopied: string;
    copyFailed: string;
    vcfDownloaded: string;
    shareProfile: string;
    openQrAria: string;
    bookAppointment: string;
    sendMessage: string;
    demoBanner: string;
    connectHeadline: string;
    connectFallbackNote: string;
  };
  sections: {
    coreBentoTitle: string;
    coreBentoSubtitle: string;
    lifestyleTitle: string;
    lifestyleSubtitle: string;
    contactTitle: string;
    contactSubtitle: string;
  };
  widgets: Record<MainWidgetKey | LifestyleWidgetKey, { title: string; subtitle: string }>;
  personal: {
    fullName: string;
    nickname: string;
    sex: string;
    sexValues: Record<'Male' | 'Female' | 'Other', string>;
    fatherName: string;
    motherName: string;
    birthday: string;
    siblings: string;
    bloodGroup: string;
    presentAddress: string;
    permanentAddress: string;
  };
  education: {
    examName: string;
    board: string;
    year: string;
    gpa: string;
    institution: string;
    group: string;
  };
  projects: {
    all: string;
    photos: string;
    videos: string;
    others: string;
    visitLink: string;
  };
  cv: {
    previewTitle: string;
    openPdf: string;
    downloadPdf: string;
    noPdfUploaded: string;
  };
  contact: {
    callNow: string;
    whatsapp: string;
    facebook: string;
    instagram: string;
    instantChat: string;
    socialProfile: string;
    visualUpdates: string;
    appointmentTab: string;
    messageTab: string;
    yourName: string;
    contactInfo: string;
    contactPlaceholder: string;
    date: string;
    time: string;
    subject: string;
    messageLabel: string;
    submitAppointment: string;
    submitMessage: string;
    submitting: string;
    appointmentSuccess: string;
    messageSuccess: string;
    submitAnotherApt: string;
    sendAnotherMsg: string;
    appointmentsDisabled: string;
    cooldownNotice: string;
    aptValidationError: string;
    msgValidationError: string;
  };
  admin: {
    gateTitle: string;
    gateSubtitle: string;
    checkingGate: string;
    firstRunNote: string;
    enterPinNote: string;
    createPinLabel: string;
    enterPinLabel: string;
    confirmPinLabel: string;
    pinMismatch: string;
    lockedOut: string;
    remainingAttempts: string;
    verifyPinBtn: string;
    savePinBtn: string;
    verifying: string;
    pinVerifiedMsg: string;
    signedInAs: string;
    openDashboard: string;
    accessDeniedPrefix: string;
    signOutSwitch: string;
    signInGoogle: string;
    authenticating: string;
    pinServiceUnavailable: string;
    pinVerifyFailed: string;
    pinVerifyNetworkError: string;
    googleSignInFailed: string;
    consoleBadge: string;
    livePreview: string;
    livePreviewOn: string;
    saveChanges: string;
    saving: string;
    logout: string;
    tabProfile: string;
    tabContact: string;
    tabVisibility: string;
    tabContent: string;
    tabInbox: string;
    tabSecurity: string;
    uploadPhotoBtn: string;
    uploading: string;
    uploadingShort: string;
    removePhotoBtn: string;
    uploadCvBtn: string;
    brandName: string;
    tagline: string;
    statusesLabel: string;
    shortBio: string;
    phoneLabel: string;
    whatsappLabel: string;
    publicEmailLabel: string;
    facebookLabel: string;
    instagramLabel: string;
    slotNoteLabel: string;
    enableAppointments: string;
    themePresetsTitle: string;
    themePresets: Record<ThemePreset, { label: string; desc: string }>;
    customAccentLabel: string;
    coreWidgetsTitle: string;
    lifestyleWidgetsTitle: string;
    inboxTitle: string;
    loadingInbox: string;
    refresh: string;
    appointmentsCount: string;
    messagesCount: string;
    noAppointments: string;
    noMessages: string;
    atTimeWord: string;
    changePinTitle: string;
    changePinDesc: string;
    currentPinPlaceholder: string;
    newPinPlaceholder: string;
    updatePinBtn: string;
    updatingPin: string;
    backupTitle: string;
    exportBackup: string;
    importBackup: string;
    demoTitle: string;
    demoDesc: string;
    syncDemoBtn: string;
    clearDemoBtn: string;
    photoCleared: string;
    photoUploaded: string;
    photoUploadFailed: string;
    cvUploaded: string;
    cvUploadFailed: string;
    savedToast: string;
    saveFailed: string;
    draftDiscarded: string;
    inboxLoadFailed: string;
    backupExported: string;
    restoreTitle: string;
    restoreSuccess: string;
    invalidBackup: string;
    firebaseAuthRequired: string;
    pinUpdateFailed: string;
    pinUpdated: string;
    pinNetworkError: string;
    signedOutToast: string;
    deleteAppointmentTitle: string;
    deleteAppointmentConfirm: string;
    appointmentDeleted: string;
    appointmentUpdated: string;
    deleteMessageTitle: string;
    deleteMessageConfirm: string;
    messageDeleted: string;
    messageUpdated: string;
    syncDemoTitle: string;
    syncDemoDesc: string;
    syncDemoSuccess: string;
    clearDemoTitle: string;
    clearDemoDesc: string;
    clearDemoSuccess: string;
    actionFailed: string;
    statusLabels: Record<'pending' | 'confirmed' | 'completed' | 'cancelled' | 'new' | 'read' | 'replied' | 'archived', string>;
    collections: {
      tabEducation: string;
      tabAchievements: string;
      tabProjects: string;
      tabMoments: string;
      tabLifestyle: string;
      editEducation: string;
      addEducation: string;
      examPlaceholder: string;
      yearPlaceholder: string;
      gpaPlaceholder: string;
      visiblePublic: string;
      saveEntry: string;
      editAchievement: string;
      addAchievement: string;
      titlePlaceholder: string;
      issuerPlaceholder: string;
      yearShortPlaceholder: string;
      descriptionPlaceholder: string;
      uploadCertBtn: string;
      imageReady: string;
      saveAchievement: string;
      editProject: string;
      addProject: string;
      projectTitlePlaceholder: string;
      externalLinkPlaceholder: string;
      uploadMediaBtn: string;
      saveProject: string;
      editMoment: string;
      addMoment: string;
      momentTitlePlaceholder: string;
      dateLabelPlaceholder: string;
      locationPlaceholder: string;
      captionPlaceholder: string;
      uploadGalleryBtn: string;
      photoReady: string;
      saveMoment: string;
      selectLifestyleLabel: string;
      editItem: string;
      addToPrefix: string;
      subtitlePlaceholder: string;
      uploadImageBtn: string;
      saveItem: string;
      noEntriesInCategory: string;
      uploadSuccess: string;
      uploadFailed: string;
      eduSaved: string;
      achSaved: string;
      projSaved: string;
      momRequiredImage: string;
      momSaved: string;
      lifeSaved: string;
      saveFailed: string;
      demoDeleteNotice: string;
      deleteItemTitle: string;
      deleteItemPrefix: string;
      itemDeleted: string;
    };
  };
  common: {
    close: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    add: string;
    loading: string;
    emptyState: string;
    items: string;
    viewDetails: string;
    confirmDelete: string;
    previous: string;
    next: string;
  };
  filmstrip: {
    regionLabel: string;
    stripHeading: string;
    pauseHint: string;
    framesWord: string;
    openLightboxPrefix: string;
    adminTab: string;
    adminTitle: string;
    adminSubtitle: string;
    autoSavedNote: string;
    showOnPublic: string;
    hideNotice: string;
    uploadFromDevice: string;
    compressingPhotos: string;
    uploadMultipleHint: string;
    maxLimitReached: string;
    maxLimitBadge: string;
    optionalTitlePlaceholder: string;
    optionalCaptionPlaceholder: string;
    addByUrlBtn: string;
    photoUrlPlaceholder: string;
    restoreDemoBtn: string;
    restoreDemoConfirmTitle: string;
    restoreDemoConfirmDesc: string;
    restoreDemoSuccess: string;
    moveLeft: string;
    moveRight: string;
    deleteFrame: string;
    deleteConfirmTitle: string;
    deleteConfirmDesc: string;
    frameDeleted: string;
    uploadedToast: string;
    visibilityUpdated: string;
    emptyAdminState: string;
    titleFieldLabel: string;
    captionFieldLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    app: {
      loading: 'Loading biology MD Ekramul Islam...',
      loadErrorTitle: 'Unable to load portfolio',
      retry: 'Retry',
      allRightsReserved: 'All rights reserved.',
    },
    nav: {
      overview: 'Overview',
      portfolio: 'Portfolio',
      lifestyle: 'Lifestyle',
      contact: 'Contact',
      menu: 'Menu',
      shareQr: 'Share / QR',
      adminAccess: 'Admin Access',
      adminDashboard: 'Admin Dashboard',
      language: 'Language',
    },
    hero: {
      liveStatus: 'Live Status',
      defaultStatus: 'Biology Researcher',
      cycleStatusHint: 'Click to cycle live status',
      saveContact: 'Save Contact',
      copyLink: 'Copy Link',
      linkCopied: 'Link copied',
      copyFailed: 'Unable to copy link.',
      vcfDownloaded: 'Contact card (.vcf) downloaded.',
      shareProfile: 'Share Profile',
      openQrAria: 'Open QR Code',
      bookAppointment: 'Book Appointment',
      sendMessage: 'Send Message',
      demoBanner: 'Sample profile data active · Sign in as Admin to customize across all devices',
      connectHeadline: 'Connect & Schedule Directly',
      connectFallbackNote: 'Reach out for academic discussions, biology notes, or in-person appointments.',
    },
    sections: {
      coreBentoTitle: 'Core Profile & Credentials',
      coreBentoSubtitle: 'Select any bento card to inspect detailed records, certificates, works, and gallery.',
      lifestyleTitle: 'Lifestyle & Favorites',
      lifestyleSubtitle: 'Personal interests, inspirations, travel journal, and the people who shape the journey.',
      contactTitle: 'Direct Contact & Scheduling',
      contactSubtitle: 'Reach out directly via phone or social channels, book an appointment, or send a private message.',
    },
    widgets: {
      personalInfo: { title: 'Personal Information', subtitle: 'Identity, family & addresses' },
      education: { title: 'Education', subtitle: 'Academic degrees, boards & GPA' },
      achievements: { title: 'Achievements', subtitle: 'Certificates & honours' },
      projects: { title: 'Projects & Works', subtitle: 'Research, photos & media' },
      cv: { title: 'Curriculum Vitae', subtitle: 'PDF preview & download' },
      moments: { title: 'Moments Gallery', subtitle: 'Curated snapshots & lightbox' },
      dreams_goals: { title: 'Dream & Goals', subtitle: 'Vision & milestones' },
      favorite_movies: { title: 'Favorite Movies', subtitle: 'Cinema & storytelling' },
      favorite_animes: { title: 'Favorite Animes', subtitle: 'Animated worlds' },
      favorite_colors: { title: 'Favorite Colors', subtitle: 'Visual palette' },
      favorite_dramas: { title: 'Favorite Dramas', subtitle: 'Series & narratives' },
      favorite_foods: { title: 'Favorite Foods', subtitle: 'Flavors & dishes' },
      travel_history: { title: 'Travel History', subtitle: 'Places & expeditions' },
      favorite_persons: { title: 'Favorite Persons', subtitle: 'Mentors & icons' },
      loving_person: { title: 'Loving Person', subtitle: 'Closest to the heart' },
      people_who_know_me: { title: 'Those Who Know Me', subtitle: 'Friends & inner circle' },
    },
    personal: {
      fullName: 'Full Name',
      nickname: 'Nickname',
      sex: 'Sex',
      sexValues: { Male: 'Male', Female: 'Female', Other: 'Other' },
      fatherName: 'Father Name',
      motherName: 'Mother Name',
      birthday: 'Date of Birth',
      siblings: 'Siblings',
      bloodGroup: 'Blood Group',
      presentAddress: 'Present Address',
      permanentAddress: 'Permanent Address',
    },
    education: {
      examName: 'Exam / Degree',
      board: 'Board / University',
      year: 'Passing Year',
      gpa: 'GPA / Result',
      institution: 'Institution',
      group: 'Group / Major',
    },
    projects: {
      all: 'All',
      photos: 'Photos',
      videos: 'Videos',
      others: 'Others',
      visitLink: 'Open Link',
    },
    cv: {
      previewTitle: 'Curriculum Vitae Preview',
      openPdf: 'Open Full PDF',
      downloadPdf: 'Download CV',
      noPdfUploaded: 'No external PDF file uploaded yet. Upload your CV PDF from Admin Dashboard to enable live inline PDF viewing.',
    },
    contact: {
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
      facebook: 'Facebook',
      instagram: 'Instagram',
      instantChat: 'Instant chat',
      socialProfile: 'Social profile',
      visualUpdates: 'Visual updates',
      appointmentTab: 'Book an Appointment',
      messageTab: 'Send Message',
      yourName: 'Full Name',
      contactInfo: 'Phone or Email',
      contactPlaceholder: '+880 1XXX-XXXXXX or email@example.com',
      date: 'Preferred Date',
      time: 'Preferred Time',
      subject: 'Subject / Purpose',
      messageLabel: 'Your Message',
      submitAppointment: 'Confirm Appointment Request',
      submitMessage: 'Send Private Message',
      submitting: 'Sending...',
      appointmentSuccess: 'Appointment request submitted securely.',
      messageSuccess: 'Your message has been delivered securely.',
      submitAnotherApt: 'Submit another request',
      sendAnotherMsg: 'Send another message',
      appointmentsDisabled: 'Appointment booking is currently paused by the owner.',
      cooldownNotice: 'Please wait a few seconds before sending another request.',
      aptValidationError: 'Please fill out all appointment fields with valid details.',
      msgValidationError: 'Please fill out your name, contact info, and message.',
    },
    admin: {
      gateTitle: 'Admin Security Gate',
      gateSubtitle: 'Two-step PIN gate + Firebase Authentication',
      checkingGate: 'Checking security gate...',
      firstRunNote: 'First-run setup: Set your 4–12 character Admin Gate PIN. For permanent persistence across restarts, configure ADMIN_PIN in Secrets.',
      enterPinNote: 'Step 1 of 2: Enter the Admin Access PIN. Failed attempts are rate-limited.',
      createPinLabel: 'Create Admin PIN (4–12 chars)',
      enterPinLabel: 'Enter Admin PIN',
      confirmPinLabel: 'Confirm Admin PIN',
      pinMismatch: 'PIN confirmation does not match.',
      lockedOut: 'Temporarily locked out for',
      remainingAttempts: 'Remaining attempts:',
      verifyPinBtn: 'Verify PIN',
      savePinBtn: 'Save PIN & Continue',
      verifying: 'Verifying...',
      pinVerifiedMsg: 'PIN Gate verified. Step 2: Confirm Firebase Admin Authentication.',
      signedInAs: 'Signed in as',
      openDashboard: 'Open Admin Dashboard',
      accessDeniedPrefix: 'Access Denied: Not authorized as administrator for',
      signOutSwitch: 'Sign out and switch account',
      signInGoogle: 'Sign in with Google (Firebase Auth)',
      authenticating: 'Authenticating...',
      pinServiceUnavailable: 'Unable to reach PIN verification service.',
      pinVerifyFailed: 'PIN verification failed.',
      pinVerifyNetworkError: 'Network error verifying PIN.',
      googleSignInFailed: 'Firebase Google sign-in failed.',
      consoleBadge: 'Authenticated Admin Console',
      livePreview: 'Live Preview',
      livePreviewOn: 'Live Preview: ON',
      saveChanges: 'Save Changes',
      saving: 'Saving...',
      logout: 'Logout',
      tabProfile: 'Profile & Bio',
      tabContact: 'Contact & Theme',
      tabVisibility: 'Widget Visibility',
      tabContent: 'Widgets & Media',
      tabInbox: 'Messages & Appointments',
      tabSecurity: 'Security, PIN & Backup',
      uploadPhotoBtn: 'Upload Profile Photo (Canvas Compressed)',
      uploading: 'Compressing & Uploading...',
      uploadingShort: 'Uploading...',
      removePhotoBtn: 'Remove Photo',
      uploadCvBtn: 'Upload CV PDF',
      brandName: 'Brand Name',
      tagline: 'Tagline',
      statusesLabel: 'Live Statuses (one per line, max 5)',
      shortBio: 'Short Bio',
      phoneLabel: 'Phone (Call Now)',
      whatsappLabel: 'WhatsApp Number',
      publicEmailLabel: 'Public Email',
      facebookLabel: 'Facebook URL',
      instagramLabel: 'Instagram URL',
      slotNoteLabel: 'Appointment Slot Note',
      enableAppointments: 'Enable public Appointment Booking form',
      themePresetsTitle: 'Theme Presets & Custom Accent Color',
      themePresets: {
        'thunder-orange': { label: 'Thunder Orange', desc: 'White & Thunder Gold + vibrant orange' },
        'ember-dark': { label: 'Ember Dark', desc: 'Deep obsidian canvas + glowing amber orange' },
        'warm-ivory': { label: 'Warm Ivory', desc: 'Warm gold-ivory stone + burnt orange' },
        'solar-slate': { label: 'Solar Slate', desc: 'White & gold slate + vivid solar accent' },
      },
      customAccentLabel: 'Custom Accent Color:',
      coreWidgetsTitle: 'Core Bento Widgets',
      lifestyleWidgetsTitle: 'Lifestyle & Favorites Widgets',
      inboxTitle: 'Visitor Appointments & Private Messages',
      loadingInbox: 'Loading private submissions...',
      refresh: 'Refresh',
      appointmentsCount: 'Appointments',
      messagesCount: 'Private Messages',
      noAppointments: 'No appointment requests yet.',
      noMessages: 'No messages received yet.',
      atTimeWord: 'at',
      changePinTitle: 'Change Admin Gate PIN',
      changePinDesc: 'Updates the runtime PIN hash on the server. If ADMIN_PIN is configured in server Secrets, update it from the AI Studio Secrets panel.',
      currentPinPlaceholder: 'Current PIN',
      newPinPlaceholder: 'New PIN (4–12 alphanumeric chars)',
      updatePinBtn: 'Update Admin PIN',
      updatingPin: 'Updating PIN...',
      backupTitle: 'JSON Backup & Restore',
      exportBackup: 'Export JSON Backup',
      importBackup: 'Import & Validate JSON',
      demoTitle: 'Demo Data Management',
      demoDesc: 'Demo records are flagged separately from custom user records. Sync sample data to Firestore or remove all demo items cleanly.',
      syncDemoBtn: 'Sync Demo Data to Cloud',
      clearDemoBtn: 'Clear Demo Data',
      photoCleared: 'Profile photo cleared. Click Save Changes to apply.',
      photoUploaded: 'Profile photo uploaded. Click Save Changes to publish.',
      photoUploadFailed: 'Photo upload failed.',
      cvUploaded: 'CV PDF uploaded. Click Save Changes to publish.',
      cvUploadFailed: 'CV upload failed.',
      savedToast: 'Profile, theme, and widget settings saved to Cloud Firestore.',
      saveFailed: 'Failed to save changes.',
      draftDiscarded: 'Unsaved draft changes discarded.',
      inboxLoadFailed: 'Failed to load inbox.',
      backupExported: 'JSON backup exported.',
      restoreTitle: 'Restore JSON Backup',
      restoreSuccess: 'Backup validated and restored to Firestore.',
      invalidBackup: 'Invalid backup JSON.',
      firebaseAuthRequired: 'Firebase authentication required.',
      pinUpdateFailed: 'Failed to update PIN.',
      pinUpdated: 'Admin PIN updated securely.',
      pinNetworkError: 'Network error while updating PIN.',
      signedOutToast: 'Signed out of Admin Dashboard.',
      deleteAppointmentTitle: 'Delete Appointment',
      deleteAppointmentConfirm: 'Delete appointment from',
      appointmentDeleted: 'Appointment deleted.',
      appointmentUpdated: 'Appointment status updated.',
      deleteMessageTitle: 'Delete Message',
      deleteMessageConfirm: 'Delete message from',
      messageDeleted: 'Message deleted.',
      messageUpdated: 'Message status updated.',
      syncDemoTitle: 'Publish Demo Data to Firestore',
      syncDemoDesc: 'Write sample profile, education, projects, moments, and lifestyle records into Cloud Firestore?',
      syncDemoSuccess: 'Demo data published to Firestore.',
      clearDemoTitle: 'Clear Demo Entries',
      clearDemoDesc: 'Remove all items flagged as Demo Data from Cloud Firestore while preserving your custom entries?',
      clearDemoSuccess: 'Demo entries cleared.',
      actionFailed: 'Action failed.',
      statusLabels: {
        pending: 'Pending',
        confirmed: 'Confirmed',
        completed: 'Completed',
        cancelled: 'Cancelled',
        new: 'New',
        read: 'Read',
        replied: 'Replied',
        archived: 'Archived',
      },
      collections: {
        tabEducation: 'Education',
        tabAchievements: 'Achievements',
        tabProjects: 'Projects & Works',
        tabMoments: 'Moments Gallery',
        tabLifestyle: 'Lifestyle (10 Widgets)',
        editEducation: 'Edit Education',
        addEducation: 'Add Education',
        examPlaceholder: 'Exam Name (e.g. HSC)',
        yearPlaceholder: 'Year (e.g. 2021)',
        gpaPlaceholder: 'GPA (e.g. 5.00)',
        visiblePublic: 'Visible on public portfolio',
        saveEntry: 'Save Entry',
        editAchievement: 'Edit Achievement',
        addAchievement: 'Add Achievement',
        titlePlaceholder: 'Title',
        issuerPlaceholder: 'Issuer / Organization',
        yearShortPlaceholder: 'Year',
        descriptionPlaceholder: 'Description',
        uploadCertBtn: 'Upload Certificate Image',
        imageReady: 'Image ready:',
        saveAchievement: 'Save Achievement',
        editProject: 'Edit Project',
        addProject: 'Add Project / Work',
        projectTitlePlaceholder: 'Project Title',
        externalLinkPlaceholder: 'External Link (https://...)',
        uploadMediaBtn: 'Upload Photo / Video',
        saveProject: 'Save Project',
        editMoment: 'Edit Moment',
        addMoment: 'Add Gallery Moment',
        momentTitlePlaceholder: 'Moment Title',
        dateLabelPlaceholder: 'Date Label',
        locationPlaceholder: 'Location',
        captionPlaceholder: 'Caption',
        uploadGalleryBtn: 'Upload Gallery Photo',
        photoReady: 'Photo ready:',
        saveMoment: 'Save Moment',
        selectLifestyleLabel: 'Select Lifestyle / Favorites Widget',
        editItem: 'Edit Item',
        addToPrefix: 'Add to',
        subtitlePlaceholder: 'Subtitle (e.g. Year / Genre)',
        uploadImageBtn: 'Upload Image',
        saveItem: 'Save Item',
        noEntriesInCategory: 'No entries in this category yet.',
        uploadSuccess: 'File uploaded to Firebase Storage.',
        uploadFailed: 'Upload failed.',
        eduSaved: 'Education entry saved.',
        achSaved: 'Achievement saved.',
        projSaved: 'Project saved.',
        momRequiredImage: 'Please upload an image or provide an image URL.',
        momSaved: 'Moment saved.',
        lifeSaved: 'Lifestyle entry saved.',
        saveFailed: 'Save failed.',
        demoDeleteNotice: 'Demo item is local sample data. Seed or clear demo data from Security & Backup tab.',
        deleteItemTitle: 'Delete Item',
        deleteItemPrefix: 'Delete permanently from Firestore:',
        itemDeleted: 'Item deleted.',
      },
    },
    common: {
      close: 'Close',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      loading: 'Loading...',
      emptyState: 'No entries added yet.',
      items: 'entries',
      viewDetails: 'Open',
      confirmDelete: 'Confirm deletion',
      previous: 'Previous photo',
      next: 'Next photo',
    },
    filmstrip: {
      regionLabel: '35mm Portfolio Photo Filmstrip',
      stripHeading: '35mm Field & Lab Reel',
      pauseHint: 'Hover or touch to pause · Click any frame to expand',
      framesWord: 'frames',
      openLightboxPrefix: 'Open fullscreen view for',
      adminTab: 'Top Filmstrip (10-12)',
      adminTitle: 'Top Filmstrip (10-12 Photos)',
      adminSubtitle: 'Manage the animated 35mm photo strip shown at the top of the site. Supports up to 12 photos with automatic Canvas image compression.',
      autoSavedNote: 'Auto-saved in browser localStorage',
      showOnPublic: 'Show Top Filmstrip on public website',
      hideNotice: 'Filmstrip is currently hidden from the public top section.',
      uploadFromDevice: 'Upload Photos from Device',
      compressingPhotos: 'Compressing photos...',
      uploadMultipleHint: 'Select 1 or multiple JPG/PNG/WebP images (auto-compressed for fast storage).',
      maxLimitReached: 'Maximum 12 photos reached. Delete a frame to upload a new one.',
      maxLimitBadge: 'frames used',
      optionalTitlePlaceholder: 'Frame title (optional for next upload)',
      optionalCaptionPlaceholder: 'Short caption (optional)',
      addByUrlBtn: 'Add Photo URL',
      photoUrlPlaceholder: 'Or paste image URL (https://...)',
      restoreDemoBtn: 'Restore 12 Demo Photos',
      restoreDemoConfirmTitle: 'Restore 12 Sample Filmstrip Photos',
      restoreDemoConfirmDesc: 'Replace current filmstrip frames with the 12 curated biology & portfolio sample photos?',
      restoreDemoSuccess: '12 sample filmstrip photos restored.',
      moveLeft: 'Move earlier / left',
      moveRight: 'Move later / right',
      deleteFrame: 'Delete frame',
      deleteConfirmTitle: 'Delete Filmstrip Photo',
      deleteConfirmDesc: 'Remove this photo from the top filmstrip?',
      frameDeleted: 'Filmstrip photo removed.',
      uploadedToast: 'photo(s) compressed & added to filmstrip.',
      visibilityUpdated: 'Top Filmstrip visibility updated.',
      emptyAdminState: 'No photos in the filmstrip yet. Upload from your device or restore the 12 sample photos.',
      titleFieldLabel: 'Title',
      captionFieldLabel: 'Caption',
    },
  },
  bn: {
    app: {
      loading: 'biology MD Ekramul Islam লোড হচ্ছে...',
      loadErrorTitle: 'পোর্টফোলিও লোড করা যায়নি',
      retry: 'আবার চেষ্টা করুন',
      allRightsReserved: 'সর্বস্বত্ব সংরক্ষিত।',
    },
    nav: {
      overview: 'পরিচিতি',
      portfolio: 'পোর্টফোলিও',
      lifestyle: 'লাইফস্টাইল',
      contact: 'যোগাযোগ',
      menu: 'মেনু',
      shareQr: 'শেয়ার / QR',
      adminAccess: 'অ্যাডমিন লগইন',
      adminDashboard: 'অ্যাডমিন ড্যাশবোর্ড',
      language: 'ভাষা',
    },
    hero: {
      liveStatus: 'বর্তমান স্ট্যাটাস',
      defaultStatus: 'জীববিজ্ঞান গবেষক',
      cycleStatusHint: 'পরবর্তী স্ট্যাটাস দেখতে ক্লিক করুন',
      saveContact: 'কনট্যাক্ট সেভ (.vcf)',
      copyLink: 'লিংক কপি',
      linkCopied: 'লিংক কপি হয়েছে',
      copyFailed: 'লিংক কপি করা যায়নি।',
      vcfDownloaded: 'কনট্যাক্ট কার্ড (.vcf) ডাউনলোড হয়েছে।',
      shareProfile: 'প্রোফাইল শেয়ার',
      openQrAria: 'QR কোড খুলুন',
      bookAppointment: 'অ্যাপয়েন্টমেন্ট বুক করুন',
      sendMessage: 'মেসেজ পাঠান',
      demoBanner: 'স্যাম্পল ডেটা প্রদর্শিত হচ্ছে · সব ডিভাইসে আপডেট করতে অ্যাডমিন লগইন করুন',
      connectHeadline: 'সরাসরি যোগাযোগ ও সময় নির্ধারণ',
      connectFallbackNote: 'গবেষণা, একাডেমিক আলোচনা বা সাক্ষাতের জন্য সরাসরি বার্তা বা অ্যাপয়েন্টমেন্ট পাঠান।',
    },
    sections: {
      coreBentoTitle: 'মূল প্রোফাইল ও তথ্যসমূহ',
      coreBentoSubtitle: 'বিস্তারিত তথ্য, সার্টিফিকেট, প্রজেক্ট ও গ্যালারি দেখতে যেকোনো কার্ডে ক্লিক করুন।',
      lifestyleTitle: 'লাইফস্টাইল ও পছন্দসমূহ',
      lifestyleSubtitle: 'স্বপ্ন, পছন্দের সিনেমা, ভ্রমণ অভিজ্ঞতা এবং প্রিয় মানুষদের গল্প।',
      contactTitle: 'সরাসরি যোগাযোগ ও অ্যাপয়েন্টমেন্ট',
      contactSubtitle: 'ফোন বা সোশ্যাল মিডিয়ায় যোগাযোগ করুন, অ্যাপয়েন্টমেন্ট নিন অথবা বার্তা পাঠান।',
    },
    widgets: {
      personalInfo: { title: 'ব্যক্তিগত তথ্য', subtitle: 'পরিচয়, পরিবার ও ঠিকানা' },
      education: { title: 'শিক্ষাগত যোগ্যতা', subtitle: 'পরীক্ষা, বোর্ড, সাল ও GPA' },
      achievements: { title: 'অর্জন ও সার্টিফিকেট', subtitle: 'সম্মাননা ও সনদপত্র' },
      projects: { title: 'প্রজেক্ট ও কাজ', subtitle: 'ছবি, ভিডিও ও লিংক' },
      cv: { title: 'জীবনবৃত্তান্ত (CV)', subtitle: 'PDF প্রিভিউ ও ডাউনলোড' },
      moments: { title: 'মোমেন্টস গ্যালারি', subtitle: 'স্মরণীয় মুহূর্ত ও লাইটবক্স' },
      dreams_goals: { title: 'স্বপ্ন ও লক্ষ্য', subtitle: 'ভবিষ্যৎ পরিকল্পনা' },
      favorite_movies: { title: 'পছন্দের সিনেমা', subtitle: 'প্রিয় চলচ্চিত্র' },
      favorite_animes: { title: 'পছন্দের অ্যানিমে', subtitle: 'প্রিয় অ্যানিমেশন' },
      favorite_colors: { title: 'পছন্দের রঙ', subtitle: 'রঙের পছন্দ' },
      favorite_dramas: { title: 'পছন্দের নাটক/ড্রামা', subtitle: 'প্রিয় সিরিজ ও গল্প' },
      favorite_foods: { title: 'পছন্দের খাবার', subtitle: 'প্রিয় স্বাদ ও রেসিপি' },
      travel_history: { title: 'ভ্রমণ ইতিহাস', subtitle: 'ভ্রমণের অভিজ্ঞতা' },
      favorite_persons: { title: 'পছন্দের ব্যক্তিত্ব', subtitle: 'অনুপ্রেরণা ও আদর্শ' },
      loving_person: { title: 'ভালোবাসার মানুষ', subtitle: 'হৃদয়ের সবচেয়ে কাছের' },
      people_who_know_me: { title: 'যারা আমাকে চেনেন', subtitle: 'বন্ধু ও শুভাকাঙ্ক্ষী' },
    },
    personal: {
      fullName: 'পূর্ণ নাম',
      nickname: 'ডাকনাম',
      sex: 'লিঙ্গ',
      sexValues: { Male: 'পুরুষ (Male)', Female: 'মহিলা (Female)', Other: 'অন্যান্য' },
      fatherName: 'পিতার নাম',
      motherName: 'মাতার নাম',
      birthday: 'জন্মতারিখ',
      siblings: 'ভাই-বোন',
      bloodGroup: 'রক্তের গ্রুপ',
      presentAddress: 'বর্তমান ঠিকানা',
      permanentAddress: 'স্থায়ী ঠিকানা',
    },
    education: {
      examName: 'পরীক্ষার নাম',
      board: 'বোর্ড / বিশ্ববিদ্যালয়',
      year: 'পাশের সাল',
      gpa: 'GPA / ফলাফল',
      institution: 'প্রতিষ্ঠান',
      group: 'গ্রুপ / বিভাগ',
    },
    projects: {
      all: 'সব',
      photos: 'ছবি',
      videos: 'ভিডিও',
      others: 'অন্যান্য',
      visitLink: 'লিংক দেখুন',
    },
    cv: {
      previewTitle: 'CV প্রিভিউ',
      openPdf: 'PDF ওপেন করুন',
      downloadPdf: 'CV ডাউনলোড করুন',
      noPdfUploaded: 'এখনো কোনো PDF আপলোড করা হয়নি। অ্যাডমিন ড্যাশবোর্ড থেকে CV PDF আপলোড করলে এখানে লাইভ দেখা যাবে।',
    },
    contact: {
      callNow: 'কল করুন',
      whatsapp: 'হোয়াটসঅ্যাপ',
      facebook: 'ফেসবুক',
      instagram: 'ইনস্টাগ্রাম',
      instantChat: 'তাৎক্ষণিক চ্যাট',
      socialProfile: 'সোশ্যাল প্রোফাইল',
      visualUpdates: 'ভিজ্যুয়াল আপডেট',
      appointmentTab: 'অ্যাপয়েন্টমেন্ট বুক করুন',
      messageTab: 'মেসেজ পাঠান',
      yourName: 'আপনার নাম',
      contactInfo: 'ফোন নম্বর বা ইমেইল',
      contactPlaceholder: '+880 1XXX-XXXXXX অথবা email@example.com',
      date: 'পছন্দের তারিখ',
      time: 'পছন্দের সময়',
      subject: 'বিষয় / উদ্দেশ্য',
      messageLabel: 'আপনার বার্তা',
      submitAppointment: 'অ্যাপয়েন্টমেন্ট অনুরোধ পাঠান',
      submitMessage: 'বার্তা পাঠান',
      submitting: 'পাঠানো হচ্ছে...',
      appointmentSuccess: 'আপনার অ্যাপয়েন্টমেন্ট অনুরোধ নিরাপদে সংরক্ষিত হয়েছে।',
      messageSuccess: 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে।',
      submitAnotherApt: 'আরেকটি অনুরোধ পাঠান',
      sendAnotherMsg: 'আরেকটি বার্তা পাঠান',
      appointmentsDisabled: 'এই মুহূর্তে অ্যাপয়েন্টমেন্ট বুকিং বন্ধ রয়েছে।',
      cooldownNotice: 'আরেকটি অনুরোধ পাঠানোর আগে কয়েক সেকেন্ড অপেক্ষা করুন।',
      aptValidationError: 'অনুগ্রহ করে অ্যাপয়েন্টমেন্টের সব তথ্য সঠিকভাবে পূরণ করুন।',
      msgValidationError: 'অনুগ্রহ করে আপনার নাম, যোগাযোগের মাধ্যম ও বার্তা লিখুন।',
    },
    admin: {
      gateTitle: 'অ্যাডমিন নিরাপত্তা গেট',
      gateSubtitle: 'দুই ধাপের PIN গেট + Firebase অথেনটিকেশন',
      checkingGate: 'নিরাপত্তা গেট যাচাই করা হচ্ছে...',
      firstRunNote: 'প্রথমবার সেটআপ: ৪–১২ অক্ষরের একটি অ্যাডমিন PIN তৈরি করুন। রিস্টার্টের পরও স্থায়ী রাখতে Secrets-এ ADMIN_PIN সেট করুন।',
      enterPinNote: 'ধাপ ১/২: অ্যাডমিন অ্যাক্সেস PIN লিখুন। ভুল চেষ্টায় সাময়িক লকআউট হবে।',
      createPinLabel: 'অ্যাডমিন PIN তৈরি করুন (৪–১২ অক্ষর)',
      enterPinLabel: 'অ্যাডমিন PIN লিখুন',
      confirmPinLabel: 'PIN নিশ্চিত করুন',
      pinMismatch: 'PIN দুবার একরকম হয়নি।',
      lockedOut: 'অতিরিক্ত ভুল চেষ্টার কারণে সাময়িকভাবে লক করা হয়েছে:',
      remainingAttempts: 'অবশিষ্ট চেষ্টা:',
      verifyPinBtn: 'PIN যাচাই করুন',
      savePinBtn: 'PIN সেভ করে এগিয়ে যান',
      verifying: 'যাচাই হচ্ছে...',
      pinVerifiedMsg: 'PIN যাচাই সম্পন্ন। ধাপ ২: Google অ্যাকাউন্ট দিয়ে Firebase অ্যাডমিন লগইন করুন।',
      signedInAs: 'লগইন করা অ্যাকাউন্ট:',
      openDashboard: 'অ্যাডমিন ড্যাশবোর্ড খুলুন',
      accessDeniedPrefix: 'অ্যাক্সেস অনুমোদিত নয়। অনুমোদিত অ্যাডমিন অ্যাকাউন্ট প্রয়োজন:',
      signOutSwitch: 'সাইন আউট করে অ্যাকাউন্ট পরিবর্তন করুন',
      signInGoogle: 'Google দিয়ে সাইন ইন করুন (Firebase Auth)',
      authenticating: 'অথেনটিকেশন চলছে...',
      pinServiceUnavailable: 'PIN যাচাই সেবায় সংযোগ করা যাচ্ছে না।',
      pinVerifyFailed: 'PIN যাচাই ব্যর্থ হয়েছে।',
      pinVerifyNetworkError: 'PIN যাচাইয়ের সময় নেটওয়ার্ক ত্রুটি।',
      googleSignInFailed: 'Google সাইন-ইন ব্যর্থ হয়েছে।',
      consoleBadge: 'সুরক্ষিত অ্যাডমিন কনসোল',
      livePreview: 'লাইভ প্রিভিউ',
      livePreviewOn: 'লাইভ প্রিভিউ: চালু',
      saveChanges: 'পরিবর্তন সংরক্ষণ করুন',
      saving: 'সংরক্ষণ হচ্ছে...',
      logout: 'লগআউট',
      tabProfile: 'প্রোফাইল ও তথ্য',
      tabContact: 'যোগাযোগ ও থিম',
      tabVisibility: 'উইজেট শো/হাইড',
      tabContent: 'উইজেট ও মিডিয়া',
      tabInbox: 'মেসেজ ও অ্যাপয়েন্টমেন্ট',
      tabSecurity: 'নিরাপত্তা, PIN ও ব্যাকআপ',
      uploadPhotoBtn: 'প্রোফাইল ছবি আপলোড (Canvas কম্প্রেশন)',
      uploading: 'কম্প্রেস ও আপলোড হচ্ছে...',
      uploadingShort: 'আপলোড হচ্ছে...',
      removePhotoBtn: 'ছবি সরান',
      uploadCvBtn: 'CV PDF আপলোড করুন',
      brandName: 'ব্র্যান্ডের নাম',
      tagline: 'ট্যাগলাইন',
      statusesLabel: 'লাইভ স্ট্যাটাস (প্রতি লাইনে একটি, সর্বোচ্চ ৫টি)',
      shortBio: 'সংক্ষিপ্ত জীবনী',
      phoneLabel: 'ফোন নম্বর (Call Now)',
      whatsappLabel: 'হোয়াটসঅ্যাপ নম্বর',
      publicEmailLabel: 'পাবলিক ইমেইল',
      facebookLabel: 'ফেসবুক লিংক',
      instagramLabel: 'ইনস্টাগ্রাম লিংক',
      slotNoteLabel: 'অ্যাপয়েন্টমেন্ট সময়ের নোট',
      enableAppointments: 'পাবলিক অ্যাপয়েন্টমেন্ট বুকিং ফর্ম চালু রাখুন',
      themePresetsTitle: 'থিম প্রিসেট ও কাস্টম অ্যাকসেন্ট রঙ',
      themePresets: {
        'thunder-orange': { label: 'থান্ডার অরেঞ্জ', desc: 'হোয়াইট ও থান্ডার গোল্ড + উজ্জ্বল কমলা' },
        'ember-dark': { label: 'এম্বার ডার্ক', desc: 'গভীর ডার্ক ব্যাকগ্রাউন্ড + অ্যাম্বার কমলা' },
        'warm-ivory': { label: 'ওয়ার্ম আইভরি', desc: 'উষ্ণ গোল্ড-আইভরি + বার্ন্ট অরেঞ্জ' },
        'solar-slate': { label: 'সোলার স্লেট', desc: 'হোয়াইট ও গোল্ড স্লেট + প্রাণবন্ত সোলার রঙ' },
      },
      customAccentLabel: 'কাস্টম অ্যাকসেন্ট রঙ:',
      coreWidgetsTitle: 'মূল বেন্টো উইজেটসমূহ',
      lifestyleWidgetsTitle: 'লাইফস্টাইল ও পছন্দসমূহ উইজেট',
      inboxTitle: 'ভিজিটরদের অ্যাপয়েন্টমেন্ট ও ব্যক্তিগত বার্তা',
      loadingInbox: 'ব্যক্তিগত বার্তা ও অ্যাপয়েন্টমেন্ট লোড হচ্ছে...',
      refresh: 'রিফ্রেশ',
      appointmentsCount: 'অ্যাপয়েন্টমেন্ট',
      messagesCount: 'ব্যক্তিগত বার্তা',
      noAppointments: 'এখনো কোনো অ্যাপয়েন্টমেন্ট আসেনি।',
      noMessages: 'এখনো কোনো বার্তা আসেনি।',
      atTimeWord: 'সময়:',
      changePinTitle: 'অ্যাডমিন গেট PIN পরিবর্তন করুন',
      changePinDesc: 'সার্ভারের রানটাইম PIN হ্যাশ আপডেট করে। যদি Secrets-এ ADMIN_PIN সেট করা থাকে, তবে সেখান থেকে পরিবর্তন করুন।',
      currentPinPlaceholder: 'বর্তমান PIN',
      newPinPlaceholder: 'নতুন PIN (৪–১২ অক্ষর)',
      updatePinBtn: 'PIN আপডেট করুন',
      updatingPin: 'আপডেট হচ্ছে...',
      backupTitle: 'JSON ব্যাকআপ ও রিস্টোর',
      exportBackup: 'JSON ব্যাকআপ ডাউনলোড',
      importBackup: 'JSON যাচাই ও ইম্পোর্ট',
      demoTitle: 'ডেমো ডেটা ম্যানেজমেন্ট',
      demoDesc: 'ডেমো তথ্য এবং আপনার নিজস্ব তথ্য আলাদাভাবে সংরক্ষিত থাকে। চাইলে ডেমো ডেটা সিঙ্ক বা মুছে ফেলতে পারেন।',
      syncDemoBtn: 'ক্লাউডে ডেমো ডেটা সিঙ্ক করুন',
      clearDemoBtn: 'ডেমো ডেটা মুছে ফেলুন',
      photoCleared: 'প্রোফাইল ছবি সরানো হয়েছে। কার্যকর করতে পরিবর্তন সংরক্ষণ করুন।',
      photoUploaded: 'প্রোফাইল ছবি আপলোড হয়েছে। প্রকাশ করতে পরিবর্তন সংরক্ষণ করুন।',
      photoUploadFailed: 'ছবি আপলোড ব্যর্থ হয়েছে।',
      cvUploaded: 'CV PDF আপলোড হয়েছে। প্রকাশ করতে পরিবর্তন সংরক্ষণ করুন।',
      cvUploadFailed: 'CV আপলোড ব্যর্থ হয়েছে।',
      savedToast: 'প্রোফাইল, থিম এবং উইজেট সেটিংস ক্লাউডে সংরক্ষিত হয়েছে।',
      saveFailed: 'পরিবর্তন সংরক্ষণ করা যায়নি।',
      draftDiscarded: 'অসংরক্ষিত পরিবর্তন বাতিল করা হয়েছে।',
      inboxLoadFailed: 'ইনবক্স লোড করা যায়নি।',
      backupExported: 'JSON ব্যাকআপ ডাউনলোড হয়েছে।',
      restoreTitle: 'JSON ব্যাকআপ রিস্টোর',
      restoreSuccess: 'ব্যাকআপ যাচাই ও রিস্টোর সম্পন্ন হয়েছে।',
      invalidBackup: 'অকার্যকর ব্যাকআপ JSON ফাইল।',
      firebaseAuthRequired: 'Firebase অথেনটিকেশন প্রয়োজন।',
      pinUpdateFailed: 'PIN আপডেট করা যায়নি।',
      pinUpdated: 'অ্যাডমিন PIN নিরাপদে আপডেট হয়েছে।',
      pinNetworkError: 'PIN আপডেটের সময় নেটওয়ার্ক ত্রুটি।',
      signedOutToast: 'অ্যাডমিন ড্যাশবোর্ড থেকে সাইন আউট হয়েছে।',
      deleteAppointmentTitle: 'অ্যাপয়েন্টমেন্ট মুছুন',
      deleteAppointmentConfirm: 'অ্যাপয়েন্টমেন্টটি মুছে ফেলবেন —',
      appointmentDeleted: 'অ্যাপয়েন্টমেন্ট মুছে ফেলা হয়েছে।',
      appointmentUpdated: 'অ্যাপয়েন্টমেন্টের অবস্থা আপডেট হয়েছে।',
      deleteMessageTitle: 'বার্তা মুছুন',
      deleteMessageConfirm: 'বার্তাটি মুছে ফেলবেন —',
      messageDeleted: 'বার্তা মুছে ফেলা হয়েছে।',
      messageUpdated: 'বার্তার অবস্থা আপডেট হয়েছে।',
      syncDemoTitle: 'ফায়ারস্টোরে ডেমো ডেটা প্রকাশ',
      syncDemoDesc: 'নমুনা প্রোফাইল, শিক্ষা, প্রজেক্ট, মোমেন্টস এবং লাইফস্টাইল তথ্য ক্লাউড ফায়ারস্টোরে যোগ করবেন?',
      syncDemoSuccess: 'ডেমো ডেটা ফায়ারস্টোরে প্রকাশ হয়েছে।',
      clearDemoTitle: 'ডেমো এন্ট্রি মুছুন',
      clearDemoDesc: 'আপনার নিজস্ব তথ্য অক্ষত রেখে ফায়ারস্টোর থেকে সব ডেমো তথ্য মুছে ফেলবেন?',
      clearDemoSuccess: 'ডেমো এন্ট্রিসমূহ মুছে ফেলা হয়েছে।',
      actionFailed: 'কাজটি সম্পন্ন করা যায়নি।',
      statusLabels: {
        pending: 'অপেক্ষমাণ',
        confirmed: 'নিশ্চিত',
        completed: 'সম্পন্ন',
        cancelled: 'বাতিল',
        new: 'নতুন',
        read: 'পঠিত',
        replied: 'উত্তর দেওয়া হয়েছে',
        archived: 'আর্কাইভ',
      },
      collections: {
        tabEducation: 'শিক্ষাগত যোগ্যতা',
        tabAchievements: 'অর্জনসমূহ',
        tabProjects: 'প্রজেক্ট ও কাজ',
        tabMoments: 'মোমেন্টস গ্যালারি',
        tabLifestyle: 'লাইফস্টাইল (১০টি উইজেট)',
        editEducation: 'শিক্ষাগত তথ্য সম্পাদনা',
        addEducation: 'শিক্ষাগত তথ্য যোগ করুন',
        examPlaceholder: 'পরীক্ষার নাম (যেমন: HSC)',
        yearPlaceholder: 'সাল (যেমন: ২০২১)',
        gpaPlaceholder: 'GPA (যেমন: ৫.০০)',
        visiblePublic: 'পাবলিক পোর্টফোলিওতে দেখান',
        saveEntry: 'তথ্য সংরক্ষণ করুন',
        editAchievement: 'অর্জন সম্পাদনা',
        addAchievement: 'নতুন অর্জন যোগ করুন',
        titlePlaceholder: 'শিরোনাম',
        issuerPlaceholder: 'প্রদানকারী প্রতিষ্ঠান',
        yearShortPlaceholder: 'সাল',
        descriptionPlaceholder: 'বিস্তারিত বিবরণ',
        uploadCertBtn: 'সার্টিফিকেটের ছবি আপলোড',
        imageReady: 'ছবি প্রস্তুত:',
        saveAchievement: 'অর্জন সংরক্ষণ করুন',
        editProject: 'প্রজেক্ট সম্পাদনা',
        addProject: 'নতুন প্রজেক্ট / কাজ যোগ করুন',
        projectTitlePlaceholder: 'প্রজেক্টের শিরোনাম',
        externalLinkPlaceholder: 'বাইরের লিংক (https://...)',
        uploadMediaBtn: 'ছবি / ভিডিও আপলোড',
        saveProject: 'প্রজেক্ট সংরক্ষণ করুন',
        editMoment: 'মোমেন্ট সম্পাদনা',
        addMoment: 'নতুন গ্যালারি মোমেন্ট যোগ করুন',
        momentTitlePlaceholder: 'মোমেন্টের শিরোনাম',
        dateLabelPlaceholder: 'তারিখ',
        locationPlaceholder: 'স্থান',
        captionPlaceholder: 'ক্যাপশন / বিবরণ',
        uploadGalleryBtn: 'গ্যালারি ছবি আপলোড',
        photoReady: 'ছবি প্রস্তুত:',
        saveMoment: 'মোমেন্ট সংরক্ষণ করুন',
        selectLifestyleLabel: 'লাইফস্টাইল / পছন্দসমূহ উইজেট নির্বাচন করুন',
        editItem: 'তথ্য সম্পাদনা',
        addToPrefix: 'নতুন যোগ করুন:',
        subtitlePlaceholder: 'উপ-শিরোনাম (যেমন: সাল / ধরন)',
        uploadImageBtn: 'ছবি আপলোড',
        saveItem: 'তথ্য সংরক্ষণ করুন',
        noEntriesInCategory: 'এই বিভাগে এখনো কোনো তথ্য যোগ করা হয়নি।',
        uploadSuccess: 'ফাইল Firebase Storage-এ আপলোড হয়েছে।',
        uploadFailed: 'আপলোড ব্যর্থ হয়েছে।',
        eduSaved: 'শিক্ষাগত তথ্য সংরক্ষিত হয়েছে।',
        achSaved: 'অর্জন সংরক্ষিত হয়েছে।',
        projSaved: 'প্রজেক্ট সংরক্ষিত হয়েছে।',
        momRequiredImage: 'অনুগ্রহ করে একটি ছবি আপলোড করুন।',
        momSaved: 'মোমেন্ট সংরক্ষিত হয়েছে।',
        lifeSaved: 'লাইফস্টাইল তথ্য সংরক্ষিত হয়েছে।',
        saveFailed: 'সংরক্ষণ করা যায়নি।',
        demoDeleteNotice: 'ডেমো তথ্য নমুনা হিসেবে আছে। নিরাপত্তা ও ব্যাকআপ ট্যাব থেকে ডেমো ডেটা সিঙ্ক বা মুছতে পারেন।',
        deleteItemTitle: 'তথ্য মুছুন',
        deleteItemPrefix: 'ফায়ারস্টোর থেকে স্থায়ীভাবে মুছে ফেলবেন:',
        itemDeleted: 'তথ্য মুছে ফেলা হয়েছে।',
      },
    },
    common: {
      close: 'বন্ধ করুন',
      save: 'সংরক্ষণ করুন',
      cancel: 'বাতিল',
      delete: 'মুছে ফেলুন',
      edit: 'সম্পাদনা',
      add: 'যোগ করুন',
      loading: 'লোড হচ্ছে...',
      emptyState: 'এখনো কোনো তথ্য যোগ করা হয়নি।',
      items: 'টি তথ্য',
      viewDetails: 'বিস্তারিত',
      confirmDelete: 'মুছে ফেলা নিশ্চিত করুন',
      previous: 'আগের ছবি',
      next: 'পরের ছবি',
    },
    filmstrip: {
      regionLabel: '৩৫মিমি পোর্টফোলিও ফটো ফিল্মস্ট্রিপ',
      stripHeading: '৩৫মিমি ল্যাব ও ফিল্ড রিল',
      pauseHint: 'থামাতে হোভার বা টাচ করুন · বড় করে দেখতে ছবিতে ক্লিক করুন',
      framesWord: 'টি ফ্রেম',
      openLightboxPrefix: 'বড় করে দেখুন:',
      adminTab: 'টপ ফিল্মস্ট্রিপ (১০-১২)',
      adminTitle: 'টপ ফিল্মস্ট্রিপ (১০–১২টি ছবি)',
      adminSubtitle: 'ওয়েবসাইটের উপরের অ্যানিমেটেড ৩৫মিমি ফটো স্ট্রিপ পরিচালনা করুন। অটো ইমেজ কম্প্রেশনসহ সর্বোচ্চ ১২টি ছবি যুক্ত ও সাজানো যাবে।',
      autoSavedNote: 'localStorage-এ স্বয়ংক্রিয়ভাবে সংরক্ষিত',
      showOnPublic: 'পাবলিক ওয়েবসাইটে টপ ফিল্মস্ট্রিপ দেখান',
      hideNotice: 'ফিল্মস্ট্রিপটি বর্তমানে পাবলিক ওয়েবসাইটে লুকানো অবস্থায় আছে।',
      uploadFromDevice: 'ডিভাইস থেকে ছবি আপলোড করুন',
      compressingPhotos: 'ছবি কম্প্রেস হচ্ছে...',
      uploadMultipleHint: 'এক বা একাধিক JPG/PNG/WebP ছবি নির্বাচন করুন (স্বয়ংক্রিয়ভাবে কম্প্রেস হবে)।',
      maxLimitReached: 'সর্বোচ্চ ১২টি ছবি পূর্ণ হয়েছে। নতুন ছবি যোগ করতে পুরনো একটি ছবি ডিলিট করুন।',
      maxLimitBadge: 'টি ছবি আছে',
      optionalTitlePlaceholder: 'ছবির শিরোনাম (ঐচ্ছিক)',
      optionalCaptionPlaceholder: 'সংক্ষিপ্ত ক্যাপশন (ঐচ্ছিক)',
      addByUrlBtn: 'লিংক যোগ করুন',
      photoUrlPlaceholder: 'অথবা ছবির URL দিন (https://...)',
      restoreDemoBtn: '১২টি স্যাম্পল ছবি ফিরিয়ে আনুন',
      restoreDemoConfirmTitle: '১২টি নমুনা ফিল্মস্ট্রিপ ছবি রিস্টোর',
      restoreDemoConfirmDesc: 'বর্তমান ছবির বদলে ১২টি নমুনা জীববিজ্ঞান ও পোর্টফোলিও ছবি ফিরিয়ে আনবেন?',
      restoreDemoSuccess: '১২টি নমুনা ফিল্মস্ট্রিপ ছবি ফিরিয়ে আনা হয়েছে।',
      moveLeft: 'বামে / আগে নিন',
      moveRight: 'ডানে / পরে নিন',
      deleteFrame: 'ছবি ডিলিট করুন',
      deleteConfirmTitle: 'ফিল্মস্ট্রিপ ছবি ডিলিট',
      deleteConfirmDesc: 'টপ ফিল্মস্ট্রিপ থেকে এই ছবিটি মুছে ফেলবেন?',
      frameDeleted: 'ফিল্মস্ট্রিপ থেকে ছবিটি মুছে ফেলা হয়েছে।',
      uploadedToast: 'টি ছবি কম্প্রেস হয়ে ফিল্মস্ট্রিপে যুক্ত হয়েছে।',
      visibilityUpdated: 'টপ ফিল্মস্ট্রিপ প্রদর্শন সেটিং আপডেট হয়েছে।',
      emptyAdminState: 'ফিল্মস্ট্রিপে কোনো ছবি নেই। ডিভাইস থেকে আপলোড করুন অথবা ১২টি নমুনা ছবি ফিরিয়ে আনুন।',
      titleFieldLabel: 'শিরোনাম',
      captionFieldLabel: 'ক্যাপশন',
    },
  },
};
