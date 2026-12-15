import { Component } from '@angular/core';
import { Navbar } from './share/components/navbar/navbar';
import { Home } from './share/components/home/home';
import { Footer } from './share/components/footer/footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Navbar, Home, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}