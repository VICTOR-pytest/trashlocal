// Gerenciamento de Relatórios
let currentEditId = null;
let allReportData = [];

document.addEventListener('DOMContentLoaded', () => {
    loadReports();
    setupEventListeners();
});

function setupEventListeners() {
    const form = document.getElementById('reportForm');
    if (form) {
        form.addEventListener('submit', handleAddReport);
    }

    const editForm = document.getElementById('editForm');
    if (editForm) {
        editForm.addEventListener('submit', handleEditReport);
    }

    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (event) => {
        const modal = document.getElementById('editModal');
        if (event.target === modal) {
            closeModal();
        }
    });

    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearchReport);
    }

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearchReport();
            }
        });
    }
}

async function loadReports() {
    try {
        const loadingMsg = document.getElementById('loadingMessage');
        const data = await APIClient.get('/report');
        allReportData = data;
        
        const tbody = document.querySelector('#reportTable tbody');
        tbody.innerHTML = '';
        
        if (Array.isArray(data) && data.length > 0) {
            data.forEach(item => {
                const row = document.createElement('tr');
                const reportText = (item.report || 'N/A').substring(0, 50) + '...';
                row.innerHTML = `
                    <td>${item._id || 'N/A'}</td>
                    <td title="${item.report || 'N/A'}">${reportText}</td>
                    <td>${formatDate(item.createdAt) || 'N/A'}</td>
                    <td class="actions">
                        <button onclick="openEditModal('${item._id}', '${item.report.replace(/'/g, "\\'")}' )" class="btn btn-small btn-edit">Editar</button>
                        <button onclick="deleteReport('${item._id}')" class="btn btn-small btn-delete">Deletar</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
            loadingMsg.textContent = '';
        } else {
            loadingMsg.textContent = 'Nenhum relatório encontrado';
        }
    } catch (error) {
        console.error('Erro ao carregar relatórios:', error);
        showMessage('loadingMessage', 'Erro ao carregar dados', 'error');
    }
}

async function handleAddReport(e) {
    e.preventDefault();
    
    const reportInput = document.getElementById('report');
    const report = reportInput.value.trim();
    
    if (!report) {
        showMessage('formMessage', 'Preencha o campo de relatório', 'error');
        return;
    }

    try {
        await APIClient.post('/report', { report });
        showMessage('formMessage', 'Relatório criado com sucesso!', 'success');
        reportInput.value = '';
        loadReports();
    } catch (error) {
        showMessage('formMessage', 'Erro ao criar relatório', 'error');
    }
}

function openEditModal(id, report) {
    currentEditId = id;
    document.getElementById('editId').value = id;
    document.getElementById('editReport').value = report;
    document.getElementById('editModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('editModal').style.display = 'none';
    currentEditId = null;
}

async function handleEditReport(e) {
    e.preventDefault();
    
    const editReport = document.getElementById('editReport').value.trim();
    
    if (!editReport) {
        showMessage('formMessage', 'Preencha o campo de relatório', 'error');
        return;
    }

    try {
        await APIClient.put(`/report/${currentEditId}`, { report: editReport });
        showMessage('formMessage', 'Relatório atualizado com sucesso!', 'success');
        closeModal();
        loadReports();
    } catch (error) {
        showMessage('formMessage', 'Erro ao atualizar relatório', 'error');
    }
}

async function deleteReport(id) {
    if (confirm('Tem certeza que deseja deletar este relatório?')) {
        try {
            await APIClient.delete(`/report/${id}`);
            showMessage('formMessage', 'Relatório deletado com sucesso!', 'success');
            loadReports();
        } catch (error) {
            showMessage('formMessage', 'Erro ao deletar relatório', 'error');
        }
    }
}

async function handleSearchReport() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.trim().toLowerCase();

    if (!searchTerm) {
        showMessage('searchMessage', 'Digite um termo para buscar', 'error');
        return;
    }

    try {
        const results = allReportData.filter(item => 
            item.report.toLowerCase().includes(searchTerm) || 
            item._id.toLowerCase().includes(searchTerm)
        );

        if (results.length > 0) {
            showMessage('searchMessage', `${results.length} resultado(s) encontrado(s)!`, 'success');
            
            // Salvar resultados na sessão
            sessionStorage.setItem('reportSearchResults', JSON.stringify(results));
            sessionStorage.setItem('lastSearch', searchTerm);
            
            // Redirecionar para a página principal após 1.5 segundos
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showMessage('searchMessage', 'Nenhum resultado encontrado', 'error');
        }
    } catch (error) {
        console.error('Erro ao buscar:', error);
        showMessage('searchMessage', 'Erro ao realizar busca', 'error');
    }
}
