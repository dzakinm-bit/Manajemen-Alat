import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  id: {
    // Auth
    login: 'Masuk',
    email: 'Email',
    password: 'Kata Sandi',
    logout: 'Keluar',
    
    // Dashboard
    dashboard: 'Dasbor',
    inventoryManagement: 'Sistem Manajemen Inventori',
    totalItems: 'Total Barang',
    totalStock: 'Total Stok',
    
    // Table Headers
    productName: 'Nama Barang',
    productCode: 'Kode Barang',
    category: 'Karakteristik',
    stockIn: 'Barang Masuk',
    stockOut: 'Barang Keluar',
    currentStock: 'Stok Sekarang',
    dateIn: 'Tanggal Masuk',
    dateOut: 'Tanggal Keluar',
    lastUpdated: 'Pembaruan Terakhir',
    actions: 'Aksi',
    note: 'Catatan',
    
    // Categories
    baru: 'Baru',
    second: 'Second',
    baruPulang: 'Baru Pulang',
    
    // Buttons
    addStockIn: 'Tambah Barang Masuk',
    addStockOut: 'Tambah Barang Keluar',
    export: 'Ekspor',
    exportInventory: 'Ekspor Inventori',
    exportTransactions: 'Ekspor Log Transaksi',
    save: 'Simpan',
    cancel: 'Batal',
    edit: 'Edit',
    delete: 'Hapus',
    search: 'Cari',
    filter: 'Filter',
    all: 'Semua',
    
    // Forms
    quantity: 'Jumlah',
    selectCategory: 'Pilih Karakteristik',
    selectProduct: 'Pilih Produk',
    
    // Messages
    noData: 'Tidak ada data',
    loading: 'Memuat...',
    success: 'Berhasil',
    error: 'Kesalahan',
    loginSuccess: 'Berhasil masuk',
    loginError: 'Email atau kata sandi salah',
    stockInSuccess: 'Barang masuk berhasil ditambahkan',
    stockOutSuccess: 'Barang keluar berhasil ditambahkan',
    updateSuccess: 'Data berhasil diperbarui',
    deleteSuccess: 'Data berhasil dihapus',
    deleteConfirm: 'Apakah Anda yakin ingin menghapus item ini?',
    insufficientStock: 'Stok tidak mencukupi',
    
    // Placeholders
    enterProductName: 'Masukkan nama barang',
    enterProductCode: 'Masukkan kode barang',
    enterQuantity: 'Masukkan jumlah',
    enterNote: 'Masukkan catatan (opsional)',
    searchPlaceholder: 'Cari berdasarkan nama atau kode barang...',
  },
  en: {
    // Auth
    login: 'Login',
    email: 'Email',
    password: 'Password',
    logout: 'Logout',
    
    // Dashboard
    dashboard: 'Dashboard',
    inventoryManagement: 'Inventory Management System',
    totalItems: 'Total Items',
    totalStock: 'Total Stock',
    
    // Table Headers
    productName: 'Product Name',
    productCode: 'Product Code',
    category: 'Category',
    stockIn: 'Stock In',
    stockOut: 'Stock Out',
    currentStock: 'Current Stock',
    dateIn: 'Date In',
    dateOut: 'Date Out',
    lastUpdated: 'Last Updated',
    actions: 'Actions',
    note: 'Note',
    
    // Categories
    baru: 'New',
    second: 'Second',
    baruPulang: 'Returned New',
    
    // Buttons
    addStockIn: 'Add Stock In',
    addStockOut: 'Add Stock Out',
    export: 'Export',
    exportInventory: 'Export Inventory',
    exportTransactions: 'Export Transaction Log',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    search: 'Search',
    filter: 'Filter',
    all: 'All',
    
    // Forms
    quantity: 'Quantity',
    selectCategory: 'Select Category',
    selectProduct: 'Select Product',
    
    // Messages
    noData: 'No data available',
    loading: 'Loading...',
    success: 'Success',
    error: 'Error',
    loginSuccess: 'Login successful',
    loginError: 'Invalid email or password',
    stockInSuccess: 'Stock in added successfully',
    stockOutSuccess: 'Stock out added successfully',
    updateSuccess: 'Data updated successfully',
    deleteSuccess: 'Data deleted successfully',
    deleteConfirm: 'Are you sure you want to delete this item?',
    insufficientStock: 'Insufficient stock',
    
    // Placeholders
    enterProductName: 'Enter product name',
    enterProductCode: 'Enter product code',
    enterQuantity: 'Enter quantity',
    enterNote: 'Enter note (optional)',
    searchPlaceholder: 'Search by product name or code...',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('id');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const toggleLanguage = () => {
    const newLanguage = language === 'id' ? 'en' : 'id';
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};