package com.proyectoIS_Back.proyectoIS_Back.servicio;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.proyectoIS_Back.proyectoIS_Back.modelo.Entrenador;
import com.proyectoIS_Back.proyectoIS_Back.repositorio.EntrenadorRepositorio;

@Service
public class EntrenadorServicio {
	
	@Autowired
	private EntrenadorRepositorio entrenadorRepositorio;

	public EntrenadorServicio(EntrenadorRepositorio entrenadorRepositorio) {
		this.entrenadorRepositorio = entrenadorRepositorio;
	}
	
	public List<Entrenador> getEntrenador(){
		return entrenadorRepositorio.findAll();
	}
	
	public Optional<Entrenador> getEntrenadorByID(long id){
		return entrenadorRepositorio.findById(id);
	}
	
	public Entrenador guardarEntrenador(Entrenador entrenador){
		return entrenadorRepositorio.save(entrenador);
	}
}
