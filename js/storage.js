class StorageManager {
    constructor() {
        this.initStorage();
    }

    initStorage() {
        if (!localStorage.getItem('admins')) {
            localStorage.setItem('admins', JSON.stringify([]));
        }
        if (!localStorage.getItem('alunos')) {
            localStorage.setItem('alunos', JSON.stringify([]));
        }
        if (!localStorage.getItem('turmas')) {
            localStorage.setItem('turmas', JSON.stringify([]));
        }
        if (!localStorage.getItem('cursos')) {
            localStorage.setItem('cursos', JSON.stringify([]));
        }
        if (!localStorage.getItem('loggedUser')) {
            localStorage.setItem('loggedUser', JSON.stringify(null));
        }
    }

    // Operações CRUD genéricas
    getItems(key) {
        return JSON.parse(localStorage.getItem(key)) || [];
    }

    setItems(key, items) {
        localStorage.setItem(key, JSON.stringify(items));
    }

    addItem(key, item) {
        const items = this.getItems(key);
        items.push(item);
        this.setItems(key, items);
        return item;
    }

    updateItem(key, id, updatedItem) {
        const items = this.getItems(key);
        const index = items.findIndex(item => item.id === id);
        if (index !== -1) {
            items[index] = { ...items[index], ...updatedItem };
            this.setItems(key, items);
            return items[index];
        }
        return null;
    }

    deleteItem(key, id) {
        const items = this.getItems(key);
        const filteredItems = items.filter(item => item.id !== id);
        this.setItems(key, filteredItems);
        return filteredItems;
    }

    // Métodos específicos
    getAlunos() {
        return this.getItems('alunos');
    }

    getTurmas() {
        return this.getItems('turmas');
    }

    getCursos() {
        return this.getItems('cursos');
    }

    getAdmins() {
        return this.getItems('admins');
    }

    setLoggedUser(user) {
        localStorage.setItem('loggedUser', JSON.stringify(user));
    }

    getLoggedUser() {
        return JSON.parse(localStorage.getItem('loggedUser'));
    }

    logout() {
        localStorage.setItem('loggedUser', JSON.stringify(null));
    }
}

const storage = new StorageManager();