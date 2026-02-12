import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, throwError, switchMap, catchError } from 'rxjs';
import { User, LoginCredentials, RegisterData } from '../models/user.model';
import { environment } from '../../../environments/environment';
import * as bcrypt from 'bcryptjs';

@Injectable({providedIn : 'root'})
export class AuthService{
  private readonly STORAGE_KEY = 'currentUser';
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  register(data: RegisterData): Observable<User>{
    return this.http.get<User[]>(`${this.apiUrl}/users?email=${data.email}`).pipe(
      switchMap(existingUser =>{
        if(existingUser.length > 0){
          return throwError(() => new Error('Un compte avec cet email existe déjà'))
        }
        // Hash the password before storing
        const hashedPassword = bcrypt.hashSync(data.password, 10);
        const userData = { ...data, password: hashedPassword };
        return this.http.post<User>(`${this.apiUrl}/users`, userData);
      }),
      map(user =>{
        const { password, ...userWithoutPassword } = user as User & { password: string};
        this.setCurrentUser(userWithoutPassword);
        return userWithoutPassword;
      }),
      catchError(error => {
        return throwError(() => error);
      })
    );
  }

  login(credentials: LoginCredentials): Observable<User>{
    // Get user by email only, then compare hashed password
    return this.http.get<User[]>(
      `${this.apiUrl}/users?email=${credentials.email}`
    ).pipe(
      map(users => {
        if(users.length === 0){
          throw new Error('Email ou mot de passe incorrect');
        }
        const user = users[0] as User & {password: string};
        // Compare the provided password with the hashed password
        const isPasswordValid = bcrypt.compareSync(credentials.password, user.password);
        if (!isPasswordValid) {
          throw new Error('Email ou mot de passe incorrect');
        }
        const {password, ...userWithoutPassword} = user;
        this.setCurrentUser(userWithoutPassword);
        return userWithoutPassword;
      }),
      catchError(error => {
        return throwError(() => error);
      })
    );
  }

  logout():void{
    sessionStorage.removeItem(this.STORAGE_KEY);
  }

  getCurrentUser(): User | null {
    const userJson = sessionStorage.getItem(this.STORAGE_KEY);
    if (userJson) {
      try {
        return JSON.parse(userJson);
      } catch {
        return null;
      }
    }
    return null;
  }

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }
  private setCurrentUser(user: User): void {
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
  }

  updateProfile(userId: number, data: Partial<User>): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/users/${userId}`, data).pipe(
      map(user => {
        const { password, ...userWithoutPassword } = user as User & { password?: string };
        this.setCurrentUser(userWithoutPassword);
        return userWithoutPassword;
      })
    );
  }

  deleteAccount(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${userId}`).pipe(
      map(() => {
        this.logout();
      })
    );
  }

}
