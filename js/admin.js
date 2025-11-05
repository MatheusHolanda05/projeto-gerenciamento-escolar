class AdminManager {
    constructor() {
        this.storage = storage;
        this.auth = auth;
    }

    // Gerenciamento de Alunos
    cadastrarAluno(dados) {
        const { nome, idade, cpf, email, turmaId, cursoId } = dados;
        
        if (!nome || !idade || !cpf || !email) {
            throw new Error('Nome, idade, CPF e email são obrigatórios');
        }

        const alunos = this.storage.getAlunos();
        const alunoExistente = alunos.find(aluno => 
            aluno.cpf === cpf || aluno.email === email
        );

        if (alunoExistente) {
            throw new Error('Aluno já cadastrado com este CPF ou email');
        }

        const turma = this.storage.getTurmas().find(t => t.id === turmaId);
        const curso = this.storage.getCursos().find(c => c.id === cursoId);

        const novoAluno = {
            id: this.auth.generateId(),
            nome,
            idade: parseInt(idade),
            cpf,
            email,
            matricula: this.gerarMatricula(),
            turma: turma ? { id: turma.id, nome: turma.nome } : null,
            curso: curso ? { id: curso.id, nome: curso.nome, descricao: curso.descricao } : null,
            dataCadastro: new Date().toISOString()
        };

        this.storage.addItem('alunos', novoAluno);
        return novoAluno;
    }

    gerarMatricula() {
        const ano = new Date().getFullYear();
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        return `${ano}${random}`;
    }

    listarAlunos(filtros = {}) {
        let alunos = this.storage.getAlunos();
        
        if (filtros.turma) {
            alunos = alunos.filter(aluno => aluno.turma && aluno.turma.id === filtros.turma);
        }
        
        if (filtros.curso) {
            alunos = alunos.filter(aluno => aluno.curso && aluno.curso.id === filtros.curso);
        }

        return alunos;
    }

    atualizarAluno(id, dados) {
        return this.storage.updateItem('alunos', id, dados);
    }

    excluirAluno(id) {
        return this.storage.deleteItem('alunos', id);
    }

    // Gerenciamento de Turmas
    cadastrarTurma(nome, ano, turno) {
        if (!nome || !ano || !turno) {
            throw new Error('Todos os campos são obrigatórios');
        }

        const novaTurma = {
            id: this.auth.generateId(),
            nome,
            ano: parseInt(ano),
            turno,
            dataCriacao: new Date().toISOString()
        };

        this.storage.addItem('turmas', novaTurma);
        return novaTurma;
    }

    listarTurmas() {
        return this.storage.getTurmas();
    }

    // Gerenciamento de Cursos
    cadastrarCurso(nome, descricao) {
        if (!nome) {
            throw new Error('Nome do curso é obrigatório');
        }

        const novoCurso = {
            id: this.auth.generateId(),
            nome,
            descricao: descricao || '',
            dataCriacao: new Date().toISOString()
        };

        this.storage.addItem('cursos', novoCurso);
        return novoCurso;
    }

    listarCursos() {
        return this.storage.getCursos();
    }
}

const adminManager = new AdminManager();