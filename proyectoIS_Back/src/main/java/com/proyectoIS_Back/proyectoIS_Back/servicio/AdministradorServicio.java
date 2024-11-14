package com.proyectoIS_Back.proyectoIS_Back.servicio;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.proyectoIS_Back.proyectoIS_Back.modelo.Administrador;
import com.proyectoIS_Back.proyectoIS_Back.repositorio.AdministradorRepositorio;

@Service
public class AdministradorServicio {

	@Autowired
	private AdministradorRepositorio administradorRepositorio;

	public AdministradorServicio(AdministradorRepositorio administradorRepositorio) {
		this.administradorRepositorio = administradorRepositorio;
	}
	
	public List<Administrador> getAdministrador(){
		return administradorRepositorio.findAll();
	}
	
	public Optional<Administrador> getAdministradorByID(long id){
		return administradorRepositorio.findById(id);
	}
	
	public Administrador guardarAdministrador(Administrador administrador){
		return administradorRepositorio.save(administrador);
	}
}
