import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  imagen: string;
  precio: number;
  caracteristicas: string[];
}

@Component({
  imports: [RouterLink],
  selector: 'app-productos',
  styleUrl: './productos.css',
  templateUrl: './productos.html',
})
export class Productos {
  productos: Producto[] = [
    {
      id: 1,
      nombre: 'Targeta Gráfica NVIDIA GeForce RTX 3080',
      descripcion: 'Esta tarjeta gráfica ofrece un rendimiento excepcional para juegos y aplicaciones de diseño gráfico.',
      categoria: 'Grafica',
      imagen: 'images/grafica.png',
      precio: 399.99,
      caracteristicas: ['Veloz', 'Eficiente', 'Compatible con Ray Tracing'],
    },
    {
      id: 2,
      nombre: 'Procesador Intel Core i7-11900K',
      descripcion: 'Este procesador ofrece un rendimiento excepcional para tareas intensivas y juegos.',
      categoria: 'Procesador',
      imagen: 'images/procesador.png',
      precio: 299.99,
      caracteristicas: ['Veloz', 'Eficiente', 'Compatible con Intel Optane Memory'],
    },
    // Agrega más productos según sea necesario
    {
      id: 3,
      nombre: 'Memoria RAM Corsair Fury LPX 16GB',
      descripcion: 'Esta memoria RAM ofrece un rendimiento excepcional para tareas intensivas y juegos.',
      categoria: 'Memoria',
      imagen: 'images/ram.png',
      precio: 359.99,
      caracteristicas: ['Veloz', 'Eficiente', 'Compatible con Intel Optane Memory'],
    },
    {
        id: 4,
        nombre: 'Disco SSD Samsung 970 EVO 500GB',
        descripcion: 'Este disco SSD ofrece un rendimiento excepcional para tareas intensivas y juegos.',
        categoria: 'Almacenamiento',
        imagen: 'images/ssd.webp',
        precio: 129.99,
        caracteristicas: ['Veloz', 'Eficiente', 'Compatible con NVMe'],
    },
    {
        id: 5,
        nombre: 'Placa Base MSI B450M PRO-VDH',
        descripcion: 'Esta placa base ofrece un rendimiento excepcional para tareas intensivas y juegos.',
        categoria: 'Placa Base',
        imagen: 'images/motherboard.webp',
        precio: 89.99,
        caracteristicas: ['Veloz', 'Eficiente', 'Compatible con AMD Ryzen'],
    }
  ];
}
