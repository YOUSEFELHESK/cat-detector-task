/**
 * CatDetector determines when to change detection state
 * based on a required number of consecutive frames.
 */

export class CatDetector {
  private currentState: 0 | 1 = 0;
  private counter: number = 0;

  constructor(private neededFrames: number) { }

  shouldChangeState(frame: 0 | 1): 0 | 1 {
    if (frame === this.currentState) {

      this.counter = Math.max(0, this.counter - 1);
    } else {

      this.counter++;
    }

    if (this.counter >= this.neededFrames) {
      this.currentState = frame;
      this.counter = 0;
      return 1;
    }

    return 0;
  }
}