import { Component } from '@angular/core';
import { Navbar } from './share/components/navbar/navbar';
import { Home } from './share/components/home/home';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Navbar, Home, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}