import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {
  websocketUrl = 'wss://websocket-api-e643.onrender.com/'
  apiUrl = 'https://websocket-api-e643.onrender.com/';

  constructor(private http: HttpClient) { }

  registerUser(mobile: any) {
    return this.http.post(`${this.apiUrl}register`, { mobile });
  }

  getListUsers() {
    return this.http.get(`${this.apiUrl}users`);
  }

  sendMessage(message: any) {
    return this.http.post(`${this.apiUrl}send_message`, message);
  }

  getMessages(yourNumber: string, selectedMobile: string) {
    return this.http.get(
      `${this.apiUrl}messages?your_number=${yourNumber}&selected_mobile=${selectedMobile}`
    );
  }

}
