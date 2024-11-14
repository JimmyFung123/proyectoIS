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
	private String equipoentrenando;

	public Entrenador(String nombre, int cedula, String sexo, int edad, String nacionalidad, String correo,
			long telefono, String rol, float sueldo, String stlaboral, int experencia, String username,
			String contrasena, String stcontraro, long partdirigido, String equipoentrenando) {
		
		super(nombre, cedula, sexo, edad, nacionalidad, correo, telefono, rol, sueldo, stlaboral, experencia, username,
				contrasena);
		
		this.stcontraro = stcontraro;
		this.partdirigido = partdirigido;
		this.equipoentrenando = equipoentrenando;
	}

	public Entrenador() {}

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

	public String getEquipoentrenando() {
		return equipoentrenando;
	}
	public void setEquipoentrenando(String equipoentrenando) {
		this.equipoentrenando = equipoentrenando;
	}
	
	
	
}
