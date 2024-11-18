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
    private String password;
	
	//constructor
    public Usuario(String password, String username, String nombre, int cedula, String sexo, int edad, String nacionalidad,
					String correo, long telefono, String rol, float sueldo, String stlaboral, int experiencia) {
        
		super(nombre, cedula, sexo, edad, nacionalidad, correo, telefono, rol, sueldo, stlaboral, experiencia);
        
		this.password = password;
        this.username = username;
    }

	public Usuario() {}

	//Getters and Setters
	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username = username;
	}
    
	public String getpassword() {
		return password;
	}
	public void setpassword(String password) {
		this.password = password;
	}
    
}
