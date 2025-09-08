package com.leonardocerne.dao;

import com.leonardocerne.excecao.AlunoNaoEncontradoException;
import com.leonardocerne.modelo.Aluno;


import java.util.List;


public interface AlunoDAO
{
	long inclui(Aluno umAluno);
	void altera(Aluno umAluno) throws AlunoNaoEncontradoException;
	void exclui(long id) throws AlunoNaoEncontradoException;
	Aluno recuperaUmAluno(long numero) throws AlunoNaoEncontradoException;
	List<Aluno> recuperaAlunos();
}