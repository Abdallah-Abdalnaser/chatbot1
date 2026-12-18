import { TestBed } from '@angular/core/testing';

import { Gemma4 } from './gemma4';

describe('Gemma4', () => {
  let service: Gemma4;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Gemma4);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
