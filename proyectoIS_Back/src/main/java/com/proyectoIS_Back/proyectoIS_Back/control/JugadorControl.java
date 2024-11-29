package com.proyectoIS_Back.proyectoIS_Back.control;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.proyectoIS_Back.proyectoIS_Back.modelo.Jugador;
import com.proyectoIS_Back.proyectoIS_Back.repositorio.JugadorRepositorio;

@RestController
public class JugadorControl {

    private final JugadorRepositorio jugadorRepositorio;

    public JugadorControl(JugadorRepositorio jugadorRepositorio) {
        this.jugadorRepositorio = jugadorRepositorio;
    }

    @GetMapping("/api/creaJugadores")
    public void crearJugadores() {

        Jugador jugador1 = new Jugador("Luis", 29854145L, "Hombre", 21, "Argentino", "Delantero", 19, 80.0f, 1.69f, 0, 2, 1);
        Jugador jugador2 = new Jugador("Pedro", 29651365L, "Hombre", 16, "Mexicano", "Delantero", 22, 81.0f, 1.87f, 0, 2, 1);
        Jugador jugador3 = new Jugador("Jose", 28745215L, "Hombre", 18, "Argentino", "Arquero", 1, 88.0f, 1.66f, 0, 2, 1);

        jugadorRepositorio.save(jugador1);
        jugadorRepositorio.save(jugador2);
        jugadorRepositorio.save(jugador3);
    }

    //para consultar
    //@CrossOrigin("http://127.0.0.1:5501")
    @GetMapping("/api/jugadores")
    public List<Jugador> obtenerJugadores() {
        return jugadorRepositorio.findAll();
    }

    @CrossOrigin("http://127.0.0.1:5501")
    @GetMapping("/api/jugador/{id}")
    public ResponseEntity<Jugador> obtenerJugador(@PathVariable Long id) {
        Optional<Jugador> opt = jugadorRepositorio.findById(id);

        if (opt.isEmpty()) {
            return ResponseEntity.badRequest().build();
        } else {
            return ResponseEntity.ok(opt.get());
        }
    }

    @CrossOrigin("http://127.0.0.1:5501")
    @PostMapping("/api/guardarJugadores")
    public Jugador guardarJugador(@RequestBody Jugador jugador) {
        return (jugadorRepositorio.save(jugador));
    }

    @CrossOrigin("http://127.0.0.1:5501")
    @PutMapping("/api/guardarJugadores")
    public Jugador actualizarJugador(@RequestBody Jugador jugador) {
        return (jugadorRepositorio.save(jugador));
    }

    @CrossOrigin("http://127.0.0.1:5500")
    @GetMapping("/api/jugador/exists/{cedula}")
    public ResponseEntity<Boolean> verificarCedula(@PathVariable Long cedula) {
        boolean existe = jugadorRepositorio.existsByCedula(cedula);
        return ResponseEntity.ok(existe);
    }

    
    //Bruno y Jimmy estuvieron aqui 2.0
}
