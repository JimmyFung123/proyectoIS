package com.proyectoIS_Back.proyectoIS_Back.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.proyectoIS_Back.proyectoIS_Back.modelo.Administrador;

@Repository
public interface AdministradorRepositorio extends JpaRepository<Administrador, Long>{

}
