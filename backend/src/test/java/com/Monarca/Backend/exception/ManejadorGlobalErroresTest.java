package com.Monarca.Backend.exception;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;

class ManejadorGlobalErroresTest {

    private final ManejadorGlobalErrores manejador = new ManejadorGlobalErrores();

    @Test
    void datosInvalidosDevuelven400ConMensaje() {
        ResponseEntity<Map<String, String>> r = manejador.datosInvalidos(new IllegalArgumentException("El precio no es válido"));
        assertEquals(HttpStatus.BAD_REQUEST, r.getStatusCode());
        assertEquals("El precio no es válido", r.getBody().get("error"));
    }

    @Test
    void recursoInexistenteDevuelve404() {
        ResponseEntity<Map<String, String>> r = manejador.noEncontrado(new RecursoNoEncontradoException("Producto no encontrado"));
        assertEquals(HttpStatus.NOT_FOUND, r.getStatusCode());
        assertEquals("Producto no encontrado", r.getBody().get("error"));
    }

    @Test
    void conservaElCodigoDeResponseStatusException() {
        ResponseEntity<Map<String, String>> r = manejador.conEstado(new ResponseStatusException(HttpStatus.CONFLICT, "El pedido ya cambió."));
        assertEquals(HttpStatus.CONFLICT, r.getStatusCode());
        assertEquals("El pedido ya cambió.", r.getBody().get("error"));
    }

    @Test
    void mensajeVacioUsaLaFraseDelEstado() {
        ResponseEntity<Map<String, String>> r = manejador.datosInvalidos(new IllegalArgumentException(" "));
        assertEquals("Bad Request", r.getBody().get("error"));
    }
}
