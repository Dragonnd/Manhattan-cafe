(function () {
  "use strict";
  
  const APPS_SCRIPT_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzjNK9ihbOu2amrHEhL6kx0LiIvypprTx84i6JU7vV2jcwat-kvdm8rHod_WYaAFrFg/exec";
  const AUTO_REFRESH_MS = 30000;
  const $ = (id) => document.getElementById(id);
  const rupiah = (value) => new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
  const dateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  let adminPin = "";
  let orders = [];
  let refreshInProgress = false;
  let quickDateFilter = "all";

  const loginScreen = $("loginScreen");
  const dashboard = $("dashboard");
  const loginForm = $("loginForm");
  const loginError = $("loginError");
  const loginSubmit = $("loginSubmit");
  const connectionStatus = $("connectionStatus");
  const connectionText = $("connectionText");
  const refreshButton = $("refreshButton");
  const ordersBody = $("ordersBody");
  const emptyState = $("emptyState");
  const tableError = $("tableError");
  const dateFilter = $("dateFilter");
  const paymentFilter = $("paymentFilter");
  const orderSearch = $("orderSearch");
  const deleteOrderDialog = $("deleteOrderDialog");
  const confirmDeleteButton = $("confirmDeleteButton");
  let pendingDeleteOrder = null;

  function setConnectionState(state, message) {
    connectionStatus.classList.remove("is-error", "is-loading");
    if (state !== "connected") connectionStatus.classList.add(state === "error" ? "is-error" : "is-loading");
    connectionText.textContent = message;
  }

  function requestAdminAction(parameters) {
    return new Promise((resolve, reject) => {
      const callbackName = `manhattanAdminCallback_${Date.now()}_${Math.random().toString(36).slice(2)}`;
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
        if (!result || result.success !== true) {
          reject(new Error(result && result.error ? result.error : "Apps Script menolak permintaan."));
          return;
        }
        resolve(result);
      };

      Object.entries(parameters).forEach(([key, value]) => {
        url.searchParams.set(key, String(value));
      });
      url.searchParams.set("callback", callbackName);
      script.src = url.toString();
      script.async = true;
      script.onerror = () => {
        cleanup();
        reject(new Error("Tidak dapat menghubungi Apps Script. Periksa URL dan deployment Web App."));
      };
      script.onload = () => {
        if (!callbackCalled) {
          cleanup();
          reject(new Error("Apps Script tidak memberikan respons daftar pesanan."));
        }
      };

      timeoutId = setTimeout(() => {
        cleanup();
        reject(new Error("Waktu tunggu Apps Script habis. Periksa koneksi internet."));
      }, 20000);
      document.head.appendChild(script);
    });
  }

  function requestOrders(pin) {
    return requestAdminAction({ action: "orders", adminPin: pin }).then((result) => {
      if (!Array.isArray(result.orders)) {
        throw new Error("Respons daftar pesanan tidak valid.");
      }
      return result.orders;
    });
  }

  function setDashboardVisible(visible) {
    loginScreen.hidden = visible;
    dashboard.hidden = !visible;
  }

  async function connect(pin, isLogin) {
    if (refreshInProgress) return;
    refreshInProgress = true;
    setConnectionState("loading", "Memuat pesanan");
    if (isLogin) {
      loginSubmit.disabled = true;
      loginSubmit.textContent = "Menghubungkan...";
      loginError.hidden = true;
    } else {
      refreshButton.disabled = true;
      refreshButton.textContent = "Memuat...";
      tableError.hidden = true;
    }

    try {
      const result = await requestOrders(pin);
      adminPin = pin;
      orders = result;
      setDashboardVisible(true);
      setConnectionState("connected", "Terhubung");
      $("lastUpdated").textContent = new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }).format(new Date());
      renderDashboard();
    } catch (error) {
      setConnectionState("error", "Koneksi bermasalah");
      if (isLogin) {
        loginError.textContent = error instanceof Error ? error.message : "PIN atau koneksi tidak valid.";
        loginError.hidden = false;
      } else {
        tableError.textContent = error instanceof Error ? error.message : "Gagal memuat pesanan.";
        tableError.hidden = false;
      }
    } finally {
      refreshInProgress = false;
      loginSubmit.disabled = false;
      loginSubmit.textContent = "Masuk ke panel →";
      refreshButton.disabled = false;
      refreshButton.textContent = "↻ Segarkan";
    }
  }

  function orderDate(order) {
    if (!order.createdAt) return null;
    const parsed = new Date(order.createdAt);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  function renderStats() {
    const today = dateKey(new Date());
    const todayOrders = orders.filter((order) => {
      const createdAt = orderDate(order);
      return createdAt && dateKey(createdAt) === today;
    });
    const revenue = todayOrders.reduce((total, order) => total + Number(order.total || 0), 0);
    const cashOrders = todayOrders.filter((order) => String(order.paymentMethod).toLowerCase() === "cash").length;
    const qrisOrders = todayOrders.filter((order) => String(order.paymentMethod).toLowerCase() === "qris").length;

    $("statTotal").textContent = String(orders.length);
    $("statToday").textContent = String(todayOrders.length);
    $("todayLabel").textContent = new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long"
    }).format(new Date());
    $("statRevenue").textContent = rupiah(revenue);
    $("statCash").textContent = String(cashOrders);
    $("statQris").textContent = `QRIS: ${qrisOrders} pesanan`;
  }

  function getFilteredOrders() {
    const today = dateKey(new Date());
    const selectedDate = dateFilter.value;
    const payment = paymentFilter.value;
    const query = orderSearch.value.trim().toLocaleLowerCase("id-ID");

    return orders.filter((order) => {
      const createdAt = orderDate(order);
      const matchesDate = selectedDate
        ? createdAt && dateKey(createdAt) === selectedDate
        : quickDateFilter !== "today" || (createdAt && dateKey(createdAt) === today);
      const matchesPayment = payment === "all" || String(order.paymentMethod) === payment;
      const haystack = [
        order.orderNumber,
        order.name,
        order.items,
        order.note,
        order.tableNumber,
        order.paymentMethod
      ].join(" ").toLocaleLowerCase("id-ID");
      return matchesDate && matchesPayment && haystack.includes(query);
    });
  }

  function appendCell(row, className, value) {
    const cell = document.createElement("td");
    if (className) cell.className = className;
    cell.textContent = value === null || value === undefined || value === "" ? "—" : String(value);
    row.appendChild(cell);
    return cell;
  }

  function renderOrders() {
    const filteredOrders = getFilteredOrders();
    ordersBody.replaceChildren();
    $("recordCount").textContent = `${filteredOrders.length} pesanan`;
    $("visibleCount").textContent = `Menampilkan ${filteredOrders.length} dari ${orders.length} pesanan`;

    filteredOrders.forEach((order) => {
      const row = document.createElement("tr");
      appendCell(row, "order-number", `#${order.orderNumber}`);

      const createdAt = orderDate(order);
      appendCell(row, "order-time", createdAt
        ? new Intl.DateTimeFormat("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(createdAt)
        : "Waktu tidak tersedia");

      const customerCell = document.createElement("td");
      const customerName = document.createElement("strong");
      customerName.className = "customer-name";
      customerName.textContent = order.name || "Tanpa nama";
      const tableNumber = document.createElement("span");
      tableNumber.className = "table-number";
      tableNumber.textContent = `Meja ${order.tableNumber || "—"}`;
      customerCell.append(customerName, tableNumber);
      row.appendChild(customerCell);

      appendCell(row, "items-cell", order.items);
      appendCell(row, "note-cell", order.note);

      const paymentCell = document.createElement("td");
      const paymentBadge = document.createElement("span");
      paymentBadge.className = `payment-badge${String(order.paymentMethod).toLowerCase() === "cash" ? " is-cash" : ""}`;
      paymentBadge.textContent = order.paymentMethod || "—";
      paymentCell.appendChild(paymentBadge);
      row.appendChild(paymentCell);

      appendCell(row, "amount-cell", rupiah(Number(order.total || 0)));
      const deleteCell = document.createElement("td");
      deleteCell.className = "delete-cell";
      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-button";
      deleteButton.type = "button";
      deleteButton.textContent = "Hapus";
      deleteButton.setAttribute("aria-label", `Hapus pesanan nomor ${order.orderNumber}`);
      deleteButton.addEventListener("click", () => openDeleteDialog(order));
      deleteCell.appendChild(deleteButton);
      row.appendChild(deleteCell);
      ordersBody.appendChild(row);
    });

    emptyState.hidden = filteredOrders.length > 0;
    if (filteredOrders.length === 0) {
      const hasOrders = orders.length > 0;
      $("emptyTitle").textContent = hasOrders ? "Pesanan tidak ditemukan" : "Belum ada pesanan";
      $("emptyMessage").textContent = hasOrders
        ? "Coba ubah kata kunci atau filter yang digunakan."
        : "Pesanan baru akan muncul setelah terkirim dari halaman pelanggan.";
    }
  }

  function renderDashboard() {
    renderStats();
    renderOrders();
  }

  function openDeleteDialog(order) {
    pendingDeleteOrder = order;
    $("deleteDialogError").hidden = true;
    $("deleteDialogMessage").textContent =
      `Pesanan #${order.orderNumber} atas nama ${order.name || "Tanpa nama"} akan dihapus permanen dari spreadsheet.`;
    tableError.hidden = true;
    deleteOrderDialog.showModal();
  }

  async function deletePendingOrder() {
    if (!pendingDeleteOrder || confirmDeleteButton.disabled) return;

    const orderToDelete = pendingDeleteOrder;
    refreshInProgress = true;
    confirmDeleteButton.disabled = true;
    confirmDeleteButton.textContent = "Menghapus...";
    tableError.hidden = true;

    try {
      const result = await requestAdminAction({
        action: "deleteOrder",
        adminPin,
        rowIndex: orderToDelete.rowIndex,
        orderNumber: orderToDelete.orderNumber
      });
      if (result.deleted !== true) {
        throw new Error("Apps Script tidak mengonfirmasi penghapusan pesanan.");
      }
      orders = orders
        .filter((order) => order.rowIndex !== orderToDelete.rowIndex)
        .map((order) => order.rowIndex > orderToDelete.rowIndex
          ? { ...order, rowIndex: order.rowIndex - 1 }
          : order);
      pendingDeleteOrder = null;
      $("deleteDialogError").hidden = true;
      deleteOrderDialog.close();
      setConnectionState("connected", "Terhubung");
      renderDashboard();
      $("lastUpdated").textContent = new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }).format(new Date());
    } catch (error) {
      $("deleteDialogError").textContent = error instanceof Error ? error.message : "Gagal menghapus pesanan.";
      $("deleteDialogError").hidden = false;
      setConnectionState("error", "Penghapusan gagal");
    } finally {
      refreshInProgress = false;
      confirmDeleteButton.disabled = false;
      confirmDeleteButton.textContent = "Hapus pesanan";
    }
  }

  function updateQuickDateFilter(button) {
    quickDateFilter = button.dataset.dateFilter;
    dateFilter.value = "";
    document.querySelectorAll("[data-date-filter]").forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderOrders();
  }

  function setupClock() {
    const clock = $("liveClock");
    const update = () => {
      clock.textContent = new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }).format(new Date());
    };
    update();
    window.setInterval(update, 1000);
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const pin = $("adminPin").value.trim();
    if (!pin) return;
    connect(pin, true);
  });

  document.querySelectorAll("[data-date-filter]").forEach((button) => {
    button.addEventListener("click", () => updateQuickDateFilter(button));
  });
  dateFilter.addEventListener("change", () => {
    quickDateFilter = "all";
    document.querySelectorAll("[data-date-filter]").forEach((button) => {
      const active = button.dataset.dateFilter === "all";
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderOrders();
  });
  paymentFilter.addEventListener("change", renderOrders);
  orderSearch.addEventListener("input", renderOrders);
  refreshButton.addEventListener("click", () => connect(adminPin, false));
  confirmDeleteButton.addEventListener("click", deletePendingOrder);
  $("cancelDeleteButton").addEventListener("click", () => {
    pendingDeleteOrder = null;
    $("deleteDialogError").hidden = true;
    deleteOrderDialog.close();
  });
  deleteOrderDialog.addEventListener("click", (event) => {
    if (event.target === deleteOrderDialog && !confirmDeleteButton.disabled) {
      pendingDeleteOrder = null;
      $("deleteDialogError").hidden = true;
      deleteOrderDialog.close();
    }
  });
  $("lockButton").addEventListener("click", () => {
    adminPin = "";
    $("adminPin").value = "";
    setConnectionState("connected", "Terhubung");
    setDashboardVisible(false);
    loginError.hidden = true;
    $("adminPin").focus();
  });

  window.setInterval(() => {
    if (adminPin && document.visibilityState === "visible") connect(adminPin, false);
  }, AUTO_REFRESH_MS);

  setupClock();
}());
