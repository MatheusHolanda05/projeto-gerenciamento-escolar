class AlunoManager {
    constructor() {
        this.storage = storage;
    }

    // Obter dados completos do aluno (com turma e curso)
    getDadosCompletos(alunoId) {
        const aluno = this.storage.getAlunos().find(a => a.id === alunoId);
        if (!aluno) {
            throw new Error('Aluno não encontrado');
        }

        let turma = null;
        let curso = null;

        if (aluno.turma) {
            turma = this.storage.getTurmas().find(t => t.id === aluno.turma.id);
        }

        if (aluno.curso) {
            curso = this.storage.getCursos().find(c => c.id === aluno.curso.id);
        }

        return {
            aluno,
            turma,
            curso
        };
    }

    // Verificar se aluno existe
    alunoExiste(matricula, cpf) {
        const alunos = this.storage.getAlunos();
        return alunos.find(aluno => aluno.matricula === matricula && aluno.cpf === cpf);
    }

    // Obter aluno por matrícula
    getAlunoPorMatricula(matricula) {
        return this.storage.getAlunos().find(aluno => aluno.matricula === matricula);
    }

    // Listar todos os alunos (para admin)
    listarAlunosParaAdmin() {
        return this.storage.getAlunos().map(aluno => {
            const turma = aluno.turma ? this.storage.getTurmas().find(t => t.id === aluno.turma.id) : null;
            const curso = aluno.curso ? this.storage.getCursos().find(c => c.id === aluno.curso.id) : null;
            
            return {
                ...aluno,
                turmaCompleta: turma,
                cursoCompleto: curso
            };
        });
    }
}