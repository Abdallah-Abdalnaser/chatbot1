import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OllamaMessage } from '../interface/ollama-message';
import { OllamaResponse } from '../interface/ollama-response';
import { OllamaModelsResponse } from '../interface/ollama-models-response';

@Injectable({
  providedIn: 'root',
})
export class Gemma4 {
  injectedHttpClient = inject(HttpClient);
  private OLLAMA_API_URL = 'http://localhost:11434';

  sendMessage(messages: OllamaMessage[], model: string): Observable<OllamaResponse> {

    return this.injectedHttpClient.post<OllamaResponse>(`${this.OLLAMA_API_URL}/api/chat`, {
      model: model,
      messages: messages,
      stream: false
    });

  }

  getModels(): Observable<OllamaModelsResponse> {
    return this.injectedHttpClient.get<OllamaModelsResponse>(`${this.OLLAMA_API_URL}/api/tags`);
  }

}
