// Gerenciamento de Nomes
let currentEditId = null;
let allNomesData = [];

document.addEventListener('DOMContentLoaded', () => {
    loadNomes();
    setupEventListeners();
});

function setupEventListeners() {
    const form = document.getElementById('nomesForm');
    if (form) {
        form.addEventListener('submit', handleAddNomes);
    }

    const editForm = document.getElementById('editForm');
    if (editForm) {
        editForm.addEventListener('submit', handleEditNomes);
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
        searchBtn.addEventListener('click', handleSearchNomes);
    }

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearchNomes();
            }
        });
    }
}

async function loadNomes() {
    try {
        const loadingMsg = document.getElementById('loadingMessage');
        const data = await APIClient.get('/nomes');
        allNomesData = data;
        
        const tbody = document.querySelector('#nomesTable tbody');
        tbody.innerHTML = '';
        
        if (Array.isArray(data) && data.length > 0) {
            data.forEach(item => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item._id || 'N/A'}</td>
                    <td>${item.nomes || 'N/A'}</td>
                    <td>${formatDate(item.createdAt) || 'N/A'}</td>
                    <td class="actions">
                        <button onclick="openEditModal('${item._id}', '${item.nomes}')" class="btn btn-small btn-edit">Editar</button>
                        <button onclick="deleteNomes('${item._id}')" class="btn btn-small btn-delete">Deletar</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
            loadingMsg.textContent = '';
        } else {
            loadingMsg.textContent = 'Nenhum nome encontrado';
        }
    } catch (error) {
        console.error('Erro ao carregar nomes:', error);
        showMessage('loadingMessage', 'Erro ao carregar dados', 'error');
    }
}

async function handleAddNomes(e) {
    e.preventDefault();
    
    const nomesInput = document.getElementById('nomes');
    const nomes = nomesInput.value.trim();
    
    if (!nomes) {
        showMessage('formMessage', 'Preencha o campo de nome', 'error');
        return;
    }

    try {
        await APIClient.post('/nomes', { nomes });
        showMessage('formMessage', 'Nome adicionado com sucesso!', 'success');
        nomesInput.value = '';
        loadNomes();
    } catch (error) {
        showMessage('formMessage', 'Erro ao adicionar nome', 'error');
    }
}

function openEditModal(id, nomes) {
    currentEditId = id;
    document.getElementById('editId').value = id;
    document.getElementById('editNomes').value = nomes;
    document.getElementById('editModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('editModal').style.display = 'none';
    currentEditId = null;
}

async function handleEditNomes(e) {
    e.preventDefault();
    
    const editNomes = document.getElementById('editNomes').value.trim();
    
    if (!editNomes) {
        showMessage('formMessage', 'Preencha o campo de nome', 'error');
        return;
    }

    try {
        await APIClient.put(`/nomes/${currentEditId}`, { nomes: editNomes });
        showMessage('formMessage', 'Nome atualizado com sucesso!', 'success');
        closeModal();
        loadNomes();
    } catch (error) {
        showMessage('formMessage', 'Erro ao atualizar nome', 'error');
    }
}

async function deleteNomes(id) {
    if (confirm('Tem certeza que deseja deletar este nome?')) {
        try {
            await APIClient.delete(`/nomes/${id}`);
            showMessage('formMessage', 'Nome deletado com sucesso!', 'success');
            loadNomes();
        } catch (error) {
            showMessage('formMessage', 'Erro ao deletar nome', 'error');
        }
    }
}

async function handleSearchNomes() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.trim().toLowerCase();

    if (!searchTerm) {
        showMessage('searchMessage', 'Digite um termo para buscar', 'error');
        return;
    }

    try {
        const results = allNomesData.filter(item => 
            item.nomes.toLowerCase().includes(searchTerm) || 
            item._id.toLowerCase().includes(searchTerm)
        );

        if (results.length > 0) {
            showMessage('searchMessage', `${results.length} resultado(s) encontrado(s)!`, 'success');
            
            // Salvar resultados na sessão
            sessionStorage.setItem('nomesSearchResults', JSON.stringify(results));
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
