export type StopWatch = {
  stop(): void;
}

export function startWatch(name: string): StopWatch {
  const t0 = performance.now();
  return {
    stop: () => console.log(name + ' took ' + (performance.now() - t0) + 'ms'),
  };
}