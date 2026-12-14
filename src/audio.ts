import type { Save, Signal } from "./game";
let ctx: AudioContext | undefined;
export function unlock() {
  ctx ??= new AudioContext();
  void ctx.resume();
}
function tone(f: number, time: number, vol: number, end = f) {
  if (!ctx || !vol) return;
  const a = ctx.currentTime,
    o = ctx.createOscillator(),
    g = ctx.createGain();
  o.type = "triangle";
  o.frequency.value = f;
  o.frequency.exponentialRampToValueAtTime(end, a + time);
  g.gain.setValueAtTime(0.00001, a);
  g.gain.linearRampToValueAtTime(vol * 0.0016, a + 0.012);
  g.gain.exponentialRampToValueAtTime(0.00001, a + time);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(a + time);
}
export function sound(s: Save, e: Signal) {
  if (s.muted) return;
  const [a, b] = {
    coin: [980, 1470],
    jump: [250, 670],
    slide: [330, 85],
    power: [360, 1440],
    hit: [115, 50],
    turn: [300, 460],
    death: [240, 32],
  }[e];
  tone(a, e === "death" ? 0.8 : e === "coin" ? 0.14 : 0.32, s.sfx, b);
}

let track: HTMLAudioElement | undefined;
let volume: GainNode | undefined;

export function music(s: Save, playing: boolean, restart = false) {
  if (!playing) {
    track?.pause();
    return;
  }
  unlock();
  const context = ctx!;
  if (!track) {
    track = new Audio();
    track.loop = true;
    const format = track.canPlayType('audio/ogg; codecs="vorbis"')
      ? "ogg"
      : "mp3";
    track.src = import.meta.env.BASE_URL + "assets/music/bg_music." + format;
    volume = context.createGain();
    context
      .createMediaElementSource(track)
      .connect(volume)
      .connect(context.destination);
    volume.gain.value = 0;
    document.body.append(track);
  }
  if (restart) track.currentTime = 0;
  volume!.gain.setTargetAtTime(
    s.muted ? 0 : s.music / 100,
    context.currentTime,
    0.035,
  );
  if (s.muted || !s.music) track.pause();
  else
    void track.play().catch((error) => {
      if (error.name !== "AbortError")
        console.warn("Music playback unavailable", error);
    });
}
