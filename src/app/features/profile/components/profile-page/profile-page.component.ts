import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../../../../core/services/auth.service';
import {Router} from '@angular/router';
import {User} from '../../../../core/models/user.model';

@Component({
  selector: 'app-profile-page',
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.css'
})
export class ProfilePageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  // private store = inject(Store);

  currentUser: User | null = null;
  profileForm!: FormGroup;
  isLoading = false;
  isDeleting = false;
  successMessage = '';
  errorMessage = '';

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();

    this.profileForm = this.fb.group({
      firstName: [this.currentUser?.firstName || '', [Validators.required, Validators.minLength(2)]],
      lastName: [this.currentUser?.lastName || '', [Validators.required, Validators.minLength(2)]],
      email: [this.currentUser?.email || '', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.profileForm.valid && this.currentUser?.id) {
      this.isLoading = true;
      this.successMessage = '';
      this.errorMessage = '';

      this.authService.updateProfile(this.currentUser.id, this.profileForm.value).subscribe({
        next: (user) => {
          this.currentUser = user;
          this.isLoading = false;
          this.successMessage = 'Vos informations ont été mises à jour avec succès';
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.message || 'Une erreur est survenue';
        }
      });
    }
  }

  deleteAccount(): void {
    if (!this.currentUser?.id) return;

    if (confirm('Êtes-vous sûr de vouloir supprimer votre compte ?')) {
      this.isDeleting = true;

      this.authService.deleteAccount(this.currentUser.id).subscribe({
        next: () => {
          // this.store.dispatch(clearFavorites());
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.isDeleting = false;
          this.errorMessage = error.message || 'Une erreur est survenue';
        }
      });
    }
  }
}

