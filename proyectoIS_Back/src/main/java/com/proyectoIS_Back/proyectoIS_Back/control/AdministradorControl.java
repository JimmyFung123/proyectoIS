package com.proyectoIS_Back.proyectoIS_Back.control;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.proyectoIS_Back.proyectoIS_Back.modelo.Administrador;
import com.proyectoIS_Back.proyectoIS_Back.servicio.AdministradorServicio;

@RestController
@RequestMapping(path = "api/administrador")
@CrossOrigin
public class AdministradorControl {

    @Autowired
    private final AdministradorServicio administradorServicio;

    public AdministradorControl(AdministradorServicio administradorServicio) {
        this.administradorServicio = administradorServicio;
    }

    @GetMapping()
    public List<Administrador> obtenerAdministrador() {
        return administradorServicio.getAdministrador();
    }

    @GetMapping("/{id}")
    public Optional<Administrador> obtenerAdministradorID(@PathVariable long id) {
        return administradorServicio.getAdministradorByID(id);
    }

    @PostMapping("/save")
    public Administrador guardarAdministrador(@RequestBody Administrador administrador) {
        return administradorServicio.guardarAdministrador(administrador);
    }

    @PutMapping("/update")
    public Administrador modificarAdministrador(@RequestBody Administrador administrador) {
        return administradorServicio.guardarAdministrador(administrador);
    }

    @DeleteMapping("/delete/{id}")
    public void eliminarAdministrador(@PathVariable long id) {
        administradorServicio.eliminarAdministrador(id);
    }

    /*@GetMapping("/exist/{cedula}")
    public ResponseEntity<Boolean> verificarCedula(@PathVariable Long cedula) {
        boolean existe = administradorServicio.existeAdministradorCedula(cedula);
        return ResponseEntity.ok(existe);
    }

    @GetMapping("/exist/{correo}")
    public ResponseEntity<Boolean> verificarCorreo(@PathVariable String correo) {
        boolean existe = administradorServicio.existeAdministradorCorreo(correo);
        return ResponseEntity.ok(existe);
    }

    @GetMapping("/exist/{telefono}")
    public ResponseEntity<Boolean> verificarTelefono(@PathVariable String telefono) {
        boolean existe = administradorServicio.existeAdministradorTelefono(telefono);
        return ResponseEntity.ok(existe);
    }

    @GetMapping("/exist/{username}")
    public ResponseEntity<Boolean> verificarUsername(@PathVariable String username) {
        boolean existe = administradorServicio.existeAdministradorUsername(username);
        return ResponseEntity.ok(existe);
    }*/
}
