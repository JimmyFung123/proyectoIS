package com.proyectoIS_Back.proyectoIS_Back.servicio;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.proyectoIS_Back.proyectoIS_Back.modelo.Jugador;
import com.proyectoIS_Back.proyectoIS_Back.repositorio.JugadorRepositorio;

@Service
public class JugadorServicio {

    @Autowired
    private final JugadorRepositorio jugadorRepositorio;

    public JugadorServicio(JugadorRepositorio jugadorRepositorio) {
        this.jugadorRepositorio = jugadorRepositorio;
    }

    public List<Jugador> getJugador() {
        return jugadorRepositorio.findAll();
    }

    public Optional<Jugador> getJugadorByID(long id) {
        return jugadorRepositorio.findById(id);
    }

    public Jugador guardarJugador(Jugador jugador) {
        return jugadorRepositorio.save(jugador);
    }
}
