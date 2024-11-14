package com.proyectoIS_Back.proyectoIS_Back.modelo;

import jakarta.persistence.Entity;
import jakarta.persistence.Inheritance;
import jakarta.persistence.InheritanceType;
import jakarta.persistence.PrimaryKeyJoinColumn;
import jakarta.persistence.Table;

@Entity(name = "usuario")
@Table(name = "tbl_usuario")
@PrimaryKeyJoinColumn(name="id ",referencedColumnName="id" )
@Inheritance(strategy = InheritanceType.JOINED)
public class Usuario extends Empleado{
	
    private String username;
    private String contrasena;
	
    public Usuario(String nombre, int cedula, String sexo, int edad, String nacionalidad, 
    		String correo, long telefono,String rol, float sueldo, String stlaboral, 
    		int experencia, String username , String contrasena) {
		
    	super(nombre, cedula, sexo, edad, nacionalidad, correo, telefono, rol, sueldo, stlaboral, experencia);
		
		this.username = username;
		this.contrasena = contrasena;
	}

	//constructor
	public Usuario() {}

	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username = username;
	}
    
	public String getContrasena() {
		return contrasena;
	}
	public void setContrasena(String contrasena) {
		this.contrasena = contrasena;
	}
    
}
