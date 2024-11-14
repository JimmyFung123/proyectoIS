package com.proyectoIS_Back.proyectoIS_Back.servicio;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.proyectoIS_Back.proyectoIS_Back.modelo.Personal;
import com.proyectoIS_Back.proyectoIS_Back.repositorio.PersonalRepositorio;

@Service
public class PersonalServicio {
	
	@Autowired
	private PersonalRepositorio personalRepositorio;

	public PersonalServicio(PersonalRepositorio personalRepositorio) {
		this.personalRepositorio = personalRepositorio;
	}
	
	public List<Personal> getPersonal(){
		return personalRepositorio.findAll();
	}
	
	public Optional<Personal> getPersonalByID(long id){
		return personalRepositorio.findById(id);
	}
	
	public Personal guardarPersonal(Personal personal) {
		return personalRepositorio.save(personal);
	}
}
