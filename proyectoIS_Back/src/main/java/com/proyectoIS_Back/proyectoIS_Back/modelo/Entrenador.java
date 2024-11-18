package com.proyectoIS_Back.proyectoIS_Back.modelo;

import jakarta.persistence.Entity;
import jakarta.persistence.PrimaryKeyJoinColumn;
import jakarta.persistence.Table;

@Entity(name = "entrenador")
@Table(name = "tbl_entrenador")
@PrimaryKeyJoinColumn(name = "id", referencedColumnName = "id")
public class Entrenador extends Usuario{

	private String stcontraro; //STATUS DEL CONTRATO
	private long partdirigido; //PARTIDOS DIRIGIDOS POR EL ENTRENADOR
	private String entrenandoEquipo;

	//Constructor

	public Entrenador(String entrenandoEquipo, long partdirigido, String stcontraro, String password, String username, 
						String nombre, int cedula, String sexo, int edad, String nacionalidad, String correo, 
						long telefono, String rol, float sueldo, String stlaboral, int experiencia) {
        
		super(password, username, nombre, cedula, sexo, edad, nacionalidad, correo, telefono, rol, 
				sueldo, stlaboral, experiencia);
        
		this.entrenandoEquipo = entrenandoEquipo;
        this.partdirigido = partdirigido;
        this.stcontraro = stcontraro;
    }

	public Entrenador() {}

	//Getters and Setters
	public String getStcontraro() {
		return stcontraro;
	}
	public void setStcontraro(String stcontraro) {
		this.stcontraro = stcontraro;
	}

	public long getPartdirigido() {
		return partdirigido;
	}
	public void setPartdirigido(long partdirigido) {
		this.partdirigido = partdirigido;
	}

	public String getentrenandoEquipo() {
		return entrenandoEquipo;
	}
	public void setentrenandoEquipo(String entrenandoEquipo) {
		this.entrenandoEquipo = entrenandoEquipo;
	}

}
