/**
 * App UI + PDF strings keyed by ISO 639-1.
 * Non-Latin locales fall back to English — jsPDF Helvetica is WinAnsi-only.
 */
const LABELS = {
  id: {
    // Common
    cancel: 'Batal',
    ok: 'OK',
    save: 'Simpan',
    edit: 'Edit',
    total: 'Total',
    discount: 'Diskon',
    tax: 'Pajak',
    itemsTitle: 'Item',
    noItemsFound: 'Tidak ada item.',
    sharedCost: 'Biaya bersama',
    loginRequired: 'Login Google dulu sebelum menggunakan aplikasi.',

    // Upload
    uploadTitle: 'Unggah Resi',
    loggedIn: 'Sudah login',
    quotaRemaining: 'Sisa kuota',
    quotaFree: (freeRemaining, freeLimit) =>
      `free ${freeRemaining}/${freeLimit}`,
    quotaCredit: (credit) => `+ kredit ${credit}`,
    logout: 'Logout',
    loginRequiredHint: 'Login Google wajib sebelum OCR (5× gratis / bulan).',
    chooseGalleryOrPhoto: 'Pilih dari galeri atau ambil foto resi.',
    selectedReceiptAlt: 'Resi yang dipilih',
    submitting: 'Mengunggah...',
    submit: 'Submit',
    takePhoto: 'Ambil Foto',
    cancelCamera: 'Batalkan Kamera',
    chooseFromGallery: 'Pilih dari Galeri',
    loginFirst: 'Silakan login dengan Google terlebih dahulu.',
    selectImageFirst: 'Silakan pilih atau ambil gambar resi terlebih dahulu.',
    cameraBackFailed:
      'Gagal mengakses kamera belakang atau tidak ditemukan. Mencoba kamera depan...',
    cameraFailed:
      'Gagal mengakses kamera. Pastikan izin kamera telah diberikan.',
    addNextPhoto: 'Tambah foto bagian berikutnya',
    multiPhotoHint:
      'Foto dari atas ke bawah. Biarkan sedikit overlap antar foto. Maks. 5 foto (JPG/PNG/HEIC, ≤5 MB).',
    photoSegmentAlt: (n) => `Bagian resi ${n}`,
    movePhotoUp: 'Pindah ke atas',
    movePhotoDown: 'Pindah ke bawah',
    removePhoto: 'Hapus foto',
    maxPhotosReached: 'Maksimal 5 foto per unggahan.',
    invalidImageType: 'Format gambar harus JPG, JPEG, PNG, atau HEIC.',
    imageTooLarge: (n) =>
      `Foto ${n} terlalu besar. Maksimal 5 MB per foto.`,

    // Receipt details
    receiptDetailsTitle: 'Detail resi',
    loadingReceiptDetails: 'Memuat detail resi...',
    errorPrefix: 'Error',
    goBack: 'Kembali',
    uploadedReceipt: 'Resi terunggah',
    itemCountPayment: (count, paymentLabel) =>
      `${count} item, Pembayaran: ${paymentLabel}`,
    uploadedReceiptAlt: 'Resi terunggah',
    tapToEnlarge: 'Ketuk untuk memperbesar',
    closePreview: 'Tutup pratinjau',
    prevPhoto: 'Foto sebelumnya',
    nextPhoto: 'Foto berikutnya',
    photoOf: (current, total) => `${current} / ${total}`,
    detailsSection: 'Detail',
    shopName: 'Nama toko',
    shopAddress: 'Alamat toko',
    date: 'Tanggal',
    totalWithDpp: (totalLabel, dppLabel) =>
      `Total: ${totalLabel}, DPP: ${dppLabel}`,
    totalLabelOnly: (totalLabel) => `Total: ${totalLabel}`,
    serviceCharge: 'Service Charge',
    additionalTax: 'Pajak tambahan',
    tip: 'Tip',
    fee: 'Biaya',
    other: 'Lainnya',
    itemNamePlaceholder: 'Nama item',
    pricePlaceholder: 'Harga',
    quantityPlaceholder: 'Jumlah',
    qtyLabel: (qty) => `Jml: ${qty}`,
    confirmAndSplit: 'Konfirmasi & bagi',
    ocrEmptyTitle: 'Resi belum terbaca',
    ocrEmptyBody:
      'Maaf, kami belum bisa mengenali item apa pun dari gambar ini. Unggah ulang foto resi yang lebih jelas dan utuh, ya.',
    ocrEmptyRetry: 'Unggah ulang',
    leaveDetailsTitle: 'Keluar dari detail resi?',
    leaveDetailsUnsaved:
      'Perubahan yang belum disimpan akan hilang, dan data resi ini akan dihapus. Anda yakin ingin keluar?',
    leaveDetailsSaved:
      'Data resi ini akan dihapus dan Anda kembali ke halaman awal. Anda yakin ingin keluar?',
    confirmLeave: 'Ya, keluar',
    taxResetAlert:
      'DPP tidak terdeteksi atau 0, pajak (Tax) telah direset menjadi 0.',

    // Add friends
    addFriendsTitle: 'Tambah teman',
    namePlaceholder: 'Nama',
    removeFriend: 'Hapus teman',
    addAnotherFriend: 'Tambah teman lain',
    done: 'Selesai',
    minTwoFriends: 'Minimal harus ada dua teman.',
    enterAtLeastOneFriend: 'Harap masukkan setidaknya satu nama teman.',
    duplicateFriendNames:
      'Terdapat nama teman yang sama. Harap gunakan nama yang unik.',

    // Split bill
    splitBillTitle: 'Bagi tagihan',
    receiptAlt: 'Resi',
    noReceiptImage: 'Tidak ada gambar resi',
    shareTogether: 'Bagi bareng',
    shareTogetherHelp:
      'Item seperti kantong plastik bisa dibayar bareng. Tekan ikon orang di item, biayanya dibagi rata ke semua.',
    equalSplitHint: 'Rp rata',
    allItemsShared: 'Semua item sudah jadi biaya bersama.',
    noItemsInReceipt: 'Tidak ada item di resi.',
    itemCount: (count) => `${count} item`,
    assignedRemaining: (assigned, remaining) =>
      `(${assigned} sudah dibagi, ${remaining} tersisa)`,
    shareTogetherTitle: 'Bagi bareng: biaya dibagi rata ke semua orang',
    patungan: 'Patungan',
    patunganAria: (name) => `Patungan ${name}`,
    patunganPick: 'Pilih siapa yang ikut bayar item ini. Seluruh item dibagi rata.',
    patunganNeedTwo: 'Pilih minimal 2 orang.',
    patunganApply: 'Bagi item ini',
    patunganSection: 'Patungan',
    patunganHint: 'Satu item dibagi rata ke orang yang dipilih.',
    patunganPerPerson: (count, amountLabel) =>
      `${count} orang · ${amountLabel}/orang`,
    patunganChip: 'patungan',
    makeSharedAria: (name) => `Jadikan ${name} bagi bareng`,
    splitEvenlyAmongAll: 'Dibagi rata ke semua orang',
    undoShare: 'Batalkan',
    splitAmongPeople: (count, amountLabel) =>
      `Dibagi rata ke ${count} orang · ${amountLabel}/orang`,
    addFriendsToShare: 'Tambah teman dulu untuk membagi biaya ini.',
    whosSplitting: 'Siapa yang bagi?',
    noFriendsAdded: 'Belum ada teman.',
    totalItemsLabel: 'Total item:',
    assignedLabel: 'Sudah dibagi:',
    remainingLabel: 'Sisa:',
    splitAndCharge: 'Bagi & Tagih',
    leaveSplitWarning:
      'Anda memiliki item yang belum dibagi. Apakah Anda yakin ingin meninggalkan halaman ini?',
    selectPersonFirst:
      'Silakan pilih orang yang akan mengassign item terlebih dahulu.',
    availableQtyOnly: (name, qty) =>
      `Kuantitas yang tersedia untuk ${name} hanya ${qty}.`,
    totalQtyOnly: (name, qty) =>
      `Kuantitas total untuk ${name} hanya ${qty}.`,
    notFullyAssigned:
      'Belum semua item dibagi habis atau ada kelebihan pembagian. Pastikan total assigned sama dengan grand total.',

    // Split Complete + PDF
    title: 'Split Selesai',
    youPaid: 'Kamu bayar',
    totalPaid: 'Total dibayar',
    noParticipants: 'Tidak ada peserta atau item yang dibagi.',
    items: 'ITEM',
    noItems: 'Tidak ada item',
    feeSummary: 'RINGKASAN BIAYA',
    personTotal: (name) => `Total ${name}`,
    subtotal: 'Subtotal',
    taxAndService: 'Pajak & Service Charge',
    otherFees: 'Biaya lain',
    shareLink: 'Tautan',
    shareLinkNow: 'Tautan',
    preparingShare: 'Menyiapkan...',
    shareError: 'Gagal membuat tautan. Coba lagi.',
    linkCopied: 'Tautan disalin ke clipboard.',
    linkShared: 'Tautan siap dibagikan.',
    loadingShare: 'Memuat pembagian...',
    shareNotFound: 'Tautan tidak ditemukan',
    shareNotFoundBody:
      'Tautan ini mungkin sudah kedaluwarsa atau tidak valid.',
    goHome: 'Ke beranda',
    sharedFinishConfirmBody:
      'Anda akan mulai tagihan baru. Data di perangkat ini akan direset.',
    exportPdf: 'PDF',
    preparingPdf: 'Menyiapkan...',
    exportPdfNow: 'PDF',
    exportError: 'Gagal unduh PDF. Coba lagi.',
    startNewBill: 'Buat tagihan baru',
    finishConfirmTitle: 'Selesai membagi tagihan?',
    finishConfirmBody:
      'Bagikan tautan atau unduh PDF dulu ya, biar catatan pembagiannya tidak hilang. Kalau lanjut, data lokal ini akan terhapus.',
    notYet: 'Belum',
    confirmNewBill: 'Ya, buat baru',
    generatedBy: (appName) => `Dibuat oleh ${appName}`,
  },
  en: {
    // Common
    cancel: 'Cancel',
    ok: 'OK',
    save: 'Save',
    edit: 'Edit',
    total: 'Total',
    discount: 'Discount',
    tax: 'Tax',
    itemsTitle: 'Items',
    noItemsFound: 'No items found.',
    sharedCost: 'Shared cost',
    loginRequired: 'Sign in with Google before using the app.',

    // Upload
    uploadTitle: 'Upload Receipt',
    loggedIn: 'Logged in',
    quotaRemaining: 'Quota left',
    quotaFree: (freeRemaining, freeLimit) =>
      `free ${freeRemaining}/${freeLimit}`,
    quotaCredit: (credit) => `+ credit ${credit}`,
    logout: 'Logout',
    loginRequiredHint:
      'Google login required before OCR (5 free / month).',
    chooseGalleryOrPhoto: 'Choose from gallery or take a receipt photo.',
    selectedReceiptAlt: 'Selected receipt',
    submitting: 'Uploading...',
    submit: 'Submit',
    takePhoto: 'Take Photo',
    cancelCamera: 'Cancel Camera',
    chooseFromGallery: 'Choose from Gallery',
    loginFirst: 'Please sign in with Google first.',
    selectImageFirst: 'Please select or capture a receipt image first.',
    cameraBackFailed:
      'Could not access the rear camera. Trying the front camera...',
    cameraFailed:
      'Could not access the camera. Please allow camera permission.',
    addNextPhoto: 'Add next section photo',
    multiPhotoHint:
      'Shoot top to bottom. Leave a little overlap between photos. Max 5 photos (JPG/PNG/HEIC, ≤5 MB).',
    photoSegmentAlt: (n) => `Receipt section ${n}`,
    movePhotoUp: 'Move up',
    movePhotoDown: 'Move down',
    removePhoto: 'Remove photo',
    maxPhotosReached: 'Maximum 5 photos per upload.',
    invalidImageType: 'Image must be JPG, JPEG, PNG, or HEIC.',
    imageTooLarge: (n) =>
      `Photo ${n} is too large. Maximum 5 MB per photo.`,

    // Receipt details
    receiptDetailsTitle: 'Receipt details',
    loadingReceiptDetails: 'Loading receipt details...',
    errorPrefix: 'Error',
    goBack: 'Go Back',
    uploadedReceipt: 'Uploaded receipt',
    itemCountPayment: (count, paymentLabel) =>
      `${count} item${count !== 1 ? 's' : ''}, Payment: ${paymentLabel}`,
    uploadedReceiptAlt: 'Uploaded Receipt',
    tapToEnlarge: 'Tap to enlarge',
    closePreview: 'Close preview',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    photoOf: (current, total) => `${current} / ${total}`,
    detailsSection: 'Details',
    shopName: 'Shop Name',
    shopAddress: 'Shop Address',
    date: 'Date',
    totalWithDpp: (totalLabel, dppLabel) =>
      `Total: ${totalLabel}, DPP: ${dppLabel}`,
    totalLabelOnly: (totalLabel) => `Total: ${totalLabel}`,
    serviceCharge: 'Service Charge',
    additionalTax: 'Additional Tax Amount',
    tip: 'Tip',
    fee: 'Fee',
    other: 'Other',
    itemNamePlaceholder: 'Item Name',
    pricePlaceholder: 'Price',
    quantityPlaceholder: 'Quantity',
    qtyLabel: (qty) => `Qty: ${qty}`,
    confirmAndSplit: 'Confirm and split',
    ocrEmptyTitle: 'Receipt not detected',
    ocrEmptyBody:
      'Sorry, we could not detect any items from this image. Please upload a clearer, complete receipt photo.',
    ocrEmptyRetry: 'Upload again',
    leaveDetailsTitle: 'Leave receipt details?',
    leaveDetailsUnsaved:
      'Unsaved changes will be lost, and this receipt data will be cleared. Are you sure you want to leave?',
    leaveDetailsSaved:
      'This receipt data will be cleared and you will return to the start. Are you sure you want to leave?',
    confirmLeave: 'Yes, leave',
    taxResetAlert:
      'DPP was not detected or is 0, so tax has been reset to 0.',

    // Add friends
    addFriendsTitle: 'Add friends',
    namePlaceholder: 'Name',
    removeFriend: 'Remove friend',
    addAnotherFriend: 'Add another friend',
    done: 'Done',
    minTwoFriends: 'You need at least two friends.',
    enterAtLeastOneFriend: 'Please enter at least one friend name.',
    duplicateFriendNames:
      'Duplicate friend names found. Please use unique names.',

    // Split bill
    splitBillTitle: 'Split bill',
    receiptAlt: 'Receipt',
    noReceiptImage: 'No Receipt Image',
    shareTogether: 'Share together',
    shareTogetherHelp:
      'Items like plastic bags can be paid together. Tap the people icon on an item to split the cost evenly.',
    equalSplitHint: 'Equal share',
    allItemsShared: 'All items are already shared costs.',
    noItemsInReceipt: 'No items found in the receipt.',
    itemCount: (count) => `${count} item${count > 1 ? 's' : ''}`,
    assignedRemaining: (assigned, remaining) =>
      `(${assigned} assigned, ${remaining} remaining)`,
    shareTogetherTitle: 'Share together: cost split evenly among everyone',
    patungan: 'Split item',
    patunganAria: (name) => `Split ${name}`,
    patunganPick: 'Choose who pays for this item. The whole item is split evenly.',
    patunganNeedTwo: 'Pick at least 2 people.',
    patunganApply: 'Split this item',
    patunganSection: 'Split items',
    patunganHint: 'One item split evenly among the people you pick.',
    patunganPerPerson: (count, amountLabel) =>
      `${count} people · ${amountLabel}/person`,
    patunganChip: 'split',
    makeSharedAria: (name) => `Make ${name} shared`,
    splitEvenlyAmongAll: 'Split evenly among everyone',
    undoShare: 'Undo',
    splitAmongPeople: (count, amountLabel) =>
      `Split among ${count} people · ${amountLabel}/person`,
    addFriendsToShare: 'Add friends first to split this cost.',
    whosSplitting: "Who's splitting?",
    noFriendsAdded: 'No friends added.',
    totalItemsLabel: 'Total items:',
    assignedLabel: 'Assigned:',
    remainingLabel: 'Remaining:',
    splitAndCharge: 'Split and Charge',
    leaveSplitWarning:
      'You still have unassigned items. Are you sure you want to leave this page?',
    selectPersonFirst: 'Please select a person before assigning items.',
    availableQtyOnly: (name, qty) =>
      `Only ${qty} available for ${name}.`,
    totalQtyOnly: (name, qty) =>
      `Total quantity for ${name} is only ${qty}.`,
    notFullyAssigned:
      'Not all items are fully assigned, or there is an over-assignment. Make sure assigned total matches the grand total.',

    // Split Complete + PDF
    title: 'Split Complete',
    youPaid: 'You paid',
    totalPaid: 'Total paid',
    noParticipants: 'No participants found or items assigned.',
    items: 'ITEMS',
    noItems: 'No items',
    feeSummary: 'FEE SUMMARY',
    personTotal: (name) => `Total ${name}`,
    subtotal: 'Subtotal',
    taxAndService: 'Tax & Service Charge',
    otherFees: 'Other fees',
    shareLink: 'Link',
    shareLinkNow: 'Link',
    preparingShare: 'Preparing...',
    shareError: 'Failed to create link. Try again.',
    linkCopied: 'Link copied to clipboard.',
    linkShared: 'Link ready to share.',
    loadingShare: 'Loading shared split...',
    shareNotFound: 'Link not found',
    shareNotFoundBody: 'This link may have expired or is invalid.',
    goHome: 'Go home',
    sharedFinishConfirmBody:
      'You will start a new bill. Local data on this device will be reset.',
    exportPdf: 'PDF',
    preparingPdf: 'Preparing...',
    exportPdfNow: 'PDF',
    exportError: 'Failed to export PDF. Try again.',
    startNewBill: 'Start a new bill',
    finishConfirmTitle: 'Finish splitting this bill?',
    finishConfirmBody:
      'Share a link or export a PDF first so your split notes are not lost. Continuing will clear local data.',
    notYet: 'Not yet',
    confirmNewBill: 'Yes, start new',
    generatedBy: (appName) => `Generated by ${appName}`,
  },
};

export function normalizeUiLanguage(languageCode) {
  const code = String(languageCode || 'en')
    .trim()
    .toLowerCase()
    .slice(0, 2);
  return code === 'id' ? 'id' : 'en';
}

export function getUiLabels(languageCode) {
  return LABELS[normalizeUiLanguage(languageCode)];
}

export function getPdfLabels(languageCode) {
  return getUiLabels(languageCode);
}

export function getSplitCompleteLabels(languageCode) {
  return getUiLabels(languageCode);
}
