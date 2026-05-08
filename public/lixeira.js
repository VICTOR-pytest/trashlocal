// Gerenciamento de Lixeira
let currentEditId = null;
let allLixeiraData = [];

document.addEventListener('DOMContentLoaded', () => {
    loadLixeira();
    setupEventListeners();
});

function setupEventListeners() {
    const form = document.getElementById('lixeiraForm');
    if (form) {
        form.addEventListener('submit', handleAddLixeira);
    }

    const editForm = document.getElementById('editForm');
    if (editForm) {
        editForm.addEventListener('submit', handleEditLixeira);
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
        searchBtn.addEventListener('click', handleSearchLixeira);
    }

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearchLixeira();
            }
        });
    }
}

async function loadLixeira() {
    try {
        const loadingMsg = document.getElementById('loadingMessage');
        const data = await APIClient.get('/lixeira');
        allLixeiraData = data;
        
        const tbody = document.querySelector('#lixeiraTable tbody');
        tbody.innerHTML = '';
        
        if (Array.isArray(data) && data.length > 0) {
            data.forEach(item => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item._id || 'N/A'}</td>
                    <td>${item.lixeira || 'N/A'}</td>
                    <td>${formatDate(item.createdAt) || 'N/A'}</td>
                    <td class="actions">
                        <button onclick="openEditModal('${item._id}', '${item.lixeira}')" class="btn btn-small btn-edit">Editar</button>
                        <button onclick="deleteLixeira('${item._id}')" class="btn btn-small btn-delete">Deletar</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
            loadingMsg.textContent = '';
        } else {
            loadingMsg.textContent = 'Nenhum item encontrado';
        }
    } catch (error) {
        console.error('Erro ao carregar lixeira:', error);
        showMessage('loadingMessage', 'Erro ao carregar dados', 'error');
    }
}

async function handleAddLixeira(e) {
    e.preventDefault();
    
    const lixeiraInput = document.getElementById('lixeira');
    const lixeira = lixeiraInput.value.trim();
    
    if (!lixeira) {
        showMessage('formMessage', 'Preencha o campo de descrição', 'error');
        return;
    }

    try {
        await APIClient.post('/lixeira', { lixeira });
        showMessage('formMessage', 'Item adicionado com sucesso!', 'success');
        lixeiraInput.value = '';
        loadLixeira();
    } catch (error) {
        showMessage('formMessage', 'Erro ao adicionar item', 'error');
    }
}

function openEditModal(id, lixeira) {
    currentEditId = id;
    document.getElementById('editId').value = id;
    document.getElementById('editLixeira').value = lixeira;
    document.getElementById('editModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('editModal').style.display = 'none';
    currentEditId = null;
}

async function handleEditLixeira(e) {
    e.preventDefault();
    
    const editLixeira = document.getElementById('editLixeira').value.trim();
    
    if (!editLixeira) {
        showMessage('formMessage', 'Preencha o campo de descrição', 'error');
        return;
    }

    try {
        await APIClient.put(`/lixeira/${currentEditId}`, { lixeira: editLixeira });
        showMessage('formMessage', 'Item atualizado com sucesso!', 'success');
        closeModal();
        loadLixeira();
    } catch (error) {
        showMessage('formMessage', 'Erro ao atualizar item', 'error');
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

async function handleSearchLixeira() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.trim().toLowerCase();

    if (!searchTerm) {
        showMessage('searchMessage', 'Digite um termo para buscar', 'error');
        return;
    }

    try {
        const results = allLixeiraData.filter(item => 
            item.lixeira.toLowerCase().includes(searchTerm) || 
            item._id.toLowerCase().includes(searchTerm)
        );

        if (results.length > 0) {
            showMessage('searchMessage', `${results.length} resultado(s) encontrado(s)!`, 'success');
            
            // Salvar resultados na sessão
            sessionStorage.setItem('lixeiraSearchResults', JSON.stringify(results));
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
