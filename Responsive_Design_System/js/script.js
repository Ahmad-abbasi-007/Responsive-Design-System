document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MODAL LOGIC (Focus Trap + Scroll Lock)
    const modal = document.getElementById('myModal');
    const openBtn = document.getElementById('open-modal-btn');
    const closeBtns = document.querySelectorAll('[data-close]');
    let lastFocusedElement;

    function openModal() {
        lastFocusedElement = document.activeElement;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Scroll lock
        
        // Focus the first focusable element
        const focusable = modal.querySelectorAll('button, input');
        if (focusable.length > 0) focusable[0].focus();
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock scroll
        if (lastFocusedElement) lastFocusedElement.focus();
    }

    openBtn.addEventListener('click', openModal);
    closeBtns.forEach(btn => btn.addEventListener('click', closeModal));

    // Focus Trap (Keyboard Tab handling)
    modal.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'Tab') {
            const focusable = modal.querySelectorAll('button, input');
            if (focusable.length === 0) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault(); last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault(); first.focus();
            }
        }
    });

    // 2. TOAST NOTIFICATION SYSTEM
    const toastBtn = document.getElementById('toast-btn');
    const toastContainer = document.getElementById('toast-container');

    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toastContainer.appendChild(toast);
        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    toastBtn.addEventListener('click', () => showToast('Task completed successfully!'));

    // 3. SORTABLE DATA TABLE
    const table = document.getElementById('data-table');
    const headers = table.querySelectorAll('th[data-sort]');
    
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const column = header.dataset.sort;
            const tbody = table.querySelector('tbody');
            const rows = Array.from(tbody.querySelectorAll('tr'));
            
            // Sort logic
            rows.sort((a, b) => {
                const aText = a.querySelector(`td:nth-child(${column === 'name' ? 1 : 2})`).textContent;
                const bText = b.querySelector(`td:nth-child(${column === 'name' ? 1 : 2})`).textContent;
                return aText.localeCompare(bText);
            });
            
            // Re-append sorted rows
            tbody.innerHTML = '';
            rows.forEach(row => tbody.appendChild(row));
        });
    });

});