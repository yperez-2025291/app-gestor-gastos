import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TokenStorageService } from '../../core/services/token-storage.service';
import { CardComponent } from '../../shared/components/card/card.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-dev-placeholder',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent],
  templateUrl: './dev-placeholder.component.html',
  styleUrls: ['./dev-placeholder.component.css']
})
export class DevPlaceholderComponent implements OnInit {
  private tokenStorage = inject(TokenStorageService);
  private router = inject(Router);

  userName: string = 'Usuario';
  userEmail: string = '';

  ngOnInit(): void {
    const user = this.tokenStorage.getUser();
    if (user) {
      this.userName = user.name || 'Usuario';
      this.userEmail = user.email || '';
    }
  }

  logout(): void {
    this.tokenStorage.clear();
    this.router.navigate(['/login']);
  }
}