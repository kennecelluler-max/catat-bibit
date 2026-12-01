<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <meta name="theme-color" content="#27874f">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="ARGO POS">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <link rel="icon" type="image/svg+xml" href="./icon.svg">
    <link rel="apple-touch-icon" href="./icon.svg">
    <link rel="manifest" href="./manifest.json">
    <title>ARGO POS - Katalog Bibit & Perlengkapan Pertanian</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts: Plus Jakarta Sans & Inter -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
    <!-- Phosphor Icons -->
    <script src="https://unpkg.com/@phosphor-icons/web"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Plus Jakarta Sans', 'sans-serif'],
                    },
                    colors: {
                        agro: {
                            50: '#f2fbf5',
                            100: '#e1f6e8',
                            200: '#c3ecd2',
                            300: '#95dcb0',
                            400: '#5ec386',
                            500: '#38a765',
                            600: '#27874f',
                            700: '#216b41',
                            800: '#1d5536',
                            900: '#19462e',
                        }
                    }
                }
            }
        }
    </script>
    <style>
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        html, body { max-width: 100vw; overflow-x: hidden; -webkit-tap-highlight-color: transparent; }
        @media print {
            body * { visibility: hidden; }
            #receipt-printable, #receipt-printable * { visibility: visible; }
            #receipt-printable { position: fixed; left: 0; top: 0; width: 100%; }
        }
    </style>
</head>
<body class="bg-slate-50 text-slate-800 antialiased selection:bg-agro-200 selection:text-agro-900 flex flex-col min-h-[100dvh]">

    <!-- Toast Notification Container -->
    <div id="toast-container" class="fixed top-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-sm z-50 flex flex-col gap-2 pointer-events-none"></div>

    <!-- PWA AUTO INSTALL POP-UP (Muncul jika belum diinstal, otomatis hilang setelah diinstal) -->
    <div id="pwa-install-popup" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-sm w-full shadow-2xl overflow-hidden border border-slate-200 animate-[fadeIn_0.25s_ease-out]">
            <div class="p-5 bg-gradient-to-br from-agro-600 to-agro-800 text-white flex items-center gap-3.5">
                <img src="./icon.svg" alt="ARGO POS" class="w-14 h-14 rounded-2xl shadow-md bg-white p-1 shrink-0">
                <div class="min-w-0">
                    <span class="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">Aplikasi Kasir & Katalog</span>
                    <h3 class="font-display font-extrabold text-lg leading-tight mt-1">Instal ARGO POS</h3>
                    <p class="text-xs text-agro-100">Akses lebih cepat layar penuh & bisa offline</p>
                </div>
            </div>
            <div class="p-5 space-y-4">
                <p id="pwa-popup-desc" class="text-xs text-slate-600 leading-relaxed">
                    Pasang ikon <strong>ARGO POS</strong> di layar utama HP Anda agar mudah dibuka kapan saja tanpa membuka browser.
                </p>
                <div id="pwa-manual-guide" class="hidden p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 space-y-1">
                    <p class="font-bold">Cara Instal Manual (Jika Tombol Browser Tidak Muncul):</p>
                    <p>1. Ketuk ikon <strong>titik tiga (⋮)</strong> di pojok kanan atas Google Chrome (atau ikon <strong>Bagikan</strong> di Safari iPhone).</p>
                    <p>2. Pilih <strong>"Instal aplikasi"</strong> atau <strong>"Tambahkan ke layar utama"</strong>.</p>
                </div>
                <div class="flex gap-2">
                    <button type="button" onclick="dismissInstallPopup()" class="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition">
                        Nanti Saja
                    </button>
                    <button type="button" onclick="triggerInstallFromPopup()" class="flex-[2] py-2.5 rounded-xl bg-agro-600 hover:bg-agro-700 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-1.5 transition">
                        <i class="ph-bold ph-download-simple text-base"></i>
                        <span>Instal Sekarang</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- PRO SECURITY PASSWORD LOCK SCREEN -->
    <div id="app-lock-modal" class="fixed inset-0 z-50 hidden bg-slate-900/95 backdrop-blur-md flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-sm w-full shadow-2xl overflow-hidden p-6 space-y-5">
            <div class="text-center space-y-2">
                <div class="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto text-3xl shadow-inner">
                    <i class="ph-fill ph-shield-check"></i>
                </div>
                <h3 class="font-display font-extrabold text-lg text-slate-900" id="lock-store-title">Aplikasi Terkunci (Pro)</h3>
                <p class="text-xs text-slate-500">Masukkan sandi keamanan untuk mengakses kasir & data toko.</p>
            </div>

            <div id="lock-login-box" class="space-y-3">
                <input type="password" id="lock-password-input" placeholder="Masukkan Sandi..." class="w-full px-4 py-3 text-center font-bold bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <button type="button" onclick="verifyProAppPassword()" class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition">
                    Buka Aplikasi
                </button>
                <div class="text-center pt-1">
                    <button type="button" onclick="toggleForgotPasswordBox(true)" class="text-xs font-bold text-indigo-600 hover:underline">
                        Lupa Sandi? Pulihkan dengan Kata Pilihan
                    </button>
                </div>
            </div>

            <div id="lock-recovery-box" class="hidden space-y-3 pt-2 border-t border-slate-100">
                <p class="text-[11px] text-slate-600 bg-amber-50 border border-amber-200 p-2.5 rounded-xl">
                    Masukkan <strong>Kata Pilihan Mudah Diingat</strong> yang Anda simpan di Pengaturan untuk membuat sandi baru.
                </p>
                <input type="text" id="lock-recovery-word-input" placeholder="Kata Pilihan Anda..." class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <input type="password" id="lock-new-password-input" placeholder="Buat Sandi Baru..." class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <div class="flex gap-2">
                    <button type="button" onclick="toggleForgotPasswordBox(false)" class="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs">Batal</button>
                    <button type="button" onclick="recoverProAppPassword()" class="flex-1 py-2.5 rounded-xl bg-agro-600 text-white font-bold text-xs shadow-sm">Simpan Sandi Baru</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Top Navigation Bar (Smartphone Optimized) -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div class="max-w-full mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
            <!-- Brand Logo / Store Photo -->
            <div class="flex items-center gap-2 min-w-0 flex-1">
                <div id="header-store-logo-box" class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-agro-500 to-agro-700 text-white flex items-center justify-center shadow-md shadow-agro-500/20 shrink-0 overflow-hidden border border-slate-200">
                    <i class="ph-fill ph-plant text-xl sm:text-2xl"></i>
                </div>
                <div class="min-w-0">
                    <div class="flex items-center gap-1">
                        <h1 id="header-store-name" class="font-display font-bold text-sm sm:text-xl text-slate-900 leading-tight truncate">ARGO POS</h1>
                        <span id="license-header-badge" onclick="openLicenseModal()" class="cursor-pointer px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-300 shrink-0" title="Klik untuk kelola lisensi">FREE</span>
                    </div>
                    <p id="header-store-tagline" class="text-[10px] sm:text-[11px] text-slate-500 truncate">Pusat Bibit Unggul & Sarana Tani</p>
                </div>
            </div>

            <!-- Desktop Navigation Tabs -->
            <nav id="main-nav-tabs" class="hidden md:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/60">
                <button onclick="switchTab('pos')" id="tab-pos" class="tab-btn active flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all bg-white text-agro-700 shadow-sm whitespace-nowrap">
                    <i class="ph-bold ph-storefront text-lg"></i>
                    <span>Kasir & Katalog</span>
                </button>
                <button onclick="switchTab('inventory')" id="tab-inventory" class="tab-btn flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 transition-all whitespace-nowrap">
                    <i class="ph-bold ph-package text-lg"></i>
                    <span>Stok & Promo</span>
                    <span id="low-stock-badge" class="hidden bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">0</span>
                </button>
                <button onclick="switchTab('finance')" id="tab-finance" class="tab-btn flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 transition-all whitespace-nowrap">
                    <i class="ph-bold ph-chart-line-up text-lg"></i>
                    <span>Laba/Rugi</span>
                </button>
            </nav>

            <!-- Compact Smartphone Action Icons + Mobile Cart Trigger -->
            <div class="flex items-center gap-1 sm:gap-2 shrink-0">
                <button onclick="installPWAApp()" id="btn-install-pwa" class="p-2 rounded-xl bg-agro-600 hover:bg-agro-700 text-white shadow-sm transition flex items-center gap-1" title="Instal Aplikasi ke HP">
                    <i class="ph-bold ph-download-simple text-base sm:text-lg"></i>
                    <span class="hidden sm:inline text-xs font-bold">Instal App</span>
                </button>
                <button onclick="openShareCatalogModal()" id="btn-share-catalog" class="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/80 transition flex items-center gap-1" title="Bagikan Katalog Khusus Pelanggan">
                    <i class="ph-bold ph-share-network text-base sm:text-lg text-emerald-600"></i>
                    <span class="hidden xl:inline text-xs font-bold">Kirim Katalog</span>
                </button>
                <button onclick="toggleCustomerMode()" id="btn-customer-mode" class="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 transition flex items-center gap-1" title="Mode Pembeli di Toko">
                    <i class="ph-bold ph-lock-key-open text-base sm:text-lg" id="icon-customer-mode"></i>
                    <span class="hidden xl:inline text-xs font-bold" id="label-customer-mode">Mode Pembeli</span>
                </button>
                <button onclick="openLicenseModal()" id="btn-open-license" class="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 transition flex items-center gap-1" title="Aktivasi Lisensi Pro">
                    <i class="ph-bold ph-key text-base sm:text-lg"></i>
                    <span class="hidden xl:inline text-xs font-bold">Lisensi</span>
                </button>
                <button onclick="openSettingsModal()" id="btn-open-settings" class="p-2 rounded-xl bg-slate-100 hover:bg-agro-50 text-slate-700 hover:text-agro-700 border border-slate-200/80 transition flex items-center gap-1" title="Pengaturan Toko">
                    <i class="ph-bold ph-gear text-base sm:text-lg"></i>
                    <span class="hidden lg:inline text-xs font-bold">Pengaturan</span>
                </button>
                <!-- Mobile Cart Button -->
                <button onclick="toggleMobileCart()" class="lg:hidden relative p-2 rounded-xl bg-agro-600 text-white shadow-md hover:bg-agro-700 transition">
                    <i class="ph-bold ph-shopping-cart text-lg"></i>
                    <span id="mobile-cart-count" class="absolute -top-1.5 -right-1.5 bg-amber-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">0</span>
                </button>
            </div>
        </div>

        <!-- Smartphone Sub-Navigation Bar -->
        <nav id="mobile-nav-tabs" class="md:hidden grid grid-cols-3 bg-slate-100/90 border-t border-slate-200 px-2 py-1 gap-1">
            <button onclick="switchTab('pos')" id="mob-tab-pos" class="mob-tab-btn active flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold bg-white text-agro-700 shadow-sm transition">
                <i class="ph-bold ph-storefront text-sm"></i>
                <span>Kasir & Katalog</span>
            </button>
            <button onclick="switchTab('inventory')" id="mob-tab-inventory" class="mob-tab-btn flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 transition">
                <i class="ph-bold ph-package text-sm"></i>
                <span>Stok & Promo</span>
                <span id="mob-low-stock-badge" class="hidden bg-amber-500 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">0</span>
            </button>
            <button onclick="switchTab('finance')" id="mob-tab-finance" class="mob-tab-btn flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 transition">
                <i class="ph-bold ph-chart-line-up text-sm"></i>
                <span>Laba/Rugi</span>
            </button>
        </nav>
    </header>

    <!-- MAIN CONTENT AREA -->
    <main class="flex-1 flex flex-col">

        <!-- ========================================== -->
        <!-- VIEW 1: POS & CATALOG (KASIR & KATALOG)    -->
        <!-- ========================================== -->
        <div id="view-pos" class="flex-1 flex flex-col lg:flex-row">
            
            <!-- Left Side: Product Catalog -->
            <section class="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
                
                <!-- Public Store Profile Header -->
                <div id="public-store-profile-banner" class="hidden bg-gradient-to-r from-agro-800 via-agro-700 to-emerald-700 text-white px-4 py-3.5 sm:px-6 border-b border-agro-900/20">
                    <div class="flex items-center gap-3">
                        <div id="public-store-photo-box" class="w-14 h-14 rounded-2xl bg-white/15 border-2 border-white/40 flex items-center justify-center overflow-hidden shrink-0 shadow-md">
                            <i class="ph-fill ph-storefront text-3xl text-white"></i>
                        </div>
                        <div class="min-w-0 flex-1 space-y-0.5">
                            <div class="flex items-center gap-2 flex-wrap">
                                <h2 id="public-store-title" class="font-display font-extrabold text-base leading-tight truncate">Nama Toko</h2>
                                <span class="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">Katalog Resmi</span>
                            </div>
                            <p id="public-store-tagline" class="text-xs text-agro-100 truncate">Pusat Bibit Unggul & Perlengkapan Tani</p>
                            <div class="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-white/90 pt-0.5">
                                <span class="flex items-center gap-1"><i class="ph-fill ph-map-pin text-amber-300"></i> <span id="public-store-address">Alamat toko belum diisi</span></span>
                                <span class="flex items-center gap-1"><i class="ph-fill ph-whatsapp-logo text-emerald-300"></i> <span id="public-store-phone">-</span></span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Public Customer Flash Sale Slider (Only shown on Customer / Public Catalog View) -->
                <div id="public-flash-sale-slider" class="hidden bg-gradient-to-br from-rose-600 via-rose-500 to-amber-500 text-white px-3.5 py-3.5 sm:px-6 border-b border-rose-700/20 space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="px-2 py-0.5 rounded-md bg-white text-rose-600 font-display font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-sm animate-pulse shrink-0">
                                <i class="ph-fill ph-lightning"></i> FLASH SALE
                            </span>
                            <span id="pub-fs-title" class="font-display font-bold text-xs sm:text-sm truncate">Promo Spesial Hari Ini!</span>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <div class="flex items-center gap-1 font-mono font-bold text-[11px]">
                                <span id="pub-fs-hours" class="bg-slate-900/80 px-1.5 py-0.5 rounded text-amber-300">02</span>:
                                <span id="pub-fs-mins" class="bg-slate-900/80 px-1.5 py-0.5 rounded text-amber-300">45</span>:
                                <span id="pub-fs-secs" class="bg-slate-900/80 px-1.5 py-0.5 rounded text-amber-300">00</span>
                            </div>
                            <button type="button" onclick="scrollFlashSaleSlider(-1)" class="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-xs transition" title="Geser Kiri">
                                <i class="ph-bold ph-caret-left"></i>
                            </button>
                            <button type="button" onclick="scrollFlashSaleSlider(1)" class="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-xs transition" title="Geser Kanan">
                                <i class="ph-bold ph-caret-right"></i>
                            </button>
                        </div>
                    </div>
                    <div id="pub-fs-track" class="flex gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-0.5"></div>
                </div>

                <!-- Flash Sale Banner (Cashier / Owner Side) -->
                <div id="flash-sale-banner" class="hidden bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 text-white px-3.5 py-2 sm:px-6 flex flex-wrap items-center justify-between gap-2 shadow-inner">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="px-2 py-0.5 rounded-md bg-white text-rose-600 font-display font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-sm animate-pulse shrink-0">
                            <i class="ph-fill ph-lightning"></i> FLASH SALE
                        </span>
                        <span id="flash-sale-title" class="font-bold text-xs truncate">Promo Bibit Unggul & Pupuk!</span>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <div class="flex items-center gap-1 font-mono font-bold text-[11px]">
                            <span id="fs-hours" class="bg-slate-900/80 px-1.5 py-0.5 rounded text-amber-300">02</span>:
                            <span id="fs-mins" class="bg-slate-900/80 px-1.5 py-0.5 rounded text-amber-300">45</span>:
                            <span id="fs-secs" class="bg-slate-900/80 px-1.5 py-0.5 rounded text-amber-300">00</span>
                        </div>
                        <button onclick="filterFlashSaleOnly()" id="btn-filter-fs" class="px-2 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[10px] font-bold transition">
                            Promo
                        </button>
                    </div>
                </div>

                <!-- Search & Filter Bar -->
                <div class="p-3 sm:p-5 bg-white border-b border-slate-200 space-y-2.5">
                    <div class="flex gap-2">
                        <div class="relative flex-1">
                            <i class="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-base"></i>
                            <input type="text" id="search-input" oninput="renderCatalog()" placeholder="Cari bibit, pupuk, alat..." class="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-agro-500 focus:bg-white transition">
                        </div>
                        <select id="sort-select" onchange="renderCatalog()" class="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-agro-500 max-w-[130px] sm:max-w-none">
                            <option value="default">Urutkan</option>
                            <option value="promo">⚡ Promo</option>
                            <option value="price-asc">Termurah</option>
                            <option value="price-desc">Termahal</option>
                            <option value="stock-desc">Stok Banyak</option>
                        </select>
                    </div>

                    <!-- Dynamic Category Pills -->
                    <div class="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar" id="category-filters"></div>
                </div>

                <!-- Product Grid -->
                <div class="flex-1 p-3 sm:p-6">
                    <div id="catalog-grid" class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4"></div>
                </div>
            </section>

            <!-- Floating Smartphone Cart Summary Bar -->
            <div id="mobile-floating-cart-bar" onclick="toggleMobileCart()" class="lg:hidden fixed bottom-3 left-3 right-3 z-30 bg-agro-700 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center justify-between cursor-pointer active:scale-[0.99] transition">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center relative">
                        <i class="ph-fill ph-shopping-bag text-lg"></i>
                        <span id="float-cart-qty" class="absolute -top-1 -right-1 bg-amber-400 text-slate-900 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">0</span>
                    </div>
                    <div>
                        <span class="text-[10px] text-agro-100 block leading-none">Total Keranjang</span>
                        <span id="float-cart-total" class="font-display font-extrabold text-sm">Rp 0</span>
                    </div>
                </div>
                <span class="px-3 py-1.5 rounded-xl bg-white text-agro-800 font-bold text-xs flex items-center gap-1">
                    Buka Keranjang <i class="ph-bold ph-caret-right"></i>
                </span>
            </div>

            <!-- Right Side: Cashier Cart -->
            <aside id="cart-drawer" class="fixed inset-0 z-40 lg:static lg:z-auto lg:w-[400px] xl:w-[440px] bg-white border-l border-slate-200 flex flex-col h-[100dvh] lg:h-[calc(100vh-4rem)] transform translate-x-full lg:translate-x-0 transition-transform duration-300 shadow-2xl lg:shadow-none">
                
                <div class="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50 shrink-0">
                    <div class="flex items-center gap-2.5">
                        <div class="w-8 h-8 rounded-lg bg-agro-100 text-agro-700 flex items-center justify-center">
                            <i class="ph-bold ph-shopping-bag text-lg"></i>
                        </div>
                        <div>
                            <h2 id="cart-drawer-title" class="font-display font-bold text-sm sm:text-base text-slate-900">Keranjang Kasir</h2>
                            <p class="text-[11px] text-slate-500" id="cart-subtitle">0 item dipilih</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="clearCart()" class="text-xs font-semibold text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition">
                            Reset
                        </button>
                        <button onclick="toggleMobileCart()" class="lg:hidden p-2 rounded-lg bg-slate-200 text-slate-700">
                            <i class="ph-bold ph-x text-base"></i>
                        </button>
                    </div>
                </div>

                <div id="cart-customer-inputs" class="px-4 py-2.5 bg-white border-b border-slate-100 grid grid-cols-2 gap-2 shrink-0">
                    <div class="relative">
                        <i class="ph ph-user absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                        <input type="text" id="customer-name" placeholder="Nama Pelanggan" class="w-full pl-8 pr-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                    <div class="relative">
                        <i class="ph ph-whatsapp-logo absolute left-2.5 top-1/2 -translate-y-1/2 text-emerald-600 text-sm" id="customer-wa-icon"></i>
                        <input type="text" id="customer-wa" placeholder="No. WA (0812...)" class="w-full pl-8 pr-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                </div>

                <div id="cart-items-container" class="flex-1 overflow-y-auto p-3.5 space-y-2.5"></div>

                <div class="p-3.5 sm:p-5 bg-slate-50 border-t border-slate-200 space-y-2.5 shrink-0">
                    <div class="grid grid-cols-2 gap-2" id="cart-controls-grid">
                        <div id="cart-discount-box">
                            <label class="block text-[10px] font-semibold text-slate-500 mb-1">Diskon (Rp) <span id="pro-badge-disc" class="text-[9px] text-amber-600 font-bold"></span></label>
                            <input type="number" id="discount-input" value="0" min="0" oninput="updateCartTotals()" class="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-agro-500">
                        </div>
                        <div id="cart-payment-box">
                            <label class="block text-[10px] font-semibold text-slate-500 mb-1">Metode Bayar</label>
                            <select id="payment-method" onchange="handlePaymentMethodChange()" class="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-agro-500">
                                <option value="Tunai">💵 Tunai (Cash / COD)</option>
                                <option value="QRIS">📱 QRIS</option>
                                <option value="Transfer Bank">🏦 Transfer Bank</option>
                            </select>
                        </div>
                    </div>

                    <div id="public-cart-bank-box" class="hidden p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-[11px] text-blue-900">
                        <span class="font-bold block text-blue-800">Rekening / QRIS Tujuan Toko:</span>
                        <span id="public-cart-bank-text" class="font-mono font-bold text-xs text-blue-950">-</span>
                    </div>

                    <div class="space-y-1 pt-1.5 border-t border-slate-200/80 text-sm">
                        <div class="flex justify-between text-slate-600 text-xs">
                            <span>Subtotal</span>
                            <span id="summary-subtotal" class="font-medium">Rp 0</span>
                        </div>
                        <div id="summary-discount-row" class="flex justify-between text-rose-600 text-xs">
                            <span>Diskon</span>
                            <span id="summary-discount" class="font-medium">- Rp 0</span>
                        </div>
                        <div class="flex justify-between text-slate-900 font-display font-bold text-sm sm:text-base pt-0.5">
                            <span>Total Tagihan</span>
                            <span id="summary-total" class="text-agro-700 text-base sm:text-lg">Rp 0</span>
                        </div>
                    </div>

                    <div class="grid grid-cols-5 gap-2">
                        <button onclick="sendCartToWhatsApp()" id="btn-wa-order" disabled class="col-span-2 py-3 px-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed text-emerald-700 font-bold text-xs flex items-center justify-center gap-1 transition-all">
                            <i class="ph-fill ph-whatsapp-logo text-base text-emerald-600"></i>
                            <span id="btn-wa-order-label">Order WA</span>
                        </button>
                        <button onclick="openCheckoutModal()" id="btn-checkout" disabled class="col-span-3 py-3 px-3 rounded-xl bg-agro-600 hover:bg-agro-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm shadow-lg shadow-agro-600/25 flex items-center justify-center gap-1.5 transition-all">
                            <i class="ph-bold ph-wallet text-base"></i>
                            <span>Bayar Kasir</span>
                        </button>
                    </div>
                </div>
            </aside>
        </div>

        <!-- ========================================== -->
        <!-- VIEW 2: INVENTORY MANAGEMENT (STOK)        -->
        <!-- ========================================== -->
        <div id="view-inventory" class="hidden flex-1 max-w-7xl w-full mx-auto p-3.5 sm:p-6 space-y-5">
            
            <div id="free-quota-banner" class="hidden bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                        <i class="ph-bold ph-crown text-lg"></i>
                    </div>
                    <div>
                        <h4 class="font-display font-bold text-xs text-amber-900" id="free-quota-title">Paket Gratis (Masa Coba 30 Hari) — Kuota Katalog <span id="free-quota-count">0/30</span> Produk</h4>
                        <p class="text-[11px] text-amber-800" id="free-quota-desc">Upgrade ke <strong>Lisensi Pro (1 Lisensi 2 Device)</strong> untuk katalog online aktif selamanya & produk tanpa batas.</p>
                    </div>
                </div>
                <button onclick="openLicenseModal()" class="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs whitespace-nowrap shadow-sm transition">
                    Aktivasi Pro
                </button>
            </div>

            <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                <div class="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-agro-100 text-agro-600 flex items-center justify-center text-xl shrink-0">
                        <i class="ph-fill ph-potted-plant"></i>
                    </div>
                    <div class="min-w-0">
                        <p class="text-[11px] font-medium text-slate-500 truncate">Jenis Produk</p>
                        <h3 class="text-lg sm:text-2xl font-display font-bold text-slate-900" id="kpi-total-sku">0</h3>
                    </div>
                </div>
                <div class="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl shrink-0">
                        <i class="ph-fill ph-stack"></i>
                    </div>
                    <div class="min-w-0">
                        <p class="text-[11px] font-medium text-slate-500 truncate">Total Unit Stok</p>
                        <h3 class="text-lg sm:text-2xl font-display font-bold text-slate-900" id="kpi-total-units">0</h3>
                    </div>
                </div>
                <div class="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-xl shrink-0">
                        <i class="ph-fill ph-warning-circle"></i>
                    </div>
                    <div class="min-w-0">
                        <p class="text-[11px] font-medium text-slate-500 truncate">Stok Menipis</p>
                        <h3 class="text-lg sm:text-2xl font-display font-bold text-amber-600" id="kpi-low-stock">0</h3>
                    </div>
                </div>
                <div class="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl shrink-0">
                        <i class="ph-fill ph-coins"></i>
                    </div>
                    <div class="min-w-0">
                        <p class="text-[11px] font-medium text-slate-500 truncate">Nilai Aset Modal</p>
                        <h3 class="text-sm sm:text-xl font-display font-bold text-slate-900 truncate" id="kpi-asset-value">Rp 0</h3>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="p-4 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <h2 class="font-display font-bold text-base sm:text-lg text-slate-900">Daftar Inventaris Bibit & Alat</h2>
                        <p class="text-xs text-slate-500">Kelola harga jual, tambah produk, atau restock cepat</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <input type="text" id="inv-search" oninput="renderInventoryTable()" placeholder="Cari SKU/nama..." class="flex-1 sm:w-56 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                        <button onclick="openProductModal()" class="px-3.5 py-2 rounded-xl bg-agro-600 hover:bg-agro-700 text-white font-semibold text-xs sm:text-sm shadow-sm flex items-center gap-1.5 shrink-0 transition">
                            <i class="ph-bold ph-plus"></i>
                            <span>Tambah</span>
                        </button>
                    </div>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                                <th class="py-3 px-3.5">Produk</th>
                                <th class="py-3 px-3">Kategori</th>
                                <th class="py-3 px-3">Modal</th>
                                <th class="py-3 px-3">Harga Jual</th>
                                <th class="py-3 px-3 text-center">Stok</th>
                                <th class="py-3 px-3 text-center">Restock</th>
                                <th class="py-3 px-3.5 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="inventory-table-body" class="divide-y divide-slate-100 text-xs sm:text-sm"></tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- ========================================== -->
        <!-- VIEW 3: PROFIT & LOSS + HISTORY (KEUANGAN) -->
        <!-- ========================================== -->
        <div id="view-finance" class="hidden flex-1 max-w-7xl w-full mx-auto p-3.5 sm:p-6 space-y-5">
            
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                    <h2 class="font-display font-bold text-base sm:text-lg text-slate-900">Laporan Laba & Rugi Usaha</h2>
                    <p class="text-xs text-slate-500">Analisis omzet penjualan, HPP modal bibit, dan biaya operasional</p>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <div class="flex bg-slate-100 p-1 rounded-xl border border-slate-200/60 overflow-x-auto no-scrollbar" id="finance-period-tabs">
                        <button onclick="setFinancePeriod('day')" data-period="day" class="fin-period-btn active px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white text-agro-700 shadow-sm whitespace-nowrap transition">Hari Ini</button>
                        <button onclick="setFinancePeriod('week')" data-period="week" class="fin-period-btn px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 whitespace-nowrap transition">Minggu <span class="pro-lock-icon hidden text-amber-600">🔒</span></button>
                        <button onclick="setFinancePeriod('month')" data-period="month" class="fin-period-btn px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 whitespace-nowrap transition">Bulan <span class="pro-lock-icon hidden text-amber-600">🔒</span></button>
                        <button onclick="setFinancePeriod('year')" data-period="year" class="fin-period-btn px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 whitespace-nowrap transition">Tahun <span class="pro-lock-icon hidden text-amber-600">🔒</span></button>
                    </div>
                    <button onclick="openExpenseModal()" class="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs shadow-sm flex items-center gap-1 transition">
                        <i class="ph-bold ph-minus-circle text-sm"></i>
                        <span>Catat Rugi/Biaya</span>
                    </button>
                </div>
            </div>

            <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                <div class="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <span class="text-[11px] font-semibold text-slate-500 block mb-1">Omzet Kotor</span>
                    <h3 class="text-base sm:text-2xl font-display font-extrabold text-slate-900 truncate" id="fin-revenue">Rp 0</h3>
                    <p class="text-[10px] text-slate-400 mt-1" id="fin-trx-count">0 transaksi</p>
                </div>

                <div class="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <span class="text-[11px] font-semibold text-slate-500 block mb-1">Modal Pokok (HPP)</span>
                    <h3 class="text-base sm:text-2xl font-display font-extrabold text-slate-900 truncate" id="fin-cogs">Rp 0</h3>
                    <p class="text-[10px] text-slate-400 mt-1">Modal bibit terjual</p>
                </div>

                <div class="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <span class="text-[11px] font-semibold text-slate-500 block mb-1">Biaya / Rugi</span>
                    <h3 class="text-base sm:text-2xl font-display font-extrabold text-rose-600 truncate" id="fin-expense">Rp 0</h3>
                    <p class="text-[10px] text-slate-400 mt-1" id="fin-exp-count">0 catatan biaya</p>
                </div>

                <div id="fin-net-card" class="bg-gradient-to-br from-agro-600 to-agro-800 text-white p-3.5 sm:p-5 rounded-2xl shadow-md">
                    <span class="text-[11px] font-semibold text-agro-100 block mb-1" id="fin-net-label">Laba Bersih</span>
                    <h3 class="text-base sm:text-2xl font-display font-extrabold truncate" id="fin-net-profit">Rp 0</h3>
                    <p class="text-[10px] text-agro-100 mt-1" id="fin-margin">Margin: 0%</p>
                </div>
            </div>

            <!-- Profit & Loss Visual Chart -->
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h3 class="font-display font-bold text-sm sm:text-base text-slate-800 flex items-center gap-2">
                            <i class="ph-bold ph-chart-bar text-agro-600"></i> Grafik Keuangan & Tren Laba Rugi
                        </h3>
                        <p class="text-[11px] text-slate-500" id="fin-chart-subtitle">Perbandingan Omzet, Modal (HPP), Biaya & Laba Bersih</p>
                    </div>
                    <div class="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
                        <span class="flex items-center gap-1 text-slate-700"><span class="w-2.5 h-2.5 rounded-sm bg-blue-500 inline-block"></span> Omzet</span>
                        <span class="flex items-center gap-1 text-slate-700"><span class="w-2.5 h-2.5 rounded-sm bg-slate-400 inline-block"></span> Modal</span>
                        <span class="flex items-center gap-1 text-slate-700"><span class="w-2.5 h-2.5 rounded-sm bg-rose-500 inline-block"></span> Biaya/Rugi</span>
                        <span class="flex items-center gap-1 text-slate-700"><span class="w-2.5 h-2.5 rounded-sm bg-agro-600 inline-block"></span> Laba Bersih</span>
                    </div>
                </div>
                <div class="w-full overflow-x-auto">
                    <div id="fin-chart-container" class="min-w-[300px] h-52 sm:h-60 flex items-end gap-2 sm:gap-4 pt-6 pb-2 px-2 border-b border-slate-200"></div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div class="lg:col-span-2 space-y-3">
                    <h3 class="font-display font-bold text-sm sm:text-base text-slate-800 flex items-center gap-2">
                        <i class="ph-bold ph-receipt text-agro-600"></i> Riwayat Penjualan Periode Ini
                    </h3>
                    <div id="history-list" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>
                </div>

                <div class="space-y-3">
                    <h3 class="font-display font-bold text-sm sm:text-base text-slate-800 flex items-center gap-2">
                        <i class="ph-bold ph-warning-octagon text-rose-600"></i> Catatan Pengeluaran & Kerugian
                    </h3>
                    <div id="expense-list" class="bg-white rounded-2xl border border-slate-200 p-3.5 space-y-2.5 shadow-sm"></div>
                </div>
            </div>
        </div>

    </main>

    <!-- ========================================== -->
    <!-- MODAL 1: CHECKOUT PAYMENT                  -->
    <!-- ========================================== -->
    <div id="checkout-modal" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
            <div class="p-4 sm:p-5 bg-agro-700 text-white flex justify-between items-center">
                <div>
                    <h3 class="font-display font-bold text-base sm:text-lg">Pembayaran Kasir</h3>
                    <p class="text-xs text-agro-100" id="modal-payment-badge">Metode: Tunai</p>
                </div>
                <button onclick="closeModal('checkout-modal')" class="text-white/80 hover:text-white"><i class="ph-bold ph-x text-xl"></i></button>
            </div>
            <div class="p-5 space-y-4">
                <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
                    <span class="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Total yang Harus Dibayar</span>
                    <div class="text-2xl sm:text-3xl font-display font-extrabold text-agro-700 mt-1" id="modal-total-due">Rp 0</div>
                </div>

                <div id="non-cash-info-box" class="hidden p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 space-y-1">
                    <span class="font-bold block text-blue-800">Tujuan Pembayaran Non-Tunai:</span>
                    <p id="modal-bank-info" class="font-mono font-bold text-sm text-blue-950">-</p>
                </div>

                <div id="cash-payment-section" class="space-y-3">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Uang Tunai Diterima (Rp)</label>
                        <input type="number" id="cash-received-input" oninput="calculateChange()" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                    <div class="flex flex-wrap gap-1.5" id="quick-cash-buttons"></div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                        <span class="text-xs font-bold text-emerald-800">Kembalian:</span>
                        <span id="modal-change-amount" class="font-display font-extrabold text-base text-emerald-700">Rp 0</span>
                    </div>
                </div>

                <div class="pt-2 flex gap-2">
                    <button type="button" onclick="closeModal('checkout-modal')" class="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs">Batal</button>
                    <button type="button" onclick="finalizeTransaction()" class="flex-[2] py-2.5 rounded-xl bg-agro-600 hover:bg-agro-700 text-white font-bold text-xs sm:text-sm shadow-md transition">
                        Selesaikan Pembayaran
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL 2: DIGITAL RECEIPT                   -->
    <!-- ========================================== -->
    <div id="receipt-modal" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-sm w-full shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]">
            <div class="p-4 bg-slate-900 text-white flex justify-between items-center">
                <h3 class="font-display font-bold text-sm flex items-center gap-2"><i class="ph-bold ph-receipt text-agro-400"></i> Nota Pembayaran Lunas</h3>
                <button onclick="closeModal('receipt-modal')" class="text-slate-400 hover:text-white"><i class="ph-bold ph-x text-lg"></i></button>
            </div>
            <div id="receipt-printable" class="p-5 overflow-y-auto font-mono text-xs text-slate-800 space-y-3 bg-white">
                <div class="text-center border-b border-dashed border-slate-300 pb-3 space-y-0.5">
                    <div class="font-bold text-sm text-slate-900" id="rec-store-name">AgroMaster POS</div>
                    <div class="text-[10px] text-slate-500" id="rec-store-tagline">Pusat Bibit Unggul & Sarana Tani</div>
                    <div class="text-[10px] text-slate-500" id="rec-store-address">Jl. Raya Pertanian No. 12</div>
                    <div class="text-[10px] text-slate-500" id="rec-store-phone">Telp/WA: 081234567890</div>
                </div>
                <div class="space-y-0.5 text-[11px] border-b border-dashed border-slate-300 pb-2.5">
                    <div class="flex justify-between"><span>No. Struk:</span><span class="font-bold" id="rec-id">TRX-000001</span></div>
                    <div class="flex justify-between"><span>Tanggal:</span><span id="rec-date">-</span></div>
                    <div class="flex justify-between"><span>Pelanggan:</span><span class="font-bold" id="rec-customer">Umum</span></div>
                </div>
                <div id="rec-items" class="space-y-2 border-b border-dashed border-slate-300 pb-2.5 text-[11px]"></div>
                <div class="space-y-1 text-[11px]">
                    <div class="flex justify-between"><span>Subtotal:</span><span id="rec-subtotal">Rp 0</span></div>
                    <div class="flex justify-between text-rose-600"><span>Diskon:</span><span id="rec-discount">- Rp 0</span></div>
                    <div class="flex justify-between font-bold text-sm text-slate-900 pt-1 border-t border-slate-200"><span>TOTAL:</span><span id="rec-total">Rp 0</span></div>
                    <div class="flex justify-between pt-1"><span>Bayar (<span id="rec-method">Tunai</span>):</span><span id="rec-paid">Rp 0</span></div>
                    <div class="flex justify-between"><span>Kembali:</span><span id="rec-change">Rp 0</span></div>
                </div>
                <div class="text-center text-[10px] text-slate-500 pt-2 border-t border-dashed border-slate-300" id="rec-footer-text">
                    Terima kasih telah menanam bersama kami!
                </div>
            </div>
            <div class="p-3.5 bg-slate-50 border-t border-slate-200 grid grid-cols-2 gap-2">
                <button onclick="printReceipt()" class="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-1.5">
                    <i class="ph-bold ph-printer"></i> Cetak Struk
                </button>
                <button onclick="sendReceiptToWhatsApp()" class="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5">
                    <i class="ph-fill ph-whatsapp-logo text-base"></i> Kirim Nota WA
                </button>
            </div>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL 3: PRODUCT DETAIL                    -->
    <!-- ========================================== -->
    <div id="detail-modal" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]">
            <div class="relative aspect-video bg-slate-100">
                <img id="det-img" src="" alt="Produk" class="w-full h-full object-cover">
                <button onclick="closeModal('detail-modal')" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/70 text-white flex items-center justify-center hover:bg-slate-900">
                    <i class="ph-bold ph-x"></i>
                </button>
                <span id="det-cat" class="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-agro-700 text-white text-xs font-bold shadow">Kategori</span>
            </div>
            <div class="p-5 space-y-3 overflow-y-auto">
                <div class="flex items-center justify-between text-[11px] text-slate-500">
                    <span class="font-mono" id="det-sku">SKU-001</span>
                    <span class="font-bold text-agro-700" id="det-stock">Stok: 0</span>
                </div>
                <h3 class="font-display font-extrabold text-lg text-slate-900 leading-snug" id="det-name">Nama Produk</h3>
                <div class="font-display font-extrabold text-xl text-agro-700" id="det-price">Rp 0</div>
                <p class="text-xs text-slate-600 leading-relaxed" id="det-desc">Deskripsi produk...</p>
            </div>
            <div class="p-4 bg-slate-50 border-t border-slate-200 grid grid-cols-2 gap-2">
                <button id="det-wa-btn" class="py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold text-xs flex items-center justify-center gap-1.5 transition">
                    <i class="ph-fill ph-whatsapp-logo text-base"></i> Tanya via WA
                </button>
                <button id="det-add-btn" class="py-2.5 px-3 rounded-xl bg-agro-600 hover:bg-agro-700 disabled:bg-slate-300 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition">
                    <i class="ph-bold ph-shopping-cart"></i> + Keranjang
                </button>
            </div>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL 4: ADD / EDIT PRODUCT                -->
    <!-- ========================================== -->
    <div id="product-modal" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]">
            <div class="p-4 sm:p-5 bg-agro-700 text-white flex justify-between items-center">
                <h3 class="font-display font-bold text-base sm:text-lg" id="product-modal-title">Tambah Produk Baru</h3>
                <button onclick="closeModal('product-modal')" class="text-white/80 hover:text-white"><i class="ph-bold ph-x text-xl"></i></button>
            </div>
            <form id="product-form" onsubmit="saveProduct(event)" class="p-5 overflow-y-auto space-y-3.5">
                <input type="hidden" id="prod-id">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="sm:col-span-2">
                        <label class="block text-xs font-bold text-slate-700 mb-1">Nama Bibit / Produk *</label>
                        <input type="text" id="prod-name" required placeholder="Contoh: Bibit Durian Musang King" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                    <div>
                        <div class="flex items-center justify-between mb-1">
                            <label class="block text-xs font-bold text-slate-700">Kode SKU (Opsional)</label>
                            <button type="button" onclick="fillAutoSku()" class="text-[10px] font-bold text-agro-700 hover:underline">⚡ Isi Otomatis</button>
                        </div>
                        <input type="text" id="prod-sku" placeholder="Kosongkan = Otomatis" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm uppercase focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Kategori *</label>
                        <select id="prod-category" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500"></select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Harga Modal (Rp) *</label>
                        <input type="number" id="prod-cost" required min="0" placeholder="50000" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Harga Normal (Rp) *</label>
                        <input type="number" id="prod-price" required min="100" placeholder="75000" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                    <div class="sm:col-span-2 p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
                        <div>
                            <label class="text-xs font-bold text-slate-800 flex items-center gap-1">
                                <i class="ph-bold ph-tag text-slate-600"></i> Harga Coret / Sebelum Diskon (Rp)
                            </label>
                            <p class="text-[10px] text-slate-500">Isi lebih tinggi dari Harga Normal untuk memancing pembeli (tampil dicoret).</p>
                        </div>
                        <input type="number" id="prod-strike-price" min="0" placeholder="Contoh: 90000 (Opsional)" class="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-600 focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                    <div class="sm:col-span-2 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
                        <div>
                            <label class="text-xs font-bold text-amber-900 flex items-center gap-1">
                                <i class="ph-fill ph-lightning text-rose-600"></i> Harga Promo / Flash Sale (Rp)
                            </label>
                            <p class="text-[10px] text-amber-700">Isi <strong>di bawah Harga Normal</strong> (aktif saat Flash Sale dinyalakan).</p>
                        </div>
                        <input type="number" id="prod-promo-price" min="0" placeholder="0" class="w-full px-3 py-2 bg-white border border-amber-300 rounded-xl text-sm font-bold text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Stok Awal *</label>
                        <input type="number" id="prod-stock" required min="0" placeholder="25" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Satuan *</label>
                        <select id="prod-unit" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500"></select>
                    </div>
                    <div class="sm:col-span-2 space-y-2">
                        <label class="block text-xs font-bold text-slate-700">Foto Produk (Upload dari HP / URL)</label>
                        <div class="flex items-center gap-3 p-3 bg-slate-50 border border-dashed border-slate-300 rounded-xl">
                            <img id="prod-image-preview" src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=200&q=80" alt="Preview Foto" class="w-16 h-16 rounded-xl object-cover border border-slate-200 bg-white shrink-0">
                            <div class="flex-1 space-y-1.5">
                                <div class="flex flex-wrap gap-2">
                                    <label for="prod-image-file" class="cursor-pointer px-3 py-1.5 rounded-lg bg-agro-600 hover:bg-agro-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition">
                                        <i class="ph-bold ph-camera"></i>
                                        <span>Kamera / Galeri HP</span>
                                    </label>
                                    <button type="button" onclick="clearProductImage()" class="px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold transition">
                                        Reset
                                    </button>
                                </div>
                                <input type="file" id="prod-image-file" accept="image/*" onchange="handleImageUpload(event)" class="hidden">
                                <p class="text-[10px] text-slate-500">Otomatis dikompres agar ringan di memori HP.</p>
                            </div>
                        </div>
                        <input type="text" id="prod-image" oninput="updatePreviewFromUrl(this.value)" placeholder="Atau tempel link URL foto (opsional)..." class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-agro-500">
                    </div>
                    <div class="sm:col-span-2">
                        <label class="block text-xs font-bold text-slate-700 mb-1">Deskripsi Lengkap Produk</label>
                        <textarea id="prod-desc" rows="2" placeholder="Jelaskan keunggulan bibit, tinggi tanaman, atau spesifikasi alat..." class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500"></textarea>
                    </div>
                </div>
                <div class="pt-3 flex justify-end gap-2 border-t border-slate-100">
                    <button type="button" onclick="closeModal('product-modal')" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition">Batal</button>
                    <button type="submit" class="px-5 py-2 rounded-xl bg-agro-600 hover:bg-agro-700 text-white font-semibold text-sm shadow-sm transition">Simpan Produk</button>
                </div>
            </form>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL 5: RECORD EXPENSE / LOSS             -->
    <!-- ========================================== -->
    <div id="expense-modal" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
            <div class="p-4 sm:p-5 bg-rose-600 text-white flex justify-between items-center">
                <h3 class="font-display font-bold text-base sm:text-lg flex items-center gap-2"><i class="ph-bold ph-minus-circle"></i> Catat Pengeluaran / Kerugian</h3>
                <button onclick="closeModal('expense-modal')" class="text-white/80 hover:text-white"><i class="ph-bold ph-x text-xl"></i></button>
            </div>
            <form onsubmit="saveExpense(event)" class="p-5 space-y-4">
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Keterangan Pengeluaran / Kerugian *</label>
                    <input type="text" id="exp-title" required placeholder="Contoh: Bibit layu/mati, Biaya kirim, Listrik" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500">
                </div>
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Kategori Biaya</label>
                    <select id="exp-category" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500">
                        <option value="Kerugian Bibit Rusak">🥀 Kerugian Bibit Rusak / Mati</option>
                        <option value="Operasional Toko">⚡ Operasional (Listrik, Air, Sewa)</option>
                        <option value="Ongkir & Transport">🚚 Ongkir & Transportasi</option>
                        <option value="Gaji & Upah">👷 Upah Tenaga / Perawatan</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Nominal Biaya / Rugi (Rp) *</label>
                    <input type="number" id="exp-amount" required min="100" placeholder="50000" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500">
                </div>
                <div class="pt-2 flex justify-end gap-2">
                    <button type="button" onclick="closeModal('expense-modal')" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm">Batal</button>
                    <button type="submit" class="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shadow-sm">Simpan Catatan</button>
                </div>
            </form>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL 6: STORE & PROMO SETTINGS            -->
    <!-- ========================================== -->
    <div id="settings-modal" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col">
            <div class="p-4 sm:p-5 bg-slate-900 text-white flex justify-between items-center">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-agro-500/20 text-agro-400 flex items-center justify-center">
                        <i class="ph-bold ph-gear text-xl"></i>
                    </div>
                    <div>
                        <h3 class="font-display font-bold text-sm sm:text-lg">Pengaturan Toko, Foto Toko & Promo</h3>
                        <p class="text-[11px] text-slate-400">Tampil otomatis di Header, Struk & Katalog Pelanggan</p>
                    </div>
                </div>
                <button onclick="closeModal('settings-modal')" class="text-slate-400 hover:text-white"><i class="ph-bold ph-x text-xl"></i></button>
            </div>

            <form onsubmit="saveStoreSettings(event)" class="p-4 sm:p-6 overflow-y-auto space-y-5">
                <div class="space-y-3">
                    <h4 class="font-display font-bold text-xs uppercase tracking-wider text-agro-700 flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                        <i class="ph-bold ph-storefront"></i> Foto Toko, Identitas & Kontak
                    </h4>

                    <div class="flex items-center gap-3 p-3 bg-agro-50/60 border border-dashed border-agro-300 rounded-2xl">
                        <img id="set-store-photo-preview" src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=200&q=80" alt="Foto Toko" class="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-sm bg-white shrink-0">
                        <div class="flex-1 space-y-1.5">
                            <span class="block text-xs font-bold text-slate-800">Foto Profil / Logo Toko (Upload dari HP)</span>
                            <div class="flex flex-wrap gap-2">
                                <label for="set-store-photo-file" class="cursor-pointer px-3 py-1.5 rounded-lg bg-agro-600 hover:bg-agro-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition">
                                    <i class="ph-bold ph-camera"></i>
                                    <span>Pilih / Foto Toko</span>
                                </label>
                                <button type="button" onclick="clearStorePhoto()" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition">
                                    Hapus
                                </button>
                            </div>
                            <input type="file" id="set-store-photo-file" accept="image/*" onchange="handleStorePhotoUpload(event)" class="hidden">
                            <input type="hidden" id="set-store-photo-data">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">Nama Toko / Nursery *</label>
                            <input type="text" id="set-store-name" required class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">No. HP / WhatsApp Toko *</label>
                            <input type="tel" id="set-store-phone" required placeholder="081234567890" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                        </div>
                        <div class="sm:col-span-2">
                            <label class="block text-xs font-bold text-slate-700 mb-1">Slogan / Keterangan Singkat</label>
                            <input type="text" id="set-store-tagline" placeholder="Pusat Bibit Unggul & Perlengkapan Tani" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                        </div>
                        <div class="sm:col-span-2">
                            <label class="block text-xs font-bold text-slate-700 mb-1">Alamat Lengkap Toko *</label>
                            <input type="text" id="set-store-address" required placeholder="Jl. Raya Pertanian No. 12, Mertoyudan, Magelang" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                        </div>
                        <div class="sm:col-span-2">
                            <label class="block text-xs font-bold text-slate-700 mb-1">Info Rekening Transfer / E-Wallet / QRIS Toko</label>
                            <input type="text" id="set-bank-info" placeholder="Contoh: BCA 1234567890 a.n. AgroMaster / DANA 08123456789" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">Catatan Bawah Struk</label>
                            <input type="text" id="set-receipt-footer" placeholder="Terima kasih telah menanam bersama kami!" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">PIN Buka Mode Pembeli</label>
                            <input type="password" id="set-admin-pin" maxlength="6" placeholder="Default: 1234" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-agro-500">
                        </div>
                    </div>
                </div>

                <div class="space-y-3 bg-gradient-to-br from-rose-50 to-amber-50 p-3.5 rounded-2xl border border-rose-200/80">
                    <div class="flex items-center justify-between">
                        <h4 class="font-display font-bold text-xs uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                            <i class="ph-fill ph-lightning"></i> Flash Sale / Promo Waktu
                        </h4>
                        <label class="inline-flex items-center cursor-pointer gap-2">
                            <input type="checkbox" id="set-fs-active" class="w-4 h-4 accent-rose-600 rounded">
                            <span class="text-xs font-bold text-slate-800">Aktifkan</span>
                        </label>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div class="sm:col-span-2">
                            <label class="block text-xs font-bold text-slate-700 mb-1">Judul Banner Promo</label>
                            <input type="text" id="set-fs-title" placeholder="Flash Sale Bibit Buah Diskon s/d 30%!" class="w-full px-3 py-2 bg-white border border-rose-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">Durasi (Jam)</label>
                            <input type="number" id="set-fs-hours" min="1" max="168" value="3" class="w-full px-3 py-2 bg-white border border-rose-200 rounded-xl text-sm font-bold text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500">
                        </div>
                    </div>
                </div>

                <div class="space-y-2.5">
                    <h4 class="font-display font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                        <i class="ph-bold ph-tag"></i> Kelola Kategori Produk
                    </h4>
                    <div class="flex gap-2">
                        <input type="text" id="new-category-name" placeholder="Nama kategori baru..." class="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                        <button type="button" onclick="addNewCategory()" class="px-4 py-2 rounded-xl bg-agro-600 hover:bg-agro-700 text-white font-bold text-xs flex items-center gap-1 shrink-0 transition">
                            <i class="ph-bold ph-plus"></i> Tambah
                        </button>
                    </div>
                    <div id="settings-category-list" class="flex flex-wrap gap-2 pt-1"></div>
                </div>

                <div class="space-y-2.5">
                    <h4 class="font-display font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                        <i class="ph-bold ph-scales"></i> Kelola Satuan Produk
                    </h4>
                    <div class="flex gap-2">
                        <input type="text" id="new-unit-name" placeholder="Nama satuan baru (misal: Pot, Liter, Pack)..." class="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agro-500">
                        <button type="button" onclick="addNewUnit()" class="px-4 py-2 rounded-xl bg-agro-600 hover:bg-agro-700 text-white font-bold text-xs flex items-center gap-1 shrink-0 transition">
                            <i class="ph-bold ph-plus"></i> Tambah
                        </button>
                    </div>
                    <div id="settings-unit-list" class="flex flex-wrap gap-2 pt-1"></div>
                </div>

                <div class="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                    <h4 class="font-display font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <i class="ph-bold ph-database"></i> Cadangkan & Pulihkan Data (Backup JSON Lokal)
                    </h4>
                    <div class="flex flex-wrap gap-2">
                        <button type="button" onclick="exportBackupData()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5 transition">
                            <i class="ph-bold ph-download-simple"></i> Download Backup
                        </button>
                        <label for="import-backup-file" class="cursor-pointer px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs flex items-center gap-1.5 transition">
                            <i class="ph-bold ph-upload-simple"></i> Pulihkan File
                        </label>
                        <input type="file" id="import-backup-file" accept=".json,application/json" onchange="importBackupData(event)" class="hidden">
                    </div>
                    <p class="text-[10px] text-slate-500">Arsip lokal otomatis tersimpan tiap pergantian bulan di HP Anda.</p>
                </div>

                <!-- PRO ONLY: CLOUD BACKUP (10-MONTH ROLLING), PERSONAL GOOGLE SHEETS & SECURITY PASSWORD -->
                <div id="settings-pro-tools-box" class="hidden space-y-4 bg-indigo-50/70 p-3.5 rounded-2xl border border-indigo-200">
                    <div class="space-y-2">
                        <h4 class="font-display font-bold text-xs uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
                            <i class="ph-fill ph-cloud-check"></i> Cadangan Online Khusus Pro (Siklus 10 Bulan)
                        </h4>
                        <div class="flex flex-wrap gap-2">
                            <button type="button" id="btn-cloud-backup-save" onclick="uploadProCloudBackup()" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition">
                                <i class="ph-bold ph-cloud-arrow-up"></i> Simpan Cadangan Online
                            </button>
                            <button type="button" id="btn-cloud-backup-restore" onclick="restoreProCloudBackup()" class="px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-100 text-indigo-800 border border-indigo-300 font-bold text-xs flex items-center gap-1.5 transition">
                                <i class="ph-bold ph-cloud-arrow-down"></i> Pulihkan dari Online
                            </button>
                        </div>
                        <p class="text-[10px] text-indigo-700">Menyimpan 10 bulan berjalan terakhir (Bulan ke-11 otomatis menghapus transaksi Bulan ke-1 agar tetap ringan).</p>
                    </div>

                    <div class="space-y-2 pt-2 border-t border-indigo-200/70">
                        <label class="block text-xs font-bold text-indigo-900">Auto-Catat Transaksi ke Google Sheets via Gmail (Otomatis)</label>
                        <div class="flex flex-col sm:flex-row gap-2">
                            <input type="email" id="set-client-gmail" placeholder="Contoh: namatoko@gmail.com" class="flex-1 px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            <button type="button" id="btn-connect-gmail-sheet" onclick="connectClientGmailSheet()" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs whitespace-nowrap shadow-sm transition">
                                Hubungkan Gmail
                            </button>
                        </div>
                        <div id="client-sheet-connected-box" class="hidden flex items-center justify-between gap-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900">
                            <span class="font-semibold truncate">✓ Terhubung ke Google Sheets Anda</span>
                            <a id="btn-open-client-sheet" href="#" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold whitespace-nowrap hover:bg-emerald-700 transition">
                                Buka Sheets
                            </a>
                        </div>
                        <p class="text-[10px] text-indigo-700">Cukup ketik Gmail HP Anda—sistem otomatis membuatkan file Google Sheets & membagikannya ke akun Anda.</p>
                    </div>

                    <div class="space-y-2 pt-2 border-t border-indigo-200/70">
                        <h4 class="font-display font-bold text-xs uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
                            <i class="ph-fill ph-shield-check"></i> Sandi Keamanan Aplikasi & Kata Pilihan (Pro)
                        </h4>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                                <label class="block text-[11px] font-bold text-slate-700 mb-1">Sandi Masuk Aplikasi (Kosong = Nonaktif)</label>
                                <input type="password" id="set-pro-password" placeholder="Buat sandi kunci aplikasi..." class="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-slate-700 mb-1">Kata Pilihan Mudah Diingat (Lupa Sandi)</label>
                                <input type="text" id="set-pro-recovery" placeholder="Contoh: MERTOYUDAN / KUCING" class="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            </div>
                        </div>
                    </div>
                </div>

                <div class="pt-3 flex justify-end gap-2 border-t border-slate-200">
                    <button type="button" onclick="closeModal('settings-modal')" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition">Batal</button>
                    <button type="submit" class="px-5 py-2.5 rounded-xl bg-agro-600 hover:bg-agro-700 text-white font-bold text-sm shadow-md transition">Simpan</button>
                </div>
            </form>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL 7: PIN UNLOCK & VOID CONFIRMATION    -->
    <!-- ========================================== -->
    <div id="pin-modal" class="fixed inset-0 z-50 hidden bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-xs w-full shadow-2xl overflow-hidden p-6 text-center space-y-4">
            <div class="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto text-2xl">
                <i class="ph-fill ph-lock-key"></i>
            </div>
            <div>
                <h3 class="font-display font-bold text-base text-slate-900">Buka Kunci Kasir & Admin</h3>
                <p class="text-xs text-slate-500 mt-1">Masukkan PIN Admin untuk keluar dari Mode Pembeli</p>
            </div>
            <input type="password" id="pin-verify-input" maxlength="6" placeholder="••••" class="w-full px-4 py-2.5 text-center tracking-widest font-mono text-lg font-bold bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-agro-500">
            <div class="flex gap-2">
                <button type="button" onclick="closeModal('pin-modal')" class="flex-1 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs">Batal</button>
                <button type="button" onclick="verifyAdminPin()" class="flex-1 py-2 rounded-xl bg-agro-600 text-white font-bold text-xs">Buka Kunci</button>
            </div>
        </div>
    </div>

    <div id="void-modal" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-sm w-full shadow-2xl overflow-hidden p-5 space-y-4">
            <div class="flex items-center gap-3 text-rose-600">
                <div class="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-xl shrink-0">
                    <i class="ph-bold ph-warning-circle"></i>
                </div>
                <div>
                    <h3 class="font-display font-bold text-base text-slate-900">Hapus Transaksi?</h3>
                    <p class="text-xs text-slate-500" id="void-trx-label">TRX-000000</p>
                </div>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">Transaksi akan dihapus dari laporan omzet & laba/rugi, dan <strong>stok seluruh produk otomatis dikembalikan</strong> ke inventaris.</p>
            <div class="flex justify-end gap-2 pt-2">
                <button type="button" onclick="closeModal('void-modal')" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs">Batal</button>
                <button type="button" id="btn-confirm-void" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm">Ya, Hapus</button>
            </div>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL 8: SHARE CATALOG LINK TO CUSTOMERS   -->
    <!-- ========================================== -->
    <div id="share-catalog-modal" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
            <div class="p-4 sm:p-5 bg-emerald-700 text-white flex justify-between items-center">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                        <i class="ph-bold ph-share-network text-xl"></i>
                    </div>
                    <div>
                        <h3 class="font-display font-bold text-base">Kirim Katalog ke Pelanggan</h3>
                        <p class="text-[11px] text-emerald-100">Nama Toko, Alamat, Rekening & Lanjut WA</p>
                    </div>
                </div>
                <button onclick="closeModal('share-catalog-modal')" class="text-white/80 hover:text-white"><i class="ph-bold ph-x text-xl"></i></button>
            </div>
            <div class="p-5 space-y-4">
                <div id="share-default-phone-warning" class="hidden p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <i class="ph-fill ph-warning text-amber-600 text-base shrink-0 mt-0.5"></i>
                    <div>
                        <span class="font-bold block">Nomor WA Toko Masih Nomor Contoh!</span>
                        <span>Ubah dulu nomor WA, Nama & Alamat Toko di menu <strong>Pengaturan</strong> agar pesanan pelanggan masuk ke WhatsApp Anda.</span>
                    </div>
                </div>

                <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1.5">
                    <p class="font-bold flex items-center gap-1.5"><i class="ph-fill ph-check-circle text-emerald-600 text-base"></i> Info Toko yang Tampil ke Pelanggan:</p>
                    <ul class="text-emerald-800 space-y-0.5 pl-5 list-disc">
                        <li>Toko: <strong id="share-store-name-display">-</strong></li>
                        <li>Alamat: <strong id="share-store-address-display">-</strong></li>
                        <li>Rekening/QRIS: <strong id="share-store-bank-display">-</strong></li>
                        <li>Tujuan Order WA: <strong id="share-store-wa-display">-</strong></li>
                    </ul>
                </div>

                <div class="p-3 rounded-xl bg-blue-50 border border-blue-200 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-bold text-blue-900">Sinkronisasi Foto & Produk Online:</span>
                        <span id="publish-status-badge" class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700">Belum Publish</span>
                    </div>
                    <p class="text-[11px] text-blue-800 leading-relaxed">
                        💡 <strong>Penting:</strong> Tekan tombol di bawah ini setiap kali Anda menambah/mengubah daftar produk, harga, atau foto toko agar katalog online selalu menampilkan data terbaru saat tautan dibagikan ke pelanggan.
                    </p>
                    <button type="button" id="btn-publish-catalog" onclick="publishOnlineCatalog(false)" class="w-full py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition">
                        <i class="ph-bold ph-cloud-arrow-up text-base"></i>
                        <span>Publikasikan / Update Katalog & Foto</span>
                    </button>
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Tautan Katalog Pelanggan (Tanpa Kasir)</label>
                    <div class="flex gap-2">
                        <input type="text" id="share-catalog-url" readonly class="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-700 focus:outline-none">
                        <button type="button" onclick="copyShareCatalogUrl()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5 shrink-0 transition">
                            <i class="ph-bold ph-copy"></i> Salin
                        </button>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-2 pt-1">
                    <button type="button" onclick="previewPublicCatalog()" class="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition">
                        <i class="ph-bold ph-eye text-base"></i> Pratinjau
                    </button>
                    <button type="button" onclick="sendCatalogLinkViaWA()" class="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition">
                        <i class="ph-fill ph-whatsapp-logo text-base"></i> Bagikan ke WA
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL 9: LICENSE & RESELLER PROMO BANNER   -->
    <!-- ========================================== -->
    <div id="license-modal" class="fixed inset-0 z-50 hidden bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]">
            <div class="p-4 sm:p-5 bg-indigo-900 text-white flex justify-between items-center">
                <div class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-xl bg-indigo-500/30 text-amber-300 flex items-center justify-center">
                        <i class="ph-fill ph-crown text-xl"></i>
                    </div>
                    <div>
                        <h3 class="font-display font-bold text-base">Lisensi AgroMaster POS Pro</h3>
                        <p class="text-[11px] text-indigo-200">1 Kode Lisensi Berlaku untuk Maksimal 2 HP</p>
                    </div>
                </div>
                <button onclick="closeModal('license-modal')" class="text-indigo-300 hover:text-white"><i class="ph-bold ph-x text-xl"></i></button>
            </div>

            <div class="p-5 overflow-y-auto space-y-4">
                <!-- RESELLER PROMO PRICE CARD (STRIKETHROUGH + 30-DAY COUNTDOWN + SELLER WA) -->
                <div id="reseller-promo-card" class="hidden p-4 rounded-2xl bg-gradient-to-br from-rose-600 via-rose-500 to-amber-500 text-white shadow-lg space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                        <span id="promo-card-badge" class="px-2.5 py-0.5 rounded-full bg-white text-rose-600 font-display font-extrabold text-[10px] uppercase tracking-wider">
                            ⚡ PROMO SPESIAL PRO
                        </span>
                        <span id="promo-card-timer" class="font-mono font-bold text-[11px] bg-slate-900/60 px-2.5 py-0.5 rounded-lg text-amber-200">
                            Sisa 30 Hari
                        </span>
                    </div>
                    <div>
                        <div id="promo-normal-price-wrap" class="text-xs text-white/85 line-through font-semibold">Rp 250.000</div>
                        <div class="flex items-baseline gap-2">
                            <span id="promo-active-price" class="font-display font-extrabold text-2xl">Rp 190.000</span>
                            <span class="text-[11px] text-white/90">/ 1 Lisensi (2 HP Selamanya)</span>
                        </div>
                    </div>
                    <button type="button" onclick="orderProLicenseViaWA()" class="w-full py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-1.5 transition">
                        <i class="ph-fill ph-whatsapp-logo text-base"></i>
                        <span>Beli Lisensi Pro via WhatsApp</span>
                    </button>
                </div>

                <div id="lic-status-box" class="p-3.5 rounded-2xl border bg-amber-50 border-amber-200 space-y-1.5">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-bold text-slate-600">Status Paket Saat Ini:</span>
                        <span id="lic-status-badge" class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-200 text-amber-900">GRATIS (TRIAL)</span>
                    </div>
                    <p id="lic-status-desc" class="text-xs text-slate-700 leading-relaxed">
                        Masa coba gratis <strong>30 hari</strong> (maks. 30 produk katalog online & laporan Hari Ini + Minggu). Lewat 1 bulan katalog online nonaktif, lewat 3 bulan data katalog online dihapus otomatis.
                    </p>
                </div>

                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span class="text-[11px] font-bold text-slate-500 block">ID HP / Perangkat Ini (Device ID):</span>
                    <div class="flex items-center justify-between gap-2">
                        <code id="lic-device-id" class="font-mono font-extrabold text-sm text-indigo-700">DEV-00000000</code>
                        <button type="button" onclick="copyDeviceId()" class="px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-[11px] font-bold transition">
                            Salin ID
                        </button>
                    </div>
                    <p class="text-[10px] text-slate-400">Setiap lisensi mengunci otomatis maksimal 2 Device ID berbeda.</p>
                </div>

                <form onsubmit="activateLicenseKey(event)" class="space-y-3">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Masukkan Kode Lisensi Pro</label>
                        <input type="text" id="lic-key-input" required placeholder="Contoh: AGRO-PRO-2026-001" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono font-bold uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    </div>
                    <button type="submit" id="btn-activate-lic" class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition">
                        <i class="ph-bold ph-seal-check text-base"></i>
                        <span>Aktivasi Lisensi Sekarang</span>
                    </button>
                </form>

                <!-- Deactivate / Switch License Button (Shown when Pro is Active) -->
                <div id="lic-deactivate-box" class="hidden pt-2 border-t border-slate-200 space-y-2">
                    <button type="button" id="btn-deactivate-lic" onclick="handleDeactivateLicense()" class="w-full py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs flex items-center justify-center gap-1.5 transition">
                        <i class="ph-bold ph-sign-out text-base"></i>
                        <span>Keluar / Pindah Lisensi ke HP Lain</span>
                    </button>
                    <p class="text-[10px] text-slate-500 text-center">Melepas kunci perangkat ini agar dapat diganti lisensi atau dipindah ke HP baru (maks. 2x pindah perangkat).</p>
                </div>

                <div class="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <p class="font-bold text-slate-800">Keuntungan Versi Pro (1 Lisensi = 2 HP):</p>
                    <ul class="space-y-1 text-[11px]">
                        <li class="flex items-center gap-1.5"><i class="ph-fill ph-check-circle text-agro-600"></i> Produk & Katalog Online <strong>Unlimited & Aktif Selamanya</strong></li>
                        <li class="flex items-center gap-1.5"><i class="ph-fill ph-check-circle text-agro-600"></i> Cadangan Online Cloud (Siklus 10 Bulan) + Auto-Catat Google Sheets Pribadi</li>
                        <li class="flex items-center gap-1.5"><i class="ph-fill ph-check-circle text-agro-600"></i> Sandi Keamanan Aplikasi + Kata Pilihan Pemulihan Mandiri</li>
                        <li class="flex items-center gap-1.5"><i class="ph-fill ph-check-circle text-agro-600"></i> Laporan Laba/Rugi Lengkap (Hari, Minggu, Bulan & Tahun)</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- JAVASCRIPT APPLICATION LOGIC               -->
    <!-- ========================================== -->
    <script>
        // =========================================================================
        // [1. TANDA KONFIGURASI PENJUAL - WAJIB DIISI SEBELUM UPLOAD KE GITHUB]
        // =========================================================================
        const LICENSE_SERVER_URL = 'https://script.google.com/macros/s/AKfycbz4t2sMkBLlV1-2dkk5o9cg_xzX03vpnyYpuJckRauKoAseb17gRVBo9g1emt8rHLty/exec'; // <-- [WAJIB DIISI] Tempel URL Web App Google Apps Script Anda di sini

        // Pengaturan Harga Promo Lisensi Pro (Mudah Diedit Kapan Saja)
        const RESELLER_PROMO_CONFIG = {
            active: true,                   // Ubah true (tampil) atau false (sembunyi)
            normalPrice: 300000,            // Harga normal dicoret (Rp 300.000)
            promoPrice: 140000,             // Harga promo aktif (Rp 140.000)
            durationDays: 30,               // Timer 30 hari otomatis sejak klien pertama kali buka aplikasi
            sellerWhatsApp: '628382829723' // <-- [WAJIB DIISI] Nomor WhatsApp Anda (format 628...)
        };

        const FREE_MAX_PRODUCTS = 30;  // Batas maksimal katalog untuk versi Gratis (30 item)
        const FREE_TRIAL_DAYS = 30;    // Masa aktif katalog online gratis (30 hari / 1 bulan)
        const FREE_PURGE_DAYS = 90;    // Batas otomatis hapus katalog online jika tidak Pro (90 hari / 3 bulan)

        // Kode uji coba offline sebelum Anda mengisi LICENSE_SERVER_URL di atas:
        const BUILTIN_DEMO_KEYS = {
            'AGRO-PRO-2026-DEMO': 'Lisensi Demo Reseller',
            'AGRO-VIP-8899-PRO': 'Lisensi VIP Toko'
        };
        // =========================================================================

        function getOrCreateDeviceId() {
            let devId = localStorage.getItem('agro_device_id');
            if (!devId) {
                const rand = Math.random().toString(36).substring(2, 10).toUpperCase();
                devId = 'DEV-' + rand;
                localStorage.setItem('agro_device_id', devId);
            }
            return devId;
        }

        function getOrCreateTrialStart() {
            let startTs = Number(localStorage.getItem('agro_trial_start') || 0);
            if (!startTs) {
                startTs = Date.now();
                localStorage.setItem('agro_trial_start', String(startTs));
            }
            return startTs;
        }

        const DEVICE_ID = getOrCreateDeviceId();
        const TRIAL_START_TS = getOrCreateTrialStart();
        let licenseState = JSON.parse(localStorage.getItem('agro_license_state')) || {
            isPro: false,
            licenseKey: '',
            deviceId: DEVICE_ID,
            activatedAt: ''
        };

        function isProActive() {
            return Boolean(licenseState && licenseState.isPro);
        }

        function getTrialStatus() {
            const elapsedMs = Math.max(0, Date.now() - TRIAL_START_TS);
            const elapsedDays = Math.floor(elapsedMs / (1000 * 3600 * 24));
            const daysLeft = Math.max(0, FREE_TRIAL_DAYS - elapsedDays);
            return {
                elapsedDays,
                daysLeft,
                isTrialActive: elapsedDays < FREE_TRIAL_DAYS,
                isExpiringSoon: elapsedDays < FREE_TRIAL_DAYS && daysLeft <= 7,
                isCatalogExpired: elapsedDays >= FREE_TRIAL_DAYS,
                isCatalogPurged: elapsedDays >= FREE_PURGE_DAYS
            };
        }

        // --- DEFAULT DATA & STATE (REAL TREE & PLANT PHOTOS) ---
        const DEFAULT_SETTINGS = {
            storeName: 'ARGO POS',
            tagline: 'Pusat Bibit Unggul & Perlengkapan Tani',
            address: 'Jl. Raya Pertanian No. 12, Mertoyudan, Magelang',
            phone: '081234567890',
            storePhoto: '',
            bankInfo: 'BCA 1234567890 a.n. ARGO POS / QRIS Toko',
            receiptFooter: 'Terima kasih telah menanam bersama kami!',
            adminPin: '1234',
            flashSaleActive: true,
            flashSaleTitle: 'Flash Sale Bibit Buah Unggul & Pupuk!',
            flashSaleEndTime: Date.now() + 3 * 3600 * 1000,
            categories: ['Bibit Buah', 'Bibit Kayu & Hias', 'Pupuk & Nutrisi', 'Alat Pertanian', 'Media Tanam'],
            units: ['Polybag', 'Pcs', 'Sak', 'Bungkus', 'Karung', 'Kg', 'Botol', 'Paket'],
            clientGmail: '',
            clientSheetId: '',
            clientSheetUrl: '',
            proPassword: '',
            proRecoveryWord: ''
        };

        const DEFAULT_PRODUCTS = [
            {
                id: 'p1',
                sku: 'BBT-DRN01',
                name: 'Bibit Durian Musang King Kaki 3',
                category: 'Bibit Buah',
                cost: 65000,
                strikePrice: 115000,
                price: 95000,
                promoPrice: 79000,
                stock: 18,
                unit: 'Polybag',
                image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=500&q=80',
                desc: 'Bibit durian Musang King hasil okulasi unggulan, tinggi 80-100 cm, perakaran kaki 3 kokoh cepat berbuah 3-4 tahun.'
            },
            {
                id: 'p2',
                sku: 'BBT-ALP02',
                name: 'Bibit Alpukat Aligator Super',
                category: 'Bibit Buah',
                cost: 35000,
                strikePrice: 68000,
                price: 55000,
                promoPrice: 45000,
                stock: 24,
                unit: 'Polybag',
                image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=500&q=80',
                desc: 'Alpukat jumbo dengan daging buah tebal, pulen, dan biji kecil. Tinggi bibit 70 cm siap tanam di kebun maupun pot.'
            },
            {
                id: 'p3',
                sku: 'BBT-JMB03',
                name: 'Bibit Jambu Kristal Tanpa Biji',
                category: 'Bibit Buah',
                cost: 22000,
                strikePrice: 45000,
                price: 38000,
                promoPrice: 0,
                stock: 4,
                unit: 'Polybag',
                image: 'https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?auto=format&fit=crop&w=500&q=80',
                desc: 'Bibit cangkok/okulasi rajin berbuah sepanjang tahun, tekstur renyah manis dengan biji sangat sedikit (<3%).'
            },
            {
                id: 'p4',
                sku: 'BBT-KLR04',
                name: 'Bibit Kelengkeng New Kristal',
                category: 'Bibit Buah',
                cost: 42000,
                price: 65000,
                promoPrice: 55000,
                stock: 15,
                unit: 'Polybag',
                image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=500&q=80',
                desc: 'Kelengkeng dataran rendah-menengah dengan dompolan buah lebat, daging tebal kering tidak berair.'
            },
            {
                id: 'p5',
                sku: 'PPK-NPK01',
                name: 'Pupuk NPK Mutiara 16-16-16 (1 Kg)',
                category: 'Pupuk & Nutrisi',
                cost: 16000,
                price: 24000,
                promoPrice: 20000,
                stock: 40,
                unit: 'Bungkus',
                image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=500&q=80',
                desc: 'Pupuk majemuk seimbang untuk memacu pertumbuhan akar, batang, daun, serta mempercepat pembungaan tanaman.'
            },
            {
                id: 'p6',
                sku: 'ALT-GNT01',
                name: 'Gunting Dahan & Ranting Baja SK5',
                category: 'Alat Pertanian',
                cost: 32000,
                price: 52000,
                promoPrice: 0,
                stock: 12,
                unit: 'Pcs',
                image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=500&q=80',
                desc: 'Gunting pruning tajam berbahan baja SK5 anti karat dengan pengunci aman, cocok untuk pemangkasan ranting bibit.'
            },
            {
                id: 'p7',
                sku: 'MED-SKM01',
                name: 'Media Tanam Siap Pakai Organik 10 Kg',
                category: 'Media Tanam',
                cost: 10000,
                price: 18000,
                promoPrice: 15000,
                stock: 30,
                unit: 'Karung',
                image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=500&q=80',
                desc: 'Campuran tanah subur, sekam bakar, kompos kohe fermentasi, dan cocopeat steril siap pakai untuk tabulampot.'
            },
            {
                id: 'p8',
                sku: 'BBT-JAT01',
                name: 'Bibit Pohon Jati Solomon Unggul',
                category: 'Bibit Kayu & Hias',
                cost: 12000,
                price: 20000,
                promoPrice: 0,
                stock: 50,
                unit: 'Polybag',
                image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=500&q=80',
                desc: 'Bibit pohon kayu investasi cepat tumbuh, batang lurus silindris dengan masa panen jauh lebih singkat dibanding jati lokal.'
            }
        ];

        let storeSettings = JSON.parse(localStorage.getItem('agro_settings')) || { ...DEFAULT_SETTINGS };
        if (!Array.isArray(storeSettings.categories) || storeSettings.categories.length === 0) {
            storeSettings.categories = [...DEFAULT_SETTINGS.categories];
        }
        if (!Array.isArray(storeSettings.units) || storeSettings.units.length === 0) {
            storeSettings.units = [...DEFAULT_SETTINGS.units];
        }
        let products = JSON.parse(localStorage.getItem('agro_products')) || [...DEFAULT_PRODUCTS];
        let transactions = JSON.parse(localStorage.getItem('agro_transactions')) || [];
        let expenses = JSON.parse(localStorage.getItem('agro_expenses')) || [];
        let cart = [];
        let activeCategory = 'Semua';
        let filterPromoOnly = false;
        let currentFinancePeriod = 'day';
        let lastReceiptTrx = null;
        let flashSaleInterval = null;
        let flashSaleSliderInterval = null;
        let promoTimerInterval = null;
        let isCustomerMode = localStorage.getItem('agro_customer_locked') === 'true';
        const urlParams = new URLSearchParams(window.location.search);
        const isPublicCatalogLink = urlParams.get('view') === 'katalog';

        if (isPublicCatalogLink) {
            if (urlParams.get('sn')) storeSettings.storeName = urlParams.get('sn');
            if (urlParams.get('sa')) storeSettings.address = urlParams.get('sa');
            if (urlParams.get('sp')) storeSettings.phone = urlParams.get('sp');
            if (urlParams.get('st')) storeSettings.tagline = urlParams.get('st');
            if (urlParams.get('sb')) storeSettings.bankInfo = urlParams.get('sb');
        }

        // --- ROLLING 10-MONTH TRANSACTION CLEANUP & MONTHLY AUTO-ARCHIVE ---
        function getMonthKey(ts) {
            const d = new Date(ts);
            return d.getFullYear() * 12 + d.getMonth();
        }

        function enforceTenMonthRollingTransactions() {
            if (!Array.isArray(transactions) || transactions.length === 0) return;
            const currentMonthKey = getMonthKey(Date.now());
            const minAllowedMonthKey = currentMonthKey - 9; // Keeps 10 rolling months (Month 11 drops Month 1, Month 12 drops Month 2, etc.)
            const beforeCount = transactions.length;
            transactions = transactions.filter(t => getMonthKey(t.timestamp || Date.now()) >= minAllowedMonthKey);
            if (transactions.length !== beforeCount && !isPublicCatalogLink) {
                localStorage.setItem('agro_transactions', JSON.stringify(transactions));
            }
        }

        function checkMonthlyAutoArchive() {
            if (isPublicCatalogLink) return;
            const now = new Date();
            const ymKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
            const lastArchivedYm = localStorage.getItem('agro_last_auto_archive_ym');
            if (lastArchivedYm && lastArchivedYm !== ymKey && transactions.length > 0) {
                const archiveSnapshot = {
                    archivedMonth: lastArchivedYm,
                    createdAt: now.toISOString(),
                    storeName: storeSettings.storeName,
                    transactions: transactions,
                    expenses: expenses
                };
                try {
                    localStorage.setItem('agro_monthly_archive_' + lastArchivedYm, JSON.stringify(archiveSnapshot));
                } catch (e) {}
            }
            localStorage.setItem('agro_last_auto_archive_ym', ymKey);
        }

        function saveState() {
            enforceTenMonthRollingTransactions();
            if (!isPublicCatalogLink) {
                localStorage.setItem('agro_settings', JSON.stringify(storeSettings));
                localStorage.setItem('agro_products', JSON.stringify(products));
                localStorage.setItem('agro_transactions', JSON.stringify(transactions));
                localStorage.setItem('agro_expenses', JSON.stringify(expenses));
            }
        }

        // --- FORMATTERS & UTILITIES ---
        function formatRupiah(num) {
            return 'Rp ' + Math.round(num || 0).toLocaleString('id-ID');
        }

        function formatPhoneWA(phone) {
            if (!phone) return '';
            let clean = String(phone).replace(/\D/g, '');
            if (clean.startsWith('0')) clean = '62' + clean.slice(1);
            return clean;
        }

        function openExternalWhatsApp(url) {
            const win = window.open(url, '_blank', 'noopener,noreferrer');
            if (!win || win.closed || typeof win.closed === 'undefined') {
                window.location.href = url;
            }
        }

        function copyTextSafe(text, successMsg) {
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(() => {
                    showToast(successMsg);
                }).catch(() => {
                    fallbackCopyText(text, successMsg);
                });
            } else {
                fallbackCopyText(text, successMsg);
            }
        }

        function fallbackCopyText(text, successMsg) {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            try {
                document.execCommand('copy');
                showToast(successMsg);
            } catch (err) {
                showToast('Gagal menyalin otomatis, silakan salin manual.', 'warning');
            }
            document.body.removeChild(ta);
        }

        function getEffectivePrice(product) {
            if ((isProActive() || isPublicCatalogLink) && storeSettings.flashSaleActive && product.promoPrice && product.promoPrice > 0 && product.promoPrice < product.price) {
                return Number(product.promoPrice);
            }
            return Number(product.price);
        }

        function hasActivePromo(product) {
            return (isProActive() || isPublicCatalogLink) && storeSettings.flashSaleActive && product.promoPrice && product.promoPrice > 0 && product.promoPrice < product.price;
        }

        function getStrikethroughPrice(product) {
            const effPrice = getEffectivePrice(product);
            const normalPrice = Number(product.price || 0);
            const strikePrice = Number(product.strikePrice || 0);
            if (hasActivePromo(product)) {
                return Math.max(normalPrice, strikePrice);
            }
            if (strikePrice > effPrice) {
                return strikePrice;
            }
            return 0;
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.add('hidden');
        }

        function toggleMobileCart() {
            const drawer = document.getElementById('cart-drawer');
            drawer.classList.toggle('translate-x-full');
        }

        function switchTab(tabName) {
            if (isPublicCatalogLink || isCustomerMode) return;
            ['pos', 'inventory', 'finance'].forEach(t => {
                document.getElementById(`view-${t}`).classList.add('hidden');
                const btn = document.getElementById(`tab-${t}`);
                if (btn) {
                    btn.classList.remove('active', 'bg-white', 'text-agro-700', 'shadow-sm');
                    btn.classList.add('text-slate-600');
                }
                const mobBtn = document.getElementById(`mob-tab-${t}`);
                if (mobBtn) {
                    mobBtn.classList.remove('active', 'bg-white', 'text-agro-700', 'shadow-sm');
                    mobBtn.classList.add('text-slate-600');
                }
            });
            document.getElementById(`view-${tabName}`).classList.remove('hidden');
            const activeBtn = document.getElementById(`tab-${tabName}`);
            if (activeBtn) {
                activeBtn.classList.add('active', 'bg-white', 'text-agro-700', 'shadow-sm');
                activeBtn.classList.remove('text-slate-600');
            }
            const activeMobBtn = document.getElementById(`mob-tab-${tabName}`);
            if (activeMobBtn) {
                activeMobBtn.classList.add('active', 'bg-white', 'text-agro-700', 'shadow-sm');
                activeMobBtn.classList.remove('text-slate-600');
            }

            if (tabName === 'inventory') {
                renderInventoryTable();
                updateKPIs();
            } else if (tabName === 'finance') {
                renderFinanceReport();
            }
        }

        // --- PRO SECURITY PASSWORD LOCK & RECOVERY ---
        function checkProPasswordLockOnBoot() {
            if (isPublicCatalogLink) return;
            if (isProActive() && storeSettings.proPassword && storeSettings.proPassword.trim().length > 0) {
                document.getElementById('lock-store-title').textContent = storeSettings.storeName || 'Aplikasi Terkunci (Pro)';
                document.getElementById('app-lock-modal').classList.remove('hidden');
            }
        }

        function verifyProAppPassword() {
            const entered = document.getElementById('lock-password-input').value;
            if (entered === storeSettings.proPassword) {
                document.getElementById('app-lock-modal').classList.add('hidden');
                document.getElementById('lock-password-input').value = '';
                showToast('Akses dibuka! Selamat berjualan.');
            } else {
                showToast('Sandi salah! Coba lagi atau gunakan Kata Pilihan.', 'error');
            }
        }

        function toggleForgotPasswordBox(showRecovery) {
            const loginBox = document.getElementById('lock-login-box');
            const recBox = document.getElementById('lock-recovery-box');
            if (showRecovery) {
                loginBox.classList.add('hidden');
                recBox.classList.remove('hidden');
            } else {
                recBox.classList.add('hidden');
                loginBox.classList.remove('hidden');
            }
        }

        function recoverProAppPassword() {
            const word = (document.getElementById('lock-recovery-word-input').value || '').trim().toUpperCase();
            const newPass = (document.getElementById('lock-new-password-input').value || '').trim();
            const savedWord = (storeSettings.proRecoveryWord || '').trim().toUpperCase();

            if (!savedWord) {
                showToast('Kata pilihan pemulihan belum diatur sebelumnya.', 'error');
                return;
            }
            if (word !== savedWord) {
                showToast('Kata pilihan tidak cocok!', 'error');
                return;
            }
            if (newPass.length < 3) {
                showToast('Sandi baru minimal 3 karakter!', 'warning');
                return;
            }
            storeSettings.proPassword = newPass;
            saveState();
            toggleForgotPasswordBox(false);
            document.getElementById('app-lock-modal').classList.add('hidden');
            showToast('Sandi baru berhasil disimpan & aplikasi terbuka!');
        }

        // --- RESELLER PROMO BANNER & LIVE TIMER ---
        function getResellerPromoStatus() {
            const durationMs = (RESELLER_PROMO_CONFIG.durationDays || 30) * 24 * 3600 * 1000;
            const endTs = TRIAL_START_TS + durationMs;
            const remainingMs = Math.max(0, endTs - Date.now());
            const isPromoRunning = Boolean(RESELLER_PROMO_CONFIG.active) && remainingMs > 0;
            return {
                isPromoRunning,
                remainingMs,
                activePrice: isPromoRunning ? RESELLER_PROMO_CONFIG.promoPrice : RESELLER_PROMO_CONFIG.normalPrice,
                normalPrice: RESELLER_PROMO_CONFIG.normalPrice
            };
        }

        function renderResellerPromoBanner() {
            const card = document.getElementById('reseller-promo-card');
            if (!card) return;
            if (isProActive() || !RESELLER_PROMO_CONFIG.active) {
                card.classList.add('hidden');
                if (promoTimerInterval) clearInterval(promoTimerInterval);
                return;
            }

            card.classList.remove('hidden');
            const updatePromoUI = () => {
                const st = getResellerPromoStatus();
                const badgeEl = document.getElementById('promo-card-badge');
                const timerEl = document.getElementById('promo-card-timer');
                const normalWrap = document.getElementById('promo-normal-price-wrap');
                const activePriceEl = document.getElementById('promo-active-price');

                if (st.isPromoRunning) {
                    const days = Math.floor(st.remainingMs / (1000 * 3600 * 24));
                    const hrs = Math.floor((st.remainingMs % (1000 * 3600 * 24)) / 3600000);
                    const mins = Math.floor((st.remainingMs % 3600000) / 60000);
                    badgeEl.textContent = '⚡ HARGA PROMO SPESIAL';
                    timerEl.textContent = `Sisa ${days}h ${String(hrs).padStart(2, '0')}j ${String(mins).padStart(2, '0')}m`;
                    normalWrap.classList.remove('hidden');
                    normalWrap.textContent = formatRupiah(st.normalPrice);
                    activePriceEl.textContent = formatRupiah(st.activePrice);
                } else {
                    badgeEl.textContent = '👑 PAKET LISENSI PRO';
                    timerEl.textContent = 'Harga Normal';
                    normalWrap.classList.add('hidden');
                    activePriceEl.textContent = formatRupiah(st.normalPrice);
                }
            };

            updatePromoUI();
            if (promoTimerInterval) clearInterval(promoTimerInterval);
            promoTimerInterval = setInterval(updatePromoUI, 15000);
        }

        function orderProLicenseViaWA() {
            const st = getResellerPromoStatus();
            const sellerPhone = formatPhoneWA(RESELLER_PROMO_CONFIG.sellerWhatsApp);
            const labelHarga = st.isPromoRunning ? `Harga Promo *${formatRupiah(st.activePrice)}*` : `Harga Normal *${formatRupiah(st.normalPrice)}*`;
            const msg = `Halo Admin, saya ingin membeli *Lisensi AgroMaster POS Pro* (1 Lisensi untuk 2 HP) dengan ${labelHarga}.\n\nID Perangkat Saya: *${DEVICE_ID}*\nNama Toko: *${storeSettings.storeName}*\n\nMohon info nomor rekening pembayarannya ya. Terima kasih!`;
            const url = sellerPhone ? `https://wa.me/${sellerPhone}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
            openExternalWhatsApp(url);
        }

        // --- LICENSE SYSTEM (FREE 30 DAYS TRIAL vs PRO — 1 LICENSE = 2 DEVICES) ---
        function applyLicenseRestrictionsToUI() {
            const pro = isProActive();
            const trial = getTrialStatus();
            const badge = document.getElementById('license-header-badge');
            if (pro) {
                badge.textContent = 'PRO';
                badge.className = 'cursor-pointer px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-extrabold bg-indigo-600 text-white shadow-sm shrink-0';
            } else if (trial.isTrialActive) {
                badge.textContent = `FREE (${trial.daysLeft}H)`;
                badge.className = `cursor-pointer px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-extrabold ${trial.isExpiringSoon ? 'bg-rose-100 text-rose-800 border border-rose-300 animate-pulse' : 'bg-amber-100 text-amber-800 border border-amber-300'} shrink-0`;
            } else {
                badge.textContent = 'FREE EXPIRED';
                badge.className = 'cursor-pointer px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-extrabold bg-rose-600 text-white shrink-0';
            }

            const discInput = document.getElementById('discount-input');
            const payMethod = document.getElementById('payment-method');
            const proDiscLabel = document.getElementById('pro-badge-disc');
            if (!pro && !isPublicCatalogLink) {
                discInput.value = 0;
                discInput.disabled = true;
                proDiscLabel.textContent = '(PRO)';
                payMethod.value = 'Tunai';
                Array.from(payMethod.options).forEach(opt => {
                    if (opt.value !== 'Tunai') opt.disabled = true;
                });
            } else {
                discInput.disabled = false;
                proDiscLabel.textContent = '';
                Array.from(payMethod.options).forEach(opt => {
                    opt.disabled = false;
                });
            }

            document.querySelectorAll('.fin-period-btn').forEach(btn => {
                const p = btn.dataset.period;
                const lockIcon = btn.querySelector('.pro-lock-icon');
                if (!lockIcon) return;
                if (pro || p === 'day' || (p === 'week' && trial.isTrialActive)) {
                    lockIcon.classList.add('hidden');
                } else {
                    lockIcon.classList.remove('hidden');
                }
            });

            const quotaBanner = document.getElementById('free-quota-banner');
            if (!pro) {
                quotaBanner.classList.remove('hidden');
                const titleEl = document.getElementById('free-quota-title');
                const descEl = document.getElementById('free-quota-desc');
                if (trial.isCatalogPurged) {
                    quotaBanner.className = 'bg-rose-50 border border-rose-300 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
                    titleEl.innerHTML = `Masa Gratis > 3 Bulan — Katalog Online Otomatis Dihapus (${products.length}/${FREE_MAX_PRODUCTS})`;
                    descEl.innerHTML = `Karena lebih dari 90 hari belum aktivasi Pro, data katalog online di server telah dihapus otomatis. Aktivasi Pro untuk aktifkan kembali tanpa batas.`;
                } else if (trial.isCatalogExpired) {
                    quotaBanner.className = 'bg-rose-50 border border-rose-300 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
                    titleEl.innerHTML = `Masa Coba 1 Bulan Berakhir — Katalog Online Nonaktif (${products.length}/${FREE_MAX_PRODUCTS})`;
                    descEl.innerHTML = `Katalog online & laporan Mingguan dinonaktifkan. Segera aktivasi <strong>Lisensi Pro</strong> sebelum 3 bulan agar data katalog online tidak terhapus otomatis.`;
                } else if (trial.isExpiringSoon) {
                    quotaBanner.className = 'bg-rose-50 border border-rose-300 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
                    titleEl.innerHTML = `⚠️ Peringatan: Sisa ${trial.daysLeft} Hari Masa Coba Gratis! (${products.length}/${FREE_MAX_PRODUCTS} Produk)`;
                    descEl.innerHTML = `Kurang dari 1 minggu lagi katalog online Anda akan nonaktif! Segera aktifkan <strong>Lisensi Pro</strong> agar tetap dapat memakai katalog online & produk <strong>Unlimited</strong>.`;
                } else {
                    quotaBanner.className = 'bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
                    titleEl.innerHTML = `Paket Gratis (Sisa ${trial.daysLeft} Hari) — Kuota Katalog <span id="free-quota-count">${products.length}/${FREE_MAX_PRODUCTS}</span> Produk`;
                    descEl.innerHTML = `Gratis 1 bulan katalog online (maks. ${FREE_MAX_PRODUCTS} item) & laporan Hari Ini + Minggu. Upgrade ke <strong>Pro</strong> untuk Unlimited tanpa batas waktu.`;
                }
            } else {
                quotaBanner.classList.add('hidden');
            }
        }

        function openLicenseModal() {
            document.getElementById('lic-device-id').textContent = DEVICE_ID;
            const statusBox = document.getElementById('lic-status-box');
            const statusBadge = document.getElementById('lic-status-badge');
            const statusDesc = document.getElementById('lic-status-desc');
            const keyInput = document.getElementById('lic-key-input');
            const deactivateBox = document.getElementById('lic-deactivate-box');
            const trial = getTrialStatus();

            renderResellerPromoBanner();

            if (isProActive()) {
                statusBox.className = 'p-3.5 rounded-2xl border bg-indigo-50 border-indigo-200 space-y-1.5';
                statusBadge.className = 'px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-indigo-600 text-white';
                statusBadge.textContent = 'AKTIF (PRO)';
                statusDesc.innerHTML = `Lisensi <strong>${licenseState.licenseKey}</strong> aktif selamanya pada HP ini (Kuota 1 Lisensi = 2 HP). Semua fitur terbuka penuh!`;
                keyInput.value = licenseState.licenseKey;
                deactivateBox.classList.remove('hidden');
            } else if (trial.isTrialActive) {
                statusBox.className = `p-3.5 rounded-2xl border ${trial.isExpiringSoon ? 'bg-rose-50 border-rose-300' : 'bg-amber-50 border-amber-200'} space-y-1.5`;
                statusBadge.className = `px-2.5 py-0.5 rounded-full text-xs font-extrabold ${trial.isExpiringSoon ? 'bg-rose-600 text-white' : 'bg-amber-200 text-amber-900'}`;
                statusBadge.textContent = `GRATIS (SISA ${trial.daysLeft} HARI)`;
                statusDesc.innerHTML = `${trial.isExpiringSoon ? '<strong>⚠️ Sisa kurang dari 1 minggu!</strong> ' : ''}Gratis 1 bulan katalog online (maks. <strong>${FREE_MAX_PRODUCTS} produk</strong>) & laporan Hari Ini + Minggu. Aktivasi Pro sekarang untuk fitur Unlimited!`;
                keyInput.value = '';
                deactivateBox.classList.add('hidden');
            } else {
                statusBox.className = 'p-3.5 rounded-2xl border bg-rose-50 border-rose-300 space-y-1.5';
                statusBadge.className = 'px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-600 text-white';
                statusBadge.textContent = 'GRATIS EXPIRED (> 1 BULAN)';
                statusDesc.innerHTML = `Masa coba 1 bulan telah habis sehingga <strong>katalog online nonaktif</strong> (dan otomatis dihapus setelah 3 bulan). Masukkan kode Lisensi Pro untuk mengaktifkan kembali!`;
                keyInput.value = '';
                deactivateBox.classList.add('hidden');
            }

            document.getElementById('license-modal').classList.remove('hidden');
        }

        function copyDeviceId() {
            copyTextSafe(DEVICE_ID, 'Device ID berhasil disalin!');
        }

        async function activateLicenseKey(event) {
            event.preventDefault();
            const rawKey = document.getElementById('lic-key-input').value.trim().toUpperCase();
            if (!rawKey) return;

            const btn = document.getElementById('btn-activate-lic');
            const origHtml = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<span>Memverifikasi Lisensi...</span>';

            try {
                if (LICENSE_SERVER_URL) {
                    const resp = await fetch(LICENSE_SERVER_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify({
                            action: 'activate',
                            licenseKey: rawKey,
                            deviceId: DEVICE_ID
                        })
                    });
                    const resData = await resp.json();
                    if (resData.success) {
                        licenseState = {
                            isPro: true,
                            licenseKey: rawKey,
                            deviceId: DEVICE_ID,
                            activatedAt: new Date().toISOString()
                        };
                        localStorage.setItem('agro_license_state', JSON.stringify(licenseState));
                        applyLicenseRestrictionsToUI();
                        applyStoreSettingsToUI();
                        renderCatalog();
                        closeModal('license-modal');
                        showToast(resData.message || 'Lisensi Pro berhasil diaktifkan!');
                    } else {
                        showToast(resData.message || 'Kode lisensi tidak valid atau sudah dipakai 2 HP!', 'error');
                    }
                } else {
                    if (BUILTIN_DEMO_KEYS[rawKey] || /^AGRO-[A-Z0-9-]{4,18}$/.test(rawKey)) {
                        licenseState = {
                            isPro: true,
                            licenseKey: rawKey,
                            deviceId: DEVICE_ID,
                            activatedAt: new Date().toISOString()
                        };
                        localStorage.setItem('agro_license_state', JSON.stringify(licenseState));
                        applyLicenseRestrictionsToUI();
                        applyStoreSettingsToUI();
                        renderCatalog();
                        closeModal('license-modal');
                        showToast('Lisensi Pro berhasil diaktifkan pada HP ini!');
                    } else {
                        showToast('Format kode lisensi tidak valid! Contoh: AGRO-PRO-2026-DEMO', 'error');
                    }
                }
            } catch (err) {
                showToast('Gagal terhubung ke server lisensi. Periksa koneksi internet Anda.', 'error');
            } finally {
                btn.disabled = false;
                btn.innerHTML = origHtml;
            }
        }

        async function handleDeactivateLicense() {
            if (!isProActive()) return;
            const currentKey = licenseState.licenseKey;
            const btn = document.getElementById('btn-deactivate-lic');
            const origHtml = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<span>Melepas Lisensi...</span>';

            try {
                if (LICENSE_SERVER_URL) {
                    const resp = await fetch(LICENSE_SERVER_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify({
                            action: 'deactivate',
                            licenseKey: currentKey,
                            deviceId: DEVICE_ID
                        })
                    });
                    const resData = await resp.json();
                    if (!resData.success) {
                        showToast(resData.message || 'Gagal melepas lisensi.', 'error');
                        return;
                    }
                    showToast(resData.message || 'Lisensi berhasil dilepas dari perangkat ini!');
                } else {
                    showToast('Lisensi dilepas dari perangkat ini.');
                }

                licenseState = { isPro: false, licenseKey: '', deviceId: DEVICE_ID, activatedAt: '' };
                localStorage.setItem('agro_license_state', JSON.stringify(licenseState));
                applyLicenseRestrictionsToUI();
                applyStoreSettingsToUI();
                renderCatalog();
                closeModal('license-modal');
            } catch (err) {
                showToast('Gagal terhubung ke server lisensi.', 'error');
            } finally {
                btn.disabled = false;
                btn.innerHTML = origHtml;
            }
        }

        // --- PRO CLOUD BACKUP (10-MONTH ROLLING) & RESTORE ---
        async function uploadProCloudBackup() {
            if (!isProActive()) {
                showToast('Fitur Cadangan Online khusus Lisensi Pro!', 'warning');
                return;
            }
            if (!LICENSE_SERVER_URL) {
                showToast('URL Server Lisensi belum terpasang di index.html!', 'warning');
                return;
            }
            enforceTenMonthRollingTransactions();
            const btn = document.getElementById('btn-cloud-backup-save');
            const orig = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<span>Menyimpan ke Cloud...</span>';

            try {
                const resp = await fetch(LICENSE_SERVER_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        action: 'saveProBackup',
                        licenseKey: licenseState.licenseKey,
                        deviceId: DEVICE_ID,
                        backupData: {
                            savedAt: new Date().toISOString(),
                            storeSettings,
                            products,
                            transactions,
                            expenses
                        }
                    })
                });
                const resData = await resp.json();
                if (resData.success) {
                    showToast(resData.message || 'Cadangan Online Pro berhasil disimpan!');
                } else {
                    showToast(resData.message || 'Gagal menyimpan cadangan online.', 'error');
                }
            } catch (err) {
                showToast('Gagal terhubung ke Cloud Backup.', 'error');
            } finally {
                btn.disabled = false;
                btn.innerHTML = orig;
            }
        }

        async function restoreProCloudBackup() {
            if (!isProActive()) {
                showToast('Fitur Pulihkan Online khusus Lisensi Pro!', 'warning');
                return;
            }
            if (!LICENSE_SERVER_URL) {
                showToast('URL Server Lisensi belum terpasang di index.html!', 'warning');
                return;
            }
            const btn = document.getElementById('btn-cloud-backup-restore');
            const orig = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<span>Mengambil Data...</span>';

            try {
                const resp = await fetch(LICENSE_SERVER_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        action: 'restoreProBackup',
                        licenseKey: licenseState.licenseKey,
                        deviceId: DEVICE_ID
                    })
                });
                const resData = await resp.json();
                if (resData.success && resData.backupData) {
                    const parsed = resData.backupData;
                    if (parsed.storeSettings) storeSettings = { ...DEFAULT_SETTINGS, ...parsed.storeSettings };
                    if (Array.isArray(parsed.products)) products = parsed.products;
                    if (Array.isArray(parsed.transactions)) transactions = parsed.transactions;
                    if (Array.isArray(parsed.expenses)) expenses = parsed.expenses;
                    saveState();
                    applyStoreSettingsToUI();
                    renderCategoryFilters();
                    renderCatalog();
                    updateKPIs();
                    closeModal('settings-modal');
                    showToast('Seluruh data toko & transaksi berhasil dipulihkan dari Online!');
                } else {
                    showToast(resData.message || 'Data cadangan online belum ditemukan.', 'warning');
                }
            } catch (err) {
                showToast('Gagal terhubung ke Cloud Backup.', 'error');
            } finally {
                btn.disabled = false;
                btn.innerHTML = orig;
            }
        }

        // --- STORE SETTINGS, STORE PHOTO & FLASH SALE TIMER ---
        function applyStoreSettingsToUI() {
            document.getElementById('header-store-name').textContent = storeSettings.storeName;
            document.getElementById('header-store-tagline').textContent = storeSettings.tagline || '';

            const headerLogoBox = document.getElementById('header-store-logo-box');
            if (storeSettings.storePhoto) {
                headerLogoBox.innerHTML = `<img src="${storeSettings.storePhoto}" alt="${storeSettings.storeName}" class="w-full h-full object-cover">`;
            } else {
                headerLogoBox.innerHTML = `<i class="ph-fill ph-plant text-xl sm:text-2xl"></i>`;
            }

            document.getElementById('public-store-title').textContent = storeSettings.storeName;
            document.getElementById('public-store-tagline').textContent = storeSettings.tagline || '';
            document.getElementById('public-store-address').textContent = storeSettings.address || 'Alamat belum diatur';
            document.getElementById('public-store-phone').textContent = storeSettings.phone || '-';
            const pubPhotoBox = document.getElementById('public-store-photo-box');
            if (storeSettings.storePhoto) {
                pubPhotoBox.innerHTML = `<img src="${storeSettings.storePhoto}" alt="${storeSettings.storeName}" class="w-full h-full object-cover">`;
            } else {
                pubPhotoBox.innerHTML = `<i class="ph-fill ph-storefront text-3xl text-white"></i>`;
            }

            document.getElementById('rec-store-name').textContent = storeSettings.storeName;
            document.getElementById('rec-store-tagline').textContent = storeSettings.tagline || '';
            document.getElementById('rec-store-address').textContent = storeSettings.address || '';
            document.getElementById('rec-store-phone').textContent = storeSettings.phone ? `Telp/WA: ${storeSettings.phone}` : '';
            document.getElementById('rec-footer-text').textContent = storeSettings.receiptFooter || 'Terima kasih telah menanam bersama kami!';

            const banner = document.getElementById('flash-sale-banner');
            const pubSlider = document.getElementById('public-flash-sale-slider');
            const isCustomerView = isPublicCatalogLink || isCustomerMode;

            if ((isProActive() || isPublicCatalogLink) && storeSettings.flashSaleActive) {
                if (isCustomerView) {
                    banner.classList.add('hidden');
                    pubSlider.classList.remove('hidden');
                    document.getElementById('pub-fs-title').textContent = storeSettings.flashSaleTitle || 'Promo Spesial Hari Ini!';
                    renderPublicFlashSaleSlider();
                } else {
                    pubSlider.classList.add('hidden');
                    if (flashSaleSliderInterval) clearInterval(flashSaleSliderInterval);
                    banner.classList.remove('hidden');
                    document.getElementById('flash-sale-title').textContent = storeSettings.flashSaleTitle || 'Promo Flash Sale!';
                }
                startFlashSaleCountdown();
            } else {
                banner.classList.add('hidden');
                pubSlider.classList.add('hidden');
                if (flashSaleInterval) clearInterval(flashSaleInterval);
                if (flashSaleSliderInterval) clearInterval(flashSaleSliderInterval);
            }
        }

        function renderPublicFlashSaleSlider() {
            const track = document.getElementById('pub-fs-track');
            const pubSlider = document.getElementById('public-flash-sale-slider');
            if (!track || !pubSlider) return;

            let promoItems = products.filter(p => hasActivePromo(p) || getStrikethroughPrice(p) > getEffectivePrice(p));
            if (promoItems.length === 0) {
                promoItems = products.slice(0, 6);
            }
            if (promoItems.length === 0) {
                pubSlider.classList.add('hidden');
                return;
            }

            const fallbackTreeImg = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=80';
            track.innerHTML = promoItems.map(p => {
                const effPrice = getEffectivePrice(p);
                const strikeVal = getStrikethroughPrice(p);
                const discPct = strikeVal > effPrice ? Math.round(((strikeVal - effPrice) / strikeVal) * 100) : 0;
                const imgSrc = p.image || fallbackTreeImg;
                const outOfStock = p.stock <= 0;

                return `
                <div class="snap-start shrink-0 w-40 sm:w-44 bg-white text-slate-800 rounded-xl shadow-md overflow-hidden flex flex-col border border-white/60">
                    <div onclick="openProductDetail('${p.id}')" class="relative h-24 bg-slate-100 cursor-pointer overflow-hidden">
                        <img src="${imgSrc}" onerror="this.onerror=null;this.src='${fallbackTreeImg}';" alt="${p.name}" class="w-full h-full object-cover">
                        ${discPct > 0 ? `<span class="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-rose-600 text-white font-extrabold text-[9px] shadow">-${discPct}%</span>` : ''}
                    </div>
                    <div class="p-2 flex-1 flex flex-col justify-between space-y-1.5">
                        <h4 onclick="openProductDetail('${p.id}')" class="font-display font-bold text-[11px] text-slate-900 line-clamp-1 cursor-pointer">${p.name}</h4>
                        <div>
                            ${strikeVal > 0 ? `<div class="text-[9px] text-slate-400 line-through leading-none">${formatRupiah(strikeVal)}</div>` : ''}
                            <div class="font-display font-extrabold text-xs text-rose-600">${formatRupiah(effPrice)}</div>
                        </div>
                        <button type="button" onclick="addToCart('${p.id}')" ${outOfStock ? 'disabled' : ''} class="w-full py-1.5 rounded-lg ${outOfStock ? 'bg-slate-200 text-slate-400' : 'bg-agro-600 hover:bg-agro-700 text-white'} font-bold text-[10px] flex items-center justify-center gap-1 transition">
                            <i class="ph-bold ph-shopping-cart"></i> ${outOfStock ? 'Habis' : '+ Keranjang'}
                        </button>
                    </div>
                </div>`;
            }).join('');

            if (flashSaleSliderInterval) clearInterval(flashSaleSliderInterval);
            flashSaleSliderInterval = setInterval(() => {
                if (!track || pubSlider.classList.contains('hidden')) return;
                const maxScroll = track.scrollWidth - track.clientWidth;
                if (maxScroll <= 10) return;
                if (track.scrollLeft >= maxScroll - 10) {
                    track.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    track.scrollBy({ left: 180, behavior: 'smooth' });
                }
            }, 3500);
        }

        function scrollFlashSaleSlider(dir) {
            const track = document.getElementById('pub-fs-track');
            if (!track) return;
            track.scrollBy({ left: dir * 185, behavior: 'smooth' });
        }

        function startFlashSaleCountdown() {
            if (flashSaleInterval) clearInterval(flashSaleInterval);
            const updateTimer = () => {
                const now = Date.now();
                let diff = (storeSettings.flashSaleEndTime || now) - now;
                if (diff <= 0) {
                    ['fs-hours', 'pub-fs-hours'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = '00'; });
                    ['fs-mins', 'pub-fs-mins'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = '00'; });
                    ['fs-secs', 'pub-fs-secs'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = '00'; });
                    return;
                }
                const hrs = Math.floor(diff / 3600000);
                const mins = Math.floor((diff % 3600000) / 60000);
                const secs = Math.floor((diff % 60000) / 1000);
                const hStr = String(hrs).padStart(2, '0');
                const mStr = String(mins).padStart(2, '0');
                const sStr = String(secs).padStart(2, '0');
                ['fs-hours', 'pub-fs-hours'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = hStr; });
                ['fs-mins', 'pub-fs-mins'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = mStr; });
                ['fs-secs', 'pub-fs-secs'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = sStr; });
            };
            updateTimer();
            flashSaleInterval = setInterval(updateTimer, 1000);
        }

        function filterFlashSaleOnly() {
            filterPromoOnly = !filterPromoOnly;
            const btn = document.getElementById('btn-filter-fs');
            if (filterPromoOnly) {
                btn.textContent = 'Semua';
                btn.classList.add('bg-white', 'text-rose-600');
                btn.classList.remove('bg-white/20', 'text-white');
            } else {
                btn.textContent = 'Promo';
                btn.classList.remove('bg-white', 'text-rose-600');
                btn.classList.add('bg-white/20', 'text-white');
            }
            renderCatalog();
        }

        // --- CATEGORY FILTERS & CATALOG RENDERING ---
        function renderCategoryFilters() {
            const container = document.getElementById('category-filters');
            const allCount = products.length;
            let html = `
                <button onclick="setCategory('Semua')" class="px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${activeCategory === 'Semua' ? 'bg-agro-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                    Semua (${allCount})
                </button>`;

            storeSettings.categories.forEach(cat => {
                const count = products.filter(p => p.category === cat).length;
                const isActive = activeCategory === cat;
                html += `
                    <button onclick="setCategory('${cat.replace(/'/g, "\\'")}')" class="px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${isActive ? 'bg-agro-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                        ${cat} (${count})
                    </button>`;
            });

            html += `
                <button onclick="openSettingsModal()" class="btn-admin-only px-2.5 py-1.5 rounded-full text-xs font-bold bg-agro-50 text-agro-700 border border-dashed border-agro-300 hover:bg-agro-100 whitespace-nowrap transition flex items-center gap-1">
                    <i class="ph-bold ph-plus"></i> Kategori
                </button>`;

            container.innerHTML = html;
            if (isPublicCatalogLink || isCustomerMode) {
                container.querySelectorAll('.btn-admin-only').forEach(el => el.classList.add('hidden'));
            }
        }

        function setCategory(cat) {
            activeCategory = cat;
            renderCategoryFilters();
            renderCatalog();
        }

        function renderCatalog() {
            const grid = document.getElementById('catalog-grid');
            const keyword = (document.getElementById('search-input').value || '').toLowerCase().trim();
            const sortBy = document.getElementById('sort-select').value;

            let filtered = products.filter(p => {
                const matchCat = activeCategory === 'Semua' || p.category === activeCategory;
                const matchKey = !keyword || p.name.toLowerCase().includes(keyword) || p.sku.toLowerCase().includes(keyword) || p.category.toLowerCase().includes(keyword);
                const matchPromo = !filterPromoOnly || hasActivePromo(p);
                return matchCat && matchKey && matchPromo;
            });

            if (sortBy === 'promo') {
                filtered.sort((a, b) => (hasActivePromo(b) ? 1 : 0) - (hasActivePromo(a) ? 1 : 0));
            } else if (sortBy === 'price-asc') {
                filtered.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
            } else if (sortBy === 'price-desc') {
                filtered.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
            } else if (sortBy === 'stock-desc') {
                filtered.sort((a, b) => b.stock - a.stock);
            }

            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full py-16 text-center text-slate-400 space-y-2">
                        <i class="ph ph-plant text-5xl text-slate-300"></i>
                        <p class="font-semibold text-sm text-slate-600">Produk tidak ditemukan</p>
                        <p class="text-xs">Coba kata kunci atau kategori lainnya.</p>
                    </div>`;
                return;
            }

            const fallbackTreeImg = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=80';
            grid.innerHTML = filtered.map(p => {
                const promo = hasActivePromo(p);
                const effPrice = getEffectivePrice(p);
                const strikeVal = getStrikethroughPrice(p);
                const discountPct = strikeVal > effPrice ? Math.round(((strikeVal - effPrice) / strikeVal) * 100) : 0;
                const outOfStock = p.stock <= 0;
                const lowStock = p.stock > 0 && p.stock <= 5;
                const imgSrc = p.image || fallbackTreeImg;

                return `
                <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col group">
                    <div onclick="openProductDetail('${p.id}')" class="relative aspect-square bg-slate-100 overflow-hidden cursor-pointer">
                        <img src="${imgSrc}" onerror="this.onerror=null;this.src='${fallbackTreeImg}';" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300 ${outOfStock ? 'grayscale opacity-60' : ''}">
                        <span class="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-900/70 text-white backdrop-blur-sm max-w-[70%] truncate">
                            ${p.category}
                        </span>
                        ${discountPct > 0 ? `
                        <span class="absolute top-2 right-2 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${promo ? 'bg-rose-600' : 'bg-amber-600'} text-white shadow flex items-center gap-0.5">
                            ${promo ? '<i class="ph-fill ph-lightning"></i>' : ''}-${discountPct}%
                        </span>` : ''}
                        <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-bold ${outOfStock ? 'bg-rose-600 text-white' : lowStock ? 'bg-amber-500 text-white' : 'bg-white/90 text-slate-800'} shadow-sm">
                            ${outOfStock ? 'Habis' : `Stok: ${p.stock}`}
                        </span>
                    </div>

                    <div class="p-2.5 sm:p-3 flex-1 flex flex-col justify-between space-y-2">
                        <div onclick="openProductDetail('${p.id}')" class="cursor-pointer">
                            <h3 class="font-display font-bold text-xs sm:text-sm text-slate-900 line-clamp-2 leading-snug group-hover:text-agro-700 transition">${p.name}</h3>
                            <p class="text-[10px] sm:text-[11px] text-slate-500 line-clamp-1 mt-0.5">${p.desc || p.unit}</p>
                        </div>

                        <div class="space-y-1.5 pt-1">
                            <div>
                                ${strikeVal > 0 ? `<div class="text-[10px] text-slate-400 line-through">${formatRupiah(strikeVal)}</div>` : ''}
                                <div class="font-display font-extrabold text-xs sm:text-base ${promo ? 'text-rose-600' : 'text-agro-700'}">
                                    ${formatRupiah(effPrice)} <span class="text-[9px] sm:text-[10px] font-normal text-slate-400">/${p.unit}</span>
                                </div>
                            </div>

                            <div class="flex gap-1.5">
                                <button onclick="openProductDetail('${p.id}')" class="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition" title="Lihat Detail & Tanya WA">
                                    <i class="ph-bold ph-eye text-sm sm:text-base"></i>
                                </button>
                                <button onclick="addToCart('${p.id}')" ${outOfStock ? 'disabled' : ''} class="flex-1 py-2 px-2 rounded-xl ${outOfStock ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-agro-600 hover:bg-agro-700 text-white shadow-sm'} font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 transition">
                                    <i class="ph-bold ph-plus"></i>
                                    <span>${outOfStock ? 'Habis' : 'Keranjang'}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>`;
            }).join('');
        }

        function openProductDetail(productId) {
            const p = products.find(item => item.id === productId);
            if (!p) return;
            const effPrice = getEffectivePrice(p);
            const strikeVal = getStrikethroughPrice(p);
            const fallbackTreeImg = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=80';
            const imgSrc = p.image || fallbackTreeImg;

            document.getElementById('det-img').src = imgSrc;
            document.getElementById('det-cat').textContent = p.category;
            document.getElementById('det-sku').textContent = p.sku;
            document.getElementById('det-stock').textContent = `Stok Tersedia: ${p.stock} ${p.unit}`;
            document.getElementById('det-name').textContent = p.name;
            document.getElementById('det-price').innerHTML = strikeVal > 0
                ? `<span class="text-sm text-slate-400 line-through font-normal mr-1.5">${formatRupiah(strikeVal)}</span>${formatRupiah(effPrice)}`
                : formatRupiah(effPrice);
            document.getElementById('det-desc').textContent = p.desc || 'Bibit dan perlengkapan pertanian berkualitas unggul siap tanam.';

            const waBtn = document.getElementById('det-wa-btn');
            waBtn.onclick = () => {
                const storePhone = formatPhoneWA(storeSettings.phone);
                const msg = `Halo *${storeSettings.storeName}*, saya tertarik dengan produk:\n*${p.name}* (${formatRupiah(effPrice)} / ${p.unit})\nApakah stoknya masih tersedia? 🌱`;
                const url = storePhone ? `https://wa.me/${storePhone}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
                openExternalWhatsApp(url);
            };

            const addBtn = document.getElementById('det-add-btn');
            addBtn.disabled = p.stock <= 0;
            addBtn.onclick = () => {
                addToCart(p.id);
                closeModal('detail-modal');
            };

            document.getElementById('detail-modal').classList.remove('hidden');
        }

        // --- SHOPPING CART & WHATSAPP ORDER ---
        function handlePaymentMethodChange() {
            const method = document.getElementById('payment-method').value;
            const bankBox = document.getElementById('public-cart-bank-box');
            const bankText = document.getElementById('public-cart-bank-text');

            if ((isPublicCatalogLink || isCustomerMode) && (method === 'QRIS' || method === 'Transfer Bank')) {
                bankBox.classList.remove('hidden');
                bankText.textContent = storeSettings.bankInfo || 'Konfirmasi nomor rekening ke WhatsApp toko';
            } else {
                bankBox.classList.add('hidden');
            }
        }

        function addToCart(productId) {
            const prod = products.find(p => p.id === productId);
            if (!prod || prod.stock <= 0) {
                showToast('Stok produk habis!', 'error');
                return;
            }
            const effPrice = getEffectivePrice(prod);
            const existing = cart.find(item => item.id === productId);
            if (existing) {
                if (existing.qty >= prod.stock) {
                    showToast(`Maksimal stok tersedia hanya ${prod.stock} ${prod.unit}`, 'warning');
                    return;
                }
                existing.qty += 1;
                existing.price = effPrice;
            } else {
                cart.push({
                    id: prod.id,
                    sku: prod.sku,
                    name: prod.name,
                    price: effPrice,
                    cost: Number(prod.cost || 0),
                    unit: prod.unit,
                    qty: 1
                });
            }
            renderCart();
            showToast(`${prod.name} ditambahkan ke keranjang`);
        }

        function updateCartQty(productId, delta) {
            const idx = cart.findIndex(item => item.id === productId);
            if (idx === -1) return;
            const prod = products.find(p => p.id === productId);
            const maxStock = prod ? prod.stock : 999;

            const newQty = cart[idx].qty + delta;
            if (newQty <= 0) {
                cart.splice(idx, 1);
            } else if (newQty > maxStock) {
                showToast(`Stok tersedia hanya ${maxStock}`, 'warning');
                return;
            } else {
                cart[idx].qty = newQty;
            }
            renderCart();
        }

        function clearCart() {
            cart = [];
            document.getElementById('discount-input').value = 0;
            renderCart();
        }

        function renderCart() {
            const container = document.getElementById('cart-items-container');
            const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
            document.getElementById('cart-subtitle').textContent = `${totalItems} item dipilih`;
            document.getElementById('mobile-cart-count').textContent = totalItems;
            const floatQty = document.getElementById('float-cart-qty');
            if (floatQty) floatQty.textContent = totalItems;

            const btnCheckout = document.getElementById('btn-checkout');
            const btnWa = document.getElementById('btn-wa-order');

            if (cart.length === 0) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center text-slate-400 py-10 space-y-2">
                        <i class="ph ph-shopping-cart text-5xl text-slate-300"></i>
                        <p class="text-xs font-semibold text-slate-500">Keranjang masih kosong</p>
                        <p class="text-[11px]">Klik produk di katalog untuk mulai menambahkan pesanan.</p>
                    </div>`;
                btnCheckout.disabled = true;
                btnWa.disabled = true;
                updateCartTotals();
                return;
            }

            btnCheckout.disabled = false;
            btnWa.disabled = false;

            container.innerHTML = cart.map(item => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2.5">
                    <div class="min-w-0 flex-1">
                        <h4 class="font-bold text-xs text-slate-900 truncate">${item.name}</h4>
                        <p class="text-[11px] text-agro-700 font-semibold">${formatRupiah(item.price)} <span class="text-slate-400 font-normal">x ${item.qty}</span></p>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button onclick="updateCartQty('${item.id}', -1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-600 font-bold text-xs flex items-center justify-center transition">-</button>
                        <span class="w-6 text-center font-bold text-xs text-slate-800">${item.qty}</span>
                        <button onclick="updateCartQty('${item.id}', 1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 hover:bg-agro-50 hover:text-agro-700 font-bold text-xs flex items-center justify-center transition">+</button>
                    </div>
                </div>
            `).join('');

            updateCartTotals();
        }

        function updateCartTotals() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
            const discount = isProActive() ? Math.max(0, Number(document.getElementById('discount-input').value || 0)) : 0;
            const grandTotal = Math.max(0, subtotal - discount);

            document.getElementById('summary-subtotal').textContent = formatRupiah(subtotal);
            document.getElementById('summary-discount').textContent = `- ${formatRupiah(discount)}`;
            document.getElementById('summary-total').textContent = formatRupiah(grandTotal);
            const floatTotal = document.getElementById('float-cart-total');
            if (floatTotal) floatTotal.textContent = formatRupiah(grandTotal);

            return { subtotal, discount, grandTotal };
        }

        function sendCartToWhatsApp() {
            if (cart.length === 0) return;
            const { subtotal, discount, grandTotal } = updateCartTotals();
            const customer = document.getElementById('customer-name').value.trim() || 'Pelanggan';
            const customerFieldVal = document.getElementById('customer-wa').value.trim();
            const customerPhone = formatPhoneWA(customerFieldVal);
            const storePhone = formatPhoneWA(storeSettings.phone);
            const method = document.getElementById('payment-method').value;

            if (isPublicCatalogLink || isCustomerMode) {
                let orderText = `*PESANAN BARU DARI KATALOG ONLINE*\n`;
                orderText += `Toko Tujuan: *${storeSettings.storeName}*\n`;
                if (storeSettings.address) orderText += `Alamat Toko: _${storeSettings.address}_\n`;
                orderText += `----------------------------------\n`;
                orderText += `Nama Pemesan: *${customer}*\n`;
                if (customerFieldVal) {
                    orderText += `Alamat / Catatan Kirim: ${customerFieldVal}\n`;
                }
                orderText += `\n*Daftar Bibit / Produk:*\n`;
                cart.forEach((item, i) => {
                    orderText += `${i + 1}. *${item.name}*\n   ${item.qty} ${item.unit} x ${formatRupiah(item.price)} = *${formatRupiah(item.qty * item.price)}*\n`;
                });
                orderText += `\n----------------------------------\n`;
                orderText += `*TOTAL PESANAN: ${formatRupiah(grandTotal)}*\n`;
                orderText += `Rencana Pembayaran: ${method}\n`;
                if ((method === 'Transfer Bank' || method === 'QRIS') && storeSettings.bankInfo) {
                    orderText += `Rekening/QRIS Tujuan: *${storeSettings.bankInfo}*\n`;
                }
                orderText += `\nMohon konfirmasi ketersediaan stok & total ongkirnya ya Kak. Terima kasih! 🌱`;

                const targetUrl = storePhone ? `https://wa.me/${storePhone}?text=${encodeURIComponent(orderText)}` : `https://wa.me/?text=${encodeURIComponent(orderText)}`;
                openExternalWhatsApp(targetUrl);
                return;
            }

            let text = `*PESANAN & TAGIHAN ${storeSettings.storeName.toUpperCase()}*\n`;
            if (storeSettings.address) text += `_${storeSettings.address}_\n`;
            text += `Halo Kak *${customer}*, berikut rincian pesanan Anda:\n\n`;
            cart.forEach((item, i) => {
                text += `${i + 1}. *${item.name}*\n   ${item.qty} ${item.unit} x ${formatRupiah(item.price)} = *${formatRupiah(item.qty * item.price)}*\n`;
            });
            text += `\n----------------------------------\n`;
            text += `Subtotal: ${formatRupiah(subtotal)}\n`;
            if (discount > 0) text += `Diskon: -${formatRupiah(discount)}\n`;
            text += `*TOTAL TAGIHAN: ${formatRupiah(grandTotal)}*\n`;
            text += `Metode Pembayaran: ${method}\n`;
            if ((method === 'Transfer Bank' || method === 'QRIS') && storeSettings.bankInfo) {
                text += `Tujuan Pembayaran: *${storeSettings.bankInfo}*\n`;
            }
            text += `\nSilakan konfirmasi pembayaran agar pesanan segera kami siapkan/kirim. Info CS: ${storeSettings.phone} 🌱`;

            const url = customerPhone ? `https://wa.me/${customerPhone}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`;
            openExternalWhatsApp(url);
        }

        // --- CHECKOUT, DIGITAL RECEIPT & PERSONAL GOOGLE SHEETS AUTO-LOG ---
        function openCheckoutModal() {
            if (cart.length === 0) return;
            const { grandTotal } = updateCartTotals();
            const method = document.getElementById('payment-method').value;

            document.getElementById('modal-payment-badge').textContent = `Metode: ${method}`;
            document.getElementById('modal-total-due').textContent = formatRupiah(grandTotal);

            const cashSection = document.getElementById('cash-payment-section');
            const nonCashBox = document.getElementById('non-cash-info-box');

            if (method === 'Tunai') {
                cashSection.classList.remove('hidden');
                nonCashBox.classList.add('hidden');
                const cashInput = document.getElementById('cash-received-input');
                cashInput.value = grandTotal;
                renderQuickCashButtons(grandTotal);
                calculateChange();
            } else {
                cashSection.classList.add('hidden');
                nonCashBox.classList.remove('hidden');
                document.getElementById('modal-bank-info').textContent = storeSettings.bankInfo || 'Belum diatur di menu Pengaturan';
            }

            document.getElementById('checkout-modal').classList.remove('hidden');
        }

        function renderQuickCashButtons(total) {
            const suggestions = [total, Math.ceil(total / 10000) * 10000, Math.ceil(total / 50000) * 50000, Math.ceil(total / 100000) * 100000];
            const unique = [...new Set(suggestions)].filter(v => v >= total);
            document.getElementById('quick-cash-buttons').innerHTML = unique.map(amt => `
                <button type="button" onclick="setQuickCash(${amt})" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-agro-100 text-slate-800 hover:text-agro-800 font-bold text-xs border border-slate-200 transition">
                    ${formatRupiah(amt)}
                </button>
            `).join('');
        }

        function setQuickCash(amount) {
            document.getElementById('cash-received-input').value = amount;
            calculateChange();
        }

        function calculateChange() {
            const { grandTotal } = updateCartTotals();
            const received = Number(document.getElementById('cash-received-input').value || 0);
            const change = Math.max(0, received - grandTotal);
            document.getElementById('modal-change-amount').textContent = formatRupiah(change);
        }

        function pushTransactionToPersonalSheets(trx) {
            if (!isProActive() || !storeSettings.clientSheetId || !LICENSE_SERVER_URL) return;
            try {
                fetch(LICENSE_SERVER_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        action: 'logClientTransaction',
                        sheetId: storeSettings.clientSheetId,
                        transaction: trx
                    })
                }).catch(() => {});
            } catch (e) {}
        }

        function finalizeTransaction() {
            for (const item of cart) {
                const prod = products.find(p => p.id === item.id);
                if (!prod || prod.stock < item.qty) {
                    showToast(`Stok "${item.name}" tidak mencukupi (Sisa: ${prod ? prod.stock : 0})!`, 'error');
                    return;
                }
            }

            const { subtotal, discount, grandTotal } = updateCartTotals();
            const method = document.getElementById('payment-method').value;
            const paid = method === 'Tunai' ? Number(document.getElementById('cash-received-input').value || 0) : grandTotal;

            if (method === 'Tunai' && paid < grandTotal) {
                showToast('Uang diterima kurang dari total tagihan!', 'error');
                return;
            }

            const change = Math.max(0, paid - grandTotal);
            const customer = document.getElementById('customer-name').value.trim() || 'Umum';
            const customerPhone = document.getElementById('customer-wa').value.trim();
            const totalCost = cart.reduce((sum, item) => sum + (item.cost * item.qty), 0);

            cart.forEach(item => {
                const prod = products.find(p => p.id === item.id);
                if (prod) {
                    prod.stock = Math.max(0, prod.stock - item.qty);
                }
            });

            const now = new Date();
            const trx = {
                id: 'TRX-' + String(now.getTime()).slice(-6),
                timestamp: now.getTime(),
                dateStr: now.toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
                customer,
                customerPhone,
                method,
                items: JSON.parse(JSON.stringify(cart)),
                subtotal,
                discount,
                total: grandTotal,
                totalCost,
                paid,
                change
            };

            transactions.unshift(trx);
            saveState();
            pushTransactionToPersonalSheets(trx);

            closeModal('checkout-modal');
            const drawer = document.getElementById('cart-drawer');
            if (!drawer.classList.contains('translate-x-full')) {
                drawer.classList.add('translate-x-full');
            }
            clearCart();
            document.getElementById('customer-name').value = '';
            document.getElementById('customer-wa').value = '';

            renderCatalog();
            renderCategoryFilters();
            updateKPIs();
            showReceipt(trx);
            showToast('Transaksi berhasil disimpan!');
        }

        function showReceipt(trx) {
            lastReceiptTrx = trx;
            document.getElementById('rec-store-name').textContent = storeSettings.storeName;
            document.getElementById('rec-store-tagline').textContent = storeSettings.tagline || '';
            document.getElementById('rec-store-address').textContent = storeSettings.address || '';
            document.getElementById('rec-store-phone').textContent = storeSettings.phone ? `Telp/WA: ${storeSettings.phone}` : '';
            document.getElementById('rec-footer-text').textContent = storeSettings.receiptFooter || 'Terima kasih telah menanam bersama kami!';

            document.getElementById('rec-date').textContent = trx.dateStr;
            document.getElementById('rec-id').textContent = trx.id;
            document.getElementById('rec-customer').textContent = trx.customer;
            document.getElementById('rec-subtotal').textContent = formatRupiah(trx.subtotal);
            document.getElementById('rec-discount').textContent = `- ${formatRupiah(trx.discount)}`;
            document.getElementById('rec-total').textContent = formatRupiah(trx.total);
            document.getElementById('rec-method').textContent = trx.method;
            document.getElementById('rec-paid').textContent = formatRupiah(trx.paid);
            document.getElementById('rec-change').textContent = formatRupiah(trx.change);

            document.getElementById('rec-items').innerHTML = trx.items.map(item => `
                <div>
                    <div class="font-bold text-slate-900">${item.name}</div>
                    <div class="flex justify-between text-slate-600">
                        <span>${item.qty} ${item.unit} x ${formatRupiah(item.price)}</span>
                        <span class="font-semibold text-slate-800">${formatRupiah(item.qty * item.price)}</span>
                    </div>
                </div>
            `).join('');

            document.getElementById('receipt-modal').classList.remove('hidden');
        }

        function printReceipt() {
            window.print();
        }

        function sendReceiptToWhatsApp() {
            if (!lastReceiptTrx) return;
            const trx = lastReceiptTrx;
            let text = `*NOTA PEMBAYARAN LUNAS - ${storeSettings.storeName.toUpperCase()}*\n`;
            text += `No. Struk: *${trx.id}*\n`;
            text += `Tanggal: ${trx.dateStr}\n`;
            text += `Pelanggan: *${trx.customer}*\n\n`;
            trx.items.forEach((item, idx) => {
                text += `${idx + 1}. ${item.name} (${item.qty} ${item.unit}) = *${formatRupiah(item.qty * item.price)}*\n`;
            });
            text += `\n----------------------------------\n`;
            text += `Subtotal: ${formatRupiah(trx.subtotal)}\n`;
            if (trx.discount > 0) text += `Diskon: -${formatRupiah(trx.discount)}\n`;
            text += `*TOTAL LUNAS: ${formatRupiah(trx.total)}* (${trx.method})\n`;
            text += `\n${storeSettings.receiptFooter || 'Terima kasih telah berbelanja!'} 🌱`;

            const phone = formatPhoneWA(trx.customerPhone);
            const url = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`;
            openExternalWhatsApp(url);
        }

        // --- INVENTORY MANAGEMENT & LOCAL PHOTO UPLOAD ---
        function updateKPIs() {
            const totalSku = products.length;
            const totalUnits = products.reduce((s, p) => s + Number(p.stock || 0), 0);
            const lowStockCount = products.filter(p => Number(p.stock) <= 5).length;
            const assetVal = products.reduce((s, p) => s + (Number(p.cost || 0) * Number(p.stock || 0)), 0);

            document.getElementById('kpi-total-sku').textContent = totalSku;
            document.getElementById('kpi-total-units').textContent = totalUnits;
            document.getElementById('kpi-low-stock').textContent = lowStockCount;
            document.getElementById('kpi-asset-value').textContent = formatRupiah(assetVal);

            ['low-stock-badge', 'mob-low-stock-badge'].forEach(id => {
                const badge = document.getElementById(id);
                if (!badge) return;
                if (lowStockCount > 0) {
                    badge.textContent = lowStockCount;
                    badge.classList.remove('hidden');
                } else {
                    badge.classList.add('hidden');
                }
            });

            if (!isProActive()) {
                const qCount = document.getElementById('free-quota-count');
                if (qCount) qCount.textContent = `${totalSku}/${FREE_MAX_PRODUCTS}`;
            }
        }

        function renderInventoryTable() {
            const tbody = document.getElementById('inventory-table-body');
            const keyword = (document.getElementById('inv-search').value || '').toLowerCase().trim();
            const list = products.filter(p => !keyword || p.name.toLowerCase().includes(keyword) || p.sku.toLowerCase().includes(keyword));
            const fallbackTreeImg = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=200&q=80';

            tbody.innerHTML = list.map(p => {
                const isLow = p.stock <= 5;
                const promo = hasActivePromo(p);
                const imgSrc = p.image || fallbackTreeImg;
                return `
                <tr class="hover:bg-slate-50/80 transition">
                    <td class="py-3 px-3.5">
                        <div class="flex items-center gap-2.5">
                            <img src="${imgSrc}" onerror="this.onerror=null;this.src='${fallbackTreeImg}';" alt="${p.name}" class="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0">
                            <div class="min-w-0">
                                <div class="font-bold text-slate-900 text-xs sm:text-sm truncate max-w-[140px] sm:max-w-[220px]">${p.name}</div>
                                <div class="text-[10px] font-mono text-slate-400">${p.sku} • ${p.unit}</div>
                            </div>
                        </div>
                    </td>
                    <td class="py-3 px-3"><span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 whitespace-nowrap">${p.category}</span></td>
                    <td class="py-3 px-3 text-xs text-slate-600 whitespace-nowrap">${formatRupiah(p.cost)}</td>
                    <td class="py-3 px-3 whitespace-nowrap">
                        ${Number(p.strikePrice || 0) > Number(p.price) ? `<div class="text-[10px] text-slate-400 line-through">${formatRupiah(p.strikePrice)}</div>` : ''}
                        <div class="font-bold text-agro-700 text-xs sm:text-sm">${formatRupiah(p.price)}</div>
                        ${promo ? `<div class="text-[10px] font-bold text-rose-600">Flash Sale: ${formatRupiah(p.promoPrice)}</div>` : ''}
                    </td>
                    <td class="py-3 px-3 text-center">
                        <span class="px-2 py-0.5 rounded-lg text-xs font-extrabold ${p.stock <= 0 ? 'bg-rose-100 text-rose-700' : isLow ? 'bg-amber-100 text-amber-700' : 'bg-agro-100 text-agro-700'}">
                            ${p.stock}
                        </span>
                    </td>
                    <td class="py-3 px-3 text-center">
                        <div class="inline-flex items-center gap-1">
                            <button onclick="adjustStock('${p.id}', 5)" class="px-2 py-1 rounded-md bg-agro-50 hover:bg-agro-100 text-agro-700 font-bold text-[11px] border border-agro-200 transition">+5</button>
                            <button onclick="adjustStock('${p.id}', 10)" class="px-2 py-1 rounded-md bg-agro-50 hover:bg-agro-100 text-agro-700 font-bold text-[11px] border border-agro-200 transition">+10</button>
                        </div>
                    </td>
                    <td class="py-3 px-3.5 text-right">
                        <div class="inline-flex items-center gap-1">
                            <button onclick="openProductModal('${p.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition" title="Edit Produk">
                                <i class="ph-bold ph-pencil-simple"></i>
                            </button>
                            <button onclick="deleteProduct('${p.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 transition" title="Hapus Produk">
                                <i class="ph-bold ph-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>`;
            }).join('');
        }

        function adjustStock(productId, amount) {
            const p = products.find(item => item.id === productId);
            if (!p) return;
            p.stock = Number(p.stock) + amount;
            saveState();
            renderInventoryTable();
            renderCatalog();
            updateKPIs();
            showToast(`Stok ${p.name} ditambah +${amount} (${p.stock})`);
        }

        function populateProductCategorySelect(selectedCat = '') {
            const select = document.getElementById('prod-category');
            select.innerHTML = storeSettings.categories.map(c => `<option value="${c}" ${c === selectedCat ? 'selected' : ''}>${c}</option>`).join('');
        }

        function populateProductUnitSelect(selectedUnit = '') {
            const select = document.getElementById('prod-unit');
            const list = [...storeSettings.units];
            if (selectedUnit && !list.includes(selectedUnit)) {
                list.unshift(selectedUnit);
            }
            select.innerHTML = list.map(u => `<option value="${u}" ${u === selectedUnit ? 'selected' : ''}>${u}</option>`).join('');
        }

        function generateAutoSku() {
            const prefix = 'SKU-';
            const randNum = Math.floor(100000 + Math.random() * 900000);
            return prefix + randNum;
        }

        function fillAutoSku() {
            document.getElementById('prod-sku').value = generateAutoSku();
            showToast('Kode SKU otomatis dibuat!');
        }

        function openProductModal(productId = null) {
            if (!productId && !isProActive() && products.length >= FREE_MAX_PRODUCTS) {
                showToast(`Batas maksimal ${FREE_MAX_PRODUCTS} produk untuk versi Gratis tercapai! Upgrade ke Pro untuk Unlimited.`, 'warning');
                openLicenseModal();
                return;
            }

            document.getElementById('product-form').reset();
            document.getElementById('prod-id').value = '';
            const defaultPreview = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=200&q=80';
            document.getElementById('prod-image-preview').src = defaultPreview;

            if (productId) {
                const p = products.find(item => item.id === productId);
                if (!p) return;
                document.getElementById('product-modal-title').textContent = 'Edit Produk';
                document.getElementById('prod-id').value = p.id;
                document.getElementById('prod-name').value = p.name;
                document.getElementById('prod-sku').value = p.sku;
                populateProductCategorySelect(p.category);
                document.getElementById('prod-cost').value = p.cost;
                document.getElementById('prod-price').value = p.price;
                document.getElementById('prod-strike-price').value = p.strikePrice || '';
                document.getElementById('prod-promo-price').value = p.promoPrice || '';
                document.getElementById('prod-stock').value = p.stock;
                populateProductUnitSelect(p.unit);
                document.getElementById('prod-image').value = p.image || '';
                document.getElementById('prod-image-preview').src = p.image || defaultPreview;
                document.getElementById('prod-desc').value = p.desc || '';
            } else {
                document.getElementById('product-modal-title').textContent = 'Tambah Produk Baru';
                document.getElementById('prod-sku').value = generateAutoSku();
                populateProductCategorySelect(storeSettings.categories[0]);
                populateProductUnitSelect(storeSettings.units[0]);
            }

            document.getElementById('product-modal').classList.remove('hidden');
        }

        function compressImageFile(file, maxDim, callback) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = new Image();
                img.onload = function() {
                    const canvas = document.createElement('canvas');
                    let w = img.width;
                    let h = img.height;
                    if (w > maxDim || h > maxDim) {
                        if (w > h) {
                            h = Math.round((h * maxDim) / w);
                            w = maxDim;
                        } else {
                            w = Math.round((w * maxDim) / h);
                            h = maxDim;
                        }
                    }
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    callback(canvas.toDataURL('image/jpeg', 0.78));
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }

        function handleImageUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            compressImageFile(file, 600, (compressedDataUrl) => {
                document.getElementById('prod-image').value = compressedDataUrl;
                document.getElementById('prod-image-preview').src = compressedDataUrl;
                showToast('Foto produk berhasil diunggah & dikompres!');
            });
        }

        function updatePreviewFromUrl(url) {
            if (url && url.trim()) {
                document.getElementById('prod-image-preview').src = url.trim();
            }
        }

        function clearProductImage() {
            document.getElementById('prod-image').value = '';
            document.getElementById('prod-image-file').value = '';
            document.getElementById('prod-image-preview').src = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=200&q=80';
        }

        function saveProduct(event) {
            event.preventDefault();
            const id = document.getElementById('prod-id').value;
            if (!id && !isProActive() && products.length >= FREE_MAX_PRODUCTS) {
                showToast(`Maksimal ${FREE_MAX_PRODUCTS} produk untuk versi Gratis!`, 'error');
                return;
            }

            const rawSku = document.getElementById('prod-sku').value.trim().toUpperCase();
            const normalPriceVal = Number(document.getElementById('prod-price').value || 0);
            const strikePriceVal = Number(document.getElementById('prod-strike-price').value || 0);
            const promoPriceVal = Number(document.getElementById('prod-promo-price').value || 0);

            if (promoPriceVal > 0 && promoPriceVal >= normalPriceVal) {
                showToast('Harga Flash Sale harus lebih murah (di bawah) Harga Normal!', 'warning');
                return;
            }

            const data = {
                id: id || 'p-' + Date.now(),
                name: document.getElementById('prod-name').value.trim(),
                sku: rawSku || generateAutoSku(),
                category: document.getElementById('prod-category').value,
                cost: Number(document.getElementById('prod-cost').value || 0),
                price: normalPriceVal,
                strikePrice: strikePriceVal,
                promoPrice: promoPriceVal,
                stock: Number(document.getElementById('prod-stock').value || 0),
                unit: document.getElementById('prod-unit').value,
                image: document.getElementById('prod-image').value.trim(),
                desc: document.getElementById('prod-desc').value.trim()
            };

            if (id) {
                const idx = products.findIndex(p => p.id === id);
                if (idx !== -1) products[idx] = data;
                showToast('Perubahan produk disimpan!');
            } else {
                products.unshift(data);
                showToast('Produk baru ditambahkan ke katalog!');
            }

            saveState();
            closeModal('product-modal');
            renderInventoryTable();
            renderCatalog();
            renderCategoryFilters();
            updateKPIs();
            if (localStorage.getItem('agro_catalog_published') === 'true') {
                publishOnlineCatalog(true);
            }
        }

        function deleteProduct(productId) {
            const idx = products.findIndex(p => p.id === productId);
            if (idx === -1) return;
            const removed = products.splice(idx, 1)[0];
            saveState();
            renderInventoryTable();
            renderCatalog();
            renderCategoryFilters();
            updateKPIs();
            showToast(`Produk "${removed.name}" dihapus.`, 'warning');
        }

        // --- PROFIT & LOSS REPORT + CHART + VOID TRANSACTION ---
        function setFinancePeriod(period) {
            const trial = getTrialStatus();
            const canAccessWeek = isProActive() || trial.isTrialActive;
            if (period === 'week' && !canAccessWeek) {
                showToast('Masa coba 1 bulan berakhir. Laporan Minggu khusus Lisensi Pro!', 'warning');
                openLicenseModal();
                return;
            }
            if ((period === 'month' || period === 'year') && !isProActive()) {
                showToast('Laporan Bulan & Tahun khusus versi Lisensi Pro!', 'warning');
                openLicenseModal();
                return;
            }
            currentFinancePeriod = period;
            document.querySelectorAll('.fin-period-btn').forEach(btn => {
                if (btn.dataset.period === period) {
                    btn.classList.add('active', 'bg-white', 'text-agro-700', 'shadow-sm');
                    btn.classList.remove('text-slate-600');
                } else {
                    btn.classList.remove('active', 'bg-white', 'text-agro-700', 'shadow-sm');
                    btn.classList.add('text-slate-600');
                }
            });
            renderFinanceReport();
        }

        function isTimestampInPeriod(ts, period) {
            const d = new Date(ts);
            const now = new Date();
            if (period === 'day') {
                return d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
            } else if (period === 'week') {
                const diffDays = (now.getTime() - ts) / (1000 * 3600 * 24);
                return diffDays >= 0 && diffDays <= 7;
            } else if (period === 'month') {
                return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
            } else if (period === 'year') {
                return d.getFullYear() === now.getFullYear();
            }
            return true;
        }

        function renderFinanceReport() {
            const filteredTrx = transactions.filter(t => isTimestampInPeriod(t.timestamp, currentFinancePeriod));
            const filteredExp = expenses.filter(e => isTimestampInPeriod(e.timestamp, currentFinancePeriod));

            const revenue = filteredTrx.reduce((s, t) => s + Number(t.total || 0), 0);
            const cogs = filteredTrx.reduce((s, t) => s + Number(t.totalCost || 0), 0);
            const expTotal = filteredExp.reduce((s, e) => s + Number(e.amount || 0), 0);
            const netProfit = revenue - cogs - expTotal;
            const margin = revenue > 0 ? Math.round((netProfit / revenue) * 100) : 0;

            document.getElementById('fin-revenue').textContent = formatRupiah(revenue);
            document.getElementById('fin-trx-count').textContent = `${filteredTrx.length} transaksi`;
            document.getElementById('fin-cogs').textContent = formatRupiah(cogs);
            document.getElementById('fin-expense').textContent = formatRupiah(expTotal);
            document.getElementById('fin-exp-count').textContent = `${filteredExp.length} catatan biaya`;
            document.getElementById('fin-net-profit').textContent = formatRupiah(netProfit);
            document.getElementById('fin-margin').textContent = `Margin: ${margin}%`;

            const netCard = document.getElementById('fin-net-card');
            const netLabel = document.getElementById('fin-net-label');
            if (netProfit < 0) {
                netCard.className = 'bg-gradient-to-br from-rose-600 to-rose-800 text-white p-3.5 sm:p-5 rounded-2xl shadow-md';
                netLabel.textContent = 'Rugi Bersih';
            } else {
                netCard.className = 'bg-gradient-to-br from-agro-600 to-agro-800 text-white p-3.5 sm:p-5 rounded-2xl shadow-md';
                netLabel.textContent = 'Laba Bersih';
            }

            renderFinanceChart(filteredTrx, filteredExp, { revenue, cogs, expTotal, netProfit });

            const historyList = document.getElementById('history-list');
            if (filteredTrx.length === 0) {
                historyList.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-400">Belum ada transaksi penjualan pada periode ini.</div>`;
            } else {
                historyList.innerHTML = filteredTrx.map(t => `
                    <div class="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm flex flex-col justify-between space-y-2.5">
                        <div class="flex items-start justify-between gap-2">
                            <div>
                                <span class="font-mono font-bold text-xs text-agro-700">${t.id}</span>
                                <span class="block text-[10px] text-slate-400">${t.dateStr}</span>
                            </div>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">${t.method}</span>
                        </div>
                        <div class="text-xs text-slate-700">
                            <span class="font-semibold">${t.customer}</span> • ${t.items.length} jenis produk
                        </div>
                        <div class="pt-2 border-t border-slate-100 flex items-center justify-between">
                            <span class="font-display font-extrabold text-sm text-slate-900">${formatRupiah(t.total)}</span>
                            <div class="flex items-center gap-1">
                                <button onclick='showReceipt(${JSON.stringify(t).replace(/'/g, "&#39;")})' class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-agro-50 text-slate-700 hover:text-agro-700 font-bold text-[11px] transition">Struk</button>
                                <button onclick="openVoidModal('${t.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-[11px] transition">Hapus</button>
                            </div>
                        </div>
                    </div>
                `).join('');
            }

            const expList = document.getElementById('expense-list');
            if (filteredExp.length === 0) {
                expList.innerHTML = `<p class="text-center text-xs text-slate-400 py-6">Tidak ada catatan pengeluaran/kerugian.</p>`;
            } else {
                expList.innerHTML = filteredExp.map(e => `
                    <div class="p-2.5 rounded-xl bg-rose-50/60 border border-rose-100 flex items-center justify-between gap-2">
                        <div class="min-w-0">
                            <div class="font-bold text-xs text-slate-800 truncate">${e.title}</div>
                            <div class="text-[10px] text-slate-500">${e.category} • ${e.dateStr}</div>
                        </div>
                        <span class="font-bold text-xs text-rose-600 shrink-0">-${formatRupiah(e.amount)}</span>
                    </div>
                `).join('');
            }
        }

        function renderFinanceChart(filteredTrx, filteredExp, totals) {
            const container = document.getElementById('fin-chart-container');
            if (!container) return;

            const buckets = [];
            const now = new Date();
            if (currentFinancePeriod === 'day') {
                buckets.push({
                    label: 'Hari Ini',
                    rev: totals.revenue,
                    cost: totals.cogs,
                    exp: totals.expTotal,
                    net: Math.max(0, totals.netProfit)
                });
            } else if (currentFinancePeriod === 'week') {
                for (let i = 6; i >= 0; i--) {
                    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
                    const lbl = d.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric' });
                    const dayTrx = filteredTrx.filter(t => {
                        const td = new Date(t.timestamp);
                        return td.getDate() === d.getDate() && td.getMonth() === d.getMonth() && td.getFullYear() === d.getFullYear();
                    });
                    const dayExp = filteredExp.filter(e => {
                        const ed = new Date(e.timestamp);
                        return ed.getDate() === d.getDate() && ed.getMonth() === d.getMonth() && ed.getFullYear() === d.getFullYear();
                    });
                    const rev = dayTrx.reduce((s, t) => s + Number(t.total || 0), 0);
                    const cost = dayTrx.reduce((s, t) => s + Number(t.totalCost || 0), 0);
                    const exp = dayExp.reduce((s, e) => s + Number(e.amount || 0), 0);
                    buckets.push({ label: lbl, rev, cost, exp, net: Math.max(0, rev - cost - exp) });
                }
            } else if (currentFinancePeriod === 'month') {
                for (let w = 1; w <= 4; w++) {
                    const minDay = (w - 1) * 7 + 1;
                    const maxDay = w === 4 ? 31 : w * 7;
                    const wTrx = filteredTrx.filter(t => {
                        const day = new Date(t.timestamp).getDate();
                        return day >= minDay && day <= maxDay;
                    });
                    const wExp = filteredExp.filter(e => {
                        const day = new Date(e.timestamp).getDate();
                        return day >= minDay && day <= maxDay;
                    });
                    const rev = wTrx.reduce((s, t) => s + Number(t.total || 0), 0);
                    const cost = wTrx.reduce((s, t) => s + Number(t.totalCost || 0), 0);
                    const exp = wExp.reduce((s, e) => s + Number(e.amount || 0), 0);
                    buckets.push({ label: `Minggu ${w}`, rev, cost, exp, net: Math.max(0, rev - cost - exp) });
                }
            } else {
                const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
                for (let m = 0; m < 12; m++) {
                    const mTrx = filteredTrx.filter(t => new Date(t.timestamp).getMonth() === m);
                    const mExp = filteredExp.filter(e => new Date(e.timestamp).getMonth() === m);
                    const rev = mTrx.reduce((s, t) => s + Number(t.total || 0), 0);
                    const cost = mTrx.reduce((s, t) => s + Number(t.totalCost || 0), 0);
                    const exp = mExp.reduce((s, e) => s + Number(e.amount || 0), 0);
                    buckets.push({ label: monthNames[m], rev, cost, exp, net: Math.max(0, rev - cost - exp) });
                }
            }

            const maxVal = Math.max(1, ...buckets.flatMap(b => [b.rev, b.cost, b.exp, b.net]));
            container.innerHTML = buckets.map(b => {
                const hRev = Math.round((b.rev / maxVal) * 100);
                const hCost = Math.round((b.cost / maxVal) * 100);
                const hExp = Math.round((b.exp / maxVal) * 100);
                const hNet = Math.round((b.net / maxVal) * 100);
                return `
                <div class="flex-1 flex flex-col items-center gap-1.5 min-w-[44px]">
                    <div class="w-full h-36 sm:h-44 flex items-end justify-center gap-1 px-1">
                        <div style="height:${Math.max(4, hRev)}%" title="Omzet: ${formatRupiah(b.rev)}" class="w-2.5 sm:w-3.5 bg-blue-500 rounded-t transition-all duration-300"></div>
                        <div style="height:${Math.max(4, hCost)}%" title="Modal: ${formatRupiah(b.cost)}" class="w-2.5 sm:w-3.5 bg-slate-400 rounded-t transition-all duration-300"></div>
                        <div style="height:${Math.max(4, hExp)}%" title="Biaya/Rugi: ${formatRupiah(b.exp)}" class="w-2.5 sm:w-3.5 bg-rose-500 rounded-t transition-all duration-300"></div>
                        <div style="height:${Math.max(4, hNet)}%" title="Laba Bersih: ${formatRupiah(b.net)}" class="w-2.5 sm:w-3.5 bg-agro-600 rounded-t transition-all duration-300"></div>
                    </div>
                    <span class="text-[10px] font-bold text-slate-600 whitespace-nowrap">${b.label}</span>
                </div>`;
            }).join('');
        }

        function openExpenseModal() {
            document.getElementById('expense-modal').classList.remove('hidden');
        }

        function saveExpense(event) {
            event.preventDefault();
            const title = document.getElementById('exp-title').value.trim();
            const category = document.getElementById('exp-category').value;
            const amount = Number(document.getElementById('exp-amount').value || 0);
            if (!title || amount <= 0) return;

            const now = new Date();
            expenses.unshift({
                id: 'EXP-' + now.getTime(),
                timestamp: now.getTime(),
                dateStr: now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
                title,
                category,
                amount
            });
            saveState();
            closeModal('expense-modal');
            event.target.reset();
            renderFinanceReport();
            showToast('Catatan pengeluaran/kerugian disimpan!');
        }

        function openVoidModal(trxId) {
            const trx = transactions.find(t => t.id === trxId);
            if (!trx) return;
            document.getElementById('void-trx-label').textContent = `${trx.id} • ${formatRupiah(trx.total)}`;
            document.getElementById('btn-confirm-void').onclick = () => executeVoidTransaction(trxId);
            document.getElementById('void-modal').classList.remove('hidden');
        }

        function executeVoidTransaction(trxId) {
            const idx = transactions.findIndex(t => t.id === trxId);
            if (idx === -1) return;
            const trx = transactions.splice(idx, 1)[0];

            trx.items.forEach(item => {
                const prod = products.find(p => p.id === item.id);
                if (prod) {
                    prod.stock = Number(prod.stock) + Number(item.qty);
                }
            });

            saveState();
            closeModal('void-modal');
            renderFinanceReport();
            renderCatalog();
            updateKPIs();
            showToast(`Transaksi ${trx.id} dibatalkan & stok dipulihkan!`, 'warning');
        }

        // --- STORE SETTINGS, STORE PHOTO & CATEGORIES ---
        function openSettingsModal() {
            document.getElementById('set-store-name').value = storeSettings.storeName || '';
            document.getElementById('set-store-phone').value = storeSettings.phone || '';
            document.getElementById('set-store-tagline').value = storeSettings.tagline || '';
            document.getElementById('set-store-address').value = storeSettings.address || '';
            document.getElementById('set-bank-info').value = storeSettings.bankInfo || '';
            document.getElementById('set-receipt-footer').value = storeSettings.receiptFooter || '';
            document.getElementById('set-admin-pin').value = storeSettings.adminPin || '1234';
            document.getElementById('set-fs-active').checked = Boolean(storeSettings.flashSaleActive);
            document.getElementById('set-fs-title').value = storeSettings.flashSaleTitle || '';
            document.getElementById('set-store-photo-data').value = storeSettings.storePhoto || '';
            document.getElementById('set-store-photo-preview').src = storeSettings.storePhoto || 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=200&q=80';

            const proToolsBox = document.getElementById('settings-pro-tools-box');
            if (isProActive()) {
                proToolsBox.classList.remove('hidden');
                document.getElementById('set-client-gmail').value = storeSettings.clientGmail || '';
                const connBox = document.getElementById('client-sheet-connected-box');
                const openLink = document.getElementById('btn-open-client-sheet');
                if (storeSettings.clientSheetUrl) {
                    connBox.classList.remove('hidden');
                    openLink.href = storeSettings.clientSheetUrl;
                } else {
                    connBox.classList.add('hidden');
                }
                document.getElementById('set-pro-password').value = storeSettings.proPassword || '';
                document.getElementById('set-pro-recovery').value = storeSettings.proRecoveryWord || '';
            } else {
                proToolsBox.classList.add('hidden');
            }

            renderSettingsCategoryList();
            renderSettingsUnitList();
            document.getElementById('settings-modal').classList.remove('hidden');
        }

        function handleStorePhotoUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            compressImageFile(file, 300, (compressedDataUrl) => {
                document.getElementById('set-store-photo-data').value = compressedDataUrl;
                document.getElementById('set-store-photo-preview').src = compressedDataUrl;
                showToast('Foto profil toko berhasil dipilih!');
            });
        }

        function clearStorePhoto() {
            document.getElementById('set-store-photo-data').value = '';
            document.getElementById('set-store-photo-file').value = '';
            document.getElementById('set-store-photo-preview').src = 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=200&q=80';
        }

        function renderSettingsCategoryList() {
            const container = document.getElementById('settings-category-list');
            container.innerHTML = storeSettings.categories.map(cat => `
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
                    <span>${cat}</span>
                    ${storeSettings.categories.length > 1 ? `<button type="button" onclick="removeCategory('${cat.replace(/'/g, "\\'")}')" class="text-slate-400 hover:text-rose-600"><i class="ph-bold ph-x"></i></button>` : ''}
                </span>
            `).join('');
        }

        function addNewCategory() {
            const input = document.getElementById('new-category-name');
            const name = input.value.trim();
            if (!name) return;
            if (storeSettings.categories.some(c => c.toLowerCase() === name.toLowerCase())) {
                showToast('Kategori tersebut sudah ada!', 'warning');
                return;
            }
            storeSettings.categories.push(name);
            input.value = '';
            renderSettingsCategoryList();
            showToast(`Kategori "${name}" ditambahkan!`);
        }

        function removeCategory(catName) {
            if (storeSettings.categories.length <= 1) return;
            storeSettings.categories = storeSettings.categories.filter(c => c !== catName);
            if (activeCategory === catName) activeCategory = 'Semua';
            renderSettingsCategoryList();
        }

        function renderSettingsUnitList() {
            const container = document.getElementById('settings-unit-list');
            if (!container) return;
            container.innerHTML = storeSettings.units.map(u => `
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
                    <span>${u}</span>
                    ${storeSettings.units.length > 1 ? `<button type="button" onclick="removeUnit('${u.replace(/'/g, "\\'")}')" class="text-slate-400 hover:text-rose-600"><i class="ph-bold ph-x"></i></button>` : ''}
                </span>
            `).join('');
        }

        function addNewUnit() {
            const input = document.getElementById('new-unit-name');
            const name = input.value.trim();
            if (!name) return;
            if (storeSettings.units.some(u => u.toLowerCase() === name.toLowerCase())) {
                showToast('Satuan tersebut sudah ada!', 'warning');
                return;
            }
            storeSettings.units.push(name);
            input.value = '';
            renderSettingsUnitList();
            showToast(`Satuan "${name}" ditambahkan!`);
        }

        function removeUnit(unitName) {
            if (storeSettings.units.length <= 1) return;
            storeSettings.units = storeSettings.units.filter(u => u !== unitName);
            renderSettingsUnitList();
        }

        async function connectClientGmailSheet() {
            if (!isProActive()) {
                showToast('Fitur ini khusus Lisensi Pro aktif!', 'warning');
                return;
            }
            if (!LICENSE_SERVER_URL) {
                showToast('URL Server Lisensi belum terpasang di index.html!', 'warning');
                return;
            }
            const gmail = (document.getElementById('set-client-gmail').value || '').trim();
            if (!gmail || !gmail.includes('@')) {
                showToast('Masukkan alamat Email Gmail yang valid!', 'warning');
                return;
            }

            const btn = document.getElementById('btn-connect-gmail-sheet');
            const orig = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = 'Membuat Sheets...';

            try {
                const resp = await fetch(LICENSE_SERVER_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        action: 'setupClientSheet',
                        deviceId: DEVICE_ID,
                        clientEmail: gmail,
                        storeName: storeSettings.storeName,
                        existingSheetId: storeSettings.clientSheetId || ''
                    })
                });
                const resData = await resp.json();
                if (resData.success && resData.sheetUrl) {
                    storeSettings.clientGmail = gmail;
                    storeSettings.clientSheetId = resData.sheetId;
                    storeSettings.clientSheetUrl = resData.sheetUrl;
                    saveState();

                    const connBox = document.getElementById('client-sheet-connected-box');
                    const openLink = document.getElementById('btn-open-client-sheet');
                    connBox.classList.remove('hidden');
                    openLink.href = resData.sheetUrl;
                    showToast(resData.message || 'Google Sheets berhasil dihubungkan!');
                } else {
                    showToast(resData.message || 'Gagal menghubungkan Gmail.', 'error');
                }
            } catch (err) {
                showToast('Gagal terhubung ke server. Periksa koneksi internet.', 'error');
            } finally {
                btn.disabled = false;
                btn.innerHTML = orig;
            }
        }

        function saveStoreSettings(event) {
            event.preventDefault();
            const fsActive = document.getElementById('set-fs-active').checked;
            const hrs = Math.max(1, Number(document.getElementById('set-fs-hours').value || 3));
            storeSettings.storeName = document.getElementById('set-store-name').value.trim();
            storeSettings.phone = document.getElementById('set-store-phone').value.trim();
            storeSettings.tagline = document.getElementById('set-store-tagline').value.trim();
            storeSettings.address = document.getElementById('set-store-address').value.trim();
            storeSettings.bankInfo = document.getElementById('set-bank-info').value.trim();
            storeSettings.receiptFooter = document.getElementById('set-receipt-footer').value.trim();
            storeSettings.adminPin = document.getElementById('set-admin-pin').value.trim() || '1234';
            storeSettings.storePhoto = document.getElementById('set-store-photo-data').value;
            storeSettings.flashSaleActive = fsActive;
            storeSettings.flashSaleTitle = document.getElementById('set-fs-title').value.trim();
            if (fsActive) {
                storeSettings.flashSaleEndTime = Date.now() + hrs * 3600 * 1000;
            }

            if (isProActive()) {
                storeSettings.clientGmail = document.getElementById('set-client-gmail').value.trim();
                storeSettings.proPassword = document.getElementById('set-pro-password').value.trim();
                storeSettings.proRecoveryWord = document.getElementById('set-pro-recovery').value.trim().toUpperCase();
            }

            saveState();
            applyStoreSettingsToUI();
            renderCatalog();
            renderCategoryFilters();
            closeModal('settings-modal');
            showToast('Pengaturan toko & foto berhasil disimpan!');
            if (localStorage.getItem('agro_catalog_published') === 'true') {
                publishOnlineCatalog(true);
            }
        }

        // --- BACKUP & RESTORE JSON ---
        function exportBackupData() {
            const payload = {
                exportedAt: new Date().toISOString(),
                storeSettings,
                products,
                transactions,
                expenses
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `backup-agromaster-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
            showToast('File backup berhasil diunduh!');
        }

        function importBackupData(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const parsed = JSON.parse(e.target.result);
                    if (parsed.storeSettings) storeSettings = { ...DEFAULT_SETTINGS, ...parsed.storeSettings };
                    if (Array.isArray(parsed.products)) products = parsed.products;
                    if (Array.isArray(parsed.transactions)) transactions = parsed.transactions;
                    if (Array.isArray(parsed.expenses)) expenses = parsed.expenses;
                    saveState();
                    applyStoreSettingsToUI();
                    renderCategoryFilters();
                    renderCatalog();
                    updateKPIs();
                    closeModal('settings-modal');
                    showToast('Data berhasil dipulihkan dari file backup!');
                } catch (err) {
                    showToast('Format file backup tidak valid!', 'error');
                }
            };
            reader.readAsText(file);
        }

        // --- CUSTOMER MODE LOCK (PIN PROTECTED) ---
        function applyCustomerModeLockState() {
            const icon = document.getElementById('icon-customer-mode');
            const label = document.getElementById('label-customer-mode');
            if (isCustomerMode) {
                switchTab('pos');
                document.getElementById('main-nav-tabs').classList.add('hidden');
                document.getElementById('mobile-nav-tabs').classList.add('hidden');
                document.getElementById('btn-open-settings').classList.add('hidden');
                document.getElementById('btn-open-license').classList.add('hidden');
                document.getElementById('btn-share-catalog').classList.add('hidden');
                document.getElementById('btn-checkout').classList.add('hidden');
                document.getElementById('cart-discount-box').classList.add('hidden');
                document.getElementById('summary-discount-row').classList.add('hidden');
                document.getElementById('cart-controls-grid').classList.replace('grid-cols-2', 'grid-cols-1');
                document.getElementById('btn-wa-order').classList.replace('col-span-2', 'col-span-5');
                document.getElementById('btn-wa-order-label').textContent = 'Lanjut Pesan via WhatsApp';
                document.getElementById('cart-drawer-title').textContent = 'Keranjang Belanja';
                document.getElementById('customer-name').placeholder = 'Nama Anda *';
                document.getElementById('customer-wa-icon').className = 'ph ph-map-pin absolute left-2.5 top-1/2 -translate-y-1/2 text-agro-600 text-sm';
                document.getElementById('customer-wa').placeholder = 'Alamat / Catatan Kirim';
                icon.className = 'ph-bold ph-lock-key text-base sm:text-lg text-rose-600';
                label.textContent = 'Terkunci';
                renderCategoryFilters();
            } else {
                document.getElementById('main-nav-tabs').classList.remove('hidden');
                document.getElementById('mobile-nav-tabs').classList.remove('hidden');
                document.getElementById('btn-open-settings').classList.remove('hidden');
                document.getElementById('btn-open-license').classList.remove('hidden');
                document.getElementById('btn-share-catalog').classList.remove('hidden');
                document.getElementById('btn-checkout').classList.remove('hidden');
                document.getElementById('cart-discount-box').classList.remove('hidden');
                document.getElementById('summary-discount-row').classList.remove('hidden');
                document.getElementById('cart-controls-grid').classList.replace('grid-cols-1', 'grid-cols-2');
                document.getElementById('btn-wa-order').classList.replace('col-span-5', 'col-span-2');
                document.getElementById('btn-wa-order-label').textContent = 'Order WA';
                document.getElementById('cart-drawer-title').textContent = 'Keranjang Kasir';
                document.getElementById('customer-name').placeholder = 'Nama Pelanggan';
                document.getElementById('customer-wa-icon').className = 'ph ph-whatsapp-logo absolute left-2.5 top-1/2 -translate-y-1/2 text-emerald-600 text-sm';
                document.getElementById('customer-wa').placeholder = 'No. WA (0812...)';
                icon.className = 'ph-bold ph-lock-key-open text-base sm:text-lg';
                label.textContent = 'Mode Pembeli';
                renderCategoryFilters();
            }
        }

        function toggleCustomerMode() {
            if (!isCustomerMode) {
                isCustomerMode = true;
                localStorage.setItem('agro_customer_locked', 'true');
                applyCustomerModeLockState();
                applyStoreSettingsToUI();
                showToast('Mode Pembeli aktif! Menu kasir & admin dikunci.');
            } else {
                document.getElementById('pin-verify-input').value = '';
                document.getElementById('pin-modal').classList.remove('hidden');
            }
        }

        function verifyAdminPin() {
            const entered = document.getElementById('pin-verify-input').value.trim();
            const validPin = storeSettings.adminPin || '1234';
            if (entered === validPin) {
                isCustomerMode = false;
                localStorage.setItem('agro_customer_locked', 'false');
                closeModal('pin-modal');
                applyCustomerModeLockState();
                applyStoreSettingsToUI();
                showToast('Kunci dibuka! Selamat datang kembali Admin.');
            } else {
                showToast('PIN salah! Coba lagi.', 'error');
            }
        }

        // --- SHAREABLE CUSTOMER CATALOG LINK ---
        function getPublicCatalogUrl() {
            const url = new URL(window.location.href);
            url.search = '';
            url.searchParams.set('view', 'katalog');
            url.searchParams.set('toko', DEVICE_ID);
            if (storeSettings.storeName) url.searchParams.set('sn', storeSettings.storeName);
            if (storeSettings.address) url.searchParams.set('sa', storeSettings.address);
            if (storeSettings.phone) url.searchParams.set('sp', storeSettings.phone);
            return url.toString();
        }

        async function publishOnlineCatalog(silent = false) {
            const trial = getTrialStatus();
            if (!isProActive() && trial.isCatalogExpired) {
                if (!silent) {
                    showToast('Masa coba gratis 1 bulan berakhir! Aktivasi Lisensi Pro untuk mengaktifkan katalog online.', 'warning');
                    openLicenseModal();
                }
                return;
            }
            if (!isProActive() && products.length > FREE_MAX_PRODUCTS) {
                if (!silent) {
                    showToast(`Paket Gratis maksimal ${FREE_MAX_PRODUCTS} produk di katalog online!`, 'warning');
                }
                return;
            }
            if (!LICENSE_SERVER_URL) {
                if (!silent) showToast('URL Server belum dipasang di index.html!', 'warning');
                return;
            }
            const btn = document.getElementById('btn-publish-catalog');
            const badge = document.getElementById('publish-status-badge');
            const origHtml = btn ? btn.innerHTML : '';
            if (btn && !silent) {
                btn.disabled = true;
                btn.innerHTML = '<span>Mengunggah Katalog & Foto...</span>';
            }

            try {
                const resp = await fetch(LICENSE_SERVER_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        action: 'publishCatalog',
                        deviceId: DEVICE_ID,
                        licenseKey: licenseState.licenseKey || '',
                        trialStartTs: TRIAL_START_TS,
                        storeSettings: storeSettings,
                        products: isProActive() ? products : products.slice(0, FREE_MAX_PRODUCTS)
                    })
                });
                const resData = await resp.json();
                if (resData.success) {
                    localStorage.setItem('agro_catalog_published', 'true');
                    if (badge) {
                        badge.textContent = 'Sudah Online ✓';
                        badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800';
                    }
                    document.getElementById('share-catalog-url').value = getPublicCatalogUrl();
                    if (!silent) showToast(resData.message || 'Katalog & foto berhasil online!');
                } else {
                    if (!silent) showToast(resData.message || 'Gagal mempublikasikan katalog.', 'error');
                }
            } catch (err) {
                if (!silent) showToast('Gagal terhubung ke server. Cek koneksi internet.', 'error');
            } finally {
                if (btn && !silent) {
                    btn.disabled = false;
                    btn.innerHTML = origHtml;
                }
            }
        }

        async function loadRemotePublicCatalog(tokoId) {
            if (!tokoId || !LICENSE_SERVER_URL) return;
            try {
                const fetchUrl = `${LICENSE_SERVER_URL}?action=getCatalog&toko=${encodeURIComponent(tokoId)}`;
                const resp = await fetch(fetchUrl);
                const data = await resp.json();
                if (data && data.success) {
                    if (data.storeSettings) {
                        storeSettings = { ...storeSettings, ...data.storeSettings };
                    }
                    if (Array.isArray(data.products) && data.products.length > 0) {
                        products = data.products;
                    }
                    applyStoreSettingsToUI();
                    renderCategoryFilters();
                    renderCatalog();
                    activatePublicCatalogView();
                } else {
                    showToast(data.message || 'Katalog toko belum dipublikasikan.', 'warning');
                }
            } catch (err) {
                showToast('Gagal memuat katalog online toko.', 'error');
            }
        }

        function openShareCatalogModal() {
            document.getElementById('share-store-name-display').textContent = storeSettings.storeName || '-';
            document.getElementById('share-store-address-display').textContent = storeSettings.address || 'Belum diatur';
            document.getElementById('share-store-bank-display').textContent = storeSettings.bankInfo || 'Belum diatur';
            document.getElementById('share-store-wa-display').textContent = storeSettings.phone || 'Belum diatur';
            document.getElementById('share-catalog-url').value = getPublicCatalogUrl();

            const badge = document.getElementById('publish-status-badge');
            if (localStorage.getItem('agro_catalog_published') === 'true') {
                badge.textContent = 'Sudah Online ✓';
                badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800';
            }

            const warnBox = document.getElementById('share-default-phone-warning');
            if (!storeSettings.phone || storeSettings.phone === '081234567890') {
                warnBox.classList.remove('hidden');
            } else {
                warnBox.classList.add('hidden');
            }

            document.getElementById('share-catalog-modal').classList.remove('hidden');
        }

        function copyShareCatalogUrl() {
            const link = document.getElementById('share-catalog-url').value;
            copyTextSafe(link, 'Tautan katalog pelanggan berhasil disalin!');
        }

        function previewPublicCatalog() {
            window.open(getPublicCatalogUrl(), '_blank', 'noopener,noreferrer');
        }

        function sendCatalogLinkViaWA() {
            const link = getPublicCatalogUrl();
            const msg = `Halo! Silakan lihat *Katalog Bibit & Perlengkapan Pertanian ${storeSettings.storeName}*\n📍 Alamat: ${storeSettings.address}\n\nKlik tautan berikut untuk memilih bibit ke keranjang dan pesan langsung ke WhatsApp kami:\n${link} 🌱`;
            openExternalWhatsApp(`https://wa.me/?text=${encodeURIComponent(msg)}`);
        }

        function activatePublicCatalogView() {
            document.getElementById('public-store-profile-banner').classList.remove('hidden');
            document.getElementById('main-nav-tabs').classList.add('hidden');
            document.getElementById('mobile-nav-tabs').classList.add('hidden');
            document.getElementById('license-header-badge').classList.add('hidden');
            document.getElementById('btn-share-catalog').classList.add('hidden');
            document.getElementById('btn-customer-mode').classList.add('hidden');
            document.getElementById('btn-open-license').classList.add('hidden');
            document.getElementById('btn-open-settings').classList.add('hidden');
            document.getElementById('btn-checkout').classList.add('hidden');
            document.getElementById('cart-discount-box').classList.add('hidden');
            document.getElementById('summary-discount-row').classList.add('hidden');
            document.getElementById('cart-controls-grid').classList.replace('grid-cols-2', 'grid-cols-1');

            document.getElementById('cart-drawer-title').textContent = 'Keranjang Belanja';
            document.getElementById('customer-name').placeholder = 'Nama Anda *';
            document.getElementById('customer-wa-icon').className = 'ph ph-map-pin absolute left-2.5 top-1/2 -translate-y-1/2 text-agro-600 text-sm';
            document.getElementById('customer-wa').placeholder = 'Alamat / Catatan Kirim';
            document.getElementById('btn-wa-order').classList.replace('col-span-2', 'col-span-5');
            document.getElementById('btn-wa-order-label').textContent = 'Lanjut Pesan via WhatsApp';
        }

        // --- PWA REGISTRATION & INSTALL PROMPT ---
        let deferredPrompt = null;

        function isAppInstalledStandalone() {
            return window.matchMedia('(display-mode: standalone)').matches ||
                   window.navigator.standalone === true ||
                   document.referrer.includes('android-app://');
        }

        function syncPWAInstallVisibility() {
            const installBtn = document.getElementById('btn-install-pwa');
            const installPopup = document.getElementById('pwa-install-popup');
            if (isAppInstalledStandalone() || isPublicCatalogLink) {
                if (installBtn) installBtn.classList.add('hidden');
                if (installPopup) installPopup.classList.add('hidden');
                return true;
            }
            if (installBtn) installBtn.classList.remove('hidden');
            return false;
        }

        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            syncPWAInstallVisibility();
        });

        window.addEventListener('appinstalled', () => {
            deferredPrompt = null;
            const installBtn = document.getElementById('btn-install-pwa');
            const installPopup = document.getElementById('pwa-install-popup');
            if (installBtn) installBtn.classList.add('hidden');
            if (installPopup) installPopup.classList.add('hidden');
            showToast('Aplikasi ARGO POS berhasil diinstal ke layar utama HP!');
        });

        function dismissInstallPopup() {
            const installPopup = document.getElementById('pwa-install-popup');
            if (installPopup) installPopup.classList.add('hidden');
        }

        function triggerInstallFromPopup() {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choice) => {
                    if (choice && choice.outcome === 'accepted') {
                        dismissInstallPopup();
                    }
                    deferredPrompt = null;
                });
                return;
            }
            const manualGuide = document.getElementById('pwa-manual-guide');
            if (manualGuide) manualGuide.classList.remove('hidden');
        }

        function installPWAApp() {
            if (isAppInstalledStandalone()) {
                syncPWAInstallVisibility();
                return;
            }
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choice) => {
                    if (choice && choice.outcome === 'accepted') {
                        dismissInstallPopup();
                    }
                    deferredPrompt = null;
                });
                return;
            }
            const installPopup = document.getElementById('pwa-install-popup');
            const manualGuide = document.getElementById('pwa-manual-guide');
            if (manualGuide) manualGuide.classList.remove('hidden');
            if (installPopup) installPopup.classList.remove('hidden');
        }

        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('./sw.js').catch(() => {});
            });
        }

        // --- INITIALIZE APP ---
        window.addEventListener('DOMContentLoaded', () => {
            enforceTenMonthRollingTransactions();
            checkMonthlyAutoArchive();
            applyLicenseRestrictionsToUI();
            applyStoreSettingsToUI();
            renderCategoryFilters();
            renderCatalog();
            renderCart();
            updateKPIs();
            const alreadyInstalled = syncPWAInstallVisibility();

            if (isPublicCatalogLink) {
                activatePublicCatalogView();
                const tokoId = urlParams.get('toko');
                if (tokoId) {
                    loadRemotePublicCatalog(tokoId);
                }
            } else {
                checkProPasswordLockOnBoot();
                const trial = getTrialStatus();
                if (!isProActive() && trial.isExpiringSoon) {
                    showToast(`⚠️ Masa coba gratis sisa ${trial.daysLeft} hari! Aktivasi Pro agar katalog tetap aktif & Unlimited.`, 'warning');
                }
                if (isCustomerMode) {
                    applyCustomerModeLockState();
                }
                if (!alreadyInstalled) {
                    setTimeout(() => {
                        if (!isAppInstalledStandalone()) {
                            const installPopup = document.getElementById('pwa-install-popup');
                            if (installPopup) installPopup.classList.remove('hidden');
                        }
                    }, 900);
                }
            }
        });
    </script>
</body>
</html>
