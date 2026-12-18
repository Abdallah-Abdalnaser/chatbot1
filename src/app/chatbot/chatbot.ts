
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Gemma4 } from '../core/Ollama/gemma4';
import { OllamaModel } from '../core/interface/ollama-model';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  time: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: false,
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.scss',
})
export class Chatbot implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  gemma4 = inject(Gemma4);

  prompt = '';
  isLoading = false;
  isLoadingModels = false;

  availableModels: OllamaModel[] = [];
  selectedModel = '';

  messages: ChatMessage[] = [];

  ngOnInit() {
    this.loadModels();
    console.log(this.messageDate());

  }

  loadModels() {
    this.isLoadingModels = true;

    this.gemma4.getModels().subscribe({
      next: (response) => {
        this.availableModels = response.models;
        if (this.availableModels.length > 0) {
          this.selectedModel = this.availableModels[0].name;
        }
        this.isLoadingModels = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Failed to load Ollama models:', error);
        this.isLoadingModels = false;
        this.cdr.detectChanges();
      }
    });
  }

  sendMessage() {
    const message = this.prompt.trim();

    if (!message || this.isLoading || !this.selectedModel) return;

    this.messages = [
      ...this.messages,
      { role: 'user', content: message, time: this.messageDate() },
    ];

    this.prompt = '';
    this.isLoading = true;

    this.gemma4.sendMessage(
      this.messages,
      this.selectedModel
    ).subscribe({

      next: (response) => {
        this.messages = [
          ...this.messages,
          {
            role: 'assistant',
            content: response.message.content,
            time: this.messageDate()
          }
        ];

        this.isLoading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Ollama Error:', error);

        this.messages = [
          ...this.messages,
          {
            role: 'assistant',
            content: 'Something went wrong. Please check Ollama.',
            time: this.messageDate()
          }
        ];

        this.isLoading = false;
        this.cdr.detectChanges();
      }

    });
  }

  onEnter(event: Event) {
    const e = event as KeyboardEvent;

    if (!e.shiftKey) {
      e.preventDefault();
      this.sendMessage();
    }
  }

  messageDate() {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      // second: '2-digit',
      hour12: true
    };
    return now.toLocaleTimeString([], options);
  }

}
