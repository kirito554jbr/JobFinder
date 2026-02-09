import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, throwError, switchMap, catchError } from 'rxjs';
import { User, LoginCredentials, RegisterData } from '../models/user.model';
import { environment } from '../../../environments/environment';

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
        return this.http.post<User>(`${this.apiUrl}/users`, data);
      }),
      map(user =>{
        const { password, ...userWithoutPssword } = user as User & { passrwod: string};
        this.setCurrentUser(userWithoutPssword);
        return userWithoutPssword;
      }),
      catchError(error => {
        return throwError(() => error);
      })
    );
  }

  login(credentials: LoginCredentials): Observable<User>{
    return this.http.get<User[]>(
      `${this.apiUrl}/users?email=${credentials.email}&password=${credentials.password}`
    ).pipe(
      map(user => {
        if(user.length === 0){
          throw new Error('Email ou mot de passe incorrect');
        }
        const {password, ...userWithoutPassword} = user[0] as User & {password: string};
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

}
