import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Accordian } from './accordian/accordian';
import { Carousel } from './carousel/carousel';
import { Home } from './home/home';
import { AboutUs } from './about_us/about-us';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';

@Component({
  imports: [Navbar, Accordian, Carousel, Home, AboutUs, Contact, RouterOutlet, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('project');
}
