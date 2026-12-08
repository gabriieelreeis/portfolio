import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { REDUCED_MOTION_CLASS, REDUCED_MOTION_STORAGE_KEY } from './motion.constants';
import { MotionService } from './motion.service';

describe('MotionService', () => {
  beforeEach(() => localStorage.clear());

  it('toggles the reduced motion class and remembers the choice', () => {
    const service = TestBed.inject(MotionService);
    const root = TestBed.inject(DOCUMENT).documentElement;
    const initial = service.reduced();

    service.toggle();
    TestBed.tick();

    expect(service.reduced()).toBe(!initial);
    expect(root.classList.contains(REDUCED_MOTION_CLASS)).toBe(!initial);
    expect(localStorage.getItem(REDUCED_MOTION_STORAGE_KEY)).toBe(initial ? '0' : '1');
  });

  it('only writes its own storage key', () => {
    TestBed.inject(MotionService).toggle();

    expect(Object.keys(localStorage)).toEqual([REDUCED_MOTION_STORAGE_KEY]);
  });
});
