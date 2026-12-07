// Previously cached GPU entries import this module after warming the same canvas.
import {startStreetWorker} from './street-worker-runtime.js?v=worker-start-1';

self.onmessage=startStreetWorker();
