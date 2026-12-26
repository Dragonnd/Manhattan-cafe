 (function () {
    "use strict";

    /* ============ DATA ============ */

    const APPS_SCRIPT_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzjNK9ihbOu2amrHEhL6kx0LiIvypprTx84i6JU7vV2jcwat-kvdm8rHod_WYaAFrFg/exec";

    const products = [
        {
            name: "Kopi Susu Gula Aren",
            category: "Coffee",
            price: 28000,
            image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=90",
            emoji: "☕",
            description: "Espresso, susu lembut, dan gula aren berpadu dalam sajian kopi khas yang nyaman dinikmati kapan saja.",
            tasting: "Manis karamel dari gula aren, creamy dari susu, dengan aroma espresso yang tetap terasa."
        },
        {
            name: "Americano",
            category: "Coffee",
            price: 22000,
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=90",
            emoji: "☕",
            description: "Espresso yang diseduh dengan air panas, menghadirkan kopi hitam sederhana dan aromatik.",
            tasting: "Rasa kopi yang tegas dan bersih, dengan sentuhan pahit yang seimbang."
        },
        {
            name: "Cappuccino",
            category: "Coffee",
            price: 28000,
            image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=90",
            emoji: "☕",
            description: "Perpaduan espresso, susu steamed, dan foam lembut untuk teman jeda yang hangat.",
            tasting: "Espresso yang kaya berpadu dengan susu creamy dan foam ringan."
        },
        {
            name: "Cafe Latte",
            category: "Coffee",
            price: 28000,
            image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=900&q=90",
            emoji: "☕",
            description: "Espresso berpadu dengan susu steamed dalam sajian latte yang lembut dan menenangkan.",
            tasting: "Creamy dan halus, dengan karakter espresso yang lembut di akhir."
        },
        {
            name: "Matcha Latte",
            category: "Non-Coffee",
            price: 30000,
            image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=90",
            emoji: "🍵",
            description: "Matcha berpadu dengan susu lembut, disajikan sebagai pilihan non-kopi yang nyaman.",
            tasting: "Rasa matcha yang earthy dan sedikit vegetal, diseimbangkan oleh susu yang creamy."
        },
        {
            name: "Cokelat Hangat",
            category: "Non-Coffee",
            price: 27000,
            image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?fm=jpg&q=60&w=900&auto=format&fit=crop",
            emoji: "🍫",
            description: "Minuman cokelat hangat dengan tekstur lembut, cocok untuk menemani waktu santai.",
            tasting: "Cokelat terasa kaya dan lembut, dengan manis yang pas di setiap tegukan."
        },
        {
            name: "Es Lemon Tea",
            category: "Tea",
            price: 22000,
            image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=90",
            emoji: "🍋",
            description: "Teh dingin dengan lemon segar dan sentuhan madu untuk jeda yang terasa ringan.",
            tasting: "Aroma teh yang lembut bertemu asam citrus dan manis madu yang seimbang."
        },
        {
            name: "Strawberry Smoothie",
            category: "Non-Coffee",
            price: 30000,
            image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=90",
            emoji: "🍓",
            description: "Stroberi diblender hingga lembut menjadi smoothie dingin yang menyegarkan.",
            tasting: "Rasa stroberi manis-asam dengan tekstur kental dan creamy."
        },
         {
            name: "Tea Tarik",
            category: "Tea",
            price: 26000,
            image: "https://images.unsplash.com/photo-1788016284568-2cfdc5994fd5?q=80&w=900&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            emoji: "🍵",
            description: "Teh susu yang dituang hingga berbusa, menghadirkan minuman klasik yang lembut.",
            tasting: "Perpaduan teh yang beraroma, susu creamy, dan manis yang nyaman."
        },
        {
            name: "Croissant Butter",
            category: "Camilan",
            price: 26000,
            image: "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=900&q=90",
            emoji: "🥐",
            description: "Croissant berlapis yang dipanggang hingga renyah dengan aroma butter yang menggugah selera.",
            tasting: "Bagian luar flaky dan renyah, dengan bagian dalam lembut serta rasa butter yang gurih."
        },
         {
            name: "Mix Platter",
            category: "Camilan",
            price: 30000,
            image: "assets/kentang goreng.jpg",
            emoji: "🍟",
            description: "Kentang goreng, nugget, dan sosis disajikan bersama sebagai camilan untuk dinikmati ramai-ramai.",
            tasting: "Gurih dan renyah dengan variasi tekstur yang pas untuk teman berbagi."
        },
        {
            name: "Rainbow Soda",
            category: "Non-Coffee",
            price: 35000,
            image: "https://images.unsplash.com/photo-1643528987617-792cdbb81995?q=80&w=900&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            emoji: "🥤",
            description: "Soda dingin dengan paduan warna ceria dan sentuhan rasa buah, disajikan segar untuk menemani suasana santai.",
            tasting: "Berkarbonasi ringan dengan rasa manis buah yang segar dan akhir yang menyegarkan."
        },
         {
            name: "Tiramisu",
            category: "Camilan",
            price: 36000,
            image: "https://images.unsplash.com/photo-1766232333746-b0a2697d6d0d?q=80&w=900&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            emoji: "🍰",
            description: "Dessert khas Italia berlapis biskuit beraroma kopi dan krim mascarpone yang lembut.",
            tasting: "Lembut dan creamy, dengan perpaduan kopi, kakao, dan manis yang seimbang."
        },
        {
            name: "Roti Bakar Cokelat",
            category: "Camilan",
            price: 24000,
            image: "assets/roti.jpg",
            emoji: "🍞",
            description: "Roti panggang hangat dengan isian cokelat, disajikan sebagai camilan manis.",
            tasting: "Roti renyah di luar dan lembut di dalam, berpadu dengan cokelat manis yang lumer."
        },
        {
            name: "Lychee Tea",
            category: "Tea",
            price: 36000,
            image: "https://images.unsplash.com/photo-1785950179230-2f3bc95cc2af?q=80&w=900&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            emoji: "🧋",
            description: "Teh dingin dengan rasa lychee yang ringan, cocok dinikmati saat ingin sesuatu yang segar.",
            tasting: "Aroma teh yang lembut berpadu dengan manis floral khas lychee."
        },
        {
            name: "Peach Tea",
            category: "Tea",
            price: 38000,
            image: "https://images.unsplash.com/photo-1791938393641-c8d03766a709?q=80&w=900&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            emoji: "🍑",
            description: "Teh dingin dengan rasa persik yang lembut untuk menemani waktu santai.",
            tasting: "Teh beraroma ringan dengan manis buah persik dan sentuhan segar."
        },
    ];

    /* ============ STATE ============ */

    const state = {
        category: "Semua",
        keyword: "",
        cart: [] // { index, variant, qty }
    };

    /* ============ HELPERS ============ */

    const $ = (id) => document.getElementById(id);
    const rupiah = (n) => new Intl.NumberFormat("id-ID").format(n);
    const prefersReducedMotion = () =>
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function initHeroParticles() {
        const canvas = document.querySelector(".hero-particles");
        const hero = $("home");
        if (!canvas || !hero) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const motionPreference = window.matchMedia
            ? window.matchMedia("(prefers-reduced-motion: reduce)")
            : { matches: false };
        const particles = [];
        let width = 0;
        let height = 0;
        let scale = 1;
        let frameId = null;
        let lastFrame = 0;
        let inView = true;

        function draw(time, frameScale) {
            context.clearRect(0, 0, width, height);
            particles.forEach((particle) => {
                if (frameScale > 0) {
                    particle.y -= particle.rise * frameScale;
                    particle.x += Math.sin(time * .00022 + particle.phase) * particle.drift * frameScale;
                    if (particle.y < -2) {
                        particle.y = height + 2;
                        particle.x = Math.random() * width;
                    }
                    if (particle.x < -2) particle.x = width + 2;
                    if (particle.x > width + 2) particle.x = -2;
                }

                context.globalAlpha = particle.opacity * (
                    .82 + Math.sin(time * .00035 + particle.phase) * .18
                );
                context.fillStyle = particle.gold ? "#c9b47c" : "#9b8461";
                context.beginPath();
                context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                context.fill();
            });
            context.globalAlpha = 1;
        }

        function resize() {
            const bounds = hero.getBoundingClientRect();
            width = bounds.width;
            height = bounds.height;
            scale = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = Math.round(width * scale);
            canvas.height = Math.round(height * scale);
            context.setTransform(scale, 0, 0, scale, 0, 0);

            particles.length = 0;
            const count = Math.min(30, Math.max(12, Math.round(width / 34)));
            for (let index = 0; index < count; index += 1) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: .45 + Math.random() * .8,
                    opacity: .035 + Math.random() * .085,
                    rise: .008 + Math.random() * .02,
                    drift: .003 + Math.random() * .008,
                    phase: Math.random() * Math.PI * 2,
                    gold: Math.random() < .35
                });
            }
            draw(0, 0);
        }

        function stop() {
            if (frameId !== null) {
                cancelAnimationFrame(frameId);
                frameId = null;
            }
        }

        function animate(time) {
            if (motionPreference.matches || !inView || document.hidden) {
                frameId = null;
                return;
            }
            if (time - lastFrame >= 1000 / 30) {
                const elapsed = lastFrame ? time - lastFrame : 1000 / 60;
                draw(time, Math.min(elapsed / (1000 / 60), 2));
                lastFrame = time;
            }
            frameId = requestAnimationFrame(animate);
        }

        function start() {
            if (frameId !== null || !inView || document.hidden) return;
            if (motionPreference.matches) {
                draw(0, 0);
                return;
            }
            lastFrame = 0;
            frameId = requestAnimationFrame(animate);
        }

        resize();
        window.addEventListener("resize", resize, { passive: true });
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) stop();
            else start();
        });
        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver((entries) => {
                inView = entries[0].isIntersecting;
                if (inView) start();
                else stop();
            });
            observer.observe(hero);
        }

        const onMotionPreferenceChange = () => {
            stop();
            if (motionPreference.matches) draw(0, 0);
            else start();
        };
        if (motionPreference.addEventListener) {
            motionPreference.addEventListener("change", onMotionPreferenceChange);
        } else if (motionPreference.addListener) {
            motionPreference.addListener(onMotionPreferenceChange);
        }
        start();
    }

    function debounce(fn, delay) {
        let timer = null;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    }

    function findCartEntry(index, variant) {
        return state.cart.find((entry) => entry.index === index && entry.variant === variant);
    }

    function getFilteredProducts() {
        const keyword = state.keyword.trim().toLowerCase();
        return products
            .map((product, index) => ({ ...product, index }))
            .filter((product) =>
                (state.category === "Semua" || product.category === state.category) &&
                [product.name, product.category, product.description, product.tasting]
                    .join(" ")
                    .toLowerCase()
                    .includes(keyword)
            );
    }

    /* ============ RENDER: PRODUCT GRID ============ */

    function renderProducts() {
        const grid = $("productGrid");
        const filtered = getFilteredProducts();

        if (!filtered.length) {
            grid.innerHTML = `
        <div class="empty-state">
            <span class="glyph">🔍</span>
            <strong>Menu belum ditemukan.</strong>
            <p>Coba kata kunci lain atau pilih kategori berbeda.</p>
        </div>`;
            return;
        }

        grid.innerHTML = filtered.map((product) => {
            const variantSelect = product.variants
                ? `<select id="v-${product.index}" class="select" aria-label="Pilih varian ${product.name}">
            ${product.variants.map((variant) => `<option>${variant}</option>`).join("")}
           </select>`
                : "";

            return `
        <article class="card">
            <div class="pic">
                <img src="${product.image}" alt="${product.name}"
                     loading="lazy"
                     onload="this.classList.add('loaded')"
                     onerror="this.parentElement.classList.add('image-fallback');this.parentElement.dataset.fallback='${product.emoji}';this.remove()">
                <span class="badge">${product.category}</span>
            </div>
            <div class="content">
                <h3>${product.name}</h3>
                <p class="desc">${product.description}</p>
                <div class="menu-detail">
                    <span class="menu-detail-label">Karakter</span>
                    <span>${product.tasting}</span>
                </div>
                <div class="price">Rp${rupiah(product.price)}</div>
                ${variantSelect}
                <button class="add" data-add="${product.index}">＋ Tambah</button>
            </div>
        </article>`;
        }).join("");

        // Staggered scroll-reveal for freshly rendered cards.
        document.querySelectorAll("#productGrid .card").forEach((card, i) => {
            card.style.setProperty("--delay", `${Math.min(i * 40, 320)}ms`);
            revealObserver.observe(card);
        });
    }

    /* ============ RENDER: CART ============ */

    function renderCart() {
        const box = $("cartItems");

        if (!state.cart.length) {
            box.innerHTML = `
        <div class="empty">
            🛒<br><br>
            Keranjang masih kosong.
        </div>`;
            $("cartCount").textContent = "0";
            $("cartTotal").textContent = "0";
            return;
        }

        let count = 0;
        let total = 0;

        box.innerHTML = state.cart.map((entry) => {
            const product = products[entry.index];
            const subtotal = product.price * entry.qty;
            count += entry.qty;
            total += subtotal;

            const variantTag = entry.variant
                ? `<span class="variant">${entry.variant}</span>`
                : "";

            return `
        <div class="item">
            <div class="itemtop">
                <strong>${product.name}</strong>
                <strong>Rp${rupiah(subtotal)}</strong>
            </div>
            <p class="item-description">${product.description}<br><span>Karakter: ${product.tasting}</span></p>
            ${variantTag}
            <div class="itembottom">
                <small>${entry.qty} porsi × Rp${rupiah(product.price)}</small>
                <div class="qty">
                    <button data-qty="-1" data-index="${entry.index}" data-variant="${entry.variant ?? ""}" aria-label="Kurangi ${product.name}">−</button>
                    <span>${entry.qty}</span>
                    <button data-qty="1" data-index="${entry.index}" data-variant="${entry.variant ?? ""}" aria-label="Tambah ${product.name}">＋</button>
                </div>
            </div>
        </div>`;
        }).join("");

        const countEl = $("cartCount");
        const totalEl = $("cartTotal");

        countEl.textContent = count;
        totalEl.textContent = rupiah(total);

        if (!prefersReducedMotion()) {
            countEl.classList.remove("bump");
            void countEl.offsetWidth;
            countEl.classList.add("bump");

            totalEl.classList.remove("pulse");
            void totalEl.offsetWidth;
            totalEl.classList.add("pulse");
        }
    }

    /* ============ CART ACTIONS ============ */

    function addToCart(index, sourceButton) {
        const product = products[index];
        if (!product) return;

        const variantSelect = product.variants ? $(`v-${index}`) : null;
        const variant = variantSelect ? variantSelect.value : null;

        const existing = findCartEntry(index, variant);
        if (existing) {
            existing.qty += 1;
        } else {
            state.cart.push({ index, variant, qty: 1 });
        }

        renderCart();
        saveDraft();
        openCart();
        showToast(product.name + (variant ? " • " + variant : "") + " ditambahkan");

        if (sourceButton) flyToCart(sourceButton);
    }

    function changeQty(index, variant, delta) {
        const entry = findCartEntry(index, variant);
        if (!entry) return;

        entry.qty += delta;
        if (entry.qty < 1) {
            state.cart = state.cart.filter((item) => !(item.index === index && item.variant === variant));
        }

        renderCart();
        saveDraft();
    }

    /* ============ CART DRAWER ============ */

    function openCart() {
        $("cart").classList.add("show");
        $("navReviewBtn").setAttribute("aria-expanded", "true");
        const overlay = $("overlay");
        overlay.classList.add("show");
        requestAnimationFrame(() => overlay.classList.add("in"));
        document.body.classList.add("lock");
    }

    function closeCart() {
        $("cart").classList.remove("show");
        $("navReviewBtn").setAttribute("aria-expanded", "false");
        const overlay = $("overlay");
        overlay.classList.remove("in");
        setTimeout(() => overlay.classList.remove("show"), 250);
        document.body.classList.remove("lock");
    }

    /* ============ CATEGORY / SEARCH ============ */

    function setCategory(category, button) {
        state.category = category;
        document.querySelectorAll(".cats button").forEach((btn) => {
            const isActive = btn === button;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });
        renderProducts();
    }

    /* ============ QUICK ACTIONS (feature strip) ============ */

    function scrollToProducts() {
        const target = $("menu");
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
            target.classList.add("section-focus");
            setTimeout(() => target.classList.remove("section-focus"), 1200);
        }, 450);
    }

    /* ============ DRAFT SYSTEM (LOCALSTORAGE) ============ */

    const DRAFT_KEY = "kedai_senja_cart_draft_v1";

    function updateDraftIndicator(hasDraft) {
        const ind = $("draftIndicator");
        if (!ind) return;
        ind.style.display = hasDraft ? "inline-flex" : "none";
    }

    function saveDraft() {
        try {
            const customerName = $("customerName") ? $("customerName").value.trim() : "";
            const tableNumber = $("tableNumber") ? $("tableNumber").value.trim() : "";
            const orderNote = $("orderNote") ? $("orderNote").value.trim() : "";
            const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');
            const paymentMethod = paymentRadio ? paymentRadio.value : null;

            if (!state.cart.length && !customerName && !tableNumber && !orderNote && !paymentMethod) {
                localStorage.removeItem(DRAFT_KEY);
                updateDraftIndicator(false);
                return;
            }

            const draft = {
                cart: state.cart,
                customerName: $("customerName") ? $("customerName").value : "",
                tableNumber: $("tableNumber") ? $("tableNumber").value : "",
                orderNote: $("orderNote") ? $("orderNote").value : "",
                paymentMethod: paymentMethod,
                savedAt: Date.now()
            };
            localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
            updateDraftIndicator(state.cart.length > 0);
        } catch (e) {
            console.warn("Gagal menyimpan draf pesanan:", e);
        }
    }

    function loadDraft() {
        try {
            const raw = localStorage.getItem(DRAFT_KEY);
            if (!raw) return false;
            const draft = JSON.parse(raw);
            if (!draft) return false;

            let hasItems = false;
            if (Array.isArray(draft.cart) && draft.cart.length > 0) {
                state.cart = draft.cart
                    .filter((item) =>
                        item &&
                        Number.isInteger(item.index) &&
                        products[item.index] &&
                        Number.isSafeInteger(item.qty) &&
                        item.qty > 0 &&
                        (item.variant === null || item.variant === undefined ||
                            (Array.isArray(products[item.index].variants) &&
                                products[item.index].variants.includes(item.variant)))
                    )
                    .map((item) => ({
                        index: item.index,
                        variant: item.variant || null,
                        qty: item.qty
                    }));
                if (state.cart.length > 0) hasItems = true;
            }

            if (draft.customerName && $("customerName")) {
                $("customerName").value = draft.customerName;
            }

            if (typeof draft.tableNumber === "string" && $("tableNumber")) {
                $("tableNumber").value = draft.tableNumber;
            }

            if (typeof draft.orderNote === "string" && $("orderNote")) {
                $("orderNote").value = draft.orderNote;
            }

            if (draft.paymentMethod) {
                const radio = document.querySelector(`input[name="paymentMethod"][value="${draft.paymentMethod}"]`);
                if (radio) {
                    radio.checked = true;
                    const paymentNote = $("paymentNote");
                    if (paymentNote) {
                        paymentNote.textContent = draft.paymentMethod === "QRIS"
                            ? "Silakan scan QRIS yang tersedia di kasir. Pembayaran tidak diproses di website."
                            : "Pembayaran cash dilakukan langsung di kasir setelah pesanan dikonfirmasi.";
                    }
                }
            }

            if (hasItems) {
                renderCart();
                updateDraftIndicator(true);
                return true;
            }
        } catch (e) {
            console.warn("Gagal memuat draf pesanan:", e);
        }
        return false;
    }

    function clearDraft() {
        try {
            localStorage.removeItem(DRAFT_KEY);
            state.cart = [];
            if ($("customerName")) $("customerName").value = "";
            if ($("tableNumber")) $("tableNumber").value = "";
            if ($("orderNote")) $("orderNote").value = "";
            document.querySelectorAll('input[name="paymentMethod"]').forEach((r) => {
                r.checked = false;
            });
            if ($("paymentNote")) {
                $("paymentNote").textContent = "Pilih metode pembayaran untuk melihat petunjuk.";
            }
            renderCart();
            updateDraftIndicator(false);
            showToast("Keranjang dan draf pesanan telah dibersihkan.");
        } catch (e) {
            console.warn("Gagal menghapus draf:", e);
        }
    }

    /* ============ MODAL SYSTEM ============ */

    let alertModalCallback = null;

    function showAlertModal(options = {}) {
        const {
            title = "Pemberitahuan",
            message = "",
            icon = "⚠️",
            buttonText = "Mengerti",
            onConfirm = null
        } = options;

        $("alertModalTitle").textContent = title;
        $("alertModalMessage").textContent = message;
        $("alertModalIcon").textContent = icon;
        $("alertModalOkBtn").textContent = buttonText;
        alertModalCallback = onConfirm;

        const modal = $("appAlertModal");
        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("lock");
    }

    function closeAlertModal() {
        const modal = $("appAlertModal");
        if (modal.classList.contains("closing")) return;
        modal.classList.add("closing");

        setTimeout(() => {
            modal.classList.remove("show", "closing");
            modal.setAttribute("aria-hidden", "true");

            if (!$("cart").classList.contains("show") && !$("orderConfirmModal").classList.contains("show")) {
                document.body.classList.remove("lock");
            }

            if (typeof alertModalCallback === "function") {
                const cb = alertModalCallback;
                alertModalCallback = null;
                cb();
            }
        }, 220);
    }

    let pendingOrderPayload = null;
    let isSubmittingOrder = false;

    function openOrderConfirmModal() {
        if (!state.cart.length) {
            showAlertModal({
                title: "Keranjang Masih Kosong",
                message: "Silakan pilih pesanan kopi atau sajian favorit Anda terlebih dahulu.",
                icon: "☕",
                buttonText: "Lihat Menu",
                onConfirm: () => {
                    closeCart();
                    scrollToProducts();
                }
            });
            return;
        }

        const nameEl = $("customerName");
        const name = nameEl.value.trim();
        const tableNumberEl = $("tableNumber");
        const tableNumberText = tableNumberEl.value.trim();
        const tableNumber = Number(tableNumberText);
        const orderNote = $("orderNote").value.trim();
        const nameOk = validateField(nameEl, name.length > 0);
        const tableNumberOk = validateField(
            tableNumberEl,
            /^\d+$/.test(tableNumberText) && Number.isSafeInteger(tableNumber) && tableNumber > 0
        );
        const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');

        if (!nameOk || !tableNumberOk || !paymentRadio) {
            showAlertModal({
                title: "Data Belum Lengkap",
                message: "Mohon isi nama, nomor meja yang Anda tempati, dan pilih cara pembayaran (Cash atau QRIS) sebelum konfirmasi pesanan.",
                icon: "📝",
                buttonText: "Lengkapi Data",
                onConfirm: () => {
                    if (!nameOk) nameEl.focus();
                    else if (!tableNumberOk) tableNumberEl.focus();
                    else document.querySelector('input[name="paymentMethod"]').focus();
                }
            });
            return;
        }

        // Tampilkan data pemesan di modal konfirmasi
        $("confirmCustomerName").textContent = name;
        $("confirmTableNumber").textContent = String(tableNumber);
        $("confirmPaymentMethod").textContent = paymentRadio.value === "QRIS" ? "QRIS (Kasir)" : "Cash / Tunai (Kasir)";
        $("confirmOrderNote").textContent = orderNote;
        $("confirmOrderNoteRow").hidden = !orderNote;

        let total = 0;
        const itemsListEl = $("confirmItemsList");
        itemsListEl.innerHTML = state.cart.map((entry, index) => {
            const product = products[entry.index];
            const subtotal = product.price * entry.qty;
            total += subtotal;

            return `
                <div class="confirm-item-row" style="animation-delay: ${0.08 + index * 0.04}s">
                    <div class="confirm-item-info">
                        <span class="confirm-item-emoji">${product.emoji || "☕"}</span>
                        <div>
                            <strong class="confirm-item-name">${product.name}</strong>
                            ${entry.variant ? `<span class="confirm-item-variant">${entry.variant}</span>` : ""}
                            <small class="confirm-item-desc">${product.tasting || product.description}</small>
                        </div>
                    </div>
                    <div class="confirm-item-meta">
                        <span class="confirm-item-qty">${entry.qty}x</span>
                        <strong class="confirm-item-price">Rp${rupiah(subtotal)}</strong>
                    </div>
                </div>
            `;
        }).join("");

        $("confirmTotalAmount").textContent = "Rp" + rupiah(total);

        pendingOrderPayload = {
            name: name,
            tableNumber: tableNumber,
            orderNote: orderNote,
            paymentMethod: paymentRadio.value,
            total: total
        };

        const modal = $("orderConfirmModal");
        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("lock");
    }

    function closeOrderConfirmModal() {
        const modal = $("orderConfirmModal");
        if (modal.classList.contains("closing")) return;
        modal.classList.add("closing");

        setTimeout(() => {
            modal.classList.remove("show", "closing");
            modal.setAttribute("aria-hidden", "true");

            if (!$("cart").classList.contains("show")) {
                document.body.classList.remove("lock");
            }
        }, 220);
    }

    async function sendOrderToSpreadsheet() {
        if (!pendingOrderPayload || !state.cart.length || isSubmittingOrder) return;

        if (!APPS_SCRIPT_WEB_APP_URL) {
            showAlertModal({
                title: "Spreadsheet Belum Terhubung",
                message: "URL Apps Script belum diatur. Ikuti petunjuk di apps-script/README.md untuk menghubungkan spreadsheet.",
                icon: "📄",
                buttonText: "Mengerti"
            });
            return;
        }

        const submitButton = $("confirmModalSendBtn");
        const { name, tableNumber, orderNote, paymentMethod, total } = pendingOrderPayload;
        const payload = {
            name,
            tableNumber,
            paymentMethod,
            note: orderNote,
            total,
            items: state.cart.map((entry) => {
                const product = products[entry.index];
                return {
                    name: product.name,
                    variant: entry.variant || "",
                    quantity: entry.qty
                };
            })
        };

        isSubmittingOrder = true;
        submitButton.disabled = true;
        submitButton.textContent = "Menyimpan...";

        try {
            const result = await submitOrderJsonp_(payload);
            if (!result.success) {
                throw new Error(result.error || "Spreadsheet menolak pesanan.");
            }

            closeOrderConfirmModal();
            closeCart();
            clearDraft();
            showToast(`Pesanan #${result.orderNumber} tersimpan di spreadsheet.`);
        } catch (error) {
            console.error("Gagal menyimpan pesanan ke spreadsheet:", error);
            const errorMessage = error instanceof Error ? error.message : "Terjadi kesalahan yang tidak diketahui.";
            const isStaleFormattingError = /filter\.setRange is not a function/i.test(errorMessage);
            showAlertModal({
                title: "Pesanan Belum Dapat Disimpan",
                message: isStaleFormattingError
                    ? "Apps Script yang sedang aktif masih memakai kode deployment lama. Pesanan mungkin sudah tercatat di spreadsheet. Periksa tab Pesanan terlebih dahulu agar tidak terkirim dua kali, lalu perbarui Code.gs dan deploy sebagai New version."
                    : `Pesanan gagal disimpan: ${errorMessage} Periksa koneksi dan deployment Apps Script. Jika pesanan mungkin sudah tercatat, periksa spreadsheet sebelum mencoba lagi.`,
                icon: "⚠️",
                buttonText: "Mengerti"
            });
        } finally {
            isSubmittingOrder = false;
            submitButton.disabled = false;
            submitButton.textContent = "Simpan Pesanan";
        }
    }

    function submitOrderJsonp_(payload) {
        return new Promise((resolve, reject) => {
            const callbackName = "manhattanOrderCallback_" + Date.now() + "_" +
                Math.random().toString(36).slice(2);
            const script = document.createElement("script");
            const url = new URL(APPS_SCRIPT_WEB_APP_URL);
            let callbackCalled = false;
            let timeoutId;

            const cleanup = () => {
                clearTimeout(timeoutId);
                script.remove();
                delete window[callbackName];
            };

            window[callbackName] = (result) => {
                callbackCalled = true;
                cleanup();
                resolve(result);
            };

            url.searchParams.set("callback", callbackName);
            url.searchParams.set("payload", JSON.stringify(payload));
            script.src = url.toString();
            script.async = true;
            script.onerror = () => {
                cleanup();
                reject(new Error("Tidak dapat menghubungi Apps Script."));
            };
            script.onload = () => {
                if (!callbackCalled) {
                    cleanup();
                    reject(new Error("Apps Script tidak memberikan respons pesanan."));
                }
            };

            timeoutId = setTimeout(() => {
                cleanup();
                reject(new Error("Waktu tunggu Apps Script habis."));
            }, 20000);
            document.head.appendChild(script);
        });
    }

    /* ============ CHECKOUT ============ */

    function validateField(el, isValid) {
        el.classList.toggle("invalid", !isValid);
        el.setAttribute("aria-invalid", String(!isValid));
        return isValid;
    }

    function checkoutToSpreadsheet() {
        openOrderConfirmModal();
    }

    /* ============ TOAST ============ */

    let toastTimer = null;
    function showToast(message) {
        const toastEl = $("toast");
        toastEl.textContent = "✓ " + message;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
    }

    /* ============ MICRO-ANIMATION: FLY TO CART ============ */

    function flyToCart(sourceEl) {
        if (prefersReducedMotion()) return;

        const cartBtn = $("navReviewBtn");
        if (!sourceEl || !cartBtn) return;

        const start = sourceEl.getBoundingClientRect();
        const end = cartBtn.getBoundingClientRect();

        const dot = document.createElement("div");
        dot.className = "fly-dot";
        dot.style.left = start.left + start.width / 2 + "px";
        dot.style.top = start.top + start.height / 2 + "px";
        document.body.appendChild(dot);

        const dx = (end.left + end.width / 2) - (start.left + start.width / 2);
        const dy = (end.top + end.height / 2) - (start.top + start.height / 2);

        const animation = dot.animate(
            [
                { transform: "translate(0,0) scale(1)", opacity: 1 },
                { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 60}px) scale(.85)`, opacity: 1, offset: 0.6 },
                { transform: `translate(${dx}px, ${dy}px) scale(.25)`, opacity: 0 }
            ],
            { duration: 650, easing: "cubic-bezier(.22,.85,.32,1)" }
        );
        animation.onfinish = () => dot.remove();
    }

    /* ============ SCROLL REVEAL ============ */

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    function observeStaticReveals() {
        document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
    }

    /* ============ NAV SHADOW ON SCROLL ============ */

    function initNavScrollEffect() {
        const nav = $("siteNav");
        const progress = document.querySelector(".scroll-progress");
        const progressBar = $("scrollProgressBar");

        function updateScrollProgress() {
            const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            const percentage = scrollableHeight > 0
                ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
                : 0;

            progressBar.style.transform = `scaleX(${percentage / 100})`;
            progress.setAttribute("aria-valuenow", String(Math.round(percentage)));
        }

        updateScrollProgress();
        window.addEventListener("scroll", () => {
            nav.classList.toggle("is-scrolled", window.scrollY > 8);
            $("topBtn").classList.toggle("show", window.scrollY > 500);
            updateScrollProgress();
        }, { passive: true });
        window.addEventListener("resize", updateScrollProgress, { passive: true });
        window.addEventListener("scrollend", updateScrollProgress, { passive: true });
    }

    /* ============ EVENT WIRING ============ */

    function init() {
        initHeroParticles();
        renderProducts();
        renderCart();
        observeStaticReveals();
        initNavScrollEffect();

        $("navReviewBtn").addEventListener("click", () => {
            setMobileNavOpen(false);
            openCart();
            $("cart").scrollTo({ top: 0, behavior: "smooth" });
        });
        const menuToggle = $("menuToggle");
        const siteNav = $("siteNav");
        function setMobileNavOpen(isOpen) {
            siteNav.classList.toggle("menu-open", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
        }
        menuToggle.addEventListener("click", () => {
            setMobileNavOpen(menuToggle.getAttribute("aria-expanded") !== "true");
        });
        siteNav.querySelectorAll(".logo, .nav-links a").forEach((link) => {
            link.addEventListener("click", () => setMobileNavOpen(false));
        });
        document.addEventListener("click", (event) => {
            if (!siteNav.contains(event.target)) setMobileNavOpen(false);
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") setMobileNavOpen(false);
        });
        window.addEventListener("resize", () => {
            if (window.innerWidth > 760) setMobileNavOpen(false);
        }, { passive: true });
        $("heroOpenCartBtn").addEventListener("click", openCart);
        $("cartCloseBtn").addEventListener("click", closeCart);
        $("overlay").addEventListener("click", closeCart);
        $("checkoutBtn").addEventListener("click", checkoutToSpreadsheet);
        $("topBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

        $("lihatProdukBtn").addEventListener("click", (e) => {
            e.preventDefault();
            scrollToProducts();
        });

        $("search").addEventListener("input", debounce((e) => {
            state.keyword = e.target.value;
            renderProducts();
        }, 150));

        $("categoryList").addEventListener("click", (e) => {
            const button = e.target.closest("button[data-category]");
            if (!button) return;
            setCategory(button.dataset.category, button);
        });

        $("productGrid").addEventListener("click", (e) => {
            const button = e.target.closest("[data-add]");
            if (!button) return;
            addToCart(Number(button.dataset.add), button);
        });

        $("cartItems").addEventListener("click", (e) => {
            const button = e.target.closest("[data-qty]");
            if (!button) return;
            const index = Number(button.dataset.index);
            const variant = button.dataset.variant || null;
            changeQty(index, variant, Number(button.dataset.qty));
        });

        ["customerName", "tableNumber"].forEach((id) => {
            $(id).addEventListener("input", (e) => {
                e.target.classList.remove("invalid");
                e.target.setAttribute("aria-invalid", "false");
                saveDraft();
            });
        });

        $("orderNote").addEventListener("input", saveDraft);

        document.querySelectorAll('input[name="paymentMethod"]').forEach((input) => {
            input.addEventListener("change", () => {
                $("paymentNote").textContent = input.value === "QRIS"
                    ? "Silakan scan QRIS yang tersedia di kasir. Pembayaran tidak diproses di website."
                    : "Pembayaran cash dilakukan langsung di kasir setelah pesanan dikonfirmasi.";
                saveDraft();
            });
        });

        // Event listeners untuk Modal Alert & Konfirmasi
        $("alertModalOkBtn").addEventListener("click", closeAlertModal);
        $("appAlertModal").addEventListener("click", (e) => {
            if (e.target === $("appAlertModal")) closeAlertModal();
        });

        $("confirmModalCloseBtn").addEventListener("click", closeOrderConfirmModal);
        $("confirmModalCancelBtn").addEventListener("click", closeOrderConfirmModal);
        $("confirmModalSendBtn").addEventListener("click", sendOrderToSpreadsheet);
        $("orderConfirmModal").addEventListener("click", (e) => {
            if (e.target === $("orderConfirmModal")) closeOrderConfirmModal();
        });

        // Tombol kosongkan keranjang / draf
        $("clearCartBtn").addEventListener("click", () => {
            if (!state.cart.length && (!$("customerName") || !$("customerName").value)) {
                showToast("Keranjang sudah kosong.");
                return;
            }
            clearDraft();
        });

        // Global Escape key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if ($("orderConfirmModal").classList.contains("show")) {
                    closeOrderConfirmModal();
                } else if ($("appAlertModal").classList.contains("show")) {
                    closeAlertModal();
                } else if ($("cart").classList.contains("show")) {
                    closeCart();
                }
            }
        });

        // Muat draf tersimpan dari localStorage jika ada
        const restored = loadDraft();
        if (restored) {
            showToast("Draf pesanan Anda sebelumnya berhasil dimuat kembali ☕");
        }
    }

    document.addEventListener("DOMContentLoaded", init);
})();
