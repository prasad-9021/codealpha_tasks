/**
 * StockVault — Smart Portfolio Tracker
 * Interactive Frontend logic, Chart.js charts, AJAX API calls, Modals, Toast notifications
 */

// Global Chart Instances
let allocationChartInstance = null;
let barChartInstance = null;
let sectorChartInstance = null;

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initFormListeners();
  initChartsIfPresent();
});

/* ==========================================
   1. THEME TOGGLE LOGIC
   ========================================== */
function initTheme() {
  const savedTheme = localStorage.getItem('stockvault_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('stockvault_theme', newTheme);
      updateThemeIcon(newTheme);
      // Re-render charts to adjust colors if present
      initChartsIfPresent();
    });
  }
}

function updateThemeIcon(theme) {
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

/* ==========================================
   2. MOBILE MENU LOGIC
   ========================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
}

/* ==========================================
   3. TOAST NOTIFICATIONS
   ========================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let iconClass = 'fa-info-circle';
  if (type === 'success') iconClass = 'fa-check-circle';
  if (type === 'danger') iconClass = 'fa-exclamation-triangle';
  if (type === 'warning') iconClass = 'fa-exclamation-circle';

  toast.innerHTML = `
    <i class="fas ${iconClass}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ==========================================
   4. LIVE CALCULATION PREVIEW & FORMS
   ========================================== */
function initFormListeners() {
  const stockSelect = document.getElementById('add-stock-select');
  const qtyInput = document.getElementById('add-qty-input');

  if (stockSelect && qtyInput) {
    stockSelect.addEventListener('change', updateAddPreview);
    qtyInput.addEventListener('input', updateAddPreview);
  }
}

function updateAddPreview() {
  const stockSelect = document.getElementById('add-stock-select');
  const qtyInput = document.getElementById('add-qty-input');
  
  const priceDisplay = document.getElementById('preview-price');
  const qtyDisplay = document.getElementById('preview-qty');
  const totalDisplay = document.getElementById('preview-total');

  if (!stockSelect || !qtyInput) return;

  const selectedOption = stockSelect.options[stockSelect.selectedIndex];
  const price = selectedOption ? parseFloat(selectedOption.getAttribute('data-price') || 0) : 0;
  const qty = parseFloat(qtyInput.value || 0);

  if (priceDisplay) priceDisplay.textContent = `₹${price.toLocaleString('en-IN')}`;
  if (qtyDisplay) qtyDisplay.textContent = qty > 0 ? qty : '0';

  const total = price * qty;
  if (totalDisplay) {
    totalDisplay.textContent = total > 0 ? `₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '₹0.00';
  }
}

/* ==========================================
   5. MODAL MANAGEMENT
   ========================================== */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

// Open Edit Modal with pre-filled details
function openEditModal(symbol, company, currentQty) {
  const symbolInput = document.getElementById('edit-symbol-input');
  const displaySymbol = document.getElementById('edit-symbol-display');
  const qtyInput = document.getElementById('edit-qty-input');

  if (symbolInput) symbolInput.value = symbol;
  if (displaySymbol) displaySymbol.textContent = `${symbol} (${company})`;
  if (qtyInput) qtyInput.value = currentQty;

  openModal('edit-holding-modal');
}

// Open Delete Confirmation Modal
function confirmDelete(symbol, company) {
  const symbolInput = document.getElementById('delete-symbol-input');
  const textDisplay = document.getElementById('delete-stock-name');

  if (symbolInput) symbolInput.value = symbol;
  if (textDisplay) textDisplay.textContent = `${symbol} (${company})`;

  openModal('delete-modal');
}

/* ==========================================
   6. AJAX PORTFOLIO ACTIONS
   ========================================== */

// Submit Add Holding
async function submitAddHolding(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);

  const payload = {
    symbol: formData.get('symbol'),
    quantity: formData.get('quantity')
  };

  try {
    const res = await fetch('/api/portfolio/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (data.success) {
      showToast(data.message, 'success');
      closeModal('add-holding-modal');
      form.reset();
      updateAddPreview();
      setTimeout(() => window.location.reload(), 600);
    } else {
      showToast(data.message, 'danger');
    }
  } catch (err) {
    showToast('Failed to add holding. Please try again.', 'danger');
  }
}

// Submit Edit Holding
async function submitEditHolding(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);

  const payload = {
    symbol: formData.get('symbol'),
    quantity: formData.get('quantity'),
    is_edit: true
  };

  try {
    const res = await fetch('/api/portfolio/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (data.success) {
      showToast(data.message, 'success');
      closeModal('edit-holding-modal');
      setTimeout(() => window.location.reload(), 600);
    } else {
      showToast(data.message, 'danger');
    }
  } catch (err) {
    showToast('Failed to update holding.', 'danger');
  }
}

// Submit Delete Holding
async function submitDeleteHolding() {
  const symbolInput = document.getElementById('delete-symbol-input');
  if (!symbolInput) return;

  const symbol = symbolInput.value;

  try {
    const res = await fetch('/api/portfolio/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symbol })
    });
    const data = await res.json();

    if (data.success) {
      showToast(data.message, 'info');
      closeModal('delete-modal');
      setTimeout(() => window.location.reload(), 600);
    } else {
      showToast(data.message, 'danger');
    }
  } catch (err) {
    showToast('Failed to remove holding.', 'danger');
  }
}

// Load Demo Portfolio
async function loadDemoPortfolio() {
  try {
    const res = await fetch('/api/portfolio/demo', { method: 'POST' });
    const data = await res.json();

    if (data.success) {
      showToast(data.message, 'success');
      setTimeout(() => window.location.reload(), 600);
    } else {
      showToast(data.message, 'danger');
    }
  } catch (err) {
    showToast('Failed to load demo portfolio.', 'danger');
  }
}

// Clear Portfolio
async function clearPortfolio() {
  if (!confirm('Are you sure you want to clear your entire portfolio?')) return;

  try {
    const res = await fetch('/api/portfolio/clear', { method: 'POST' });
    const data = await res.json();

    if (data.success) {
      showToast(data.message, 'info');
      setTimeout(() => window.location.reload(), 600);
    } else {
      showToast(data.message, 'danger');
    }
  } catch (err) {
    showToast('Failed to clear portfolio.', 'danger');
  }
}

/* ==========================================
   7. CHART.JS VISUALIZATIONS
   ========================================== */

async function initChartsIfPresent() {
  const allocationCanvas = document.getElementById('allocationDoughnutChart');
  const barCanvas = document.getElementById('investmentBarChart');
  const sectorCanvas = document.getElementById('sectorDistributionChart');

  if (!allocationCanvas && !barCanvas && !sectorCanvas) return;

  try {
    const res = await fetch('/api/portfolio/data');
    const result = await res.json();

    if (!result.success || !result.portfolio.holdings || !result.portfolio.holdings.length) return;

    const portfolio = result.portfolio;
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const textColor = isDark ? '#94a3b8' : '#475569';
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

    const chartColors = [
      '#6366f1', '#06b6d4', '#10b981', '#f59e0b',
      '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'
    ];

    // Chart 1: Allocation Doughnut Chart
    if (allocationCanvas) {
      if (allocationChartInstance) allocationChartInstance.destroy();

      allocationChartInstance = new Chart(allocationCanvas, {
        type: 'doughnut',
        data: {
          labels: portfolio.holdings.map(item => item.symbol),
          datasets: [{
            data: portfolio.holdings.map(item => item.investment),
            backgroundColor: chartColors.slice(0, portfolio.holdings.length),
            borderWidth: 2,
            borderColor: isDark ? '#111827' : '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: textColor, font: { family: 'Inter', size: 12 } }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const val = context.parsed;
                  const pct = portfolio.holdings[context.dataIndex].allocation_pct;
                  return ` ₹${val.toLocaleString('en-IN')} (${pct}%)`;
                }
              }
            }
          },
          cutout: '70%'
        }
      });
    }

    // Chart 2: Investment Bar Chart
    if (barCanvas) {
      if (barChartInstance) barChartInstance.destroy();

      barChartInstance = new Chart(barCanvas, {
        type: 'bar',
        data: {
          labels: portfolio.holdings.map(item => item.symbol),
          datasets: [{
            label: 'Investment Value (₹)',
            data: portfolio.holdings.map(item => item.investment),
            backgroundColor: 'rgba(99, 102, 241, 0.75)',
            borderColor: '#6366f1',
            borderWidth: 1,
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              ticks: { color: textColor },
              grid: { color: gridColor }
            },
            y: {
              ticks: {
                color: textColor,
                callback: function(val) { return '₹' + val.toLocaleString('en-IN'); }
              },
              grid: { color: gridColor }
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function(ctx) {
                  return ` Investment: ₹${ctx.parsed.y.toLocaleString('en-IN')}`;
                }
              }
            }
          }
        }
      });
    }

    // Chart 3: Sector Distribution Pie Chart
    if (sectorCanvas) {
      if (sectorChartInstance) sectorChartInstance.destroy();

      const sectors = Object.keys(portfolio.sector_distribution);
      const sectorValues = sectors.map(sec => portfolio.sector_distribution[sec].amount);

      sectorChartInstance = new Chart(sectorCanvas, {
        type: 'pie',
        data: {
          labels: sectors,
          datasets: [{
            data: sectorValues,
            backgroundColor: chartColors.slice(2, 2 + sectors.length),
            borderWidth: 2,
            borderColor: isDark ? '#111827' : '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: textColor, font: { family: 'Inter', size: 12 } }
            },
            tooltip: {
              callbacks: {
                label: function(ctx) {
                  const secName = ctx.label;
                  const secInfo = portfolio.sector_distribution[secName];
                  return ` ${secName}: ₹${secInfo.amount.toLocaleString('en-IN')} (${secInfo.percentage}%)`;
                }
              }
            }
          }
        }
      });
    }

  } catch (err) {
    console.error('Failed to load chart data:', err);
  }
}
