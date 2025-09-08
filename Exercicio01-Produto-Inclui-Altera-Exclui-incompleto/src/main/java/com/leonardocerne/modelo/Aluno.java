package com.leonardocerne.modelo;

import javax.persistence.*;

@Entity
@Table(name="aluno")

public class Aluno
{
    private Long id;
    private String nome;
    private String email;

    // ********* Construtores *********

    public Aluno()
    {
    }

    public Aluno(String nome, String email)
    {	this.nome = nome;
        this.email = email;
    }

    // ********* Métodos do Tipo Get *********

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    @Column(name="ID")
    public Long getId()
    {	return id;
    }

    @Column(name="NOME")
    public String getNome()
    {	return nome;
    }

    @Column(name="EMAIL")
    public String getEmail(){
        return email;
    }

    // ********* Métodos do Tipo Set *********

    private void setId(Long id)
    {	this.id = id;
    }

    public void setNome(String nome)
    {	this.nome = nome;
    }

    public void setEmail(String email){
        this.email = email;
    }
}


