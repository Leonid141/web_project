document.addEventListener('DOMContentLoaded', function() {
    const mechanicFilter = document.getElementById('filter-mechanic');
    const statusFilter = document.getElementById('filter-status');
    const rows = document.querySelectorAll('#admin-table-body tr');

    function applyFilters() {
        const selectedMechanic = mechanicFilter.value;
        const selectedStatus = statusFilter.value;

        rows.forEach(row => {
            const rowMechanic = row.getAttribute('data-mechanic');
            const rowStatus = row.getAttribute('data-status');

            const mechanicMatch = selectedMechanic === 'all' || rowMechanic === selectedMechanic;
            const statusMatch = selectedStatus === 'all' || rowStatus === selectedStatus;

            if (mechanicMatch && statusMatch) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }

    if (mechanicFilter) {
        mechanicFilter.addEventListener('change', applyFilters);
    }

    if (statusFilter) {
        statusFilter.addEventListener('change', applyFilters);
    }

    const confirmBtns = document.querySelectorAll('.btn-confirm');
    confirmBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const statusCell = row.querySelector('td:nth-child(6)');
            
            statusCell.innerHTML = '<span class="badge bg-success">ПОДТВЕРЖДЕНО</span>';
            row.setAttribute('data-status', 'confirmed');
            
            this.style.display = 'none';
            
            alert('Заказ подтверждён!');
        });
    });

    const manageBtns = document.querySelectorAll('.btn-manage');
    manageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Открытие панели управления заказом...');
        });
    });
});
