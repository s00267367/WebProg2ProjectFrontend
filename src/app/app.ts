import { Component, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthCustomService } from './core/auth/auth-custom.service';

@Component({
  imports: [RouterOutlet, RouterLink, MatButton],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('WebProg2Frontend');
  protected auth = inject(AuthCustomService);
}
